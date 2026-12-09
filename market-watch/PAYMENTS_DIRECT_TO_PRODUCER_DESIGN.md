# LOGÔFIÉ DOUMAN — Conception des paiements directs au producteur

**Statut : conception uniquement — fonctionnalité inactive.**

## Décisions validées
- Le paiement est envoyé directement au producteur ; LOGÔFIÉ DOUMAN ne collecte, ne conserve et ne redistribue pas les fonds.
- Les frais facturés par l'opérateur ou le prestataire sont à la charge de l'acheteur. Ils doivent être annoncés avant la confirmation et ne peuvent être estimés ou inventés par l'application.
- Moyens envisagés pour la Côte d’Ivoire : Wave, Orange Money, Moov Money et MTN Mobile Money (MoMo).
- La rémunération de LOGÔFIÉ DOUMAN doit être étudiée séparément des frais Mobile Money. Aucun taux ni montant n'est fixé à ce stade.

## Parcours cible
1. L'acheteur soumet une commande sur une annonce approuvée. Le stock est réservé selon les règles de commande existantes.
2. Le producteur confirme la disponibilité et le montant final de la commande.
3. L'acheteur choisit un moyen de paiement disponible.
4. L'application affiche le montant de la commande, les frais réellement communiqués par le fournisseur, le total et le bénéficiaire.
5. Le paiement est exécuté dans le parcours officiel de l'opérateur ou de son prestataire. L'application ne demande jamais le PIN, le mot de passe ni un code OTP.
6. La commande n'est marquée « payée » qu'après une confirmation fiable reçue et vérifiée côté serveur.
7. La livraison ou le retrait peut commencer selon les règles métier après confirmation appropriée.

## Rémunération de LOGÔFIÉ DOUMAN — à décider ultérieurement
- La rémunération de la plateforme est distincte des frais de transaction Mobile Money payés par l'acheteur. Ces deux montants doivent être présentés séparément et sans ambiguïté.
- Le principe d'une rémunération est à étudier ensemble après analyse des coûts réels des fournisseurs et de la réalité du marché pilote d'Aniassué.
- Options à comparer avant toute décision :
  1. **Commission sur vente :** pourcentage ou montant convenu, calculé uniquement sur une vente dont le paiement a été fiablement confirmé.
  2. **Frais de service acheteur :** montant clairement annoncé avant que l'acheteur confirme sa commande.
  3. **Abonnement producteur :** contribution périodique, seulement si elle est adaptée et acceptée par les producteurs.
- Aucun taux, montant, périodicité ou mode de recouvrement n'est fixé dans cette note.
- Le paiement direct au producteur ne signifie pas que la plateforme peut automatiquement retenir sa commission. Tout mécanisme de règlement séparé devra être étudié, accepté par les parties et compatible avec les contrats et les règles applicables.
- Pour la première version, aucun prélèvement automatique ni encaissement par LOGÔFIÉ DOUMAN n'est prévu. Une commission calculée ou affichée ne devra jamais être présentée comme encaissée ou payée.
- Avant de retenir un modèle, comparer son impact pour l'acheteur et le producteur, sa simplicité de gestion, sa transparence et les coûts éventuels de recouvrement.

### Pistes de règlement à examiner (sans activation)
- **Règlement séparé par le producteur :** si une commission sur vente est retenue, étudier un règlement périodique volontaire par le producteur, avec un relevé transparent des ventes concernées et des montants calculés. La faisabilité, les modalités et l'acceptation par les producteurs restent à vérifier.
- **Frais de service facturés séparément :** étudier si un frais fixe payé par l'acheteur à la plateforme peut être proposé sans détourner le paiement de la vente au producteur. Le parcours et le prestataire éventuel restent à définir.
- **Abonnement :** étudier une contribution périodique indépendante des commandes, avec information préalable et possibilité de résiliation selon des conditions à définir.
- Ces pistes sont des scénarios d'étude, pas des moyens de paiement disponibles. Aucun paiement, prélèvement, facture ou recouvrement ne doit être déclenché avant décision, vérification de conformité et autorisation explicite.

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
- Suivi de rémunération plateforme, si un modèle est validé plus tard : distinguer au minimum le montant calculé, le montant dû et le montant effectivement réglé. Ne jamais confondre ces états.

## Garde-fous de sécurité et conformité
- Aucun PIN, OTP, mot de passe Mobile Money ou secret opérateur dans le navigateur, les journaux ou le support.
- Les clés fournisseurs, si un jour elles sont autorisées, restent côté serveur dans un stockage de secrets.
- Vérifier les conditions d'intégration, l'éligibilité marchande, les frais, les remboursements et les exigences réglementaires ivoiriennes auprès de chaque fournisseur avant tout branchement.
- Confirmer avec les fournisseurs que le paiement direct vers le portefeuille du producteur est bien pris en charge ; ne pas supposer que toutes les API le permettent.
- Aucun argent de client ne doit transiter par LOGÔFIÉ DOUMAN dans le modèle retenu.
- Toute rémunération de la plateforme devra être annoncée clairement et acceptée avant l'opération concernée ; aucune commission cachée ou ajoutée après coup.

## Périmètre explicitement exclu pour cette étape
- Aucun appel à une API de paiement et aucune transaction réelle.
- Aucune clé, aucun compte marchand, aucune inscription fournisseur et aucune dépense.
- Aucune migration SQL, modification de données, modification Render ou Supabase, ni déploiement.
- Aucun bouton actif qui ferait croire qu'un paiement est possible.
- Aucun changement de production.
- Aucun taux de commission, tarif de service ou abonnement n'est fixé ou facturé.

## Conditions préalables à une future implémentation
1. Obtenir et vérifier les documentations officielles et les conditions marchandes des quatre fournisseurs.
2. Confirmer le modèle de paiement direct au producteur et la méthode de confirmation serveur.
3. Comparer les modèles de rémunération de la plateforme et décider ensemble du modèle, du taux ou montant, du payeur et du mode de règlement.
4. Valider le traitement des frais à la charge de l'acheteur, les remboursements et les litiges.
5. Faire approuver séparément toute dépense, création de compte, activation, migration ou modification de production.
6. Concevoir et tester en environnement local/sandbox uniquement après autorisation explicite.

**Conclusion :** cette note décrit la cible technique et les sujets à arbitrer ; elle n'active aucun paiement, ne fixe aucune rémunération et ne constitue pas une preuve de compatibilité ou d'accord commercial des opérateurs.
