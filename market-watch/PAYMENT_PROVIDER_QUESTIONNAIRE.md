# LOGÔFIÉ DOUMAN — Questionnaire fournisseur Mobile Money

**Usage :** modèle de demande d'informations à personnaliser et envoyer uniquement après décision explicite de l'équipe projet.
**Statut :** document de préparation ; aucun message envoyé et aucun fournisseur contacté.

## Objet de la demande

Nous préparons un projet pilote de mise en relation agricole à Aniassué, en Côte d’Ivoire. Le parcours envisagé permet à un acheteur de payer une commande directement au producteur, sur le portefeuille Mobile Money de celui-ci. La plateforme ne souhaite pas collecter ni conserver les fonds de vente.

Nous souhaitons vérifier vos capacités techniques, vos conditions d'éligibilité et votre grille tarifaire officielle avant de retenir une solution.

## Questions à adresser au fournisseur

### A. Éligibilité et modèle marchand
1. Une plateforme de mise en relation agricole en phase pilote à Aniassué peut-elle être acceptée comme partenaire marchand, agrégateur ou intégrateur ?
2. Quels statuts juridiques, documents d'entreprise, pièces d'identité, justificatifs et volumes minimums sont exigés ?
3. Un producteur individuel peut-il recevoir le paiement d'une commande sur son portefeuille personnel, ou doit-il ouvrir un compte marchand ?

### B. Circuit réel des fonds
4. Est-il possible que l'acheteur paie et que le montant soit crédité directement au portefeuille du producteur, sans transiter par le compte ou portefeuille de la plateforme ?
5. Si ce circuit n'est pas possible, quel est le circuit exact des fonds, qui détient les fonds à chaque étape et quelles obligations contractuelles s'appliquent ?
6. Le bénéficiaire peut-il être choisi et vérifié commande par commande ? Comment éviter une erreur de numéro ou de bénéficiaire ?

### C. API, sécurité et confirmation
7. Disposez-vous d'une API officielle utilisable en Côte d'Ivoire pour initier le paiement et/ou le versement au producteur ? Merci de préciser les produits exacts disponibles.
8. Existe-t-il un environnement sandbox sans argent réel ? Est-il gratuit et quelles sont ses limites ?
9. Comment le serveur reçoit-il une confirmation fiable : webhook signé, API de consultation ou autre mécanisme ?
10. La confirmation expose-t-elle une référence unique, le montant, la devise, le bénéficiaire et le statut final ? Comment authentifier les notifications et prévenir les doublons ?
11. Quelles sont les règles de délai, expiration, paiement en attente, échec, annulation, remboursement et contestation ?

### D. Tarifs et règlement
12. Merci de fournir la grille tarifaire marchande officielle applicable en Côte d'Ivoire, en FCFA, en précisant séparément :
   - frais d'ouverture, d'installation et d'intégration ;
   - frais fixes mensuels, minimums de facturation ou abonnements ;
   - frais par paiement entrant et éventuel pourcentage ;
   - frais de transfert ou de versement au portefeuille du producteur ;
   - frais de retrait éventuels pour le producteur ;
   - frais d'annulation et de remboursement ;
   - taxes, plafonds, délais de règlement et éventuelles conditions de volume.
13. Pour chaque frais, qui le supporte contractuellement : acheteur, producteur ou marchand ? Existe-t-il une option où les frais de paiement sont facturés à l'acheteur et affichés avant son accord ?
14. Les tarifs sont-ils négociables pour un pilote de faible volume ? Quelle est la durée de validité de l'offre écrite ?

### E. Assistance et mise en œuvre
15. Quel service accompagne les petits marchands et les projets pilotes ? Quels sont les délais habituels d'étude et d'assistance technique ?
16. Pouvez-vous transmettre la documentation API, les conditions marchandes, le guide de sécurité et un exemple de notification de paiement anonymisé ?

## Réponse attendue

Merci de répondre par écrit, de joindre les documents officiels à jour et de distinguer clairement les fonctionnalités disponibles en Côte d'Ivoire de celles disponibles dans d'autres pays.

Nous ne souhaitons effectuer aucune transaction réelle pendant cette phase d'étude. Toute démonstration ou test devra se dérouler dans un environnement sandbox sans frais, après validation préalable.

## Fiche de synthèse à remplir à réception

| Élément | Réponse du fournisseur | Preuve / document |
|---|---|---|
| Éligibilité du pilote | À compléter | À joindre |
| Statut juridique requis | À compléter | À joindre |
| Paiement direct au producteur | À confirmer | À joindre |
| Compte marchand producteur requis | À confirmer | À joindre |
| API disponible en Côte d'Ivoire | À confirmer | À joindre |
| Sandbox gratuit | À confirmer | À joindre |
| Webhook signé / vérification serveur | À confirmer | À joindre |
| Frais fixes en FCFA | À compléter | À joindre |
| Frais par transaction | À compléter | À joindre |
| Frais de versement/retrait | À compléter | À joindre |
| Délais et remboursements | À compléter | À joindre |
| Contact technique / commercial | À compléter | À joindre |

## Règles de décision interne

- Ne pas choisir un fournisseur sur la seule base d'un tarif public ou d'une publicité.
- Ne pas assimiler paiement marchand, transfert Payout et paiement direct au producteur : demander le circuit exact des fonds.
- Ne retenir un coût qu'avec une grille officielle écrite, datée et applicable à la Côte d'Ivoire.
- Ne pas calculer la rémunération de LOGÔFIÉ DOUMAN à partir des frais de l'opérateur ; ce sont deux sujets distincts.
- Toute décision de contact, d'inscription, de compte marchand, de test, d'activation ou de dépense exige une autorisation distincte.

**Protection du budget :** ce questionnaire ne déclenche aucun contact. Aucun fournisseur n'a été sollicité, aucun compte n'a été ouvert et aucune dépense n'a été engagée.