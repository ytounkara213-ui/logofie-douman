import test from "node:test";
import assert from "node:assert/strict";
import { PRODUCT_CATEGORIES, PRODUCT_UNITS, isValidCatalogProduct, isValidProductUnit } from "../market-watch/catalog-validation.js";
test("accepts all seven agricultural families when a product name is present", () => {
  for (const category of PRODUCT_CATEGORIES) assert.equal(isValidCatalogProduct(`${category} — miel`), true);
});
test("rejects missing, unknown, or empty product families", () => {
  for (const value of ["", "Miel", "Famille inconnue — miel", "Fruits —   ", null]) assert.equal(isValidCatalogProduct(value), false);
});
test("accepts only the ten supported sale units", () => {
  assert.equal(PRODUCT_UNITS.length, 10);
  for (const unit of PRODUCT_UNITS) assert.equal(isValidProductUnit(unit), true);
  for (const unit of ["", "tonne", "bassine", "KG", null]) assert.equal(isValidProductUnit(unit), false);
});
