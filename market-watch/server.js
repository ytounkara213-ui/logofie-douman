import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import { randomBytes, createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { removePhotoFilesWithRetry, removeRejectedPhotoFiles } from "./photo-cleanup.js";
import { isValidCatalogProduct, isValidProductUnit } from "./catalog-validation.js";
import { getPhotoDecisionAction } from "./photo-decision.js";

const app = express();
// Render terminates TLS and forwards one trusted proxy hop.
app.set("trust proxy", 1);
const port = Number(process.env.PORT || 3000);
const frontendOrigin = process.env.FRONTEND_ORIGIN;
const allowedFrontendOrigins = new Set(["https://ytounkara213-ui.github.io"]);
if (frontendOrigin) {
  try {
    // Compare origins only: a GitHub Pages URL may include the repository path.
    allowedFrontendOrigins.add(new URL(frontendOrigin).origin);
  } catch {
    console.error("FRONTEND_ORIGIN invalide : seule l’origine GitHub Pages autorisée.");
  }
}
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
const adminUserIds = new Set((process.env.ADMIN_USER_IDS || "").split(",").map(id => id.trim()).filter(Boolean));
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedFrontendOrigins.has(origin)) return callback(null, true);
    return callback(new Error("Origin not allowed"));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Producer-Name", "X-Producer-Phone", "X-Photo-Consent", "X-Order-Token"]
}));
app.use(express.json({ limit: "20kb" }));

const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false
});
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 60,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

const configured = Boolean(supabaseUrl && supabaseServiceKey);
let db = configured
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    })
  : null;

// Injection réservée aux tests HTTP locaux ; aucune configuration de production ne change.
export function setDatabaseForTests(testDatabase) {
  if (process.env.NODE_ENV !== "test") {
    throw new Error("Database injection is available only in test mode.");
  }
  if (!testDatabase || typeof testDatabase.from !== "function" || !testDatabase.storage) {
    throw new TypeError("A database mock with from() and storage is required.");
  }
  db = testDatabase;
}

export { app };

const authClient = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false }
    })
  : null;

// Supabase Auth verifies the access token; only explicitly allowlisted user IDs are administrators.
async function requireAdmin(req, res, next) {
  if (!authClient || adminUserIds.size === 0) {
    return res.status(503).json({ error: "Authentification administrateur non configurée." });
  }
  const match = /^Bearer\s+(.+)$/i.exec(req.get("authorization") || "");
  if (!match) return res.status(401).json({ error: "Connexion administrateur requise." });

  try {
    const { data, error } = await authClient.auth.getUser(match[1]);
    if (error || !data?.user || !adminUserIds.has(data.user.id)) {
      return res.status(401).json({ error: "Accès administrateur refusé." });
    }
    req.adminUserId = data.user.id;
    return next();
  } catch (error) {
    console.error("admin authentication:", error?.message || error);
    return res.status(401).json({ error: "Session administrateur invalide." });
  }
}

function cleanText(value, max = 100) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year
    && date.getUTCMonth() === month - 1
    && date.getUTCDate() === day;
}

function ready(req, res, next) {
  if (!db) return res.status(503).json({
    error: "Service non configuré. La base de données et les variables serveur doivent être installées."
  });
  next();
}

app.get("/api/health", (_req, res) => {
  res.json({ service: "LOGOFIE MARKET WATCH", status: "online", databaseConfigured: Boolean(db), adminAuthConfigured: Boolean(authClient && adminUserIds.size > 0) });
});

app.post("/api/submissions", publicLimiter, ready, async (req, res) => {
  const body = req.body || {};
  const locality = cleanText(body.locality, 80);
  const marketName = cleanText(body.market_name, 100);
  const product = cleanText(body.product, 100);
  const unit = cleanText(body.unit, 30);
  const correspondentCode = cleanText(body.correspondent_code, 40);
  const notes = cleanText(body.notes, 500);
  const photoUrl = cleanText(body.photo_url, 500);
  const marketPrice = Number(body.market_price);
  const producerPrice = body.producer_price === "" || body.producer_price == null
    ? null : Number(body.producer_price);
  const quantity = body.quantity === "" || body.quantity == null
    ? null : Number(body.quantity);

  if (!locality || !marketName || !product || !unit || !validDate(body.observed_at)) {
    return res.status(400).json({ error: "Localité, marché, produit, unité et date valide sont obligatoires." });
  }
  if (!Number.isFinite(marketPrice) || marketPrice <= 0
      || (producerPrice !== null && (!Number.isFinite(producerPrice) || producerPrice <= 0))
      || (quantity !== null && (!Number.isFinite(quantity) || quantity <= 0))) {
    return res.status(400).json({ error: "Les prix et quantités doivent être des nombres positifs." });
  }
  if (photoUrl && !/^https:\/\//i.test(photoUrl)) {
    return res.status(400).json({ error: "La photo doit être fournie par une adresse HTTPS." });
  }

  const { data, error } = await db.from("market_submissions").insert({
    locality, market_name: marketName, product,
    producer_price: producerPrice, market_price: marketPrice,
    unit, quantity, observed_at: body.observed_at,
    correspondent_code: correspondentCode || null,
    notes: notes || null, photo_url: photoUrl || null,
    status: "pending"
  }).select("id,status,created_at").single();

  if (error) {
    console.error("submission insert:", error.message);
    return res.status(500).json({ error: "Impossible d'enregistrer le relevé pour le moment." });
  }
  return res.status(201).json({
    message: "Relevé reçu. Il sera vérifié avant toute publication.",
    submission: data
  });
});

