# LOGÔFIÉ DOUMAN — Comparaison officielle des fournisseurs Mobile Money

**Périmètre :** Côte d’Ivoire, pilote d’Aniassué.
**État de recherche :** consultation documentaire publique, 9 décembre 2026.
**Statut :** étude préliminaire ; aucune inscription, demande commerciale, activation, transaction ou dépense.

## Décision de référence à respecter

Le modèle envisagé reste le paiement de la vente directement au producteur. LOGÔFIÉ DOUMAN ne doit pas recevoir, conserver ou redistribuer l'argent de la vente. Les frais Mobile Money sont à la charge de l'acheteur selon les conditions confirmées par le fournisseur. La rémunération de LOGÔFIÉ DOUMAN est distincte et reste en attente d'une décision commune.

**Règle de lecture :** une API de paiement marchand qui encaisse sur le portefeuille d'une entreprise ne prouve pas, à elle seule, le paiement direct au portefeuille personnel du producteur.

## Synthèse comparative

| Fournisseur | Capacités officielles repérées | Conditions marchandes publiques | Frais marchands en ligne | Paiement direct au producteur |
|---|---|---|---|---|
| Wave | Checkout API, Payout API, webhooks et API Agrégateurs | Compte Wave Business ; API Agrégateurs réservée à certains partenaires sélectionnés | Aucun tarif universel Checkout confirmé. Des structures d'agrégateurs existent mais ne garantissent pas leur attribution au pilote | **À confirmer** : accès agrégateur restreint ; le versement direct au producteur sans passage par un wallet marchand n'est pas démontré |
| Orange Money | API de paiements marchands, dépôts/retraits et paiements en masse ; Web Payment disponible en Côte d'Ivoire | Souscription, dossier de conformité et compte marchand ; IP fixe recommandée pour les API | Non publié dans la FAQ consultée ; demander le tarif à Orange CI | **À confirmer** : paiements marchands et paiements en masse documentés, mais pas le flux exact acheteur vers wallet individuel du producteur |
| Moov Money | Paiement marchand Green Pay et réseau d'accepteurs ; tarifs grand public publiés | Paiement marchand via réseau d'accepteurs et partenariat Green Pay ; conditions API plateforme non trouvées | Non trouvé pour une API plateforme. Green Pay annonce 0 FCFA pour l'abonné, ce qui n'est pas un tarif d'intégration marchand | **À confirmer** : réseau d'accepteurs confirmé, mais API plateforme et crédit direct au wallet producteur non démontrés |
| MTN MoMo | MoMoPay QR, Cash Collect, API MoMo et Bulk Payment ; documentation générale Request to Pay et Transfer | Souscription d'accepteur, fiche signée, registre de commerce et pièces du gérant/personne habilitée | Aucun tarif marchand API public confirmé | **À confirmer** : capacités de collecte et transfert existent dans l'écosystème API, mais l'éligibilité locale et le flux direct doivent être confirmés |

## 1. Wave

**Éléments confirmés :**
- L'API Checkout crée une session de paiement en XOF et renvoie des statuts, une référence et un identifiant de transaction.
- Les webhooks peuvent être authentifiés par signature HMAC-SHA256 ; les événements répétés doivent être traités de façon idempotente.
- L'API Payout envoie de l'argent depuis un compte Wave Business vers un numéro mobile ; elle renvoie un statut et un champ de frais.
- L'API Agrégateurs crée des identités marchandes utilisables avec Checkout et Payout, mais son accès est limité à certains partenaires sélectionnés.

**Tarification :** la documentation agrégateur expose des structures nommées 1,00 % et 1,50 %. Elles sont attribuées par Wave après examen du dossier et ne constituent pas un tarif garanti pour LOGÔFIÉ DOUMAN. Le tarif Checkout applicable au pilote n'est pas confirmé. Ne pas confondre les frais Checkout, Payout et les tarifs de l'application Wave Business.

**Question décisive :** Wave peut-il admettre une plateforme agricole ivoirienne comme agrégateur et créditer chaque vente directement au wallet du producteur, sans passage par le portefeuille de LOGÔFIÉ DOUMAN ?

Sources officielles :
- https://docs.wave.com/business
- https://docs.wave.com/checkout
- https://docs.wave.com/payout/
- https://docs.wave.com/webhook
- https://docs.wave.com/aggregated-merchants
- https://www.wave.com/fr/business/

## 2. Orange Money

**Éléments confirmés :**
- Orange CI annonce des API de dépôts, retraits, paiements en masse et paiements marchands.
- Le dossier est soumis à la conformité ; après validation, Orange met en place le compte marchand et accompagne l'activation.
- Une adresse IP fixe figure dans les prérequis publiés ; une base de données est recommandée.
- Orange Web Payment est annoncé disponible en Côte d'Ivoire pour les marchands éligibles.
- La FAQ indique que le marchand doit avoir le statut Orange Money marchand et satisfaire aux exigences KYA.

**Tarification :** les frais Web Payment ne sont pas publiés dans la FAQ consultée ; Orange demande de contacter l'opérateur local.

**Question décisive :** le paiement marchand peut-il désigner le portefeuille individuel du producteur comme bénéficiaire final ? Les paiements en masse sont-ils des décaissements depuis le compte marchand, ou un autre modèle direct est-il proposé ?

Sources officielles :
- https://business.orange.ci/fr/orange-money/api-orange-money.html
- https://business.orange.ci/fr/orange-money-web-payment.html
- https://developer.orange.com/apis/om-webpay/
- https://developer.orange.com/apis/om-webpay/faq

## 3. Moov Money

