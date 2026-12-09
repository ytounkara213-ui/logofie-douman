# LOGOFIE MARKET WATCH — pilote Aniassué

API de collecte et de validation des relevés de prix agricoles pour LOGOFIE DOUMAN.

## Périmètre de cette première version

- Réception des relevés transmis par les correspondants.
- Enregistrement initial avec le statut `pending`.
- Consultation des prix déjà validés.
- Espace d'administration protégé par Supabase Auth et une liste d'utilisateurs autorisés.
- Publication uniquement après validation humaine.
- Séparation du prix producteur et du prix de vente au marché.
- Conservation de la localité, du marché, de l'unité et de la date d'observation.

Cette version constitue le socle technique. Elle ne récupère pas encore automatiquement les bulletins OCPV et n'est pas encore connectée à l'interface GitHub Pages. Ces étapes seront réalisées après configuration et test du serveur et de la base de données.

## Zone et rythme du pilote

- Aniassué en priorité.
- Correspondants : 2 à 3 personnes, identifiées par un code interne plutôt que par leur nom public.
- Relevés prévus : mardi et jeudi, samedi facultatif.
- Les prix d'Abengourou et d'Abidjan pourront servir de références distinctes, sans les présenter comme des relevés directs d'Aniassué.

## Installation

Prérequis : Node.js 20 ou supérieur et un projet Supabase.

