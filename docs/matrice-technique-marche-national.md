# Matrice technique nationale — LOGÔFIÉ DOUMAN

> Référence d'analyse en lecture seule. Cette matrice décrit le code et les scripts présents sur la branche `ux/ameliorations-prototype-original`. Elle ne certifie pas le schéma réellement installé dans Supabase.

## Objectif

Étendre le marché existant pour couvrir les échanges **village ↔ ville, ville ↔ ville et village ↔ village**, sur toute la Côte d'Ivoire, pour les produits alimentaires et les marchandises non alimentaires, en réutilisant les tables et routes déjà présentes.

## Légende des trois décisions

- **Déjà disponible** : champ, table ou fonction déjà présent dans les fichiers inspectés.
- **À compléter** : élément existant à préciser, élargir ou rendre cohérent.
- **À créer uniquement si indispensable** : nouvel élément proposé seulement lorsqu'une fonction nationale ne peut pas être assurée proprement par l'existant.

---

## 1. Annonces de marchandises — `product_listings`

La table existe déjà et le serveur l'utilise pour créer et afficher les annonces approuvées.

| Champ / besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Identifiant annonce | `id` | Conserver UUID et références existantes | — |
| Nom du produit / article | `product` | Accepter aliments et biens non alimentaires, sans renommer le champ | — |
| Description | `description` | Garder une description simple et facultative si les règles métier le permettent ; aujourd'hui l'API l'exige | — |
| Nom du vendeur | `producer` | Le champ est nommé « producteur » alors que le marché accueillera aussi des commerçants. Conserver la colonne pour compatibilité et clarifier sa signification côté interface/API | Renommage seulement lors d'une migration future justifiée, non recommandé maintenant |
| Type de vendeur | Non présent sur l'annonce | Distinguer producteur, commerçant, boutique, coopérative ou autre, en cohérence avec l'inscription | Ajouter `seller_type` si l'information ne peut pas être déduite de façon fiable de l'inscription |
| Téléphone vendeur | `phone` | Conserver les règles de confidentialité et ne pas l'afficher publiquement sans décision produit | — |
| Localité vendeur | `locality` | Raccorder à une localité nationale structurée, tout en préservant le texte existant pendant la transition | Référence `location_id` si la table géographique est créée |
| Catégorie principale | Absente | Définir une classification alimentaire / non alimentaire | Table de catégories si le catalogue doit être administrable et extensible sans modifier le code |
| Sous-catégorie | Absente | Prévoir plusieurs niveaux : céréales, légumes, vêtements, fournitures, outils, etc. | `parent_id` dans la table de catégories |
| Photo | `photo_asset_id`, photo privée via `product_photo_assets` | Préserver le consentement explicite distinct de l'aperçu local | Aucun nouveau système photo |
| Quantité | `quantity` | Adapter les unités selon l'article (kg, sac, pièce, carton, litre, régime, etc.) | — |
| Unité | `unit` | Ne pas imposer « kg » à toutes les marchandises | Catalogue d'unités seulement si les valeurs libres deviennent incohérentes |
| Prix | `price` | Clarifier prix unitaire et devise F CFA dans l'interface ; aujourd'hui champ numérique simple | `currency` uniquement si plusieurs devises sont réellement prévues |
| Statut de validation | `status` | Conserver le circuit pending / approved / rejected | — |
| Motif de revue | `review_note` | Conserver | — |
| Date de création | `created_at` | Conserver | — |

**Constat API :** `POST /api/products` exige actuellement produit, description, producteur, téléphone, localité, photo préalablement acceptée, quantité, unité et prix. `GET /api/products` ne renvoie que les annonces approuvées (limite actuelle de 100). Le parcours national devra traiter explicitement les unités et le consentement photo avant tout raccordement réel.

## 2. Inscriptions et rôles — `partner_registrations`

| Champ / besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Identifiant | `id` | Conserver | — |
| Rôle | `role` | Le serveur accepte actuellement `producer`, `buyer`, `transporter`. Prévoir le rôle commerçant/vendeur et les règles de validation correspondantes | Nouvelle table de rôles uniquement si les règles deviennent complexes |
| Nom | `name` | Libellé neutre « nom de la personne ou de l'activité » | — |
| Téléphone | `phone` | Protéger les données personnelles | — |
| Localité | `locality` | Raccorder à la géographie nationale | `location_id` si référentiel géographique créé |
| Activité | `activity` | Préciser l'activité : production, commerce, achat, etc. | — |
| Quantité | `quantity` | Vérifier si ce champ est réellement nécessaire à l'inscription générale ; il est actuellement textuel | — |
| Statut / revue | `status`, `reviewed_at`, `review_note` | Conserver et vérifier les règles communes aux rôles | — |