app.get("/api/prices", ready, async (req, res) => {
  const locality = cleanText(req.query.locality, 80);
  const product = cleanText(req.query.product, 100);
  let query = db.from("market_prices")
    .select("id,locality,market_name,product,producer_price,market_price,unit,observed_at,source_type,source_label,published_at")
    .order("observed_at", { ascending: false })
    .limit(200);
  if (locality) query = query.ilike("locality", locality);
  if (product) query = query.ilike("product", product);

  const { data, error } = await query;
  if (error) {
    console.error("prices read:", error.message);
    return res.status(500).json({ error: "Impossible de charger les prix." });
  }
  return res.json({ prices: data || [] });
});

app.get("/api/admin/submissions", adminLimiter, requireAdmin, ready, async (req, res) => {
  const status = ["pending", "approved", "rejected"].includes(req.query.status)
    ? req.query.status : "pending";
  const { data, error } = await db.from("market_submissions")
    .select("*")
    .eq("status", status)
    .order("created_at", { ascending: true })
    .limit(100);
  if (error) {
    console.error("admin list:", error.message);
    return res.status(500).json({ error: "Impossible de charger les relevés." });
  }
  return res.json({ submissions: data || [] });
});

app.post("/api/admin/submissions/:id/decision", adminLimiter, requireAdmin, ready, async (req, res) => {
  const id = cleanText(req.params.id, 50);
  const decision = req.body?.decision;
  const reviewNote = cleanText(req.body?.review_note, 500);
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
      || !["approve", "reject"].includes(decision)) {
    return res.status(400).json({ error: "Identifiant ou décision invalide." });
  }
  const { data, error } = await db.rpc("review_market_submission", {
    p_submission_id: id, p_decision: decision, p_review_note: reviewNote || null
  });
  if (error) {
    console.error("submission decision:", error.message);
    return res.status(500).json({ error: "Impossible de traiter ce relevé. Vérifiez que la migration de sécurisation est installée." });
  }
  if (!data || data.outcome === "not_found") {
    return res.status(404).json({ error: "Relevé introuvable ou déjà traité." });
  }
  if (data.outcome === "rejected") {
    return res.json({ message: "Relevé refusé. Aucun prix n'a été publié." });
  }
  return res.json({ message: "Prix validé et publié.", priceId: data.price_id });
});

function validPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

app.post("/api/registrations", publicLimiter, ready, async (req, res) => {
  const body = req.body || {};
  const role = cleanText(body.role, 40);
  const name = cleanText(body.name, 100);
  const phone = cleanText(body.phone, 30);
  const locality = cleanText(body.locality, 100);
  const activity = cleanText(body.activity, 180);
  const quantity = cleanText(body.quantity, 100);
  if (!["producer", "buyer", "transporter"].includes(role)
      || name.length < 2 || !validPhone(phone) || !locality || !activity) {
    return res.status(400).json({ error: "Rôle, nom, contact, localité ou activité invalide." });
  }
  const { data, error } = await db.from("partner_registrations").insert({
    role, name, phone, locality, activity, quantity: quantity || null, status: "pending"
  }).select("id,status,created_at").single();
  if (error) {
    console.error("registration insert:", error.message);
    return res.status(500).json({ error: "Impossible d'enregistrer l'inscription." });
  }
  return res.status(201).json({ message: "Inscription reçue et en attente de validation.", registration: data });
});