1. Dans Supabase, ouvrir le SQL Editor et exécuter `schema.sql`.
2. Exécuter `review_submission_rpc.sql` pour sécuriser les validations et empêcher les doubles publications.
3. Exécuter `admin_market_schema.sql` pour créer les tables privées des inscriptions, produits et transporteurs.
4. Exécuter `product_photo_storage_schema.sql` pour créer le registre privé des photos.
5. Exécuter `product_photo_listing_link.sql` pour relier les annonces aux photos privées.
6. Exécuter `finance_schema.sql` pour créer le suivi financier.
7. Exécuter `orders_schema.sql` pour activer les commandes et la réservation atomique du stock.
8. Copier `.env.example` vers `.env`.
9. Renseigner les variables :
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY` (clé publique Supabase)
   - `SUPABASE_SERVICE_ROLE_KEY` (clé privée, serveur uniquement)
   - `ADMIN_USER_IDS` (UUID du ou des comptes Supabase autorisés, séparés par des virgules)
   - `FRONTEND_ORIGIN` (origine autorisée de l'application)

   Créer le compte administrateur dans Supabase Authentication avec l'aide d'un adulte responsable, puis ajouter son UUID à `ADMIN_USER_IDS` dans les variables privées de l'hébergeur.
10. Installer et lancer :
   ```bash
   npm install
   npm start
   ```

Ne jamais publier le fichier `.env` ni la clé service-role dans GitHub, dans l'application web ou dans un message public. La clé anon est publique par conception et ne donne pas les droits administrateur. La configuration des comptes et services externes doit être effectuée avec un adulte responsable.

## Routes API

- `GET /api/health` : état du service et de sa configuration.
- `POST /api/submissions` : recevoir un relevé non vérifié.
- `GET /api/prices?locality=Aniassué` : lire les prix validés.
- `GET /api/admin/submissions?status=pending` : lister les relevés en attente (administrateur).
- `POST /api/admin/submissions/:id/decision` : approuver ou refuser un relevé (administrateur).
- `POST /api/admin/finance/entries` : enregistrer une écriture de suivi financier (administrateur).
- `GET /api/admin/finance/summary` : consulter les totaux du suivi financier (administrateur).
- `POST /api/orders` : créer une demande de commande sur une annonce approuvée et réserver le stock.
- `GET /api/orders/:id` : consulter le suivi avec l’en-tête privé `X-Order-Token`.
- `GET /api/admin/orders?status=pending` : consulter les commandes par statut (administrateur).
- `POST /api/admin/orders/:id/status` : faire avancer le statut d’une commande (administrateur).

## Espace d'administration — inscriptions et annonces

La migration `admin_market_schema.sql` crée les tables privées pour les inscriptions, les produits et les profils transporteurs. Elle fait partie de l'ordre d'installation indiqué plus haut.

Les formulaires serveur disponibles sont `POST /api/registrations`, `POST /api/products` et `POST /api/transporters`.
3. L'administrateur peut consulter les demandes en attente via `GET /api/admin/market/queue`.
4. Une décision est enregistrée via `POST /api/admin/market/:resource/:id/decision`, avec `resource` égal à `registrations`, `products` ou `transporters` et `decision` égal à `approve` ou `reject`.

Toutes les routes `/api/admin/*` sont protégées par Supabase Auth : le serveur vérifie le jeton d'accès auprès de Supabase, puis contrôle que l'identifiant utilisateur figure dans `ADMIN_USER_IDS`. Il n'existe plus de clé administrateur statique à intégrer dans le navigateur. L'interface d'administration doit ouvrir une session Supabase Auth et transmettre le jeton Bearer ; le mot de passe ne doit jamais être stocké dans le code. Les données personnelles ne sont pas exposées dans les réponses publiques. **État de l'interface publique :** les formulaires GitHub Pages sont raccordés aux routes publiques de l'API pour les inscriptions, les annonces de produits, les photos et les relevés. Les soumissions restent en attente de validation humaine ; seules les annonces et données approuvées sont exposées publiquement. Le raccordement de ces formulaires ne signifie pas que l'espace d'administration est intégré ni que les migrations préparées dans cette branche ont été exécutées sur Supabase de production. Les comptes et services externes doivent être configurés avec un adulte responsable.

## LOGÔFIÉ GESTION — suivi financier préparatoire

Après avoir exécuté `schema.sql`, exécuter également `finance_schema.sql` dans le SQL Editor Supabase.

- Les types d'écritures sont vente, transport et dépense.
- Une vente ne compte dans les commissions acquises que si son statut est `confirmed`.
- Un transport ne compte dans les commissions acquises que si son statut est `completed`.
- Une dépense ne réduit le résultat estimé que si son statut est `completed`.
- Les commissions en attente sont présentées séparément.
- Le taux est saisi pour chaque écriture ; les valeurs pilotes de 2 % et 5 % restent des hypothèses à négocier, pas des tarifs automatiques.
- Le tableau de bord ne collecte ni ne transfère d'argent. Les données sont des écritures déclaratives saisies par l'administrateur.
- L'API renvoie les 5 000 écritures les plus récentes au maximum pour son résumé ; un mécanisme d'agrégation serveur sera nécessaire si le volume devient important.

Les routes financières exigent un jeton d'accès Supabase Auth dans l'en-tête `Authorization: Bearer ...`. Le jeton est obtenu après connexion au compte administrateur et vérifié côté serveur. La clé `SUPABASE_SERVICE_ROLE_KEY` reste strictement côté serveur.

### Exemple de relevé

```json
{
  "locality": "Aniassué",
  "market_name": "Marché d'Aniassué",
  "product": "Igname Kponan",
  "producer_price": 450,
  "market_price": 600,
  "unit": "kg",
  "quantity": 50,
  "observed_at": "2026-11-26",
  "correspondent_code": "ANI-01",
  "notes": "Prix observé auprès de plusieurs vendeurs"
}
```

## Règles de fiabilité

1. Un relevé local est une observation datée, pas un prix garanti.
2. Aucun relevé en attente ne doit apparaître dans les prix publics.
3. Toujours préciser l'unité : kg, sac, bassine, tas, etc.
4. Ne jamais convertir une unité traditionnelle en kilogrammes sans mesure fiable.
5. Conserver la distinction entre prix producteur, prix de marché et prix officiel.
6. Une photo est facultative et ne doit pas montrer de données personnelles sans consentement.
7. Les identités et numéros privés des correspondants ne sont pas publiés.

## État du projet

La migration `review_submission_rpc.sql` doit être exécutée après `schema.sql` avant d'utiliser la validation des relevés. Le socle API est préparé, non encore déployé. La base Supabase, les variables serveur, le test réel des routes et le raccordement à l'application restent à effectuer.


## Photos de produits — flux privé
- Bucket Supabase `market-product-photos` : privé, 5 Mo maximum, JPEG/PNG/WebP.
- Le serveur conserve l'original sans le modifier et crée une version WebP légèrement corrigée (orientation, dimensions, lumière, saturation et netteté légère), sans supprimer ni remplacer l'arrière-plan.
- Le formulaire compare les deux versions et demande l'accord du producteur avant de créer l'annonce.
- Les URL d'aperçu et de consultation sont signées et temporaires ; aucun fichier original n'est publiquement accessible.
- Le jeton de décision est un secret temporaire remis au navigateur de dépôt. Il ne constitue pas une vérification indépendante de la propriété du numéro de téléphone ; une vérification OTP/SMS sera nécessaire avant un déploiement à plus grande échelle.
- Variables Render existantes requises : `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, et `FRONTEND_ORIGIN`. Ne jamais mettre la clé service-role dans le navigateur.


### Suppression des photos refusées
Lorsqu'un producteur refuse une photo, l'API enregistre d'abord la décision puis demande à Supabase Storage de supprimer les deux objets privés (original et version retouchée). Si Storage signale une erreur, l'API répond avec un statut 503 et une nouvelle soumission de la même décision relance le nettoyage. Les fichiers ne sont pas déclarés supprimés tant que Storage n'a pas confirmé l'opération. Les tests automatisés utilisent un stockage simulé ; une vérification réelle dans un environnement de test Supabase reste nécessaire avant toute mise en production.


## Commandes agricoles — première version préparatoire

La branche `feature/real-market-orders` ajoute un véritable flux de demande de commande pour les annonces approuvées, y compris les unités de vente du catalogue (kg, g, litre, pot, botte, sac, panier, caisse, tas et pièce).

- La commande porte sur une seule annonce et conserve un instantané du nom du produit, du prix et de l'unité au moment de la demande.
- Le stock est réservé dans une transaction SQL afin d'empêcher deux commandes concurrentes de dépasser le disponible.
- Une demande reste en attente de réponse ; l'administration peut l'accepter, la refuser ou faire progresser son statut.
- Le stock réservé est restitué en cas de refus ou d'annulation.
- L'acheteur reçoit un jeton privé de suivi ; seule son empreinte SHA-256 est enregistrée en base.
- Le numéro de téléphone de l'acheteur reste privé et n'est renvoyé que dans l'interface administrateur protégée.
- Aucun paiement, prélèvement, commission ou transport n'est encaissé ou facturé par l'application.

**Activation non effectuée :** `orders_schema.sql` est une migration préparée. Elle n'a pas été exécutée sur Supabase. Les routes et interfaces de cette branche ne deviennent utilisables qu'après revue, tests et autorisation explicite de l'exécution SQL et du déploiement.
