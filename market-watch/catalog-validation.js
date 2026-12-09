export const PRODUCT_CATEGORIES = Object.freeze([
  "Fruits", "Légumes", "Feuilles et plantes comestibles", "Tubercules et racines",
  "Céréales et légumineuses", "Apiculture et produits de la ruche", "Autres produits agricoles"
]);
export const PRODUCT_UNITS = Object.freeze(["kg", "g", "litre", "pot", "botte", "sac", "panier", "caisse", "tas", "pièce"]);
export function isValidCatalogProduct(value) {
  if (typeof value !== "string") return false;
  return PRODUCT_CATEGORIES.some(category => {
    const prefix = `${category} — `;
    return value.startsWith(prefix) && value.slice(prefix.length).trim().length > 0;
  });
}
export function isValidProductUnit(value) {
  return PRODUCT_UNITS.includes(value);
}