const PHOTO_BUCKET = "market-product-photos";
const PHOTO_MAX_BYTES = 5 * 1024 * 1024;
const hashPhotoToken = token => createHash("sha256").update(token).digest("hex");
function photoTokenMatches(token, expectedHash) {
  const actual = Buffer.from(hashPhotoToken(token), "hex");
  const expected = Buffer.from(String(expectedHash || ""), "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function cleanupUploadedPhotoFiles(storage, assetId, paths, context) {
  try {
    await removePhotoFilesWithRetry(storage, assetId, paths, { attempts: 3, delayMs: 150 });
    return true;
  } catch (error) {
    console.error(`${context} cleanup:`, error?.message || error);
    return false;
  }
}

app.post("/api/product-photos", publicLimiter, ready,
  express.raw({ type: ["image/jpeg", "image/png", "image/webp"], limit: PHOTO_MAX_BYTES }),
  async (req, res) => {
    const producer = cleanText(req.get("x-producer-name"), 100);
    const phone = cleanText(req.get("x-producer-phone"), 30);
    const consent = req.get("x-photo-consent") === "true";
    if (!consent) return res.status(400).json({ error: "Le consentement à la retouche est obligatoire." });
    if (!producer || !validPhone(phone)) return res.status(400).json({ error: "Nom du producteur ou téléphone invalide." });
    if (!Buffer.isBuffer(req.body) || !req.body.length) return res.status(400).json({ error: "Photo manquante." });

    let metadata;
    try {
      metadata = await sharp(req.body, { limitInputPixels: 40000000 }).metadata();
    } catch {
      return res.status(400).json({ error: "Fichier image illisible ou non pris en charge." });
    }
    if (!["jpeg", "png", "webp"].includes(metadata.format || "")) {
      return res.status(415).json({ error: "Formats autorisés : JPEG, PNG et WebP." });
    }
    if (!metadata.width || !metadata.height || metadata.width * metadata.height > 40000000) {
      return res.status(400).json({ error: "Dimensions de photo non autorisées." });
    }

    const id = randomUUID();
    const extension = metadata.format === "jpeg" ? "jpg" : metadata.format;
    const originalPath = `${id}/original.${extension}`;
    const enhancedPath = `${id}/enhanced.webp`;
    const token = randomBytes(32).toString("base64url");
    let enhanced;
    try {
      enhanced = await sharp(req.body, { limitInputPixels: 40000000 })
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .modulate({ brightness: 1.025, saturation: 1.035 })
        .sharpen({ sigma: 0.55 })
        .webp({ quality: 86, effort: 4 })
        .toBuffer();
    } catch (error) {
      console.error("photo enhancement:", error?.message || error);
      return res.status(422).json({ error: "La retouche automatique de cette photo a échoué." });
    }

    const storage = db.storage.from(PHOTO_BUCKET);
    let originalUpload;
    try {
      originalUpload = await storage.upload(originalPath, req.body, {
        contentType: `image/${metadata.format}`, upsert: false
      });
    } catch (uploadError) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath], "original photo upload");
      return res.status(cleaned ? 500 : 503).json({
        error: cleaned ? "Impossible de conserver la photo originale." : "Échec de l'envoi original et nettoyage non confirmé. Réessayez plus tard."
      });
    }
    if (originalUpload.error) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath], "original photo upload");
      console.error("original photo upload:", originalUpload.error.message);
      return res.status(cleaned ? 500 : 503).json({
        error: cleaned ? "Impossible de conserver la photo originale." : "Échec de l'envoi original et nettoyage non confirmé. Réessayez plus tard."
      });
    }

    let enhancedUpload;
    try {
      enhancedUpload = await storage.upload(enhancedPath, enhanced, {
        contentType: "image/webp", upsert: false
      });
    } catch (uploadError) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath, enhancedPath], "enhanced photo upload");
      return res.status(cleaned ? 500 : 503).json({
        error: cleaned ? "Impossible d'enregistrer la photo retouchée." : "Échec de l'envoi retouché et nettoyage non confirmé. Réessayez plus tard."
      });
    }
    if (enhancedUpload.error) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath, enhancedPath], "enhanced photo upload");
      console.error("enhanced photo upload:", enhancedUpload.error.message);
      return res.status(cleaned ? 500 : 503).json({
        error: cleaned ? "Impossible d'enregistrer la photo retouchée." : "Échec de l'envoi retouché et nettoyage non confirmé. Réessayez plus tard."
      });
    }

    // Generate previews before inserting the asset: no unreachable pending record is left behind.
    let originalSigned;
    let enhancedSigned;
    try {
      [originalSigned, enhancedSigned] = await Promise.all([
        storage.createSignedUrl(originalPath, 900),
        storage.createSignedUrl(enhancedPath, 900)
      ]);
    } catch (signError) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath, enhancedPath], "photo preview");
      return res.status(503).json({
        error: cleaned ? "Aperçu temporaire indisponible. Aucune demande photo n'a été créée." : "Aperçu indisponible et nettoyage non confirmé. Réessayez plus tard."
      });
    }
    if (originalSigned.error || enhancedSigned.error
        || !originalSigned.data?.signedUrl || !enhancedSigned.data?.signedUrl) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath, enhancedPath], "photo preview");
      return res.status(503).json({
        error: cleaned ? "Aperçu temporaire indisponible. Aucune demande photo n'a été créée." : "Aperçu indisponible et nettoyage non confirmé. Réessayez plus tard."
      });
    }

    const { data, error } = await db.from("product_photo_assets").insert({
      id, producer_name: producer, producer_phone: phone,
      original_photo_path: originalPath, enhanced_photo_path: enhancedPath,
      photo_consent_at: new Date().toISOString(),
      producer_decision_token_hash: hashPhotoToken(token),
      producer_decision_expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      producer_decision: "pending"
    }).select("id,producer_decision,producer_decision_expires_at").single();

    if (error) {
      const cleaned = await cleanupUploadedPhotoFiles(storage, id, [originalPath, enhancedPath], "photo asset insert");
      console.error("photo asset insert:", error.message);
      return res.status(cleaned ? 500 : 503).json({
        error: cleaned ? "Impossible d'enregistrer le suivi de la photo." : "Suivi photo indisponible et nettoyage non confirmé. Réessayez plus tard."
      });
    }
    return res.status(201).json({
      message: "Photos originales et retouchées enregistrées en privé. Compare-les avant de décider.",
      asset: data,
      originalPreviewUrl: originalSigned.data.signedUrl,
      enhancedPreviewUrl: enhancedSigned.data.signedUrl,
      decisionToken: token
    });
  }
);

