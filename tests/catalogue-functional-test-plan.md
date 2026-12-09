# Plan de tests fonctionnels — catalogue agricole

## Périmètre et sécurité

Ces tests concernent la branche `feature/catalogue-produits-agricoles` et le formulaire **Vendre** ainsi que l'affichage des annonces.

**Interdiction d'utiliser les services réels pendant les tests :**
- Ne pas ouvrir le site public GitHub Pages pour soumettre un formulaire.
- Ne pas appeler `https://logofie-douman.onrender.com` avec une méthode POST, PUT, PATCH ou DELETE.
- Ne pas téléverser de photo réelle vers Render ou Supabase.
- Ne pas créer de commande, inscription ou relevé dans la base réelle.
- Ne pas activer d'aperçu Render ou de déploiement.
- Utiliser un navigateur de test isolé, un serveur statique local et des réponses API simulées (mock). Bloquer toute requête réseau non explicitement simulée.
- Utiliser des images fictives créées localement et des coordonnées/identités de test manifestement fictives.

## Préparation de l'environnement isolé

1. Récupérer cette branche, sans fusionner la PR.
2. Servir le dossier du site localement (pas GitHub Pages).
3. Ouvrir un contexte navigateur neuf : stockage local vide, cache vide, service workers désactivés.
4. Intercepter toutes les requêtes réseau. Bloquer par défaut toute destination externe.
5. Simuler les seules routes nécessaires :
   - `GET /api/products` : tableau vide, puis fixture d'annonces approuvées pour vérifier le rendu.
   - `POST /api/product-photos` : réponse fictive contenant un identifiant UUID de test, un jeton fictif et deux URL d'aperçu locales.
   - `POST /api/product-photos/:id/decision` : accepter ou refuser dans le mock, sans persistance.
   - `POST /api/products` : enregistrer uniquement dans la mémoire du mock et retourner un statut `pending`.
6. Ajouter une assertion globale : toute requête non mockée ou toute requête réseau externe fait échouer le test.

**Important :** le formulaire contient actuellement l'URL Render en dur dans `PHOTO_API`. Le mock doit intercepter cette URL avant l'envoi et répondre localement. Ne jamais laisser passer la requête vers Render.

## Cas de test — formulaire « Vendre »

| ID | Scénario | Résultat attendu |
|---|---|---|
| CAT-01 | Ouvrir l'onglet Vendre | Les 7 familles agricoles sont proposées. |
| CAT-02 | Parcourir les unités | Les 10 unités sont proposées : kg, g, litre, pot, botte, sac, panier, caisse, tas, pièce. |
| CAT-03 | Soumettre sans photo | Message demandant une photo ; aucun appel API. |
| CAT-04 | Choisir un fichier non JPEG/PNG/WebP | Fichier refusé ; aucun appel API. |
| CAT-05 | Choisir une image de plus de 5 Mo | Fichier refusé ; aucun appel API. |
| CAT-06 | Photo valide sans consentement | Demande de consentement ; aucun appel API. |
| CAT-07 | Omettre famille, produit, description, quantité, prix, localité, producteur ou téléphone | Validation bloquante ; aucun appel API. |
| CAT-08 | Téléphone trop court | Message de vérification du numéro ; aucun appel API. |
| CAT-09 | Quantité nulle ou négative | Validation bloquante. |
| CAT-10 | Prix nul ou négatif | Validation bloquante. |
| CAT-11 | Quantité décimale positive (ex. 2,5) | Le formulaire accepte la valeur et transmet une quantité numérique décimale au mock. |
| CAT-12 | Produit « Miel », famille « Apiculture et produits de la ruche », unité « pot » | Le libellé transmis est « Apiculture et produits de la ruche — Miel » ; unité « pot » conservée. |
| CAT-13 | Produit fruit, légume ou feuille avec unité adaptée | Famille, nom, quantité, prix et unité sont conservés sans conversion automatique en kg. |
| CAT-14 | Mock de téléversement en erreur | Message d'erreur visible ; pas de création d'annonce. |
| CAT-15 | Mock de téléversement réussi | Comparaison original/retouche visible ; aucune annonce soumise avant décision. |
| CAT-16 | Refuser la retouche | Le mock reçoit uniquement la décision « rejected » ; aucun POST `/api/products`. |
| CAT-17 | Accepter la retouche | Le mock reçoit la décision « accepted », puis une annonce avec `photo_asset_id`, `quantity`, `unit` et `price`. |
| CAT-18 | Double-clic sur le bouton de soumission | Un seul téléversement en cours ; bouton désactivé pendant l'opération. |
| CAT-26 | Double-clic sur l'acceptation de retouche | Une seule décision acceptée et une seule annonce envoyée. |
| CAT-27 | Nouvelle publication pendant une comparaison photo | Le second téléversement est bloqué. |
| CAT-28 | URL d'aperçu invalide après téléversement | Le client demande immédiatement le refus du fichier via le jeton de décision ; aucune image ni annonce n'est créée. Si le refus échoue, l'erreur le signale explicitement. |