**Limite :** l'inscription d'un acheteur existe, mais aucune commande ou réservation n'est actuellement gérée par cette table.

## 3. Transport — `transporter_profiles`

| Champ / besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Identité | `id`, `name`, `phone` | Protéger le téléphone | — |
| Véhicule | `vehicle` | Conserver les choix illustrés et permettre « autre » | — |
| Capacité | `capacity` | Uniformiser les unités et accepter différents types de marchandises | — |
| Localité de départ / base | `locality` | Relier au référentiel national | `location_id` si référentiel créé |
| Trajets | `routes` (texte) | Passer progressivement à des localités de départ/arrivée structurées ; le texte actuel ne suffit pas pour une recherche fiable | Table de trajets seulement si un transporteur doit gérer plusieurs routes indépendantes |
| Tarif | `rate` | Préciser unité, devise et conditions de calcul | Champs tarifaires structurés si calcul/commande en ligne devient nécessaire |
| Disponibilité | `availability` | Champ requis par l'API, mais absent du formulaire prototype actuel : l'ajouter au parcours avant raccordement | — |
| Validation | `status`, `reviewed_at`, `review_note` | Conserver | — |

## 4. Photos — `product_photo_assets` et stockage privé

| Champ / besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Lien producteur | `producer_name`, `producer_phone` | Conserver la correspondance avec l'annonce | — |
| Fichiers | `original_photo_path`, `enhanced_photo_path` | Conserver le bucket privé et les URLs temporaires signées | — |
| Consentement serveur | `photo_consent_at` | Maintenir un consentement spécifique à l'envoi/retouche, distinct de l'aperçu local | — |
| Décision producteur | `producer_decision`, `producer_decided_at` | Conserver le contrôle avant publication | — |
| Jeton de décision | `producer_decision_token_hash`, `producer_decision_expires_at` | Ne jamais exposer ni journaliser le jeton en clair | — |
| Suppression / rétention | Pas de politique complète établie dans la matrice | Définir durée de conservation et procédure de suppression avant ouverture nationale | Table de suivi de suppression uniquement si la politique l'exige |

**Règle non négociable :** la case actuelle du prototype autorise seulement l'affichage dans l'aperçu local. Elle ne vaut pas consentement à envoyer une photo au serveur.

## 5. Géographie nationale

Les champs texte `locality` et `routes` existent, mais aucun référentiel hiérarchique national n'a été identifié dans les tables inspectées.

| Champ / niveau | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Localité libre | `locality` dans annonces, inscriptions et transport | Garder temporairement pour compatibilité | — |
| Région | Aucun champ structuré identifié | Définir le référentiel officiel et les règles de sélection | Table `market_locations` si la recherche multi-région doit être fiable |
| Département | Aucun champ structuré identifié | Relier chaque département à sa région | Même table hiérarchique |
| Commune / ville | Aucun champ structuré identifié | Relier chaque commune à son département | Même table hiérarchique |
| Village / quartier | Aucun champ structuré identifié | Permettre les localités rurales et urbaines | Même table hiérarchique |
| Code géographique | Aucun champ identifié | Utiliser un identifiant stable, pas seulement le libellé | Colonne `code` dans `market_locations` |
| Coordonnées | Aucun champ identifié | Ne pas rendre obligatoires les coordonnées GPS pour publier | Colonnes latitude/longitude seulement si une fonction cartographique est approuvée |

**Proposition conditionnelle :** une table unique `market_locations` avec `id`, `name`, `type`, `parent_id` et éventuellement `code` est préférable à quatre tables séparées. Elle ne doit être créée qu'après validation d'une source géographique fiable et d'un plan de migration des valeurs textuelles existantes.

## 6. Catégories nationales et catalogue

Aucune table de catégories de marchandises n'a été identifiée dans les scripts inspectés.

| Besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Nom libre du produit | `product` | Conserver pour les produits rares ou non répertoriés | — |
| Catégorie alimentaire / non alimentaire | Aucune classification persistée identifiée | Définir les grandes familles et leurs sous-familles | — |
| Catégories extensibles | Pas de référentiel identifié | Prévoir une administration du catalogue et des synonymes | Table `market_categories` avec `id`, `name`, `parent_id`, `market_type`, `active` si gestion dynamique confirmée |
| « Autre produit » | Saisie libre déjà possible via `product` | Rendre l'option explicite dans l'interface | — |
| Noms locaux / synonymes | Pas de champ dédié identifié | Prévoir recherche par noms usuels et variantes locales | Table de synonymes seulement si le besoin est confirmé par les tests |

Le catalogue devra couvrir les aliments, les produits transformés et les marchandises du quotidien. Il ne doit pas être limité à une liste fixe inscrite dans le code.

## 7. Commandes et achats

Aucune table de commande ni route API de commande n'a été identifiée.

| Besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Compte / inscription acheteur | `partner_registrations` avec rôle buyer | Conserver | — |
| Consultation des annonces | `GET /api/products` | Ajouter filtres géographiques/catégories lorsque le modèle sera validé | — |
| Demande d'achat / commande | Absente | Définir d'abord le parcours : demande de contact, réservation ou commande ferme | Table `market_orders` uniquement après décision produit |
| Lignes de commande | Absentes | Définir panier multi-articles ou commande simple | Table `market_order_items` seulement si panier multi-articles |
| Suivi de commande | Absent | Définir les états et responsabilités | Champs/table de suivi uniquement avec le flux de commande validé |
| Paiement | Aucun système de paiement établi dans ce périmètre | Ne pas annoncer de paiement intégré | À étudier séparément, sans activation ni dépense à ce stade |

## 8. Relevés et prix — `market_submissions`, `market_prices`

Ces tables sont déjà adaptées à des relevés de prix par produit et localité.

| Champ / besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Produit, marché, localité | `product`, `market_name`, `locality` | Catégorie et localité structurée à terme | Références de catégorie/localité si référentiels créés |
| Prix producteur / marché | `producer_price`, `market_price` | Clarifier unités et date de relevé | — |
| Unité / quantité | `unit`, `quantity` | Garder cohérence entre annonces et relevés | — |
| Date / source | `observed_at`, `source_type`, `source_label` | Conserver la provenance | — |
| Validation | `status`, revue via `review_market_submission` | Conserver le circuit de validation | — |

## 9. Suivi financier — `finance_entries`

La table existe pour des entrées financières et commissions. Elle ne constitue pas un système de paiement ou de portefeuille.

| Champ / besoin | Déjà disponible | À compléter | À créer uniquement si indispensable |
|---|---|---|---|
| Type et libellé | `entry_type`, `label` | Définir les types après validation du modèle économique | — |
| Montant brut | `gross_amount` | Devise et origine de l'opération à clarifier | — |
| Commission | `commission_rate`, `commission_amount` | Ne pas activer de commission avant validation commerciale | — |
| Statut et date | `status`, `transaction_date` | Définir les états réels | — |
| Lien commande / transport | Aucun lien métier identifié | Relier à une transaction réelle uniquement quand commandes et paiements seront conçus | Référence à commande/transport si nécessaire |

---

## 10. Routes API déjà identifiées

- Santé : `GET /api/health`
- Relevés : `POST /api/submissions`, `GET /api/prices`
- Inscriptions : `POST /api/registrations`
- Photos : `POST /api/product-photos`, `POST /api/product-photos/:id/decision`
- Annonces : `GET /api/products`, `POST /api/products`
- Transport : `GET /api/transporters`, `POST /api/transporters`
- Administration : files d'attente, décisions, relevés et résumé financier.

Aucune route de commande, de panier, de réservation ou de paiement n'a été identifiée.

## 11. Écarts de cohérence SQL à traiter avant toute intégration

1. Plusieurs scripts SQL historiques définissent certaines tables de façon divergente, notamment `product_listings` : une version utilise `photo_url` obligatoire, une autre utilise `photo_asset_id` lié à `product_photo_assets`.
2. Le README d'installation ne liste pas tous les scripts nécessaires au système photo. La séquence exacte d'installation doit être réconciliée.
3. Le formulaire prototype transporteur ne présente pas encore le champ `availability`, alors que l'API l'exige.
4. Le prototype est local uniquement : il n'appelle pas l'API et ne crée aucune donnée serveur.
5. Les champs `locality` et `routes` ne suffisent pas à garantir une recherche nationale structurée.

Aucun script SQL ne doit être exécuté pour résoudre ces écarts avant la création et la vérification d'un environnement de test isolé.

## 12. Ordre recommandé — sans changement immédiat de code

1. Valider les catégories nationales et les types de vendeurs.
2. Valider le référentiel géographique officiel (région, département, commune, village/quartier).
3. Décider si l'achat est une demande de contact, une réservation ou une commande ferme.
4. Réconcilier les scripts SQL avec les requêtes réelles de `server.js`.
5. Préparer seulement ensuite les changements minimaux sur une branche isolée.
6. Tester sur téléphone et dans un environnement isolé avant toute décision de déploiement.

## 13. Périmètre de cet audit

- Inspection statique des fichiers du dépôt sur `ux/ameliorations-prototype-original`.
- Aucun accès direct à la base Supabase active.
- Aucun SQL exécuté.
- Aucun appel d'écriture à Supabase.
- Aucun déploiement, fusion, changement de branche principale ou dépense.
- Les tables décrites sont celles déclarées/utilisées dans les fichiers inspectés ; leur présence effective dans la base active reste à vérifier séparément, en lecture seule et avec autorisation appropriée.