app.post("/api/product-photos/:id/decision", publicLimiter, ready, async (req, res) => {
  const id = cleanText(req.params.id, 50);
  const token = cleanText(req.body?.decision_token, 100);
  const decision = req.body?.decision;
  if (!/^[0-9a-f-]{36}$/i.test(id) || token.length < 40 || !["accepted", "rejected"].includes(decision)) {
    return res.status(400).json({ error: "Décision ou jeton invalide." });
  }
  const { data: asset, error: readError } = await db.from("product_photo_assets")
    .select("id,original_photo_path,enhanced_photo_path,producer_decision_token_hash,producer_decision_expires_at,producer_decision")
    .eq("id", id).maybeSingle();
  if (readError || !asset) return res.status(404).json({ error: "Dossier photo introuvable." });
  const action = getPhotoDecisionAction({
    asset,
    decision,
    tokenMatches: photoTokenMatches(token, asset.producer_decision_token_hash)
  });
  if (action === "invalid_token") {
    return res.status(403).json({ error: "Lien de validation invalide." });
  }
  // A recorded rejection can be retried with its secret token even after the
  // original decision window expires, so a temporary Storage outage cannot
  // leave rejected files permanently stranded.
  if (action === "retry_rejection") {
    try {
      await removeRejectedPhotoFiles(db.storage.from(PHOTO_BUCKET), asset);
    } catch (cleanupError) {
      console.error("rejected photo cleanup retry:", cleanupError?.message || cleanupError);
      return res.status(503).json({
        error: "Refus enregistré, mais suppression des photos non confirmée. Réessayez la décision."
      });
    }
    return res.json({
      message: "Refus déjà enregistré et fichiers photo supprimés du stockage privé.",
      asset: { id: asset.id, producer_decision: asset.producer_decision }
    });
  }
  if (action === "expired") {
    return res.status(403).json({ error: "Lien de validation expiré ou invalide." });
  }
  if (action === "already_decided") {
    return res.json({
      message: "Accord du producteur déjà enregistré. L'annonce peut être soumise à la vérification administrative.",
      asset: { id: asset.id, producer_decision: asset.producer_decision }
    });
  }
  if (action === "conflict") {
    return res.status(403).json({ error: "Cette photo a déjà reçu une décision différente." });
  }
  const { data, error } = await db.from("product_photo_assets").update({
    producer_decision: decision,
    producer_decided_at: new Date().toISOString()
  }).eq("id", id).eq("producer_decision", "pending")
    .select("id,producer_decision,producer_decided_at").maybeSingle();
  if (error || !data) return res.status(409).json({ error: "Cette photo a déjà été traitée." });
  if (decision === "rejected") {
    try {
      await removeRejectedPhotoFiles(db.storage.from(PHOTO_BUCKET), { ...asset, ...data });
    } catch (cleanupError) {
      console.error("rejected photo cleanup:", cleanupError?.message || cleanupError);
      return res.status(503).json({
        error: "Refus enregistré, mais suppression des photos non confirmée. Réessayez la décision."
      });
    }
  }
  return res.json({
    message: decision === "accepted"
      ? "Photo retouchée acceptée par le producteur. L'annonce peut être soumise à la vérification administrative."
      : "Photo retouchée refusée et fichiers supprimés du stockage privé. L'annonce ne pourra pas être publiée avec cette photo.",
    asset: data
  });
});



