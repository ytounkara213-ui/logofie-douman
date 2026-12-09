# LOGÔFIÉ DOUMAN — Conception des paiements directs au producteur

**Statut : conception uniquement — fonctionnalité inactive.**

## Décisions validées
- Le paiement est envoyé directement au producteur ; LOGÔFIÉ DOUMAN ne collecte, ne conserve et ne redistribue pas les fonds.
- Les frais facturés par l'opérateur ou le prestataire sont à la charge de l'acheteur. Ils doivent être annoncés avant la confirmation et ne peuvent être estimés ou inventés par l'application.
- Moyens envisagés pour la Côte d’Ivoire : Wave, Orange Money, Moov Money et MTN Mobile Money (MoMo).

## Parcours cible
1. L'acheteur soumet une commande sur une annonce approuvée. Le stock est réservé selon les règles de commande existantes.
2. Le producteur confirme la disponibilité et le montant final de la commande.
3. L'acheteur choisit un moyen de paiement disponible.
4. L'application affiche le montant de la commande, les frais réellement communiqués par le fournisseur, le total et le bénéficiaire.
5. Le paiement est exécuté dans le parcours officiel de l'opérateur ou de son prestataire. L'application ne demande jamais le PIN, le mot de passe ni un code OTP.
6. La commande n'est marquée « payée » qu'après une confirmation fiable reçue et vérifiée côté serveur.
7. La livraison ou le retrait peut commencer selon les règles métier après confirmation appropriée.

## Architecture recommandée
- Créer un module serveur indépendant des commandes, avec un adaptateur par fournisseur : Wave, Orange Money, Moov Money et MTN MoMo.
- Conserver le bénéficiaire comme le producteur, jamais un compte collecteur de la plateforme.
- Séparer strictement l'état de commande de l'état de paiement.
- Prévoir une référence de paiement unique, l'idempotence, la vérification du montant/devise/bénéficiaire, un journal d'audit et le traitement des notifications fournisseur authentifiées.
- Ne jamais considérer une capture d'écran, un SMS transféré ou une déclaration de l'acheteur comme preuve suffisante.
- Si aucune API ou confirmation officielle n'est disponible, ne pas afficher « payé » automatiquement ; garder le paiement en attente de vérification selon une procédure approuvée.
- Les frais doivent provenir des conditions ou du calcul du fournisseur. L'application les présente à l'acheteur avant son accord ; aucune majoration cachée.

## États à étudier
- Paiement : `not_started`, `pending`, `confirmed`, `failed`, `cancelled`.
- Un remboursement ne sera ajouté que lorsqu'un fournisseur et une procédure réelle le permettent ; ne pas simuler un remboursement.
- Commande : conserver les statuts de commande existants, sans les confondre avec les états de paiement.

## Garde-fous de sécurité et conformité
- Aucun PIN, OTP, mot de passe Mobile Money ou secret opérateur dans le navigateur, les journaux ou le support.
- Les clés fournisseurs, si un jour elles sont autorisées, restent côté serveur dans un stockage de secrets.
- Vérifier les conditions d'intégration, l'éligibilité marchande, les frais, les remboursements et les exigences réglementaires ivoiriennes auprès de chaque fournisseur avant tout branchement.
- Confirmer avec les fournisseurs que le paiement direct vers le portefeuille du producteur est bien pris en charge ; ne pas supposer que toutes les API le permettent.
- Aucun argent de client ne doit transiter par LOGÔFIÉ DOUMAN dans le modèle retenu.

## Périmètre explicitement exclu pour cette étape
- Aucun appel à une API de paiement et aucune transaction réelle.
- Aucune clé, aucun compte marchand, aucune inscription fournisseur et aucune dépense.
- Aucune migration SQL, modification de données, modification Render ou Supabase, ni déploiement.
- Aucun bouton actif qui ferait croire qu'un paiement est possible.
- Aucun changement de production.

## Conditions préalables à une future implémentation
1. Obtenir et vérifier les documentations officielles et les conditions marchandes des quatre fournisseurs.
2. Confirmer le modèle de paiement direct au producteur et la méthode de confirmation serveur.
3. Valider le traitement des frais à la charge de l'acheteur, les remboursements et les litiges.
4. Faire approuver séparément toute dépense, création de compte, activation, migration ou modification de production.
5. Concevoir et tester en environnement local/sandbox uniquement après autorisation explicite.

**Conclusion :** cette note décrit la cible technique ; elle n'active aucun paiement et ne constitue pas une preuve de compatibilité ou d'accord commercial des opérateurs.