**Éléments confirmés :**
- Green Pay permet aux abonnés Moov Money de régler des achats auprès d'un réseau d'accepteurs.
- La page Green Pay indique 0 FCFA de frais d'utilisation pour l'abonné.
- La page officielle des tarifs affiche le transfert entre abonnés du même réseau à 0 FCFA et le retrait à 1 %.
- Ces tarifs concernent les services grand public ; ils ne sont pas une grille de frais d'intégration API ou de contrat marchand.
- Les conditions générales 2025 prévoient des modalités tarifaires marchandes pouvant être à l'acte ou par abonnement selon l'offre.

**Question décisive :** Moov propose-t-il une API ou une interface partenaire pour une plateforme agricole, avec crédit direct du wallet du producteur ? Quels frais s'appliquent au marchand et à l'acheteur ?

Sources officielles :
- https://www.moov-africa.ci/moov-money/paiement-marchand-green-pay/
- https://www.moov-africa.ci/moov-money/tarifs-moov-money/
- https://www.moov-africa.ci/wp-content/uploads/2025/12/IS.26.MMCI_.-02-25-Conditions-Generales-dUtilisation-MOOV-MONEY-1.pdf

## 4. MTN Mobile Money (MoMo)

**Éléments confirmés :**
- MTN CI présente une offre d'acceptation des paiements marchands.
- La page Business mentionne MoMoPay (collecte par QR), Cash Collect, Bulk Payment et API MoMo.
- Pour devenir accepteur, MTN demande une fiche de souscription signée, un registre de commerce et les pièces du gérant et de la personne habilitée.
- MTN annonce la création du compte et la formation en moins de quatre jours après réception d'un dossier complet.
- La documentation MoMo générale décrit Request to Pay et Transfer, mais ne prouve pas que chaque produit est disponible en Côte d'Ivoire ni que le transfert constitue un règlement direct d'une commande au producteur.

**Tarification :** aucun tarif marchand API précis n'a été trouvé dans les pages publiques consultées.

**Question décisive :** quels produits API sont ouverts en Côte d'Ivoire, quels sont les frais marchands, et le paiement d'une commande peut-il être crédité directement au wallet du producteur sans compte collecteur LOGÔFIÉ DOUMAN ?

Sources officielles :
- https://www.mtn.ci/momo/business/
- https://www.mtn.ci/momo/marchands-momo/
- https://momoapi.mtn.com/

## Comparaison des frais : limites des données publiques

Aucun coût complet comparable par commande ne peut être annoncé aujourd'hui :
- **Wave :** structures d'agrégateur à 1,00 % et 1,50 % documentées comme options attribuées après examen ; tarif Checkout du pilote inconnu.
- **Orange Money :** tarif Web Payment à demander à Orange CI.
- **Moov Money :** 0 FCFA annoncé pour l'abonné Green Pay ; frais contractuels marchand/API inconnus.
- **MTN MoMo :** frais contractuels marchand/API inconnus.

Pour comparer en FCFA, demander à chaque fournisseur : frais de mise en service et d'intégration ; frais fixes ou minimums ; frais par transaction et pourcentage ; partie qui supporte chaque frais ; éventuels frais de retrait du producteur ; taxes, plafonds, délais de règlement ; frais de remboursement ; coûts éventuels du sandbox.

Ne pas utiliser les frais de transfert entre particuliers ou de retrait comme substitut aux tarifs marchands.

## Questions identiques à poser aux quatre fournisseurs

1. Une plateforme agricole en phase pilote à Aniassué peut-elle être acceptée comme partenaire marchand ou agrégateur ?
2. L'acheteur peut-il payer une commande de façon que le montant soit crédité directement au portefeuille Mobile Money du producteur ?
3. Le compte de LOGÔFIÉ DOUMAN reçoit-il ou contrôle-t-il les fonds à un quelconque moment ?
4. Le producteur doit-il avoir un compte marchand ou un portefeuille personnel identifié suffit-il ?
5. Existe-t-il un webhook signé et/ou une API de consultation de statut ?
6. La confirmation permet-elle de vérifier référence, montant, devise, bénéficiaire et statut final ?
7. Quels sont les frais exacts en FCFA par opération, pour le paiement acheteur et tout versement au producteur ?
8. Quels justificatifs d'entreprise et de représentant légal sont requis ?
9. Un sandbox est-il disponible sans transaction réelle ni frais ?
10. Quelles règles s'appliquent aux remboursements, annulations, contestations et demandes de support ?

## Conclusion provisoire — aucun classement définitif

- **Wave** possède la documentation API la plus détaillée parmi les sources consultées ; l'accès agrégateur est restreint et le flux direct au producteur reste à valider.
- **Orange Money** présente une offre locale structurée pour les marchands et intégrateurs ; frais et bénéficiaire final restent à confirmer.
- **Moov Money** confirme un réseau de paiement marchand Green Pay et des tarifs grand public ; API plateforme et paiement direct restent à documenter.
- **MTN MoMo** présente plusieurs produits Business et une documentation API générale ; disponibilité locale, frais et paiement direct restent à confirmer.

Le choix devra privilégier : paiement direct confirmé au producteur, preuve serveur fiable, coût total transparent en FCFA, simplicité pour les petits producteurs, qualité du support et compatibilité avec le pilote.

## Protection du budget et périmètre

Cette comparaison est documentaire uniquement. Elle n'autorise ni prise de contact commerciale, ni inscription, ni compte marchand, ni demande de clés API, ni test réel, ni migration, ni modification Supabase/Render, ni déploiement, ni dépense.

**Aucune dépense n'a été engagée dans le cadre de cette étude.** Les décisions financières de LOGÔFIÉ DOUMAN (commission, frais de service, abonnement et mode de règlement) restent en attente d'une étude commune.