const ORDER_TOKEN_HEADER = "x-order-token";
const hashOrderToken = token => createHash("sha256").update(token).digest("hex");
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// A buyer submits a request; the server reserves stock atomically in PostgreSQL.
// The returned tracking token is shown once and is never stored in plaintext.
app.post("/api/orders", publicLimiter, ready, async (req, res) => {
  const body = req.body || {};
  const productId = cleanText(body.product_id, 50);
  const buyerName = cleanText(body.buyer_name, 100);
  const buyerPhone = cleanText(body.buyer_phone, 30);
  const deliveryLocality = cleanText(body.delivery_locality, 100);
  const notes = cleanText(body.notes, 500);
  const quantity = Number(body.quantity);
  if (!UUID_PATTERN.test(productId) || buyerName.length < 2 || !validPhone(buyerPhone)
      || !deliveryLocality || !Number.isFinite(quantity) || quantity <= 0) {
    return res.status(400).json({ error: "Produit, nom, téléphone, localité ou quantité invalide." });
  }
  const trackingToken = randomBytes(32).toString("base64url");
  const { data, error } = await db.rpc("create_market_order", {
    p_product_id: productId,
    p_buyer_name: buyerName,
    p_buyer_phone: buyerPhone,
    p_delivery_locality: deliveryLocality,
    p_quantity: quantity,
    p_notes: notes || null,
    p_tracking_token_hash: hashOrderToken(trackingToken)
  });
  if (error) {
    if (error.code === "P0001") {
      const message = String(error.message || "");
      const known = {
        PRODUCT_NOT_FOUND: "Cette annonce n’existe plus.",
        PRODUCT_NOT_AVAILABLE: "Cette annonce n’est plus disponible.",
        INSUFFICIENT_STOCK: "La quantité demandée dépasse le stock encore disponible."
      };
      const key = Object.keys(known).find(value => message.includes(value));
      return res.status(409).json({ error: known[key] || "La commande ne peut pas être enregistrée." });
    }
    console.error("market order create:", error.message);
    return res.status(500).json({ error: "Impossible d’enregistrer la demande de commande." });
  }
  const order = Array.isArray(data) ? data[0] : data;
  if (!order?.id) return res.status(500).json({ error: "La commande n’a pas pu être confirmée par la base." });
  return res.status(201).json({
    message: "Demande de commande reçue. Le stock est réservé en attendant la réponse du producteur.",
    order: {
      id: order.id, product: order.product_name, quantity: order.quantity,
      unit: order.unit, unit_price: order.unit_price, goods_total: order.goods_total,
      delivery_locality: order.delivery_locality, status: order.status, created_at: order.created_at
    },
    tracking_token: trackingToken
  });
});

app.get("/api/orders/:id", publicLimiter, ready, async (req, res) => {
  const id = cleanText(req.params.id, 50);
  const token = cleanText(req.get(ORDER_TOKEN_HEADER), 100);
  if (!UUID_PATTERN.test(id) || token.length < 40) {
    return res.status(404).json({ error: "Commande introuvable ou code de suivi invalide." });
  }
  const { data, error } = await db.from("market_orders")
    .select("id,product_name,quantity,unit,unit_price,goods_total,delivery_locality,status,status_note,created_at,updated_at")
    .eq("id", id)
    .eq("tracking_token_hash", hashOrderToken(token))
    .maybeSingle();
  if (error) {
    console.error("market order tracking:", error.message);
    return res.status(500).json({ error: "Impossible de charger le suivi de la commande." });
  }
  if (!data) return res.status(404).json({ error: "Commande introuvable ou code de suivi invalide." });
  return res.json({ order: data });
});

app.get("/api/products", ready, async (_req, res) => {
  const { data, error } = await db.from("product_listings")
    .select("id,product,description,producer,locality,photo_asset_id,quantity,quantity_remaining,unit,price,created_at")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    console.error("products read:", error.message);
    return res.status(500).json({ error: "Impossible de charger les produits." });
  }
  const products = data || [];
  const assetIds = [...new Set(products.map(x => x.photo_asset_id).filter(Boolean))];
  const assetsResult = assetIds.length
    ? await db.from("product_photo_assets").select("id,enhanced_photo_path,producer_decision").in("id", assetIds)
    : { data: [], error: null };
  if (assetsResult.error) {
    console.error("product photo lookup:", assetsResult.error.message);
    return res.status(500).json({ error: "Impossible de charger les photos des produits." });
  }
  const assetMap = new Map((assetsResult.data || []).map(x => [x.id, x]));
  const visible = await Promise.all(products.map(async product => {
    const asset = assetMap.get(product.photo_asset_id);
    if (!asset || asset.producer_decision !== "accepted") return null;
    const signed = await db.storage.from(PHOTO_BUCKET).createSignedUrl(asset.enhanced_photo_path, 3600);
    if (signed.error) return null;
    return { ...product, available_quantity: product.quantity_remaining, photo_url: signed.data.signedUrl };
  }));
  return res.json({ products: visible.filter(Boolean) });
});

