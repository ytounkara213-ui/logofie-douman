# Validation documentaire des référentiels nationaux — LOGÔFIÉ DOUMAN

> Décision validée le 22 décembre 2026. Document de référence préparatoire. Cette validation n'autorise aucune modification du code, de la base de données, des scripts SQL ou des déploiements.

## 1. Décisions confirmées

Les deux fondations suivantes sont validées pour la conception nationale de LOGÔFIÉ DOUMAN :

1. **Catalogue national des marchandises** : utiliser la Classification ivoirienne des activités et des produits (CIAP) de l'ANStat comme nomenclature statistique de référence, sans la présenter comme un catalogue marchand prêt à l'emploi. Construire au-dessus une classification commerciale simple, compréhensible et extensible.
2. **Référentiel géographique** : s'appuyer sur les textes et données de la Direction générale de l'administration du territoire (DGAT) pour les circonscriptions administratives, et sur les répertoires des localités du RGPH 2021 publiés par l'ANStat pour les villes, villages, quartiers et campements recensés.

Ces décisions valident les sources et principes de conception. Elles ne valent pas encore validation d'un fichier de données importable, d'une liste exhaustive de catégories ou d'un schéma SQL.

## 2. Catalogue national des marchandises

### 2.1 Référence statistique

L'ANStat publie la CIAP, élaborée en cohérence avec les nomenclatures internationales CITI Rev. 4 et les nomenclatures sous-régionales NAEMA/NOPEMA. La publication décrit les activités et les produits associés. Pour les produits, la nomenclature prévoit un niveau de catégorie détaillée.

Sources officielles :
- ANStat, « Classification ivoirienne des activités et des produits (CIAP) », publication du 16 décembre 2024 : https://www.anstat.ci/normes-statistiques-details/c2d345c03fb92540702d05a47a262d2f470d91116ca8ad9054b8902a71ef98046a7feac44b956aa01f643581ceac582391ecd0827c1b2deb109d5e443c9fee31LFm9Ei1__2Uxd_GIY7g54s-QqmnxkA9UpHbKAupq2a8
- Document de classification des produits : https://www.anstat.ci/assets/normes/files/classification_ivoirienne_des_produits.pdf

### 2.2 Principe de conception retenu

La CIAP sert de **référence de correspondance**, et non de menu utilisateur à recopier intégralement. LOGÔFIÉ DOUMAN doit présenter des catégories commerciales courtes et familières, puis permettre une correspondance avec un code CIAP lorsque le produit peut être identifié sans ambiguïté.

Ne pas attribuer de code CIAP au hasard. Si la correspondance n'est pas certaine, conserver le produit sans code statistique confirmé jusqu'à vérification.

### 2.3 Familles commerciales de départ

La liste suivante est une première structure d'interface, non exhaustive et susceptible d'être enrichie :

- Agriculture et cultures
- Fruits et légumes
- Élevage et animaux
- Pêche et produits aquatiques
- Alimentation transformée
- Vêtements et accessoires
- Maison, meubles et cuisine
- École et fournitures
- Matériaux et construction
- Agriculture, outils et équipements
- Électronique et téléphonie
- Hygiène et entretien
- Autres marchandises

Chaque famille pourra contenir des sous-catégories et des produits. Les noms usuels, synonymes et appellations locales devront faciliter la recherche.

### 2.4 Règles obligatoires du catalogue

- Maintenir une saisie libre du nom du produit.
- Afficher explicitement « Autre produit ».
- Ne jamais bloquer une annonce parce qu'un article n'existe pas encore dans le catalogue.
- Séparer le nom commercial compréhensible par l'utilisateur du code statistique CIAP.
- Prévoir plusieurs unités selon le produit : kilogramme, sac, pièce, carton, litre, régime, etc.
- Prévoir l'enrichissement progressif des synonymes et appellations locales.
- Ne pas supposer que les familles ci-dessus couvrent toutes les marchandises autorisées ou commercialisées.

## 3. Référentiel géographique national

### 3.1 Sources et rôles respectifs

**DGAT — référence administrative.** La loi n° 2014-451 du 5 août 2014 présente les niveaux de l'administration déconcentrée (régions, départements, sous-préfectures, villages), les collectivités territoriales (régions et communes) et les districts autonomes comme entité territoriale particulière. Les niveaux ne doivent donc pas être forcés dans une hiérarchie unique simplifiée où chaque commune serait nécessairement un parent administratif direct du village.

Sources officielles :
- DGAT, organisation et création des circonscriptions administratives : https://dgat.interieur.gouv.ci/creation-de-circonscriptions-administratives/
- DGAT, loi et administration du territoire : https://dgat.interieur.gouv.ci/administration-du-territoire/

**ANStat — répertoire statistique des localités.** Les répertoires RGPH 2021 présentent les localités par région et décrivent les départements, sous-préfectures, communes, villages et campements rattachés. L'ANStat indique explicitement que le répertoire est statistique et peut différer d'autres répertoires administratifs pour certains rattachements et la classification village-campement.

