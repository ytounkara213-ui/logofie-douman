# LOGÔFIÉ DOUMAN — Grille de préparation des fournisseurs de paiement

**Statut : préparation documentaire uniquement — aucun fournisseur sélectionné ni paiement activé.**

## Objectif

Préparer une comparaison factuelle de Wave, Orange Money, Moov Money et MTN Mobile Money (MoMo) pour déterminer, le moment venu, si chacun permet un paiement direct au portefeuille du producteur avec une confirmation fiable côté serveur.

Cette grille ne fixe aucun tarif, aucune commission et aucun modèle de rémunération de LOGÔFIÉ DOUMAN.

## Informations à obtenir auprès de chaque fournisseur

Pour chaque opérateur ou prestataire, documenter les éléments suivants à partir de sa documentation officielle et d'une confirmation écrite de son équipe commerciale ou technique :

| Domaine | Question à vérifier | Preuve attendue |
|---|---|---|
| Éligibilité | Un service marchand est-il accessible à une petite plateforme pilote en Côte d’Ivoire ? | Conditions marchandes officielles |
| Paiement direct | Le paiement peut-il être versé directement sur le portefeuille du producteur, sans compte collecteur LOGÔFIÉ DOUMAN ? | Documentation et confirmation écrite |
| Identification du bénéficiaire | Comment le portefeuille du producteur est-il enregistré et vérifié ? | Procédure officielle |
| Initiation | Existe-t-il un parcours officiel de paiement initié par l'acheteur ? | Documentation API ou parcours marchand |
| Confirmation | Le fournisseur envoie-t-il un webhook signé ou offre-t-il une vérification serveur-à-serveur ? | Documentation d'authentification et de vérification |
| Données vérifiables | La réponse confirme-t-elle la référence, le montant, la devise, le bénéficiaire et le statut final ? | Exemple de réponse officielle |
| Protection contre les doublons | Existe-t-il une clé d'idempotence ou une méthode fiable contre les doubles traitements ? | Documentation technique |
| Environnement de test | Un sandbox est-il disponible sans transaction réelle ? | Accès et documentation sandbox |
| États et incidents | Comment sont gérés les délais, échecs, annulations et paiements en attente ? | Documentation des statuts |
| Remboursement et litige | Quelle procédure officielle s'applique et qui en est responsable ? | Conditions et procédure écrites |
| Sécurité | Quelles exigences s'appliquent aux secrets, signatures, adresses IP et journaux ? | Guide de sécurité officiel |
| Support | Quel support marchand/technique est disponible pour le pilote ? | Canal et conditions de support |

## Grille de décision

Pour chaque fournisseur, renseigner chaque ligne avec l'une des valeurs suivantes :

- **Confirmé** : preuve officielle consultée et exigence satisfaite.
- **À confirmer** : information absente ou réponse non officielle.
- **Non pris en charge** : le fournisseur confirme que la capacité n'existe pas.
- **Non applicable** : uniquement si la question ne concerne pas le service proposé.

Ne pas considérer une capacité comme disponible sur la base d'une publicité, d'une capture d'écran, d'un article tiers ou d'une supposition.

## Règles techniques communes avant tout développement

- Le serveur doit créer une référence interne unique pour chaque tentative de paiement.
- Le montant, la devise, le bénéficiaire et la commande attendus doivent être conservés côté serveur avant l'initiation.
- Une notification entrante doit être authentifiée selon le mécanisme officiel du fournisseur.
- Le serveur doit vérifier le statut auprès du fournisseur lorsque cela est possible, puis comparer référence, montant, devise et bénéficiaire.
- Les notifications répétées doivent être traitées de manière idempotente.
- Un retour navigateur, une capture d'écran, un SMS transféré ou une déclaration de l'acheteur ne constitue pas une confirmation de paiement.
- Les secrets fournisseur restent côté serveur ; aucun PIN, OTP ou mot de passe Mobile Money ne doit être demandé ou stocké par LOGÔFIÉ DOUMAN.
- Les états de paiement restent séparés des états de commande.
- En cas d'incertitude, le paiement reste en attente de vérification ; ne jamais afficher « payé » sans preuve fiable.

## Informations financières — volontairement en attente

Les éléments suivants ne seront étudiés et décidés qu'ensemble, après collecte des conditions officielles :

- frais opérateur réellement applicables et personne qui les supporte ;
- éventuels frais fixes, frais d'intégration, minimums ou abonnements fournisseur ;
- modèle de rémunération de LOGÔFIÉ DOUMAN, son payeur, son montant ou taux ;
- modalités de règlement de cette rémunération ;
- conséquences des annulations, remboursements et litiges.

Aucun chiffre ne doit être estimé ou ajouté à l'interface avant d'avoir une source officielle et une décision explicite.

## Étapes de préparation

1. Obtenir les documentations officielles des quatre fournisseurs.
2. Remplir la grille sans extrapoler les informations manquantes.
3. Identifier les fournisseurs qui confirment réellement le paiement direct au producteur et la vérification serveur.
4. Comparer les conditions financières séparément, avec les coûts exprimés en FCFA.
5. Présenter les résultats pour décision commune.
6. Seulement après autorisation explicite, préparer un prototype sandbox isolé, sans toucher à la production.

## Hors périmètre

Cette grille n'autorise ni inscription marchande, ni création de compte, ni demande de clé, ni appel API, ni transaction, ni migration, ni modification Render/Supabase, ni dépense, ni déploiement.

**Conclusion :** aucun fournisseur n'est présumé compatible. La priorité est de vérifier les capacités officielles de paiement direct au producteur et de confirmation côté serveur, tout en laissant toutes les décisions financières en attente.