app.post("/api/products", publicLimiter, ready, async (req, res) => {
  const body = req.body || {};
  const product = cleanText(body.product, 100);
  const description = cleanText(body.description, 500);
  const producer = cleanText(body.producer, 100);
  const phone = cleanText(body.phone, 30);
  const locality = cleanText(body.locality, 100);
  const photoAssetId = cleanText(body.photo_asset_id, 50);
  const quantity = Number(body.quantity);
  const unit = cleanText(body.unit || "kg", 20);
  const price = Number(body.price);
  if (!product || !description || !producer || !validPhone(phone) || !locality
      || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(photoAssetId)
      || !isValidCatalogProduct(product) || !isValidProductUnit(unit)
      || !Number.isFinite(quantity) || quantity <= 0
      || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: "Informations du produit, photo validée, quantité, prix ou contact invalides." });
  }
  const { data: asset, error: assetError } = await db.from("product_photo_assets")
    .select("id,producer_name,producer_phone,producer_decision")
    .eq("id", photoAssetId).maybeSingle();
  if (assetError || !asset || asset.producer_decision !== "accepted"
      || asset.producer_name.toLowerCase() !== producer.toLowerCase()
      || asset.producer_phone.replace(/\D/g, "") !== phone.replace(/\D/g, "")) {
    return res.status(403).json({ error: "La photo doit être acceptée par le producteur avant de soumettre l'annonce." });
  }
  // Make retries safe: do not create a second listing for the same approved photo.
  const { data: existingListing, error: existingError } = await db.from("product_listings")
    .select("id,status,created_at")
    .eq("photo_asset_id", photoAssetId)
    .maybeSingle();
  if (existingError) {
    console.error("existing product lookup:", existingError.message);
    return res.status(500).json({ error: "Impossible de vérifier cette annonce." });
  }
  if (existingListing) {
    return res.status(200).json({
      message: "Cette annonce a déjà été enregistrée et reste en attente de vérification.",
      product: existingListing
    });
  }
  const { data, error } = await db.from("product_listings").insert({
    product, description, producer, phone, locality, photo_asset_id: photoAssetId,
    quantity, quantity_remaining: quantity, unit, price, status: "pending"
  }).select("id,status,created_at").single();
  if (error?.code === "23505") {
    // The unique index on photo_asset_id closes the race between parallel retries.
    const { data: duplicate, error: duplicateError } = await db.from("product_listings")
      .select("id,status,created_at")
      .eq("photo_asset_id", photoAssetId)
      .maybeSingle();
    if (!duplicateError && duplicate) {
      return res.status(200).json({
        message: "Cette annonce a déjà été enregistrée et reste en attente de vérification.",
        product: duplicate
      });
    }
    return res.status(409).json({ error: "Cette photo est déjà associée à une annonce." });
  }
  if (error) {
    console.error("product insert:", error.message);
    return res.status(500).json({ error: "Impossible d'enregistrer le produit." });
  }
  return res.status(201).json({ message: "Produit reçu. Il attend maintenant la vérification administrative.", product: data });
});

app.post("/api/transporters", publicLimiter, ready, async (req, res) => {
  const body = req.body || {};
  const name = cleanText(body.name, 100);
  const phone = cleanText(body.phone, 30);
  const vehicle = cleanText(body.vehicle, 60);
  const capacity = cleanText(body.capacity, 80);
  const locality = cleanText(body.locality, 100);
  const routes = cleanText(body.routes, 250);
  const rate = cleanText(body.rate, 100);
  const availability = cleanText(body.availability, 60);
  if (!name || !validPhone(phone) || !vehicle || !capacity || !locality || !routes || !availability) {
    return res.status(400).json({ error: "Profil transporteur incomplet ou invalide." });
  }
  const { data, error } = await db.from("transporter_profiles").insert({
    name, phone, vehicle, capacity, locality, routes, rate: rate || null,
    availability, status: "pending"
  }).select("id,status,created_at").single();
  if (error) {
    console.error("transporter insert:", error.message);
    return res.status(500).json({ error: "Impossible d'enregistrer le profil transporteur." });
  }
  return res.status(201).json({ message: "Profil reçu et en attente de validation.", transporter: data });
});

app.get("/api/transporters", publicLimiter, ready, async (_req, res) => {
  const { data, error } = await db.from("transporter_profiles")
    .select("id,name,vehicle,capacity,locality,routes,rate,availability,created_at")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) {
    console.error("public transporter list:", error.message);
    return res.status(500).json({ error: "Impossible de charger les transporteurs vérifiés." });
  }
  return res.json({ transporters: data || [] });
});