## Cas de test — annonces et unités

| ID | Scénario | Résultat attendu |
|---|---|---|
| CAT-19 | API mock retourne une annonce approuvée en kg | Prix et quantité affichés en kg. |
| CAT-20 | API mock retourne une annonce en pot | Prix et quantité affichés par pot, sans suffixe kg. |
| CAT-21 | API mock retourne une annonce en botte, sac, panier, caisse, tas, pièce, litre ou g | L'unité de l'annonce est affichée telle que fournie. |
| CAT-22 | API mock retourne une liste vide | Message « Aucun stock vérifié pour le moment ». |
| CAT-23 | API mock retourne une erreur | Message d'indisponibilité ; pas de faux stock affiché. |
| CAT-24 | Ouvrir Acheter sans stock de démonstration | Mention claire que l'écran est une simulation locale en kg et que les annonces multi-unités ne sont pas commandables. |
| CAT-25 | Vérifier l'état vide Acheter | Il ne laisse pas croire qu'une annonce réelle peut être commandée. |

## Critères de réussite

- Tous les cas CAT-01 à CAT-28 passent dans le navigateur local avec API mockée.
- Aucun appel réseau réel n'est observé.
- Aucune donnée n'est écrite dans Supabase, Render ou le stockage public.
- Le payload du mock conserve exactement la famille préfixée, l'unité choisie et la quantité décimale.
- Le refus de retouche ne déclenche jamais la soumission de l'annonce.
- Une URL d'aperçu invalide déclenche une décision de refus simulée ; le test ne prétend pas vérifier la suppression physique de l'objet dans le stockage.
- Le runner Playwright fait échouer le travail CI en présence d'une exception JavaScript non interceptée.
- Les annonces multi-unités restent consultables mais ne sont pas présentées comme commandables.

## Limites connues à garder visibles

- Ce protocole valide le comportement du navigateur avec des réponses simulées ; il ne prouve pas le fonctionnement de l'API Render ni de Supabase.
- La décision « rejected » est le mécanisme applicatif demandé pour clôturer un téléversement inutilisable. La suppression physique ou l'expiration des objets refusés dépend de la logique serveur et de la politique de rétention du stockage ; elle doit être vérifiée côté API avant une mise en production. Le présent travail ne modifie pas le backend Render ni Supabase.
- Les tests end-to-end réels devront attendre un environnement de test séparé, sans secrets ni données de production et sans coût supplémentaire.
- Le parcours d'achat demeure une démonstration locale en kg ; la commande d'annonces multi-unités n'est pas raccordée.
- Aucun test de production n'est autorisé dans le cadre de ce protocole.


## Tests backend isolés — nettoyage des photos refusées
Le module `market-watch/photo-cleanup.js` vérifie qu'une décision `rejected` supprime les deux chemins Storage de la photo (original et retouchée). Les tests vérifient également qu'une photo acceptée n'est pas supprimée, que des chemins manquants bloquent l'opération et qu'une erreur Storage est remontée pour permettre une nouvelle tentative. Ces tests utilisent un faux adaptateur Storage : ils vérifient le comportement du code mais ne prouvent pas une suppression effective dans le projet Supabase réel.
