# LOGÔFIÉ DOUMAN — matrice des parcours et préparation du raccordement isolé

**Statut : audit documentaire en lecture seule + préparation.**  
**Branche de travail :** `ux/ameliorations-prototype-original`  
**Aucune API appelée, aucune donnée écrite en base, aucun SQL exécuté, aucun déploiement.**

## 1. Parcours Producteur

| Champ du prototype | API cible | État / décision |
|---|---|---|
| `product` | `product_listings.product` | Correspondance directe. |
| `description` | `product_listings.description` | Obligatoire dans l'API. Simplification possible à étudier : proposer des descriptions guidées, sans supprimer le champ côté serveur. |
| `quantity` | `product_listings.quantity` | Correspondance directe ; unité actuelle implicite : kg. |
| Prix au kg | `product_listings.price` | Correspondance directe ; confirmer l'unité et l'affichage avant raccordement. |
| `locality` | `product_listings.locality` | Correspondance directe. |
| `producerName` | `product_listings.producer` | Correspondance par renommage. |
| `phone` | `product_listings.phone` | Correspondance directe. |
| Photo locale | `product_photo_assets` puis `product_listings.photo_asset_id` | **Bloqué par le consentement** : le prototype autorise seulement l'aperçu local ; l'API exige un consentement distinct à l'envoi et à la retouche, puis une décision du producteur. |

### Simplification à tester, sans changer les règles
- Garder les quatre étapes et les choix illustrés déjà ajoutés.
- Étudier des descriptions guidées par choix simples, mais conserver la possibilité de préciser le produit.
- Ne jamais transformer le consentement d'aperçu local en autorisation d'envoi ou de retouche.
- Ne pas activer l'envoi photo tant que les consentements ne sont pas séparés et expliqués simplement.

## 2. Parcours Acheteur

| Fonction du prototype | API cible | État / décision |
|---|---|---|
| Recherche et filtres | Filtrage local de démonstration | À relier plus tard à la liste d'annonces approuvées. |
| Détail produit | `GET /api/products` | L'API ne retourne que les annonces `approved`. |
| Lecture audio du produit | Lecture locale du texte | À conserver ; ne dépend pas d'une reconnaissance vocale. |
| Commande / réservation | Aucune route identifiée | **Non disponible** : ne pas inventer ni afficher de commande réelle. |
| Mise en relation | Pas de flux acheteur complet dans le prototype | À définir séparément avant tout développement. |

L'API possède une inscription acheteur via `POST /api/registrations`, mais cela ne constitue pas une commande. La future interface devra distinguer clairement inscription, recherche et éventuelle mise en relation.

## 3. Parcours Transporteur

| Champ du prototype | API cible | État / décision |
|---|---|---|
| `vehicle` | `transporter_profiles.vehicle` | Correspondance directe. |
| `capacity` | `transporter_profiles.capacity` | Correspondance directe. |
| `departure` | `transporter_profiles.locality` | Correspondance proposée ; confirmer le sens avec l'utilisateur. |
| `destination` | `transporter_profiles.routes` | Correspondance proposée ; le champ API peut représenter plusieurs trajets. |
| `driverName` | `transporter_profiles.name` | Correspondance directe. |
| `driverPhone` | `transporter_profiles.phone` | Correspondance directe. |
| Aucun champ | `transporter_profiles.availability` | **Manquant** : l'API exige une disponibilité. À définir avec un choix simple avant raccordement. |
| Aucun champ | `transporter_profiles.rate` | Facultatif côté API ; ne pas l'ajouter sans besoin confirmé. |

### Simplification à tester, sans perdre les données utiles
- Conserver les choix illustrés de véhicule.
- Remplacer les consignes longues par une phrase courte par champ et une lecture audio facultative.
- Prévoir une sélection simple pour la disponibilité (à définir), nécessaire au schéma actuel.
- Le bouton de remplissage automatique reste réservé aux données fictives de démonstration.

## 4. Garde-fous techniques avant le premier raccordement

1. Le prototype reste hors ligne et non connecté tant que l'environnement de test n'est pas vérifié.
2. Aucun secret, jeton, URL privée ou clé Supabase ne doit être placé dans le navigateur.
3. Le premier essai futur devra utiliser une API et un projet Supabase de test distincts, avec données fictives uniquement.
4. Les annonces et offres doivent rester en attente de validation ; seules les annonces approuvées peuvent être lues publiquement.
5. L'API photo actuelle traite une image originale et une image retouchée. Le consentement local actuel ne suffit pas.
6. Aucun essai de raccordement ne doit être lancé tant que les coûts éventuels, le projet Supabase de test, le bucket privé et les variables serveur n'ont pas été vérifiés.
7. Ne pas exécuter `test_schema_isolated.sql` : il reste un brouillon non exécuté.
8. Ne pas déployer, fusionner vers `main`, modifier la production ou toucher au projet Supabase existant.

## 5. Ordre de travail retenu

- **Maintenant :** revue de simplicité des écrans et préparation des phrases françaises à valider en Dioula ivoirien.
- **Ensuite :** essai du prototype sur le téléphone et correction des difficultés réellement observées.
- **Puis :** compléter les champs manquants et les décisions produit dans cette matrice.
- **Enfin, seulement après vérifications et autorisations séparées :** concevoir le raccordement isolé, sans activer la production.