app.get("/api/admin/market/queue", adminLimiter, requireAdmin, ready, async (_req, res) => {
  const tables = [
    ["registrations", "partner_registrations"],
    ["products", "product_listings"],
    ["transporters", "transporter_profiles"]
  ];
  const results = await Promise.all(tables.map(async ([key, table]) => {
    const { data, error } = await db.from(table).select("*")
      .eq("status", "pending").order("created_at", { ascending: true }).limit(100);
    return { key, data: data || [], error };
  }));
  const failed = results.find(x => x.error);
  if (failed) {
    console.error("admin market queue:", failed.error.message);
    return res.status(500).json({ error: "Impossible de charger les demandes en attente." });
  }
  const queue = {};
  for (const item of results) queue[item.key] = item.data;
  queue.products = await Promise.all((queue.products || []).map(async product => {
    if (!product.photo_asset_id) return product;
    const { data: asset, error: assetError } = await db.from("product_photo_assets")
      .select("original_photo_path,enhanced_photo_path,producer_decision")
      .eq("id", product.photo_asset_id).maybeSingle();
    if (assetError || !asset || asset.producer_decision !== "accepted") return product;
    const [original, enhanced] = await Promise.all([
      db.storage.from(PHOTO_BUCKET).createSignedUrl(asset.original_photo_path, 900),
      db.storage.from(PHOTO_BUCKET).createSignedUrl(asset.enhanced_photo_path, 900)
    ]);
    return {
      ...product,
      original_photo_url: original.error ? null : original.data.signedUrl,
      photo_url: enhanced.error ? null : enhanced.data.signedUrl
    };
  }));
  return res.json({ queue, note: "Données personnelles visibles uniquement dans cet endpoint administrateur protégé." });
});

app.post("/api/admin/market/:resource/:id/decision", adminLimiter, requireAdmin, ready, async (req, res) => {
  const tables = {
    registrations: "partner_registrations",
    products: "product_listings",
    transporters: "transporter_profiles"
  };
  const table = tables[req.params.resource];
  const id = cleanText(req.params.id, 50);
  const decision = req.body?.decision;
  const reviewNote = cleanText(req.body?.review_note, 500);
  if (!table || !/^[0-9a-f-]{36}$/i.test(id) || !["approve", "reject"].includes(decision)) {
    return res.status(400).json({ error: "Ressource, identifiant ou décision invalide." });
  }
  if (req.params.resource === "products") {
    const { data: listing, error: listingError } = await db.from("product_listings")
      .select("photo_asset_id").eq("id", id).maybeSingle();
    if (listingError || !listing?.photo_asset_id) {
      return res.status(404).json({ error: "Annonce ou photo associée introuvable." });
    }
    const { data: photo, error: photoError } = await db.from("product_photo_assets")
      .select("producer_decision").eq("id", listing.photo_asset_id).maybeSingle();
    if (photoError || !photo || photo.producer_decision !== "accepted") {
      return res.status(403).json({ error: "Validation du producteur requise avant la décision administrative." });
    }
  }
  const { data, error } = await db.from(table).update({
    status: decision === "approve" ? "approved" : "rejected",
    reviewed_at: new Date().toISOString(),
    review_note: reviewNote || null
  }).eq("id", id).eq("status", "pending")
    .select("id,status").maybeSingle();
  if (error) {
    console.error("admin market decision:", error.message);
    return res.status(500).json({ error: "Impossible d'enregistrer la décision." });
  }
  if (!data) return res.status(404).json({ error: "Demande introuvable ou déjà traitée." });
  return res.json({ message: decision === "approve" ? "Demande validée." : "Demande refusée.", item: data });
});


app.get("/api/admin/orders", adminLimiter, requireAdmin, ready, async (req, res) => {
  const status = ["pending", "accepted", "preparing", "ready_for_pickup", "in_transit", "delivered", "rejected", "cancelled"].includes(req.query.status)
    ? req.query.status : "pending";
  const { data, error } = await db.from("market_orders")
    .select("id,product_listing_id,product_name,producer_name,buyer_name,buyer_phone,quantity,unit,unit_price,goods_total,delivery_locality,notes,status,status_note,created_at,updated_at")
    .eq("status", status).order("created_at", { ascending: true }).limit(100);
  if (error) {
    console.error("admin orders list:", error.message);
    return res.status(500).json({ error: "Impossible de charger les commandes." });
  }
  return res.json({ orders: data || [] });
});

app.post("/api/admin/orders/:id/status", adminLimiter, requireAdmin, ready, async (req, res) => {
  const id = cleanText(req.params.id, 50);
  const status = cleanText(req.body?.status, 30);
  const note = cleanText(req.body?.status_note, 500);
  const allowed = ["accepted", "preparing", "ready_for_pickup", "in_transit", "delivered", "rejected", "cancelled"];
  if (!UUID_PATTERN.test(id) || !allowed.includes(status)) {
    return res.status(400).json({ error: "Identifiant ou statut de commande invalide." });
  }
  const { data, error } = await db.rpc("transition_market_order", {
    p_order_id: id, p_new_status: status, p_status_note: note || null
  });
  if (error) {
    if (error.code === "P0001") {
      const message = String(error.message || "");
      const known = {
        ORDER_NOT_FOUND: "Commande introuvable.",
        INVALID_ORDER_TRANSITION: "Cette étape ne peut pas suivre le statut actuel."
      };
      const key = Object.keys(known).find(value => message.includes(value));
      return res.status(409).json({ error: known[key] || "La commande ne peut pas changer de statut." });
    }
    console.error("admin order transition:", error.message);
    return res.status(500).json({ error: "Impossible de mettre à jour la commande." });
  }
  const order = Array.isArray(data) ? data[0] : data;
  return res.json({ message: "Statut de commande mis à jour.", order: { id: order.id, status: order.status, updated_at: order.updated_at } });
});

