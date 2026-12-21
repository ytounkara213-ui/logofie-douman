# LOGÔFIÉ DOUMAN — architecture de raccordement isolé

**Statut : préparation uniquement — aucun raccordement actif.**  
**Branche :** `integration/isolated-test-architecture`  
**Base de départ :** `ux/producteur-photo-preview-review`  
**Date :** 21 décembre 2026

## 1. Objectif

Préparer un premier raccordement du parcours Producteur, puis des parcours Acheteur et Transporteur, dans un environnement strictement séparé de la production. Le prototype de démonstration reste disponible et ne doit pas envoyer de données tant que les contrôles de cette fiche ne sont pas terminés.

## 2. Constat de l'existant

Le dépôt contient déjà un socle API dans `market-watch/` :
- serveur Node.js / Express ;
- endpoints d'inscription, produits, transporteurs et photos ;
- contrôles de validation côté serveur et limitation de débit ;
- authentification Supabase pour les routes administrateur ;
- stockage photo privé prévu, avec URL signées temporaires ;
- annonces destinées à rester en attente avant validation humaine.

Le README précise toutefois que le prototype du nouvel accueil et les formulaires de démonstration ne sont pas encore raccordés à ce service.

## 3. Architecture cible de test

```text
Prototype mobile (données fictives)
              |
       URL API DE TEST
              |
       API isolée (Node)
              |
     Projet Supabase DE TEST
       |              |
  Base de test    Bucket privé test
       |
  File d'attente de validation
       |
  Compte administrateur de test
```

Chaque composant doit avoir ses propres URL, variables d'environnement, identifiants et données. Aucun secret serveur ne doit être placé dans le navigateur ou dans GitHub.

## 4. Séparation obligatoire

- Créer un projet Supabase de test distinct du projet existant.
- Utiliser une API de test distincte, ou un service de préproduction explicitement isolé.
- Utiliser un bucket privé réservé aux photos fictives de test.
- Utiliser un compte administrateur de test et une liste d'identifiants propre à cet environnement.
- Configurer une origine web de test précise dans CORS.
- Ne jamais copier de données personnelles, photos, commandes ou secrets de production.
- Ne jamais réutiliser l'URL ou la clé service-role du projet Supabase existant.
- Ne pas connecter le prototype à l'API de production par défaut.

## 5. Ordre de raccordement proposé

### Étape A — environnement isolé
Créer et vérifier les ressources de test seulement après confirmation explicite des coûts éventuels. Vérifier que les variables serveur pointent toutes vers le projet de test.

### Étape B — Producteur
Raccorder d'abord une soumission fictive de produit. Le serveur doit valider les champs, stocker la demande en statut `pending`, et ne jamais publier automatiquement l'annonce.

### Étape C — photo
Tester séparément le consentement, l'upload privé, la conservation de l'original, l'accès temporaire à l'aperçu et la suppression en cas d'échec. **Blocage à résoudre avant raccordement :** le prototype autorise seulement l'affichage de la photo dans un aperçu local, alors que l'API actuelle demande un consentement à la retouche et effectue un traitement d'image. Ces consentements ne sont pas équivalents. Aucun upload ni traitement ne doit être activé avant une formulation et un choix distincts, explicites et compréhensibles.

### Étape D — Acheteur
Lire uniquement les annonces fictives ou approuvées dans la base de test. Les annonces en attente ou refusées ne doivent jamais apparaître publiquement.

### Étape E — Transporteur
Soumettre une offre fictive en attente de validation. Ne pas publier les coordonnées du transporteur avant approbation et règles de confidentialité vérifiées.

### Étape F — contrôle avant toute ouverture
Tester les permissions, l'accès anonyme, les limites de débit, les erreurs, les fichiers trop volumineux, les sauvegardes et l'effacement des données de test. Faire une revue de sécurité avant toute décision de mise en service.

## 6. Points techniques à vérifier avant le premier raccordement

1. Vérifier l'ordre et la compatibilité des scripts SQL existants : plusieurs scripts définissent des tables de produits et de transporteurs. Ne pas les exécuter dans une base tant que leur ordre, leurs colonnes et leurs contraintes n'ont pas été réconciliés.
2. Vérifier que les endpoints de test n'utilisent jamais les secrets du projet existant.
3. Remplacer toute URL API codée en dur par une configuration explicite propre à l'environnement, avec une valeur par défaut sans connexion.
4. Vérifier la cohérence entre les champs du prototype et les schémas API : unités, quantité, prix, localité, contact et statut.
5. Séparer le consentement d'affichage local, le consentement d'envoi au serveur et le consentement de retouche photo.
6. Prévoir une méthode de nettoyage des données et photos de test, sans toucher aux données existantes.

## 7. Critères de validation

Le raccordement de test sera considéré prêt uniquement si :
- l'API confirme explicitement qu'elle fonctionne en environnement test ;
- la base et le bucket appartiennent au projet de test ;
- une soumission fictive arrive en attente et reste invisible dans l'espace public ;
- un compte non administrateur ne peut pas accéder aux routes privées ;
- les photos restent privées et leurs URL d'aperçu expirent ;
- aucun appel réseau ne part vers la production ;
- les journaux ne révèlent aucun secret ni numéro réel.

## 8. Hors périmètre de cette préparation

Aucun déploiement, aucune migration SQL, aucune modification de la base existante, aucune connexion du prototype à l'API réelle, aucune fusion vers `main`, aucune modification de production et aucune dépense ne sont autorisés par cette fiche.