Sources officielles :
- Portail ANStat des répertoires de localités RGPH 2021 : https://rp2021.anstat.ci/repertoires
- Avertissement figurant dans les répertoires régionaux : https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf

### 3.2 Écart documentaire à ne pas masquer

Les pages officielles DGAT consultées ne sont pas synchronisées :
- la page d'accueil affiche 31 régions, 111 départements et 494 sous-préfectures ;
- la page « Création de circonscriptions administratives » affiche 31 régions, 108 départements et 509 sous-préfectures.

En conséquence :
- ne pas inscrire un total de départements ou de sous-préfectures comme valeur définitive dans le modèle ;
- conserver la date, l'organisme, la page ou le texte source et la version de chaque extraction ;
- demander ou identifier le dernier fichier administratif consolidé avant toute constitution du référentiel importable ;
- consigner les écarts entre sources et les faire résoudre par une source administrative compétente, sans choisir arbitrairement un chiffre.

### 3.3 Structure de données conceptuelle

Le modèle doit distinguer le **type d'entité** de ses liens administratifs et statistiques. Il doit pouvoir représenter, sans imposer de rattachement erroné :

- district autonome ;
- région ;
- département ;
- sous-préfecture ;
- commune ;
- village ;
- quartier ;
- campement ;
- ville ou autre localité, selon la terminologie de la source.

Une localité peut nécessiter plusieurs relations documentées (par exemple rattachement statistique au RGPH et rattachement administratif confirmé). Le modèle ne doit pas présumer que tous les types forment une seule chaîne parent-enfant identique.

Pour la recherche utilisateur, l'interface pourra afficher un parcours simplifié, mais les données internes doivent conserver les relations officielles et leur provenance.

### 3.4 Identifiants et actualisation

- Préférer les codes officiels stables lorsqu'ils sont publiés et documentés.
- Ne pas inventer de code administratif.
- À défaut de code confirmé, conserver un identifiant interne distinct du code officiel.
- Garder les libellés alternatifs et variantes orthographiques comme alias de recherche, sans remplacer le nom de référence.
- Conserver la source, la date de référence et la date de vérification.
- Prévoir les changements de noms, créations, suppressions et rattachements comme des évolutions historisées, sans effacer silencieusement les anciennes valeurs.
- Les coordonnées GPS ne doivent pas être obligatoires pour créer une localité ou publier une annonce.

## 4. Conséquences pour la matrice technique existante

La matrice docs/matrice-technique-marche-national.md doit être interprétée avec les précisions suivantes :

1. La catégorie commerciale et le code CIAP sont deux informations distinctes.
2. Le catalogue doit accepter les produits non encore classés.
3. La géographie ne doit pas être modélisée comme une simple chaîne obligatoire District → Région → Département → Sous-préfecture → Commune → Village. Les relations exactes doivent suivre les sources et distinguer administration et statistiques.
4. Les valeurs texte historiques locality et routes doivent rester préservées pendant toute future transition.
5. Une éventuelle table géographique ou table de catégories ne sera proposée qu'après réception, contrôle et rapprochement des sources ; aucune création de table n'est décidée ici.

## 5. Contrôles documentaires restant à effectuer

Avant toute proposition de modification de branche :

- obtenir la version téléchargeable complète de la CIAP et vérifier les rubriques produits pertinentes pour le marché ;
- constituer une première table de correspondance entre familles commerciales et rubriques CIAP, avec statut « confirmé / à vérifier » ;
- obtenir le dernier référentiel administratif consolidé DGAT ou un document officiel équivalent daté ;
- exploiter les répertoires régionaux RGPH 2021 en conservant leur avertissement et leur date de référence ;
- comparer les localités et rattachements RGPH avec le référentiel administratif retenu ;
- définir une règle de traitement des localités absentes, nouvelles ou dont le rattachement est contesté ;
- présenter les résultats pour validation documentaire avant toute modification technique.

## 6. État des opérations et garde-fous

**Validé :**
- principe CIAP comme nomenclature statistique de référence du catalogue ;
- catégories commerciales simples et extensibles ;
- saisie libre et option « Autre produit » ;
- DGAT comme référence administrative ;
- répertoires ANStat RGPH 2021 comme référence statistique des localités, avec réserve explicite.

**À compléter :**
- table de correspondance familles commerciales ↔ CIAP ;
- extraction et vérification des rubriques de produits ;
- référentiel administratif DGAT consolidé et daté ;
- rapprochement des rattachements géographiques.

**Non autorisé / non effectué :**
- aucune modification du code applicatif ;
- aucun changement de schéma ou écriture Supabase ;
- aucun SQL exécuté ;
- aucune migration, aucun déploiement, aucune fusion ;
- aucune dépense ou activation de service payant.

La présente validation est documentaire et conceptuelle uniquement.