app.get("/api/admin/finance/summary", adminLimiter, requireAdmin, ready, async (_req, res) => {
  const { data, error } = await db.from("finance_entries")
    .select("entry_type,gross_amount,commission_amount,status")
    .order("transaction_date", { ascending: false })
    .limit(5000);
  if (error) {
    console.error("finance summary:", error.message);
    return res.status(500).json({ error: "Impossible de charger le suivi financier." });
  }
  const rows = data || [];
  const totals = {
    confirmedSales: 0,
    completedTransport: 0,
    completedExpenses: 0,
    earnedCommissions: 0,
    pendingCommissions: 0,
    entries: rows.length
  };
  for (const row of rows) {
    const amount = Number(row.gross_amount) || 0;
    const commission = Number(row.commission_amount) || 0;
    if (row.entry_type === "sale" && row.status === "confirmed") {
      totals.confirmedSales += amount;
      totals.earnedCommissions += commission;
    } else if (row.entry_type === "transport" && row.status === "completed") {
      totals.completedTransport += amount;
      totals.earnedCommissions += commission;
    } else if (row.entry_type === "expense" && row.status === "completed") {
      totals.completedExpenses += amount;
    } else if ((row.entry_type === "sale" || row.entry_type === "transport") && row.status === "pending") {
      totals.pendingCommissions += commission;
    }
  }
  for (const key of Object.keys(totals)) {
    if (key !== "entries") totals[key] = Math.round(totals[key] * 100) / 100;
  }
  return res.json({
    currency: "XOF",
    note: "Suivi déclaratif uniquement : aucun paiement ni encaissement n'est effectué par cette API.",
    totals,
    estimatedNet: Math.round((totals.earnedCommissions - totals.completedExpenses) * 100) / 100
  });
});

app.post("/api/admin/finance/entries", adminLimiter, requireAdmin, ready, async (req, res) => {
  const body = req.body || {};
  const entryType = body.entry_type;
  const label = cleanText(body.label, 120);
  const amount = Number(body.gross_amount);
  const rate = body.commission_rate == null || body.commission_rate === ""
    ? 0 : Number(body.commission_rate);
  const status = body.status || "pending";
  const transactionDate = body.transaction_date || new Date().toISOString().slice(0, 10);
  const notes = cleanText(body.notes, 500);

  const allowedStatuses = {
    sale: ["pending", "confirmed", "cancelled"],
    transport: ["pending", "completed", "cancelled"],
    expense: ["pending", "completed", "cancelled"]
  };
  if (!["sale", "transport", "expense"].includes(entryType)
      || label.length < 2
      || !Number.isFinite(amount) || amount <= 0
      || !Number.isFinite(rate) || rate < 0 || rate > 10
      || !allowedStatuses[entryType]?.includes(status)
      || !validDate(transactionDate)
      || (entryType === "expense" && rate !== 0)) {
    return res.status(400).json({ error: "Type, libellé, montant, taux, statut ou date invalide." });
  }

  const { data, error } = await db.from("finance_entries").insert({
    entry_type: entryType,
    label,
    gross_amount: amount,
    commission_rate: rate,
    status,
    transaction_date: transactionDate,
    notes: notes || null
  }).select("id,entry_type,label,gross_amount,commission_rate,commission_amount,status,transaction_date,created_at").single();

  if (error) {
    console.error("finance entry insert:", error.message);
    return res.status(500).json({ error: "Impossible d'enregistrer cette écriture." });
  }
  return res.status(201).json({
    message: "Écriture de suivi enregistrée. Aucun argent n'a été encaissé.",
    entry: data
  });
});

app.use((err, _req, res, _next) => {
  if (err?.message === "Origin not allowed") {
    return res.status(403).json({ error: "Origine non autorisée." });
  }
  console.error("server error:", err?.message || err);
  return res.status(500).json({ error: "Erreur serveur." });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`LOGOFIE MARKET WATCH API listening on port ${port}`);
    if (!configured) console.warn("Configuration incomplète : renseigner SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY.");
    if (!authClient || adminUserIds.size === 0) console.warn("Authentification administrateur non configurée : vérifier SUPABASE_ANON_KEY et ADMIN_USER_IDS.");
  });
}
