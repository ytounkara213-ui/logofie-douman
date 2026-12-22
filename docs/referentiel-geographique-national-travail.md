# Tableau de travail 2 — Référentiel géographique national

> LOGÔFIÉ DOUMAN — version de travail documentaire du 22 décembre 2026. Aucun référentiel n'est importé. Les données RGPH et les données administratives sont conservées comme deux sources distinctes tant que leurs rattachements n'ont pas été rapprochés.

## 1. Sources et dates de référence

| Source | Contenu | Date de référence / publication | Usage dans le projet | Réserve |
|---|---|---|---|---|
| DGAT, page « Création de circonscriptions administratives » | Circonscriptions administratives, niveaux et textes de création | Page consultée le 22/12/2026 ; la page présente les chiffres 31 régions, 108 départements, 509 sous-préfectures (475 ouvertes), 8 576 villages, 201 communes, 2 districts autonomes | Référence administrative et juridique ; les créations/modifications doivent être contrôlées par décret/arrêté | La page d'accueil DGAT consultée affiche un autre décompte : 31 régions, 111 départements et 494 sous-préfectures. Écart non résolu |
| DGAT, page d'accueil | État actuel du découpage affiché | Consultée le 22/12/2026 | Signal d'actualisation à examiner | Ne pas fusionner automatiquement avec les chiffres de l'autre page DGAT |
| ANStat, répertoires des localités RGPH 2021 | Répertoires par région/district avec départements, sous-préfectures, communes, villages, campements, population et ménages | Cartographie censitaire actualisée en 2019 ; dénombrement du 1er au 30/11/2021 ; répertoires publiés après le RGPH 2021 | Référence statistique des localités et de leurs rattachements dans le cadre RGPH | L'ANStat avertit que le classement/rattachement peut différer d'autres répertoires administratifs |
| ANStat, portail des répertoires | Index des répertoires régionaux | Consulté le 22/12/2026 ; 33 répertoires annoncés | Inventaire des fichiers régionaux à collecter | Télécharger et contrôler chacun des 33 documents avant consolidation |

### Chiffres à conserver avec leur source, jamais comme vérité fusionnée

- DGAT — page « Création de circonscriptions administratives » : 31 régions ; 108 départements ; 509 sous-préfectures, dont 475 ouvertes ; 8 576 villages ; 201 communes ; 2 districts autonomes.
- DGAT — page d'accueil : 31 régions ; 111 départements ; 494 sous-préfectures ; 2 districts autonomes.
- ANStat RGPH 2021 : 33 sous-répertoires (régions et districts autonomes), 8 747 localités (dont 69 quartiers-villages) et 77 702 campements inventoriés.

**Décision qualité :** ne pas choisir un total arbitrairement. Pour chaque ligne importable, enregistrer source, version/date et type de rattachement. Faire confirmer les écarts auprès de la DGAT avant de déclarer le référentiel administratif à jour.

## 2. Inventaire source des 33 territoires ANStat — contrôle du libellé et du district

Le portail ANStat RGPH 2021 annonce **33 répertoires disponibles sur 33 territoires**. L'inventaire ci-dessous reprend les libellés affichés par le portail et son district de rattachement. Il s'agit d'un inventaire des 33 entrées, pas encore de l'extraction du contenu des 33 PDF.

| N° | Libellé exact affiché par le portail | Type d'entrée | District affiché | PDF téléchargé et contrôlé ? | État |
|---:|---|---|---|---|---|
| 1 | Agnéby-Tiassa | Région | District des Lagunes | Non | Index confirmé ; PDF à collecter |
| 2 | Bafing | Région | District du Woroba | Non | Index confirmé ; PDF à collecter |
| 3 | Bagoué | Région | District des Savanes | Non | Index confirmé ; PDF à collecter |
| 4 | Bélier | Région | District des Lacs | Non | Index confirmé ; PDF à collecter |
| 5 | Béré | Région | District du Woroba | Non | Index confirmé ; PDF à collecter |
| 6 | Bounkani | Région | District du Zanzan | Non | Index confirmé ; PDF à collecter |
| 7 | Cavally | Région | District des Montagnes | Non | Index confirmé ; PDF à collecter |
| 8 | District autonome d'Abidjan | District autonome | District autonome | Non | Index confirmé ; PDF à collecter |
| 9 | Folon | Région | District du Denguélé | Non | Index confirmé ; PDF à collecter |
| 10 | Gbêkê | Région | District de la Vallée du Bandama | Non | Index confirmé ; PDF à collecter |
| 11 | Gbôklé | Région | District du Bas-Sassandra | Non | Index confirmé ; PDF à collecter |
| 12 | Gôh | Région | District du Gôh-Djiboua | Non | Index confirmé ; PDF à collecter |
| 13 | Gontougo | Région | District du Zanzan | Non | Index confirmé ; PDF à collecter |
| 14 | Grands-Ponts | Région | District des Lagunes | Non | Index confirmé ; PDF à collecter |
| 15 | Guémon | Région | District des Montagnes | Non | Index confirmé ; PDF à collecter |
| 16 | Hambol | Région | District de la Vallée du Bandama | Non | Index confirmé ; PDF à collecter |
| 17 | Haut-Sassandra | Région | District du Sassandra-Marahoué | Non | Index confirmé ; PDF à collecter |
| 18 | Iffou | Région | District des Lacs | Non | Index confirmé ; PDF à collecter |
| 19 | Indénié-Djuablin | Région | District de la Comoé | Non | Index confirmé ; PDF à collecter |
| 20 | Kabadougou | Région | District du Denguélé | Non | Index confirmé ; PDF à collecter |
| 21 | La Mé | Région | District des Lagunes | Non | Index confirmé ; PDF à collecter |
| 22 | Lôh-Djiboua | Région | District du Gôh-Djiboua | Non | Index confirmé ; PDF à collecter |
| 23 | Marahoué | Région | District du Sassandra-Marahoué | Non | Index confirmé ; PDF à collecter |
| 24 | Moronou | Région | District des Lacs | Non | Index confirmé ; PDF à collecter |
| 25 | N'Zi | Région | District des Lacs | Non | Index confirmé ; PDF à collecter |
| 26 | Nawa | Région | District du Bas-Sassandra | Non | Index confirmé ; PDF à collecter |
| 27 | Poro | Région | District des Savanes | Non | Index confirmé ; PDF à collecter |
| 28 | San-Pédro | Région | District du Bas-Sassandra | Non | Index confirmé ; PDF à collecter |
| 29 | Sud-Comoé | Région | District de la Comoé | Non | Index confirmé ; PDF à collecter |
| 30 | Tchologo | Région | District des Savanes | Non | Index confirmé ; PDF à collecter |
| 31 | Tonkpi | Région | District des Montagnes | Non | Index confirmé ; PDF à collecter |
| 32 | Worodougou | Région | District du Woroba | Non | Index confirmé ; PDF à collecter |
| 33 | District autonome de Yamoussoukro | District autonome | District autonome | Non | Index confirmé ; PDF à collecter |

### Contrôle des doublons et corrections de l'ancien index

- Le portail présente **31 régions + 2 districts autonomes**, soit 33 entrées.
- L'ancien index de travail comportait une entrée « Yamoussoukro » dans la liste des régions en plus du district autonome de Yamoussoukro : cette ambiguïté est corrigée ici. Dans cet inventaire, Yamoussoukro est repris comme **district autonome**, selon le libellé du portail.
- L'ancien index avait inscrit « Zanzan » comme région et omis « Gbôklé » et « Gontougo ». Le portail affiche **Bounkani** et **Gontougo** comme régions rattachées au district du Zanzan ; « Zanzan » n'est donc pas conservé comme une 32e région.
- Les 33 libellés du portail sont distincts dans cet index après normalisation légère des espaces et accents. Ce contrôle d'unicité des libellés ne prouve pas l'absence de doublons dans les 8 747 localités et 77 702 campements.
- Les 33 PDF ne sont pas encore téléchargés ni comparés ligne par ligne. Les départements, sous-préfectures, communes, villages, quartiers-villages et campements restent à extraire des documents individuels.

**Source de l'inventaire :** portail ANStat, « Répertoire des localités », consulté le 22/12/2026 : https://rp2021.anstat.ci/repertoires. Le portail affiche les 33 noms, chefs-lieux et districts de rattachement. La préface du répertoire RGPH 2021 confirme le périmètre de 33 sous-répertoires, 8 747 localités et 77 702 campements.

## 3. Tableau maître des entités géographiques — structure de collecte

Une ligne représente une entité géographique. Les relations ne doivent pas être forcées dans une chaîne parent-enfant unique : les rattachements administratifs et statistiques doivent pouvoir être conservés séparément.

| Champ | Description | Exemple de valeur | Règle de validation |
|---|---|---|---|
| entity_id | Identifiant interne de travail | GEO-000001 | Unique ; ne pas le présenter comme code officiel |
| official_code | Code officiel s'il existe dans la source | À extraire | Vide tant qu'aucun code n'est confirmé |
| entity_name | Libellé de référence de la source | Agnéby-Tiassa | Respecter l'orthographe officielle |
| entity_type | Type d'entité | region, department, sub_prefecture, commune, village, neighborhood, campement, autonomous_district | Valeur contrôlée, sans confusion entre types |
| parent_entity_id | Parent dans le rattachement considéré | ID du parent | Ne remplir qu'après vérification de la relation |
| relation_type | Nature du lien | administrative / statistical_rgph / territorial | Obligatoire si un parent est indiqué |
| district_name | District associé | District des Lagunes | Rattachement sourcé, pas déduit du seul nom |
| region_name | Région associée | Agnéby-Tiassa | Rattachement sourcé |
| department_name | Département associé | À extraire | Rattachement sourcé |
| sub_prefecture_name | Sous-préfecture associée | À extraire | Rattachement sourcé |
| commune_name | Commune associée | À extraire | Ne pas supposer qu'elle est le parent administratif de chaque village |
| locality_name | Ville, village ou quartier | À extraire | Conserver le type indiqué dans la source |
| campement_name | Campement associé | À extraire | Le campement peut être une entité liée à une localité/sous-préfecture selon le répertoire |
| source_org | Organisme producteur | ANStat / DGAT | Obligatoire |
| source_document | Titre ou nom du fichier source | Répertoire RGPH 2021 — région … | Obligatoire |
| source_url | URL exacte du document | URL PDF | Obligatoire |
| source_reference_date | Date de référence des données | 2021-11 ou date du texte | Obligatoire |
| checked_on | Date de vérification | 2026-12-22 | Obligatoire |
| record_status | État du contrôle | à extraire / rapproché / confirmé / conflit / obsolète | Obligatoire |
| notes | Écart, homonyme, variante, précision | À renseigner | Décrire les anomalies sans les corriger silencieusement |

## 4. Exemples de lignes — uniquement pour illustrer le format

| entity_name | entity_type | parent / relation | Source | Date de référence | Statut |
|---|---|---|---|---|---|
| Côte d'Ivoire | country | — | Référentiel national | À préciser | À confirmer |
| District autonome d'Abidjan | autonomous_district | Entité territoriale particulière | DGAT / ANStat | Source à versionner | À rapprocher |
| Agnéby-Tiassa | region | District des Lagunes (rattachement affiché au portail RGPH) | ANStat RGPH 2021 | RGPH 2021 | Nom identifié ; subdivisions à extraire |
| Agboville | chef_lieu / city (à préciser selon source) | Région Agnéby-Tiassa | Portail ANStat | RGPH 2021 | Ne pas créer une entité de type commune sans vérifier le document |
| Localité exemple | village / quartier / campement | À extraire du PDF régional | ANStat RGPH 2021 | RGPH 2021 | Ligne illustrative, non importable |

Les lignes marquées « exemple » ne sont pas des données prêtes à importer.

## 5. Registre des 33 répertoires régionaux

Le portail ANStat annonce 33 répertoires : un par région et district autonome. Pour chaque document, compléter la fiche suivante :

| N° | Nom du PDF | Entité couverte | URL PDF | Téléchargé | Date de référence | Contrôle des rattachements | Doublons détectés |
|---:|---|---|---|---|---|---|---|
| 1 à 33 | À relever depuis le portail | Région ou district autonome | À relever | Non | RGPH 2021 | Non | Non |

Ne pas considérer le registre comme complet tant que les 33 liens et les 33 documents n'ont pas été contrôlés.

## 6. Contrôles de doublons et d'incohérences

| Contrôle | Risque | Règle de détection / traitement |
|---|---|---|
| Même nom, entités différentes | Deux villages ou communes homonymes | Identifiant distinct + rattachement complet ; ne jamais fusionner sur le nom seul |
| Variantes orthographiques | Accents, apostrophes, traits d'union, graphies anciennes | Conserver le libellé source et ajouter les alias de recherche |
| Type d'entité différent | Ville, commune, village ou quartier confondus | Garder entity_type propre à chaque source |
| Rattachement contradictoire | Parent DGAT différent du rattachement RGPH | Conserver deux relations sourcées et marquer « conflit » |
| Localité absente du référentiel | Hameau/localité nouvelle ou nom usuel | Saisie temporaire non normalisée, puis contrôle humain ; ne pas inventer de rattachement |
| Campement dupliqué | Même nom dans plusieurs localités | Distinguer par parent et source ; pas de déduplication sur nom seul |
| Changement administratif | Nouvelle création, suppression ou transfert | Historiser la date d'effet et le texte de création |
| Compte total discordant | Pages DGAT non synchronisées | Garder les chiffres avec URL/date ; demander une confirmation officielle |
| Coordonnées manquantes | Localité sans GPS | Ne pas bloquer l'enregistrement ; coordonnées facultatives |

## 7. Sources officielles

1. DGAT — création de circonscriptions administratives : https://dgat.interieur.gouv.ci/creation-de-circonscriptions-administratives/
2. DGAT — page d'accueil et chiffres affichés : https://dgat.interieur.gouv.ci/
3. ANStat — portail des répertoires RGPH 2021 : https://rp2021.anstat.ci/repertoires
4. ANStat — exemple de répertoire régional et préface expliquant la méthode et les limites : https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf
5. DGI — liste des régions (source publique complémentaire, à ne pas substituer à la DGAT) : https://fiscalitelocale.dgi.gouv.ci/regions.php
6. DGI — liste des communes (source publique complémentaire, à rapprocher des textes DGAT) : https://www.fiscalitelocale.dgi.gouv.ci/communes.php

## 8. Limites et suite

Ce tableau est une structure de collecte et de rapprochement, pas un fichier national exhaustif. Les 8 747 localités et 77 702 campements du RGPH 2021 ne sont pas recopiés ici : les 33 entrées de l'index sont désormais inventoriées, mais les PDF individuels et leurs lignes doivent encore être collectés, extraits et contrôlés avec leur rattachement et leur provenance. Les créations administratives postérieures au RGPH doivent ensuite être rapprochées avec les textes DGAT les plus récents.

Aucune table SQL, migration, import, modification de l'application ou synchronisation automatique n'est autorisée par ce document.


## 9. Journal de collecte et d'extraction — contrôle du 22/12/2026

### 9.1 État réel d'accès aux sources

Le portail officiel ANStat confirme la disponibilité de 33 répertoires sur 33 territoires. Il décrit les documents comme des répertoires par région/district, contenant les localités, la population et les ménages. La page de répertoire est consultable dans l'index public, mais son ouverture directe n'a pas fonctionné dans l'environnement de collecte utilisé pour ce contrôle.

| Élément | Résultat vérifié | État |
|---|---|---|
| Portail ANStat des 33 répertoires | Index public listant 33 territoires | Confirmé |
| PDF du Gbêkê | URL PDF officielle identifiée ; contenu indexé consultable | Source identifiée ; téléchargement binaire non confirmé |
| PDF des 32 autres territoires | Aucun lien PDF direct vérifié pendant cette session | À récupérer |
| Préface méthodologique commune | Confirme 33 sous-répertoires, 8 747 localités et 77 702 campements ; cartographie 2019 et dénombrement du 1er au 30 novembre 2021 | Confirmé |
| Avertissement ANStat | Le répertoire est statistique et peut différer des répertoires administratifs sur les rattachements et la classification village/campement | Confirmé |

**Précision importante :** la mention « 33 répertoires disponibles » sur le portail ne signifie pas que les 33 PDF ont été téléchargés et extraits dans le présent chantier. Aucun des 32 PDF non vérifiés ne doit être marqué comme collecté.

### 9.2 Première extraction vérifiable — région du Gbêkê

Source PDF officielle identifiée :
https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf

Métadonnées visibles dans le document : « RGPH 2021 — Répertoire des localités : Région du Gbêkê », publication © ANStat, décembre 2024.

| Indicateur du tableau récapitulatif régional | Valeur publiée | État |
|---|---:|---|
| Départements | 4 | Extrait du tableau récapitulatif |
| Sous-préfectures listées | 20 | Extrait du tableau récapitulatif |
| Communes | 8 | Extrait du tableau récapitulatif |
| Localités | 644 | Extrait du tableau récapitulatif |
| Campements | 566 | Extrait du tableau récapitulatif |
| Population totale | 1 352 900 | Extrait du tableau récapitulatif |

Ces chiffres sont des agrégats de contrôle. Ils ne remplacent pas l'extraction des lignes individuelles des villages et campements.

### 9.3 Anomalie candidate observée — homonymie à ne pas fusionner

Dans les extraits indexés du PDF du Gbêkê, le libellé **MESSOUKRO** apparaît dans les tableaux de la sous-préfecture de N'Guessankro et de celle de Diabo. Les deux sous-préfectures sont rattachées à des départements différents dans le tableau récapitulatif régional.

| Libellé observé | Parent statistique observé | Contrôle |
|---|---|---|
| MESSOUKRO | Sous-préfecture de N'Guessankro | Candidat homonyme |
| MESSOUKRO | Sous-préfecture de Diabo | Candidat homonyme |

**Décision :** conserver deux enregistrements provisoires distincts. Ce n'est pas un doublon démontré : un nom identique avec deux parents différents peut désigner deux localités distinctes. Il faudra contrôler les pages complètes et les rattachements avant toute normalisation.

### 9.4 Rapprochement administratif : règle confirmée par les textes DGAT

La DGAT rappelle que l'organisation déconcentrée comprend les régions, départements, sous-préfectures et villages. Les communes relèvent de la décentralisation ; les districts autonomes constituent une entité territoriale particulière. Les textes de création/modification doivent donc être conservés comme preuves des rattachements administratifs.

L'avertissement du répertoire ANStat précise lui-même que les rattachements statistiques peuvent différer de ceux d'autres répertoires administratifs et que la classification village/campement peut varier. En conséquence :

1. garder une relation statistique RGPH 2021 ;
2. garder séparément une relation administrative DGAT, datée et sourcée ;
3. signaler les divergences sans écraser l'une par l'autre ;
4. n'utiliser les communes comme rattachement que lorsque la source établit explicitement ce lien ;
5. conserver l'historique des décrets/arrêtés et leur date d'effet.

### 9.5 Registre des livrables avant clôture de la collecte

| Livrable | Critère de clôture | État au 22/12/2026 |
|---|---|---|
| 33 PDF sources | 33 URL officielles, fichiers récupérés, taille et empreinte SHA-256 conservées | Non clôturé ; un PDF identifié, téléchargement non confirmé |
| Extraction des territoires | 33 tableaux récapitulatifs avec totaux départements/sous-préfectures/communes/localités/campements | Partielle : Gbêkê seulement |
| Extraction des localités | Toutes les lignes individuelles, type, parent, code source et population lorsqu'elle existe | Non clôturée |
| Extraction des campements | Chaque campement identifiable avec son parent et la provenance de la ligne | Non clôturée |
| Détection de doublons | Comparaison exacte, normalisée et phonétique, sans fusion automatique | Préliminaire seulement |
| Rapprochement DGAT | Comparaison avec les textes administratifs en vigueur et historique des changements | Non clôturé |
| Rapport d'écarts | Liste des homonymes, variantes, rattachements divergents et données manquantes | À produire après extraction complète |

### 9.6 Méthode de contrôle des doublons à appliquer à l'ensemble des données

Pour chaque localité/campement, conserver au minimum : libellé source, libellé normalisé de comparaison, type statistique, région, département, sous-préfecture, commune si mentionnée, code éventuel, numéro de page, document source et date de référence.

Les rapprochements seront classés en quatre catégories :

- **Doublon exact probable** : même libellé normalisé, même type et même rattachement ; vérification de page requise.
- **Homonyme** : même libellé, mais parents ou types différents ; conserver séparément.
- **Variante orthographique** : différences d'accents, apostrophes, espaces ou graphies ; conserver le libellé source et proposer un alias.
- **Conflit de rattachement** : même entité présumée avec des parents statistiques et administratifs différents ; ne pas fusionner avant preuve officielle.

Une comparaison phonétique peut faire remonter des candidats, mais ne constitue jamais à elle seule une preuve de doublon.

### Sources complémentaires

- Portail ANStat des répertoires : https://rp2021.anstat.ci/repertoires
- Préface et avertissement du répertoire RGPH 2021 (PDF Gbêkê, pages 5 et 7) : https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf
- Tableau récapitulatif régional du Gbêkê (PDF, page 9) : même PDF, page 9.
- DGAT — création des circonscriptions administratives : https://dgat.interieur.gouv.ci/creation-de-circonscriptions-administratives/
- DGAT — organisation de l'administration du territoire et textes de création : https://dgat.interieur.gouv.ci/administration-du-territoire/

**Limite de cette mise à jour :** la collecte des 33 PDF et l'extraction exhaustive ne sont pas terminées. Ce journal enregistre les éléments effectivement vérifiés et empêche de présenter une collecte partielle comme un référentiel national complet. Aucun code applicatif, SQL, schéma, base de données, migration ou déploiement n'est modifié.


## 10. Nouvelle piste de collecte structurée — fichiers XLS ANStat (22/12/2026)

### Constat vérifié

La plateforme officielle de diffusion du RGPH 2021 présente, sur les fiches territoriales, une rubrique « Répertoire des localités » avec un téléchargement annoncé au format **XLS**. La fiche d'Abidjan décrit ce fichier comme contenant la population et les ménages de chaque ville, village et quartier. Les fiches de Grands-Ponts, La Mé, Haut-Sassandra, Tonkpi et Worodougou affichent également cette rubrique.

Cette piste est importante : un XLS officiel pourrait faciliter l'extraction structurée et le contrôle des libellés, tout en gardant le PDF comme pièce de référence et de vérification de provenance.

| Source territoriale vérifiée | Rubrique affichée | Format annoncé | URL de la fiche |
|---|---|---|---|
| District autonome d'Abidjan | Répertoire des localités | XLS | https://rp2021.anstat.ci/territoires/abidjan |
| Grands-Ponts | Répertoire des localités | XLS | https://rp2021.anstat.ci/territoires/grands-ponts |
| La Mé | Répertoire des localités | XLS | https://rp2021.anstat.ci/territoires/la-me |
| Haut-Sassandra | Répertoire des localités | XLS | https://rp2021.anstat.ci/territoires/haut-sassandra |
| Tonkpi | Répertoire des localités | XLS | https://rp2021.anstat.ci/territoires/tonkpi |
| Worodougou | Répertoire des localités | XLS | https://rp2021.anstat.ci/territoires/worodougou |

### Limite d'accès et statut

- Le moteur de recherche confirme les rubriques et le format annoncé, mais ne révèle pas les URL binaires des fichiers XLS.
- L'ouverture directe des pages de la plateforme a échoué dans l'environnement de consultation utilisé.
- Aucun fichier XLS n'a donc été téléchargé ni inspecté à ce stade.
- Cette découverte ne permet pas encore de déclarer les 33 fichiers disponibles ni de remplacer la collecte des PDF.
- Les 27 autres fiches doivent être vérifiées individuellement ; les 33 PDF restent à collecter et à inventorier.

### Prochaine séquence de collecte

1. Obtenir les URL binaires exactes des fichiers XLS depuis les fiches officielles, sans deviner les adresses.
2. Vérifier pour chaque fichier : territoire, nom, format réel, taille, date/version et empreinte SHA-256.
3. Comparer chaque XLS avec le PDF du même territoire ; le PDF reste la preuve documentaire de référence.
4. Extraire les lignes dans une table de travail avec page/feuille, numéro de ligne, libellé source, type, rattachement, code éventuel et URL du document.
5. Relever les totaux de contrôle avant tout rapprochement inter-territoires.
6. Comparer ensuite aux sources administratives DGAT, en conservant les divergences sans fusion automatique.

**État de clôture inchangé :** aucun PDF/XLS supplémentaire n'est considéré comme téléchargé. Aucune extraction exhaustive, déduplication nationale ou validation administrative n'est déclarée. Aucun code applicatif, SQL, schéma, base de données, migration ou déploiement n'est modifié.


## 11. Première extraction territoriale depuis les PDF ANStat accessibles — 22/12/2026

### 11.1 Sources PDF consultées

Les deux documents suivants sont des PDF publiés sur le domaine officiel ANStat. Leur texte est consultable par l'indexation PDF du navigateur. **Le téléchargement binaire local et le calcul de leur empreinte SHA-256 n'ont pas été possibles dans l'environnement de collecte** ; ils sont donc marqués « PDF consulté en ligne », et non « fichier archivé localement ».

| Territoire | PDF officiel | Publication indiquée | État de collecte |
|---|---|---|---|
| Agnéby-Tiassa | https://rp2021.anstat.ci/wp-content/uploads/2025/04/Repertoire-des-Localites-Agneby-Tiassa.pdf | © ANStat, décembre 2024 ; édition cartographique janvier 2025 | PDF consulté en ligne ; texte extrait partiellement |
| Tchologo | https://rp2021.anstat.ci/wp-content/uploads/2025/04/Repertoire-des-Localites-Tchologo.pdf | Répertoire RGPH 2021 ; édition janvier 2025 visible sur les planches | PDF consulté en ligne ; texte extrait partiellement |
| Gbêkê | https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf | Publication ANStat décembre 2024, selon les métadonnées déjà relevées | URL identifiée ; ouverture/téléchargement non réussi dans cette session |

### 11.2 Extraction agrégée — Agnéby-Tiassa

Le tableau récapitulatif régional (page imprimée 9) donne les totaux suivants :

| Indicateur | Valeur publiée |
|---|---:|
| Départements | 4 |
| Sous-préfectures | 19 |
| Communes | 8 |
| Localités | 181 |
| Campements | 2 964 |
| Population | 867 207 |

Le tableau des 19 sous-préfectures fournit aussi les lignes de comptage suivantes (département / sous-préfecture / communes / localités / campements / population) :

| Département | Sous-préfecture | Communes | Localités | Campements | Population |
|---|---|---:|---:|---:|---:|
| Sikensi | Gomon | 0 | 4 | 443 | 34 865 |
| Sikensi | Sikensi | 1 | 10 | 318 | 91 032 |
| Taabo | Pacobo | 0 | 6 | 45 | 19 572 |
| Taabo | Taabo | 1 | 15 | 98 | 58 446 |
| Tiassalé | Gbolouville | 1 | 7 | 130 | 39 743 |
| Tiassalé | Morokro | 0 | 14 | 248 | 53 593 |
| Tiassalé | N'Douci | 1 | 12 | 333 | 98 883 |
| Tiassalé | Tiassalé | 1 | 20 | 171 | 86 734 |
| Agboville | Aboudé | 0 | 3 | 157 | 28 315 |
| Agboville | Ananguie | 0 | 8 | 85 | 18 311 |
| Agboville | Agboville | 1 | 22 | 217 | 135 082 |
| Agboville | Attobrou | 0 | 5 | 85 | 25 972 |
| Agboville | Azaguié | 0 | 9 | 62 | 38 066 |
| Agboville | Cechi | 0 | 9 | 142 | 25 967 |
| Agboville | Grand-Morié | 0 | 8 | 96 | 25 302 |
| Agboville | Guessiguié | 0 | 12 | 76 | 26 167 |
| Agboville | Loviguié | 0 | 5 | 60 | 19 771 |
| Agboville | Oress-Krobou | 0 | 1 | 50 | 8 611 |
| Agboville | Rubino | 1 | 12 | 148 | 32 775 |

### 11.3 Anomalies arithmétiques à vérifier — Agnéby-Tiassa

Le contrôle de cohérence des tableaux du même PDF fait apparaître des écarts qui doivent rester ouverts :

1. La somme des nombres de localités des 19 lignes de sous-préfecture est **182**, alors que le total régional imprimé annonce **181**.
2. La somme des populations des quatre lignes départementales du tableau de synthèse (384 340 + 125 897 + 76 721 + 278 955) est **865 913**, soit **1 294 de moins** que le total régional annoncé (867 207).
3. La somme des populations des sous-préfectures par département donne : Agboville 384 339 ; Sikensi 125 897 ; Taabo 78 018 ; Tiassalé 278 953. Ces sommes totalisent bien 867 207, mais elles ne concordent pas toutes avec le tableau départemental imprimé (écarts respectifs : -1, 0, +1 297, -2).
4. Les totaux de campements des départements (1 178 + 761 + 143 + 882) totalisent 2 964, en accord avec le total régional.

**Décision de contrôle :** ne corriger aucune valeur. Conserver les deux tableaux sources, leurs pages et leurs chiffres distincts ; demander une clarification ou vérifier la mise en page originale avant de figer les agrégats.

### 11.4 Première extraction de localités nommées — Agnéby-Tiassa

Les tableaux détaillés des sous-préfectures consultés permettent de relever les premiers libellés suivants. Ils sont conservés dans leur graphie source ; la liste n'est pas exhaustive.

| Région | Département | Sous-préfecture | Localité source | Campements indiqués |
|---|---|---|---|---:|
| Agnéby-Tiassa | Agboville | Aboudé | Aboudé Kouassikro | 77 |
| Agnéby-Tiassa | Agboville | Aboudé | Aboudé Mandeke | 78 |
| Agnéby-Tiassa | Agboville | Aboudé | Kouadjakro | 2 |
| Agnéby-Tiassa | Agboville | Ananguie | Achi-Brou-Ho | 3 |
| Agnéby-Tiassa | Agboville | Ananguie | Adahi-Kassi-Ho | 4 |
| Agnéby-Tiassa | Agboville | Ananguie | Adama-Ho | 21 |
| Agnéby-Tiassa | Agboville | Ananguie | Ake-Douanier | 13 |
| Agnéby-Tiassa | Agboville | Ananguie | Ananguie | 11 |
| Agnéby-Tiassa | Agboville | Ananguie | Arrikoho | 14 |
| Agnéby-Tiassa | Agboville | Ananguie | Balet-Ho | 7 |
| Agnéby-Tiassa | Agboville | Ananguie | Essegnon | 12 |

Les nombres ci-dessus sont les campements associés à chaque localité dans le tableau, pas le nombre de localités. Les libellés doivent être comparés à ceux des autres sources avant toute normalisation.

### 11.5 Extraction agrégée — Tchologo

Le tableau récapitulatif du PDF indique :

| Indicateur | Valeur publiée |
|---|---:|
| Départements | 3 |
| Localités | 196 |
| Campements | 908 |
| Population | 603 084 |

Les trois départements nommés dans la présentation sont Ferkessédougou, Kong et Ouangolodougou. Le sommaire détaille les sous-préfectures suivantes : Ferkessédougou, Koumbala, Togoniéré, Bilimono, Kong, Nafana, Sikolo, Diawala, Kaouara, Niellé, Ouangolodougou et Toumoukoro. Les décomptes détaillés seront repris page par page dans la prochaine passe ; les chiffres agrégés ne sont pas ventilés artificiellement.

**Premier relevé de libellés visibles dans la planche et les tableaux de la sous-préfecture de Ferkessédougou :** Ferkessédougou, Katikaha, Parawalakaha, Nanievogo, Pégonissonkaha, Pissankaha, Poulo, Sepenedjokaha, Sodefel, Sodesucre Village B, Sodesucre Village C, Sokoro 1, Sokoro 2, Solkaha, Tchassanakaha, Tchologokaha, Tiekpe, Worossontiakaha et Yarabele. Certains libellés proviennent de l'extraction de texte d'une carte/table complexe ; ils sont des candidats de transcription et devront être relus sur la page originale avant validation.

### 11.6 Portée de cette première passe

- Deux PDF officiels sont maintenant consultés en ligne et partiellement extraits ; un troisième lien officiel (Gbêkê) reste inaccessible pendant cette session.
- Les agrégats régionaux sont transcrits pour Agnéby-Tiassa et Tchologo.
- Un premier échantillon de localités avec rattachement et nombre de campements est transcrit pour Agnéby-Tiassa.
- Les écarts internes au PDF Agnéby-Tiassa sont consignés comme anomalies, sans correction.
- Aucune comparaison inter-territoires exhaustive, aucun contrôle national de doublons et aucun rapprochement final DGAT ne sont déclarés.
- Les PDF n'ont pas été archivés localement ; tailles et empreintes SHA-256 restent à établir après téléchargement effectif.
- Aucune modification technique de LOGÔFIÉ DOUMAN n'est effectuée.


## 12. Poursuite de l'extraction détaillée — passe du 22/12/2026

### 12.1 Sources et méthode

Les deux PDF ci-dessous ont été ouverts sur le portail officiel ANStat et leur texte/tabulations ont été consultés en ligne. Cela ne signifie pas que les fichiers binaires ont été téléchargés dans l'espace de travail : aucun fichier local ni empreinte SHA-256 ne sont revendiqués.

| Territoire | Source officielle | État de consultation | Périmètre consulté |
|---|---|---|---|
| Agnéby-Tiassa | https://rp2021.anstat.ci/wp-content/uploads/2025/04/Repertoire-des-Localites-Agneby-Tiassa.pdf | PDF ouvert, texte intégral indexé | Pages imprimées 5 à 69 ; tableaux détaillés partiellement retranscrits |
| Tchologo | https://rp2021.anstat.ci/wp-content/uploads/2025/04/Repertoire-des-Localites-Tchologo.pdf | PDF ouvert, texte intégral indexé | Pages imprimées 5 à 51 ; sommaire, synthèse et plusieurs planches détaillées consultés |

Le portail ANStat affiche 33 répertoires disponibles. Cependant, la recherche effectuée dans cette passe n'a pas permis de confirmer un troisième lien PDF direct téléchargeable avec son adresse exacte. Les fiches territoriales d'Abidjan, Grands-Ponts, Bounkani, Worodougou, Haut-Sassandra et La Mé exposent bien un téléchargement XLS « Répertoire des localités » ; ces XLS ne sont pas des PDF et leurs URL binaires directes n'ont pas encore été récupérées. Ils restent donc des sources candidates à collecter, non des fichiers obtenus.

### 12.2 Agnéby-Tiassa — nouvelles lignes de localités transcrites

Les noms ci-dessous sont repris des tableaux de sous-préfecture. Le nombre de campements est la valeur imprimée sur la ligne de la localité ; le tiret signifie qu'aucun nombre n'est indiqué dans la cellule, et ne doit pas être converti en zéro.

| Département | Sous-préfecture | Localité source | Campements indiqués |
|---|---|---|---:|
| Agboville | Agboville | Boka-Oho | 1 |
| Agboville | Agboville | Ehoueguie | — |
| Agboville | Agboville | Grand-Yapo | 22 |
| Agboville | Agboville | Offa | 45 |
| Agboville | Agboville | Offompo | 18 |
| Agboville | Agboville | Petit-Yapo | — |
| Agboville | Agboville | Yapo-Gare | 1 |
| Agboville | Agboville | Yapo-Kpa | — |
| Agboville | Attobrou | Attobrou | 24 |
| Agboville | Attobrou | Boguie | 15 |
| Agboville | Attobrou | Copa | 21 |
| Agboville | Attobrou | SEGUIE | 14 |
| Agboville | Attobrou | Yadio | 11 |

La graphie **SEGUIE** est conservée telle qu'elle apparaît dans le tableau source. Ne pas créer de doublon à partir de variantes typographiques éventuelles.

Le tableau d'Attobrou indique un total de 85 campements pour la sous-préfecture, cohérent avec la somme 24 + 15 + 21 + 14 + 11 = 85. Le tableau d'Agboville reproduit ici est une partie du secteur non communal ; les autres lignes et le secteur communal restent à transcrire avant de prétendre disposer de toutes les localités de cette sous-préfecture.

### 12.3 Ananguie et Aboudé — relevé détaillé déjà confirmé

Le relevé précédent est conservé. Les huit localités d'Ananguie recensées dans le tableau sont : Achi-Brou-Ho (3), Adahi-Kassi-Ho (4), Adama-Ho (21), Ake-Douanier (13), Ananguie (11), Arrikoho (14), Balet-Ho (7) et Essegnon (12). Leur somme est de 85 campements, en accord avec le total de la sous-préfecture affiché dans le tableau de synthèse.

Aboudé comporte trois lignes : Aboudé-Kouassikro (77), Aboudé-Mandeke (78) et Kouadjakro (2), soit 157 campements, en accord avec le total de la sous-préfecture.

### 12.4 Tchologo — contrôle détaillé des sous-préfectures

Le tableau de présentation donne les valeurs suivantes :

| Département | Sous-préfecture | Localités imprimées | Campements imprimés | Population imprimée |
|---|---|---:|---:|---:|
| Ferkessédougou | Ferkessédougou | 28 | 125 | 160 267 |
| Ferkessédougou | Koumbala | 16 | 37 | 14 532 |
| Ferkessédougou | Togoniéré | 18 | 64 | 15 342 |
| Kong | Bilimono | 16 | 35 | 28 740 |
| Kong | Kong | 17 | 63 | 33 391 |
| Kong | Nafana | 13 | 76 | 28 439 |
| Kong | Sikolo | 25 | 114 | 27 733 |
| Ouangolodougou | Diawala | 15 | 27 | 85 334 |
| Ouangolodougou | Kaouara | 10 | 52 | 33 558 |
| Ouangolodougou | Niellé | 13 | 49 | 48 524 |
| Ouangolodougou | Ouangolodougou | 13 | 174 | 82 801 |
| Ouangolodougou | Toumoukoro | 13 | 92 | 44 423 |
| **Total imprimé** |  | **196** | **908** | **603 084** |

**Anomalie TCH-01 — nombre de localités :** l'addition des douze nombres de localités imprimés dans les lignes de sous-préfecture donne **197**, tandis que le total du tableau indique **196**. Les nombres de campements (908) et les populations (603 084) s'additionnent, eux, au total publié. Aucun chiffre n'est corrigé.

Les cartes et tableaux de détail du Tchologo contiennent des noms de localités, mais l'extraction textuelle entrelace parfois les colonnes et les étiquettes cartographiques. Exemples de libellés visibles sur les pages consultées : Ferkessédougou, Katikaha, Parawalakaha, Sodesucre Village A, Sodesucre Village B, Sodesucre Village C, Dekikaha, Dekokaha, Diologokaha, Donkaha, Fanderekaha, Fonnikaha, Houphouët-Kaha, Kakpeliakaha, Kitienkaha (Koutienkaha), Korobelekaha, Koussorokaha, Lafile, Lafokpokaha, Lassologo, Momirasso, Nagawokaha, Nambirguekaha, Nambonkaha, ainsi que pour Kong : Djangbanasso, Djegnene, Fasselemou, Kongodjan, Koundou, Limonon, Loronzo, Manogota, Niangbakala, Paraka, Pongala, Sanguilo, Tiemenin et Tossienso.

**Statut de ces libellés : candidats de transcription seulement.** Ils ne sont pas encore enregistrés comme une liste exhaustive ni rattachés définitivement à une ligne administrative lorsque l'extraction du PDF ne permet pas de lire sans ambiguïté l'alignement des colonnes. Une vérification visuelle page par page est nécessaire avant validation. Les cartes ne fournissent pas, dans le texte extrait, une liste indépendante et exhaustive des noms de campements.

### 12.5 Registre des anomalies et précautions

| ID | Territoire | Constat | Traitement |
|---|---|---|---|
| AGN-01 | Agnéby-Tiassa | Somme des localités par sous-préfecture : 182 ; total imprimé : 181 | Ouvert, aucune correction |
| AGN-02 | Agnéby-Tiassa | Somme des populations départementales imprimées : 865 913 ; total régional : 867 207 | Ouvert, conserver les valeurs des deux tableaux |
| AGN-03 | Agnéby-Tiassa | Détail des populations par sous-préfecture et synthèse départementale divergent notamment pour Taabo | Ouvert, ne pas arbitrer sans source complémentaire |
| TCH-01 | Tchologo | Somme des localités par sous-préfecture : 197 ; total imprimé : 196 | Ouvert, aucune correction |
| TCH-02 | Tchologo | Extraction de plusieurs tableaux/cartes mêle les colonnes et les étiquettes | Transcription candidate ; contrôle visuel requis |
| NAT-01 | National | 33 PDF annoncés par le portail, mais seulement deux URL PDF directes confirmées dans cette passe | Continuer la collecte ; ne pas déduire les URL manquantes |
| NAT-02 | National | Fiches territoriales affichent des XLS, mais liens binaires directs non récupérés | Garder dans une file distincte « XLS à obtenir » |

### 12.6 État de progression

- **Validé comme source consultée :** PDF Agnéby-Tiassa et PDF Tchologo, via leurs versions officielles en ligne.
- **En cours :** retranscription exhaustive des localités des 19 sous-préfectures d'Agnéby-Tiassa et des 12 sous-préfectures du Tchologo ; vérification visuelle des libellés issus des cartes.
- **Restant :** collecte des 31 autres PDF, extraction des fichiers XLS disponibles, relevé séparé des noms de campements lorsqu'ils sont réellement publiés, rapprochement avec les sources administratives DGAT, contrôle des homonymes et doublons.
- **Bloqué :** téléchargement binaire local des deux PDF et récupération directe des autres fichiers dans cette session ; les URL officielles et le texte indexé restent consultables.
- **Aucune modification technique :** aucun code applicatif, SQL, schéma, base de données, migration, déploiement ou fusion n'a été modifié.


## 13. Passe de transcription complémentaire et tentative de récupération binaire — 22/12/2026

### 13.1 Agnéby-Tiassa — lignes vérifiées dans les tableaux détaillés

Les lignes ci-dessous ont été relues dans les tableaux HTML extraits du PDF officiel (pages imprimées 23 à 29). Les valeurs « — » sont conservées comme telles : elles ne signifient pas zéro campement.

| Département | Sous-préfecture | Localité source | Campements indiqués |
|---|---|---|---:|
| Agboville | Agboville | Boka-Oho | 1 |
| Agboville | Agboville | Ehoueguie | — |
| Agboville | Agboville | Grand-Yapo | 22 |
| Agboville | Agboville | Offa | 45 |
| Agboville | Agboville | Offompo | 18 |
| Agboville | Agboville | Petit-Yapo | — |
| Agboville | Agboville | Yapo-Gare | 1 |
| Agboville | Agboville | Yapo-Kpa | — |
| Agboville | Attobrou | Attobrou | 24 |
| Agboville | Attobrou | Boguie | 15 |
| Agboville | Attobrou | Copa | 21 |
| Agboville | Attobrou | SEGUIE | 14 |
| Agboville | Attobrou | Yadio | 11 |
| Agboville | Azaguié | Achiekoi | 5 |
| Agboville | Azaguié | Azaguié M’Brome | 7 |
| Agboville | Azaguié | Azaguié Makouguie | 4 |
| Agboville | Azaguié | Donkoi | 16 |
| Agboville | Cechi | Adoukro | 10 |
| Agboville | Cechi | Amani N’Guessankro | 10 |

**Contrôle Attobrou :** les cinq valeurs 24 + 15 + 21 + 14 + 11 = 85, ce qui correspond au total de campements de la sous-préfecture affiché dans le tableau.

**Contrôle Agboville :** les lignes ci-dessus ne couvrent que les lignes visibles dans les extraits consultés ; elles ne représentent pas les 22 localités de la sous-préfecture. Les secteurs communal et non communal doivent être contrôlés séparément et leurs lignes dédoublonnées avec prudence.

**Graphie source à préserver :** la ligne du tableau est lue « SEGUIE » (14 campements). Une saisie intermédiaire « Segu ie » était une erreur de transcription ; la graphie source est « SEGUIE ». La graphie cartographique « SEGUIE » est cohérente avec le tableau.

### 13.2 Tchologo — limites de l'extraction textuelle

Les pages détaillées consultées montrent les tableaux de sous-préfecture et les planches cartographiques. Plusieurs blocs de données sont toutefois aplatis par l'extraction PDF : les valeurs de colonnes et les noms de localités se retrouvent concaténés ou décalés. Par exemple, les pages de Togoniéré, Bilimono et Kaouara contiennent des lignes de localités, mais leur restitution textuelle ne permet pas toujours de garantir l'association exacte entre nom, nombre de campements et population.

**Décision :** ne pas recopier ces associations à partir d'un bloc aplati. Les noms visibles peuvent être conservés dans un registre de candidats, mais le tableau de référence « localité — campements — population » attend une relecture visuelle du PDF original. Le total régional 196 localités / 908 campements / 603 084 habitants et les 12 lignes agrégées de sous-préfecture restent les données agrégées de référence, avec l'anomalie TCH-01 (somme des localités par sous-préfecture = 197).

### 13.3 Tentative de récupération d'un nouveau fichier officiel

Une tentative de récupération binaire du PDF Tchologo dans l'espace de travail a échoué. La tentative concernant un PDF Bélier n'a pas été lancée : aucune URL directe n'a été confirmée par le portail ou par une source officielle consultée, et il ne faut pas fabriquer une adresse à partir du modèle de nommage.

Le portail ANStat confirme 33 répertoires, mais l'interface consultée expose aussi des ressources XLS et CSV distinctes. Une page de territoire indique que son XLS « Répertoire des localités » contient la population et les ménages de chaque ville, village et quartier ; cela ne prouve pas que le fichier a été téléchargé. Aucun nouveau fichier officiel n'a donc été effectivement récupéré localement dans cette passe.

| Ressource | Source | Résultat concret |
|---|---|---|
| PDF Agnéby-Tiassa | URL officielle ANStat déjà consignée | Texte consultable en ligne ; téléchargement local non confirmé |
| PDF Tchologo | URL officielle ANStat déjà consignée | Texte consultable en ligne ; tentative de téléchargement local échouée |
| XLS Abidjan | Fiche territoire ANStat | Lien de téléchargement annoncé ; URL binaire et fichier non récupérés |
| XLS Grands-Ponts | Fiche territoire ANStat | Lien de téléchargement annoncé ; URL binaire et fichier non récupérés |
| XLS La Mé | Fiche territoire ANStat | Lien de téléchargement annoncé ; URL binaire et fichier non récupérés |
| PDF Bélier | Aucun lien direct confirmé | Non collecté ; ne pas deviner l'URL |

### 13.4 État exact — ne pas déclarer les tableaux terminés

- **Agnéby-Tiassa :** 19 sous-préfectures identifiées et agrégats consignés ; plusieurs sous-préfectures ont des lignes détaillées transcrites, mais la retranscription exhaustive des 181/182 localités annoncées n'est pas terminée.
- **Tchologo :** 12 sous-préfectures et agrégats consignés ; extraction des noms et de leurs colonnes détaillées non validée intégralement à cause de la mise en page des cartes/tableaux.
- **Noms de campements :** aucun inventaire exhaustif de noms de campements n'est établi par les extraits disponibles. Les nombres de campements par localité ne sont pas des noms.
- **Nouveau fichier officiel effectivement récupéré :** aucun à cette date. Les deux PDF sont consultables en ligne mais non archivés localement dans cette session.
- **Anomalies :** AGN-01 à AGN-03, TCH-01 et TCH-02 restent ouvertes ; aucune valeur source n'a été corrigée.
- **Décision technique :** aucun changement applicatif, SQL, schéma, base de données, migration, déploiement ou fusion.


## 14. Reprise des tableaux page par page — contrôle complémentaire du 22/12/2026

### 14.1 Agnéby-Tiassa — nouvelles lignes certaines issues des tableaux nominatifs

Les lignes suivantes sont lues dans les cellules du tableau de la sous-préfecture d'Agboville et des tableaux voisins. Seuls le nom de la localité et le nombre de campements sont transcrits ici ; les colonnes ménages et population ne sont pas recopiées dans cette passe afin d'éviter les décalages de colonnes.

| Département | Sous-préfecture | Localité source | Campements indiqués | Statut |
|---|---|---|---:|---|
| Agboville | Agboville | Adahou | 4 | Certain |
| Agboville | Agboville | Agboville | — | Certain |
| Agboville | Agboville | Ango | 4 | Certain |
| Agboville | Agboville | Babiahan | — | Certain |
| Agboville | Agboville | Banguié 1 | — | Certain |
| Agboville | Agboville | Bonikro 1 | 26 | Certain |
| Agboville | Agboville | Grand-Moutcho | 5 | Certain |
| Agboville | Agboville | Laoguie | 7 | Certain |
| Agboville | Agboville | N’Chompo | 4 | Certain |
| Agboville | Azaguié | Abbé-Begnini | 29 | Certain |
| Agboville | Azaguié | Azaguié | 1 | Certain |
| Agboville | Cechi | Adoukro | 10 | Certain |
| Agboville | Cechi | Amani N’Guessankro | 10 | Certain |
| Agboville | Cechi | Mberie | 36 | Certain |
| Agboville | Cechi | Okouguie | 5 | Certain |

**Précision importante :** « — » est une valeur source non renseignée / tiret, jamais un zéro imputé. « Agboville » figure comme libellé dans le tableau localités avec tiret dans la colonne campements ; il ne doit pas être supprimé au motif qu'il partage le nom du chef-lieu.

Le tableau d'Agboville présente des lignes « ENSEMBLE SOUS-PRÉFECTURE », « SECTEUR COMMUNAL » et « SECTEUR NON COMMUNAL » qui sont des agrégats et non des localités. Ils ne doivent pas être ajoutés à la liste des localités ni comptés comme doublons.

### 14.2 Agnéby-Tiassa — index de progression par pages imprimées

| Pages imprimées | Sous-préfecture(s) | État de transcription |
|---|---|---|
| 18–19 | Aboudé | 3 localités nommées relevées ; tableau contrôlé |
| 20–21 | Ananguie | 8 localités nommées relevées ; tableau contrôlé |
| 22–24 | Agboville | Plusieurs lignes relevées ; transcription exhaustive à terminer |
| 26–27 | Attobrou | 5 localités relevées ; somme des campements = 85, cohérente |
| 28–29 | Azaguié | Plusieurs lignes relevées ; transcription exhaustive à terminer |
| 30–31 | Cechi | Plusieurs lignes relevées ; transcription exhaustive à terminer |
| 32–33 | Grand-Morié | À reprendre |
| 34–35 | Guessiguie | À reprendre |
| 36–37 | Loviguie | À reprendre |
| 38–39 | Oress-Krobou | À reprendre |
| 40–41 | Rubino | À reprendre |
| 46–47 | Gomon | À reprendre |
| 48–49 | Sikensi | À reprendre |
| 54–55 | Pacobo | À reprendre |
| 56–57 | Taabo | À reprendre |
| 62–63 | Gbolouville | À reprendre |
| 64–65 | Morokro | À reprendre |
| 66–67 | N’Douci | À reprendre |
| 68–69 | Tiassalé | À reprendre |

L'index des pages provient de la table des matières du PDF ANStat. Le statut « à reprendre » signifie que le tableau n'a pas encore fait l'objet d'une transcription exhaustive dans le dossier, pas que le PDF ne contient pas de données.

### 14.3 Tchologo — grille page par page

La table des matières officielle attribue les plages de pages imprimées suivantes. La présente grille sépare ce qui est déjà extrait de ce qui reste à lire. Les pages de carte ne sont pas assimilées à des tableaux nominaux.

| Pages imprimées | Sous-préfecture | Données certaines déjà obtenues | Travail restant |
|---|---|---|---|
| 18–20 | Ferkessédougou | Code 02301 ; agrégat 381 campements, 29 865 ménages, population 160 267 ; plusieurs noms lisibles dans la transcription | Reprendre chaque ligne du tableau sur les pages 18–20 et contrôler les colonnes |
| 22–23 | Koumbala | Agrégat : 16 localités, 37 campements, 14 532 habitants | Transcription nominative ligne par ligne |
| 24–25 | Togoniéré | Agrégat : 18 localités, 64 campements, 15 342 habitants | Transcription nominative ligne par ligne ; colonnes du texte extrait à vérifier |
| 30–31 | Bilimono | Agrégat : 16 localités, 35 campements, 28 740 habitants | Transcription nominative ligne par ligne |
| 32–33 | Kong | Agrégat : 17 localités, 63 campements, 33 391 habitants | Transcription nominative ligne par ligne |
| 34–35 | Nafana | Agrégat : 13 localités, 76 campements, 28 439 habitants | Transcription nominative ligne par ligne |
| 36–37 | Sikolo | Agrégat : 25 localités, 114 campements, 27 733 habitants | Transcription nominative ligne par ligne |
| 42–43 | Diawala | Agrégat : 15 localités, 27 campements, 85 334 habitants | Transcription nominative ligne par ligne |
| 44–45 | Kaouara | Agrégat : 10 localités, 52 campements, 33 558 habitants | Transcription nominative ligne par ligne |
| 46–47 | Niellé | Agrégat : 13 localités, 49 campements, 48 524 habitants | Transcription nominative ligne par ligne |
| 48–49 | Ouangolodougou | Agrégat : 13 localités, 174 campements, 82 801 habitants | Transcription nominative ligne par ligne |
| 50–51 | Toumoukoro | Agrégat : 13 localités, 92 campements, 44 423 habitants | Transcription nominative ligne par ligne |

**Ferkessédougou — noms de localités lisibles, rattachement au tableau à vérifier :** Nanievogo, Pegonissonkaha, Pissankaha, Poulo, Sepenedjokaha, Sodefel, Sodesucre Village B, Sodesucre Village C, Sokoro 1, Sokoro 2, Solkaha, Tchassanakaha, Tchologokaha, Tiekpe, Worossontiakaha et Yarabele. Les noms sont visibles dans le bloc du tableau mais l'extraction HTML a fusionné plusieurs colonnes. Ils sont donc classés « libellé certain / association de colonnes incertaine » jusqu'à relecture visuelle. Les nombres individuels ne sont pas repris ici.

**Nafana — noms visibles dans le bloc de tableau/cartographie :** Alamandjoukaha, Diong onakaha (lecture incertaine), Djongo, Gbane, Kinyekaha, Lamehaka 2, Lamehaka 3, Lamekaha 1, Sambakaha, Tikissikaha 1, Tikissikaha 2 et Yedjandekaha. Seules les graphies clairement séparées sont conservées comme candidates ; la séparation exacte de certaines chaînes doit être confirmée sur l'image originale. Aucune association nombre de campements/localité n'est validée à partir du bloc aplati.

### 14.4 Récupération effective d'un nouveau fichier officiel

Une tentative explicite de téléchargement du PDF officiel de Gbêkê a été lancée depuis son URL ANStat connue :

https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf

**Résultat : échec de récupération.** Le fichier n'a pas été créé dans l'espace de travail. Il n'y a donc ni taille, ni type MIME local, ni empreinte SHA-256 à enregistrer. Cette ressource ne peut pas être considérée comme « obtenue ». Les deux PDF Agnéby-Tiassa et Tchologo restent consultables par l'extraction textuelle du navigateur, mais non archivés localement dans cette session.

Aucun autre fichier officiel (PDF, XLS ou CSV) n'a été récupéré localement. Les fiches territoriales ANStat confirment l'existence de téléchargements XLS « Répertoire des localités » pour Abidjan, Grands-Ponts, La Mé, Bounkani, Haut-Sassandra, Tonkpi et Worodougou ; leurs URL binaires et leur présence locale ne sont pas confirmées. Ils restent dans la liste d'acquisition, pas dans le corpus téléchargé.

### 14.5 Anomalies maintenues ouvertes

- **AGN-01 à AGN-03 :** inchangées ; les divergences de totaux Agnéby-Tiassa ne sont pas résolues.
- **TCH-01 :** inchangée ; somme des nombres de localités par sous-préfecture = 197 contre total imprimé 196.
- **TCH-02 :** inchangée ; les associations de colonnes issues de l'extraction textuelle du Tchologo restent à contrôler visuellement.
- **ACQ-01 :** ajoutée ; le téléchargement du PDF Gbêkê a échoué, aucun fichier local ne peut être attesté.
- **ACQ-02 :** ajoutée ; les XLS listés sur les fiches ANStat ne sont pas encore obtenus sous forme de fichiers binaires.

### 14.6 Statut général

- Agnéby-Tiassa : transcription détaillée partielle, non terminée.
- Tchologo : grille de contrôle page par page établie ; transcription nominative non terminée.
- Nouveau fichier officiel récupéré localement : aucun.
- Anomalies : toutes maintenues ouvertes jusqu'à vérification indépendante.
- Aucun changement technique : aucun code, SQL, schéma, base de données, migration, déploiement ou fusion n'a été touché.


## 15. Nouvelle passe de transcription et acquisition du troisième PDF — 22/12/2026

### 15.1 Agnéby-Tiassa — transcription nominative supplémentaire

Source officielle : ANStat, *RGPH 2021 — Répertoire des localités : Région de l’Agnéby-Tiassa*, édition décembre 2024. URL source :
https://rp2021.anstat.ci/wp-content/uploads/2025/04/Repertoire-des-Localites-Agneby-Tiassa.pdf

**Ananguie — lignes nominatives certaines (page imprimée 21, tableau détaillé) :**

| Localité | Campements | Ménages recensés | Population totale |
|---|---:|---:|---:|
| ACHI-BROU-HO | 3 | 76 | 322 |
| ADAHI-KASSI-HO | 4 | 41 | 309 |
| ADAMA-HO | 21 | 84 | 545 |
| AKE-DOUANIER | 13 | 497 | 2 259 |
| ANANGUIE | 11 | 1 676 | 12 135 |
| ARRIKOHO | 14 | à reprendre | à reprendre |
| BALET-HO | 7 | à reprendre | à reprendre |
| ESSEGNON | 12 | à reprendre | à reprendre |

Les noms et premières valeurs sont repris des cellules du tableau lisible par extraction textuelle ; les lignes dont les cellules complètes ne sont pas présentes dans l'extrait sont volontairement laissées incomplètes. Ne pas extrapoler les nombres.

**Agboville — noms supplémentaires lisibles dans le tableau détaillé (pages imprimées 22–24) :** ADAHOU, AGBOVILLE, ANGO, BABIAHAN, BANGUIE 1, BONIKRO 1, ERY-MAKOUGUIE 1, ERY-MAKOUGUIE 2, GBALEKRO, GRAND-MOUTCHO, LAOGUIE, N’CHOMPO, OFFORIGUIE et OUANGUIE. Les tirets imprimés dans la colonne « nombre de campements » restent des tirets et ne sont pas convertis en zéro. La transcription ligne par ligne complète de ce tableau reste à poursuivre.

Les agrégats officiels d'Ananguie et d'Agboville restent ceux de la table régionale : respectivement 8 localités / 85 campements / 18 311 habitants et 22 localités / 217 campements / 135 082 habitants. Les écarts précédemment signalés entre agrégats départementaux et sous-préfectoraux restent ouverts.

### 15.2 Tchologo — reprise page par page, données certaines et incertaines séparées

Source officielle : ANStat, *RGPH 2021 — Répertoire des localités : Région du Tchologo*, édition décembre 2024. URL source :
https://rp2021.anstat.ci/wp-content/uploads/2025/04/Repertoire-des-Localites-Tchologo.pdf

**Données certaines obtenues dans les tableaux extraits :**
- Ferkessédougou : code 02301 ; agrégat sous-préfectoral 381 campements, 29 865 ménages, 160 267 habitants. Les deux lignes lisibles du secteur communal identifient FERKESSEDOUGOU-KATIKAHA et FERKESSEDOUGOU-PARAWALAKAHA ; les valeurs de certaines colonnes sont fusionnées dans le rendu texte et ne sont pas retranscrites comme données validées.
- Koumbala : code 02302 ; agrégat 56 campements, 2 085 ménages, 14 532 habitants. Le tableau contient notamment les noms DIONGOKAHA, KOUTCHO et NAMBEKAHA ; la liste cartographique plus large inclut des libellés qui doivent être distingués des lignes tabulaires.
- Bilimono : code 10101 ; agrégat affiché dans le tableau détaillé : 36 campements, 4 072 ménages, 28 741 habitants. Les lignes de localités visibles comprennent notamment BOUGOU, FIA, GAWY, GOROWI, HAMARADOUGOU, KALAKALA, KAWERE, KOLON, KOMOU, KONIEHE-KOGNINNIN, KORON, KOROWITA, SOKOLO, TORO-KINKENE et YONDOLO. Le total de 28 741 du tableau détaillé diffère de 28 740 dans le tableau récapitulatif régional : anomalie TCH-03 à ouvrir, sans correction arbitraire.
- Kong : code 10102 ; agrégat 75 campements, 5 916 ménages, 33 391 habitants. Des lignes nominatives sont visibles, mais leur transcription complète et l'alignement des colonnes restent à poursuivre.
- Sikolo : code 10104 ; agrégat 204 campements, 5 371 ménages, 27 733 habitants. Le nombre de 204 dans le tableau détaillé diffère de 114 dans le tableau récapitulatif régional : anomalie TCH-04 à ouvrir. La page contient le nom NOUGBO et d'autres lignes dont l'alignement doit être vérifié.
- Kaouara : code 08602 ; agrégat 465 campements, 4 142 ménages, 33 558 habitants. Les noms du tableau incluent BAKOMBI, KADARVOGO, KAOUARA, KATIERKPON, LALERABA, MAHANDOUGOU, MAMBIADOUGOU, NOUMOUSSO-KPASSORLA et ZANAPLEDOUGOU. Le texte extrait affiche également ZEPEKAHA dans le bloc nominatif ; l'association exacte des lignes et colonnes reste à contrôler.

**Données incertaines / non validées :**
- Les cartes contiennent des libellés supplémentaires ; ils ne sont pas assimilés à des lignes tabulaires.
- Les tableaux de Ferkessédougou, Kong et Bilimono présentent des cellules fusionnées dans l'extraction textuelle. Les nombres par localité ne sont pas déclarés fiables tant que leur position n'est pas vérifiée sur une image nette.
- Une tentative de capture visuelle des pages PDF par l'outil de consultation a échoué (erreur d'accès aux pages). La vérification visuelle des colonnes n'est donc pas réputée effectuée.
- Les anomalies TCH-01 et TCH-02 restent ouvertes. TCH-03 et TCH-04 sont ajoutées pour les divergences entre récapitulatifs régionaux et tableaux détaillés.

### 15.3 Troisième source officielle — Gbêkê : fichier consultable obtenu en ligne

Un troisième PDF officiel ANStat est maintenant effectivement retrouvé et ouvert en ligne :
https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf

Le résultat de consultation identifie explicitement le titre *Répertoire des localités — Région du Gbêkê*, RGPH 2021, ANStat, publication décembre 2024. Des pages internes et tableaux sont lisibles dans l'index documentaire, notamment la page imprimée 49 (sous-préfecture de Bounda) et la page imprimée 41 (sous-préfecture de Bouaké).

**Limite d'acquisition :** le document est désormais obtenu comme source PDF officielle consultable en ligne et son contenu est accessible à l'extraction. En revanche, son binaire n'a pas été téléchargé dans le répertoire local de travail : la tentative de téléchargement direct depuis l'environnement d'exécution échoue sur la résolution DNS. Aucune taille locale, aucun MIME local et aucun SHA-256 ne sont donc déclarés. La collecte du fichier en ligne est validée ; l'archivage binaire local reste bloqué. L'extraction détaillée du Gbêkê ne commence qu'après cette obtention en ligne et sera identifiée comme telle.

### 15.4 Journal de contrôle et statut

- Agnéby-Tiassa : transcription nominative enrichie, mais plusieurs sous-préfectures et tableaux restent incomplets.
- Tchologo : nouvelles lignes et agrégats relevés ; colonnes ambiguës non validées visuellement.
- Gbêkê : troisième PDF officiel accessible et ouvert en ligne ; copie binaire locale non obtenue.
- AGN-01 à AGN-03, TCH-01 et TCH-02 restent ouvertes ; TCH-03 et TCH-04 ajoutées.
- Aucun nom de campement individuel n'est inventé à partir du seul nombre agrégé de campements.
- Aucun changement technique : aucun code applicatif, SQL, schéma, base de données, migration, déploiement ou fusion n'a été touché.


## 16. Contrôle documentaire complémentaire — 22/12/2026

### 16.1 Agnéby-Tiassa — lignes tabulaires confirmées

Source : ANStat, *RGPH 2021 — Répertoire des localités : Région de l’Agnéby-Tiassa*, pages imprimées 23 et 27, tableaux nominatifs. Les nombres ci-dessous sont recopiés dans l'ordre des colonnes du document ; le tiret source est conservé comme tiret et n'est pas transformé en zéro.

**Sous-préfecture d’Agboville — page imprimée 23 :**

| Localité | Campements | Ménages | Population totale |
|---|---:|---:|---:|
| ADAHOU | 4 | 109 | 594 |
| AGBOVILLE | — | 18 127 | 85 409 |
| ANGO | 4 | 38 | 202 |
| BABIAHAN | — | 141 | 577 |
| BANGUIE 1 | — | 159 | 1 038 |
| BONIKRO 1 | 26 | 173 | 792 |
| ERY-MAKOUGUIE 1 | 13 | 833 | 4 180 |
| ERY-MAKOUGUIE 2 | — | 225 | 1 341 |
| GBALEKRO | 46 | 263 | 1 559 |
| GRAND-MOUTCHO | 5 | 830 | 4 334 |
| LAOGUIE | 7 | 415 | 2 061 |
| N’CHOMPO | 4 | 146 | 747 |
| OFFORIGUIE | 21 | 483 | 1 924 |
| OUANGUIE | — | 136 | 630 |

Les valeurs « population totale » sont celles de la colonne TOTAL de la table. La colonne de campements est transcrite littéralement. Le total sous-préfectoral affiché est 217 campements, 27 333 ménages et 135 082 habitants.

**Sous-préfecture d’Agboville — page imprimée 24, secteur non communal :**

| Localité | Campements | Ménages | Population totale |
|---|---:|---:|---:|
| BOKA-OHO | 1 | 486 | 2 363 |
| EHOUEGUIE | — | 324 | 2 180 |
| GRAND-YAPO | 22 | 1 204 | 7 381 |
| OFFA | 45 | 897 | 4 887 |
| OFFOMPO | 18 | 1 291 | 7 454 |
| PETIT-YAPO | — | 345 | 1 881 |
| YAPO-GARE | 1 | 301 | 1 456 |
| YAPO-KPA | — | 407 | 2 092 |

**Sous-préfecture d’Attobrou — page imprimée 27 :**

| Localité | Campements | Ménages | Population totale |
|---|---:|---:|---:|
| ATTOBROU | 24 | 1 735 | 9 915 |
| BOGUIE | 15 | 331 | 2 301 |
| COPA | 21 | 389 | 2 116 |
| SEGUIE | 14 | 588 | 4 260 |
| YADIO | 11 | 965 | 7 380 |

Le total imprimé pour Attobrou est 85 campements, 4 008 ménages et 25 972 habitants. Les chiffres des localités et les agrégats ne doivent pas être additionnés à nouveau si le tableau comporte des sous-totaux.

**Avertissement de lecture :** ces tableaux sont disponibles en extraction textuelle structurée. Les colonnes sont clairement séparées dans le HTML extrait, mais une validation par comparaison avec l'image haute résolution du PDF reste à effectuer avant clôture définitive. Les transcriptions ci-dessus sont donc « certaines dans l'extraction structurée », pas encore certifiées par contrôle visuel du binaire.

### 16.2 Tchologo — confirmation de deux anomalies par les tableaux détaillés

Sources : ANStat, *RGPH 2021 — Répertoire des localités : Région du Tchologo*, table récapitulative page imprimée 9 et tableaux détaillés pages imprimées 29, 31 et 37.

- **Bilimono (code 10101)** : tableau détaillé = 36 campements, 4 072 ménages, 28 741 habitants. Le tableau récapitulatif régional donne 35 campements, 16 localités et 28 740 habitants. Les divergences 35/36 et 28 740/28 741 sont à conserver comme anomalies ; la valeur détaillée n'est pas substituée au récapitulatif.
- **Sikolo (code 10104)** : tableau détaillé = 204 campements, 5 371 ménages, 27 733 habitants ; tableau récapitulatif régional = 114 campements, 25 localités, 27 733 habitants. La divergence de 90 campements est confirmée dans les deux rendus textuels et reste à expliquer.
- **Koumbala (code 02302)** : le tableau détaillé donne 56 campements, 2 085 ménages, 14 532 habitants, alors que le récapitulatif régional donne 37 campements, 16 localités et 14 532 habitants. **Nouvelle anomalie TCH-05** : divergence de 19 campements entre le tableau détaillé et le récapitulatif.
- **Togoniéré (code 02303)** : le tableau détaillé donne 86 campements, 2 487 ménages et 15 342 habitants ; le récapitulatif régional donne 64 campements, 18 localités et 15 342 habitants. **Nouvelle anomalie TCH-06** : divergence de 22 campements entre le tableau détaillé et le récapitulatif.
- **Ferkessédougou (code 02301)** : tableau détaillé = 381 campements, 29 865 ménages, 160 267 habitants ; récapitulatif régional = 125 campements, 28 localités, 160 267 habitants. **Nouvelle anomalie TCH-07** : divergence de 256 campements entre les deux tableaux.
- Pour Bilimono, les lignes nominatives lisibles comprennent BOUGOU, FIA, GAWY, GOROWI, HAMARADOUGOU, KALAKALA, KAWERE, KOLON, KOMOU, KONIEHE KOGNINNIN, KORON, KOROWITA, SOKOLO, TORO-KINKENE et YONDOLO. Le tableau détaillé comporte 14 lignes nominatives, alors que la liste cartographique contient davantage de libellés : ne pas les fusionner sans contrôle.
- Pour Koumbala, les lignes tabulaires lisibles sont DIONGOKAHA, KOUTCHO et NAMBEKAHA.
- Pour Togoniéré, plusieurs lignes sont lisibles, dont DIEMBALA 1, DIEMBALA 2, DIEWARAKAHA, DJELEBELE, DJEYENIN, DJO, FOGNEGUET, GBAMGA, GBANONO, KAKONO, KALAKALA, KORKANA, KROUKROSSO, MILIMININ, SEFOGNEKAHA, TOGONIERE, TOUALA 1 et TOUALA 2. La table extrait les colonnes en blocs ; les rattachements de lignes doivent être comparés à l'image avant validation finale.

**Correction de méthode :** l'anomalie TCH-04 ne doit pas être présentée comme une simple erreur de total déjà résolue : la valeur 204 apparaît bien dans le tableau détaillé de Sikolo, tandis que 114 apparaît dans le tableau récapitulatif régional. Les deux valeurs sont conservées.

### 16.3 Troisième PDF officiel — Gbêkê : contenu tabulaire récupéré, binaire non archivé

Source officielle ANStat :
https://api-rp2021.anstat.ci/documents/repertoires/3135eceb-a15c-4ef3-b146-8c296b1cc26b.pdf

Le tableau récapitulatif de la page imprimée 9 est maintenant extrait et consigné. Il indique 4 départements, 20 sous-préfectures, 8 communes, 644 localités, 566 campements et 1 352 900 habitants.

| Département | Sous-préfecture | Communes | Localités | Campements | Population |
|---|---|---:|---:|---:|---:|
| Béoumi | Andokekrenou | 0 | 19 | 12 | 16 826 |
| Béoumi | Béoumi | 1 | 50 | 70 | 85 600 |
| Béoumi | Bodokro | 1 | 34 | 56 | 37 048 |
| Béoumi | Lolobo | 0 | 13 | 8 | 11 586 |
| Béoumi | Marabadjassa | 0 | 9 | 15 | 10 664 |
| Béoumi | N’Guessankro | 0 | 17 | 10 | 15 239 |
| Béoumi | Kondrobo | 0 | 10 | 13 | 18 052 |
| Botro | Botro | 1 | 26 | 28 | 36 461 |
| Botro | Diabo | 1 | 28 | 32 | 35 761 |
| Botro | Krofoinsou | 0 | 14 | 31 | 13 402 |
| Botro | Languibonou | 0 | 32 | 23 | 32 300 |
| Bouaké | Bouaké | 1 | 144 | 157 | 832 371 |
| Bouaké | Bounda | 0 | 14 | 17 | 15 710 |
| Bouaké | Brobo | 1 | 18 | 5 | 22 780 |
| Bouaké | Djébonoua | 1 | 46 | 8 | 40 481 |
| Bouaké | Mamini | 0 | 28 | 14 | 20 509 |
| Sakassou | Ayou-Sokpa | 0 | 3 | 31 | 16 278 |
| Sakassou | Dibri-Asriko | 0 | 47 | 9 | 18 405 |
| Sakassou | Sakassou | 1 | 90 | 18 | 69 386 |
| Sakassou | Toumodi Sakassou | 0 | 2 | 9 | 4 041 |

**Statut d'acquisition :** le PDF est récupéré au sens de consultation en ligne et d'extraction de son tableau récapitulatif. La tentative de téléchargement binaire local a de nouveau échoué. Aucun fichier PDF local, aucune taille, aucun MIME et aucun SHA-256 ne sont disponibles. L'archivage binaire est donc toujours bloqué et ne doit pas être déclaré terminé.

### 16.4 Journal des anomalies

- AGN-01 à AGN-03 : restent ouvertes.
- TCH-01 : total des localités par sous-préfecture (197) contre total régional imprimé (196), reste ouvert.
- TCH-02 : alignement des colonnes issues des blocs textuels, reste ouvert.
- TCH-03 : Bilimono, divergence du nombre de campements et de la population entre récapitulatif et tableau détaillé.
- TCH-04 : Sikolo, 114 contre 204 campements.
- TCH-05 : Koumbala, 37 contre 56 campements.
- TCH-06 : Togoniéré, 64 contre 86 campements.
- TCH-07 : Ferkessédougou, 125 contre 381 campements.
- ACQ-01 : archivage binaire local du PDF Gbêkê non réalisé.
- ACQ-02 : fichiers XLS des fiches territoriales non récupérés localement.

### 16.5 Statut général

- Agnéby-Tiassa : transcription des tableaux d'Agboville et Attobrou enrichie ; autres sous-préfectures à poursuivre.
- Tchologo : anomalies de campements mieux documentées ; plusieurs tableaux nominatifs restent à vérifier visuellement.
- Gbêkê : tableau récapitulatif des 20 sous-préfectures transcrit ; tableaux nominatifs détaillés non commencés.
- Contrôle visuel des pages : non achevé.
- Archivage binaire du nouveau PDF : non achevé.
- Toutes les anomalies restent ouvertes.
- Aucun changement technique : aucun code, SQL, schéma, base de données, migration, déploiement ou fusion n'a été touché.


## 17. Gbêkê — archivage binaire obtenu et première vérification visuelle

### 17.1 Acquisition et empreinte du fichier

Le PDF officiel fourni dans la conversation a été ouvert et contrôlé comme fichier binaire réel. Il s'agit de **« Répertoire des localités — Région du Gbêkê »**, ANStat, décembre 2024.

- Nombre de pages : 94.
- Taille exacte : 29 532 008 octets.
- Format : PDF 1.4, non chiffré.
- Copie d'archive créée dans l'espace de travail : `ANStat_RGPH2021_Repertoire_localites_Gbeke_Decembre_2024.pdf`.
- SHA-256 : `d5d28a7ed3fc7dca5b2b090542d27b492e6f94b8d77bbad9f5bd1204aa9db149`.

Cette copie est une archive de travail téléchargeable depuis la conversation. Elle n'a pas été ajoutée au dépôt GitHub : le dépôt documentaire conserve les transcriptions et le journal de provenance, tandis que le PDF original est conservé séparément comme pièce source.

### 17.2 Vérification visuelle des tableaux récapitulatifs

Les images originales des pages imprimées 9 et 13 ont été rendues et comparées au texte extrait.

| Page imprimée | Tableau | Valeur du nombre de campements |
|---|---|---:|
| 9 | Tableau 1 — sous-préfectures de la région | 566 |
| 13 | Tableau régional — ensemble région | 567 |

Le contrôle visuel confirme donc une divergence réelle dans le PDF, et non une simple erreur d'extraction de texte.

Détail de rapprochement :
- Page 9, somme des campements des 20 sous-préfectures : 566.
- Page 9, sous-préfectures du département de Bouaké : 157 + 17 + 5 + 8 + 14 = 201.
- Page 9, ligne Bouaké du tableau départemental de la page 13 : 202.
- Page 13, somme des quatre départements : 184 + 114 + 202 + 67 = 567.

**Anomalie GBK-01 — ouverte :** le tableau de la page 9 et celui de la page 13 ne concordent pas sur le nombre total de campements (566 contre 567). L'écart se retrouve dans le département de Bouaké (201 par somme des sous-préfectures contre 202 sur la ligne départementale). Aucune valeur n'est corrigée ni privilégiée sans confirmation ANStat.

### 17.3 Première vérification visuelle des tableaux de sous-préfecture

Les tableaux des pages imprimées 81, 83 et 84 ont été comparés à leurs rendus visuels.

**Page 81 — Ayou-Sokpa (code 03601)**

| Localité | Campements | Ménages | Village noyau | Ensemble campements | Hommes | Femmes | Total |
|---|---:|---:|---:|---:|---:|---:|---:|
| AYAOU-SOKPA | 19 | 1 517 | 4 888 | 2 039 | 3 796 | 3 131 | 6 927 |
| SRAN-BELAKRO | 2 | 1 154 | 4 978 | 1 228 | 3 241 | 2 965 | 6 206 |
| SRAN-BONDOSSOU | 10 | 760 | 2 540 | 606 | 1 772 | 1 374 | 3 146 |
| **Ensemble sous-préfecture** | **31** | **3 431** | **12 405** | **3 873** | **8 809** | **7 469** | **16 278** |

Le rendu visuel confirme les trois lignes et les totaux affichés.

**Pages 83–84 — Dibri-Asrikro (code 03602)**

Les tableaux des deux pages ont été lus visuellement. Les premières lignes de la page 83 comprennent notamment : AFFELIKRO, AGBAYANOUAN, AHALE KPANGBASSOU, AHALEKPLI, AHUI-NIAMIENKRO, AKPOKRO, ALLOUBOTI, ANGAMANKRO, ANGAN KOUADIOKRO, ANOUGBLEKRO, APPIAKRO, ASSAMOIKRO, BAKADJASSOU, BELLA AHOUKRO, BONDA, BONDOUKOU-KPLI, DIBRI-ASRIKRO, DILA, DJONGONOUAN, FOTO-KOUAMEKRO et plusieurs localités GBANI.

La page 84 poursuit la liste avec GOGONOUAN, GOHOUNOUAN, GOLIBO, KOKONI-SAKASSOU, KOMOKONOUAN, KPETESSOU, LATANI-AKANZAKRO, LATANI KOUASSIAKAKRO, MAMELA PLI II, MAMELA-PLI I, MEBO, MOLOUKRO, N’DAKRO, N’GANDOBONOU, N’GUESSAN POKOUKRO, OUASSOU, SANGUIEKRO, SOLA-AHOUGNANOU, SOLA-BONI BROUKRO, SOLLA TENGBE, SUIBONOU et YA-ASSEKRO.

**Anomalie DIB-01 — ouverte :** page 84, ligne SUIBONOU : le tableau affiche 178 hommes, 192 femmes et un total de 192, alors que les deux effectifs sexués donnent 370. La valeur imprimée 192 est conservée comme telle dans le relevé ; 370 est seulement le résultat arithmétique du rapprochement, pas une correction officielle.

**Anomalie DIB-02 — ouverte :** page 84, ligne YA-ASSEKRO : le tableau affiche 66 hommes, 66 femmes et un total de 135. Les effectifs sexués donnent 132. La valeur imprimée 135 est conservée ; aucune correction n'est appliquée.

**Contrôle visuel effectué :** pages imprimées 9, 13, 81, 83 et 84. Ce contrôle est partiel et ne vaut pas certification des 94 pages.

### 17.4 Suite des transcriptions et contrôles

- Continuer les tableaux nominatifs des sous-préfectures du Gbêkê, page par page, en conservant les tirets comme tirets et les valeurs imprimées telles quelles.
- Étendre le contrôle visuel aux autres tableaux de Béoumi, Botro, Bouaké et Sakassou.
- Calculer les sommes des tableaux seulement comme contrôles arithmétiques séparés ; ne jamais remplacer une valeur imprimée sans preuve officielle.
- Conserver GBK-01, DIB-01 et DIB-02 ouvertes jusqu'à confirmation par une source ANStat ou une édition corrigée.
- Reprendre parallèlement les transcriptions Agnéby-Tiassa et Tchologo, sans présenter les pages non comparées visuellement comme certifiées.

### 17.5 État après réception du PDF

- PDF Gbêkê : **reçu et archivé dans l'espace de travail de cette conversation** ; empreinte SHA-256 calculée.
- Vérification visuelle : **partiellement effectuée** sur les pages 9, 13, 81, 83 et 84.
- Transcriptions Gbêkê : **en cours** ; tableaux nominatifs à poursuivre.
- Anomalies GBK-01, DIB-01 et DIB-02 : **ouvertes**.
- XLS des fiches territoriales : toujours non archivés.
- Aucun code, SQL, schéma, base de données, migration, déploiement ou fusion n'a été touché.


## 18. Gbêkê — transcription nominative de Béoumi et contrôle visuel

### 18.1 Périmètre contrôlé

Les pages imprimées 21, 22 et 23 du PDF original ont été rendues en images et lues directement. Les valeurs ci-dessous sont transcrites dans l'ordre des colonnes du document :

**Localité | Campements | Ménages recensés | Village noyau | Ensemble campements | Hommes | Femmes | Total | Rapport de masculinité**

Les tirets du PDF sont conservés comme tirets. Les valeurs n'ont pas été recalculées ni corrigées.

### 18.2 Béoumi — secteur communal, page imprimée 21

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AKADIAFOUE | 1 | 242 | 1 540 | 62 | 845 | 757 | 1 602 | 111,7 |
| ASSENGOU | 4 | 370 | 2 364 | 9 | 1 204 | 1 168 | 2 373 | 103,1 |
| ASSENZE | 1 | 161 | 866 | 47 | 515 | 398 | 913 | 129,5 |
| BELAKRO | 2 | 267 | 1 865 | 8 | 989 | 884 | 1 873 | 111,8 |
| BEOUMI | - | 5 802 | 27 412 | - | 14 472 | 12 940 | 27 412 | 111,8 |
| DIACOHOU | 5 | 287 | 1 360 | 290 | 954 | 696 | 1 650 | 137,1 |
| KONGONOUSSOU | 1 | 237 | 1 347 | 80 | 741 | 686 | 1 427 | 108,0 |
| KONGOSSOU | - | 184 | 1 347 | - | 672 | 675 | 1 347 | 99,7 |
| KONSOU | 1 | 410 | 2 574 | 226 | 1 563 | 1 237 | 2 800 | 126,3 |
| N’DEBO | - | 146 | 989 | - | 534 | 455 | 989 | 117,4 |
| N’DORI-SAKASSOU | - | 62 | 419 | - | 234 | 185 | 419 | 126,3 |
| N’GOTRAN | - | 80 | 528 | - | 274 | 254 | 528 | 107,9 |
| NIAMBRUN | 11 | 448 | 1 885 | 788 | 1 424 | 1 249 | 2 673 | 114,1 |
| N’ZUEDA | - | 184 | 1 243 | - | 639 | 605 | 1 243 | 105,6 |
| OUAOUASSI | - | 104 | 516 | - | 272 | 244 | 516 | 111,3 |
| OUAOUASSI DEMAKRO | - | 103 | 608 | - | 309 | 299 | 608 | 103,2 |
| SOLO | 1 | 134 | 856 | 70 | 496 | 430 | 926 | 115,2 |
| SOUAFOUE-DAN | 3 | 152 | 466 | 257 | 413 | 310 | 723 | 133,4 |
| SOUAFOUE-KAN | 3 | 158 | 1 066 | 9 | 574 | 501 | 1 075 | 114,6 |
| TIENDEBO | 1 | 84 | 84 | 22 | 180 | 209 | 389 | 85,9 |
| TOUNZUEBO | - | 139 | 784 | - | 434 | 350 | 784 | 123,9 |
| ZEDE-KAN | 1 | 171 | 1 008 | 38 | 524 | 521 | 1 046 | 100,6 |

Totaux imprimés de la sous-préfecture : 70 campements, 15 381 ménages, 78 851 habitants du village noyau, 6 749 habitants des campements, 44 710 hommes, 40 889 femmes, 85 600 habitants au total, rapport 109,3. La ligne « secteur communal » affiche 35 campements, 9 925 ménages, 51 408 habitants du noyau, 1 906 habitants des campements et 53 314 habitants au total.

### 18.3 Béoumi — secteur non communal, page imprimée 22

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABAYANSI | 1 | 79 | 468 | 23 | 277 | 215 | 491 | 128,7 |
| ABOUAKRO | - | 160 | 883 | - | 422 | 461 | 883 | 91,5 |
| AFOTOBO | - | 369 | 2 827 | - | 1 422 | 1 405 | 2 827 | 101,2 |
| AKA-YAOKRO | - | 32 | 263 | - | 142 | 122 | 263 | 116,5 |
| ASSAKRA | 1 | 287 | 1 331 | 47 | 676 | 702 | 1 378 | 96,2 |
| ASSEKRO | - | 102 | 555 | - | 285 | 270 | 555 | 105,9 |
| DIEVIESSOU | 6 | 766 | 4 107 | 357 | 2 312 | 2 152 | 4 464 | 107,5 |
| FARI-MBABO | - | 147 | 954 | - | 462 | 492 | 954 | 94,0 |
| FITABRO | 5 | 325 | 1 060 | 689 | 915 | 834 | 1 749 | 109,6 |
| GOLIKRO | 1 | 449 | 2 915 | 12 | 1 535 | 1 392 | 2 927 | 110,3 |
| GOYEREBO | - | 52 | 245 | - | 128 | 117 | 245 | 109,0 |
| KONGOBO | 8 | 490 | 902 | 1 471 | 1 154 | 1 219 | 2 373 | 94,6 |
| KOUBEBO-DAN | - | 187 | 926 | - | 458 | 468 | 926 | 97,7 |
| MANGRE-KAN | 1 | 44 | 419 | 5 | 211 | 213 | 424 | 99,5 |
| N’ZOUPRI | - | 126 | 975 | - | 521 | 454 | 975 | 114,9 |
| OUAOUASSI MBABO | 1 | 182 | 1 072 | 27 | 557 | 541 | 1 099 | 102,9 |

### 18.4 Béoumi — secteur non communal, suite, page imprimée 23

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| OUENGRE | - | 26 | 117 | - | 60 | 57 | 117 | 105,6 |
| SAOULETIE | - | 76 | 311 | - | 149 | 162 | 311 | 92,2 |
| YOBOUE-N’ZUE | 5 | 459 | 1 193 | 1 310 | 1 301 | 1 202 | 2 503 | 108,2 |
| ZEDE BOSSI | 1 | 93 | 618 | 42 | 320 | 339 | 660 | 94,4 |
| ZEDE DIANHOUN | 2 | 135 | 659 | 34 | 352 | 340 | 693 | 103,4 |
| ZEDE KAABO | - | 174 | 1 459 | - | 734 | 725 | 1 459 | 101,2 |
| ZEDE KOUMANBO | - | 96 | 664 | - | 348 | 316 | 664 | 110,0 |
| ZEDE KPANGBASSOU | - | 71 | 441 | - | 222 | 219 | 441 | 101,4 |
| ZEDE MONEBO | - | 108 | 545 | - | 273 | 272 | 545 | 100,4 |
| ZEDE SAHOUNTY | 1 | 165 | 954 | 40 | 40 | 481 | 994 | 106,6 |
| ZEDE TIESSO | - | 82 | 356 | - | 181 | 176 | 356 | 103,0 |
| ZEDE-N’DREBO | 2 | 174 | 224 | 786 | 520 | 490 | 1 010 | 106,1 |

La page 23 répète les totaux de la sous-préfecture et du secteur non communal : 70 campements et 35 campements respectivement.

### 18.5 Anomalies à conserver ouvertes

Le contrôle visuel confirme que les valeurs suivantes sont bien celles imprimées dans les tableaux :

- **BEO-01 — ZEDE SAHOUNTY, page 23 :** 40 hommes + 481 femmes = 521, mais le total imprimé est 994. Le rapport imprimé est 106,6. Incohérence forte, à faire confirmer par l'ANStat.
- **BEO-02 — ZEDE BOSSI, page 23 :** 320 hommes + 339 femmes = 659, mais le total imprimé est 660.
- **BEO-03 — ZEDE DIANHOUN, page 23 :** 352 hommes + 340 femmes = 692, mais le total imprimé est 693.
- **BEO-04 — ZEDE TIESSO, page 23 :** 181 hommes + 176 femmes = 357, mais le total imprimé est 356.
- **BEO-05 — N’ZUEDA, page 21 :** 639 hommes + 605 femmes = 1 244, alors que le total imprimé est 1 243.
- **BEO-06 — ZEDE-KAN, page 21 :** 524 hommes + 521 femmes = 1 045, alors que le total imprimé est 1 046.
- **BEO-07 — ASSENGOU, page 21 :** 1 204 hommes + 1 168 femmes = 2 372, alors que le total imprimé est 2 373.
- **BEO-08 — ZEDE-N’DREBO, page 23 :** les valeurs imprimées du noyau et de l'ensemble campements sont conservées ; le rapprochement avec les sous-totaux devra être fait après transcription de la page suivante ou de la table complète, sans supposer une erreur.

Ces contrôles arithmétiques ne constituent pas des corrections. Les valeurs officielles imprimées restent intactes dans la transcription.

### 18.6 Statut de contrôle

- Pages imprimées 21, 22 et 23 : **lecture visuelle effectuée**.
- Tableau communal de Béoumi : **22 lignes de localités transcrites**.
- Tableau non communal de Béoumi : **28 lignes de localités transcrites sur deux pages**.
- Anomalies BEO-01 à BEO-08 : **ouvertes**.
- Les autres sous-préfectures de Béoumi, puis les départements de Botro, Bouaké et Sakassou restent à transcrire et à vérifier visuellement.
- Aucune donnée du PDF n'a été modifiée ; aucune modification technique de l'application ou de la base de données n'a été effectuée.


## 19. Gbêkê — tableaux supplémentaires vérifiés visuellement

Source : PDF officiel ANStat « Répertoire des localités — Région du Gbêkê », décembre 2024. Pages imprimées 25, 26, 29, 31, 33 et 35 ont été rendues en images et contrôlées visuellement. Colonnes : localité ; campements ; ménages ; village noyau ; ensemble campements ; hommes ; femmes ; total ; rapport masculin.

### 19.1 Bodokro — page 25
Ensemble sous-préfecture : 56 campements ; 5 223 ménages ; 32 112 noyau ; 4 936 ensemble campements ; 18 842 hommes ; 18 206 femmes ; 37 048 total ; rapport 103,5. Secteur communal : 13 ; 2 540 ; 16 642 ; 1 053 ; 9 186 ; 8 509 ; 17 695 ; 108,0.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABIKRO | 2 | 90 | 594 | 40 | 363 | 272 | 634 | 133,5 |
| AGBA-KOUASSIKRO | 1 | 64 | 23 | 602 | 280 | 345 | 625 | 81,3 |
| AHOKOKRO | - | 183 | 1 424 | - | 702 | 722 | 1 424 | 97,2 |
| AKA-KOFFIKRO | 2 | 73 | 506 | 184 | 417 | 274 | 690 | 152,1 |
| ALLOUKROU-YAKRO | - | 25 | 197 | - | 99 | 97 | 197 | 102,2 |
| ANGBERKO | 1 | 42 | 256 | 41 | 166 | 131 | 297 | 126,6 |
| ANGOÜA KOUAMEKRO | - | 67 | 494 | - | 225 | 269 | 494 | 83,9 |
| APPOBINOU | - | 64 | 427 | - | 213 | 215 | 427 | 99,0 |
| BABROUKRO | 2 | 111 | 794 | 71 | 501 | 364 | 865 | 137,8 |
| BODOKRO | 1 | 938 | 5 087 | 28 | 2 762 | 2 353 | 5 115 | 117,4 |
| BOUAKRO | - | 57 | 354 | - | 164 | 190 | 354 | 86,1 |
| DIBIEKRO | - | 35 | 227 | - | 147 | 80 | 227 | 182,9 |
| DIBINOU | - | 71 | 715 | - | 363 | 352 | 715 | 103,0 |
| KOKOTIKRO | 2 | 123 | 631 | 75 | 367 | 339 | 706 | 108,1 |
| KOLIKRO AHOUNGNANOU | 1 | 113 | 826 | 6 | 420 | 412 | 832 | 101,8 |
| KONANKRO | - | 54 | 291 | - | 136 | 154 | 291 | 88,4 |
| KONGOSSOU N’DRI-KOFFIKRO | 1 | 181 | 1 632 | 6 | 879 | 759 | 1 638 | 115,8 |
| KOUAKOU BAKAKRO | - | 62 | 531 | - | 278 | 253 | 531 | 110,0 |
| PETENOU | - | 103 | 879 | - | 379 | 500 | 879 | 75,7 |
| SAMOIKRO | - | 31 | 292 | - | 131 | 161 | 292 | 81,6 |
| TIONANKANSI | - | 53 | 462 | - | 196 | 266 | 462 | 73,4 |

### 19.2 Bodokro — page 26, secteur non communal
Totaux imprimés : 43 campements ; 2 683 ménages ; 15 470 noyau ; 3 883 ensemble campements ; 9 656 hommes ; 9 697 femmes ; 19 353 total ; rapport 99,6.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AGBANOU DOUKOUKRO | - | 63 | 619 | - | 321 | 297 | 619 | 108,2 |
| AKOUMIANKRO | 4 | 209 | 1 120 | 416 | 723 | 813 | 1 536 | 88,9 |
| ALLEKRO | 4 | 260 | 1 903 | 112 | 1 014 | 1 001 | 2 015 | 101,3 |
| ASSAKRO | 1 | 228 | 1 862 | 66 | 1 013 | 915 | 1 928 | 110,8 |
| GOLI KPANGBASSOU | 10 | 469 | 2 314 | 882 | 1 463 | 1 733 | 3 196 | 84,4 |
| GUIENZOUKRO | 6 | 255 | 676 | 1 318 | 1 069 | 924 | 1 994 | 115,7 |
| KONGODJAN | - | 212 | 1 257 | - | 600 | 658 | 1 257 | 91,2 |
| KOUAKOUKRO | 1 | 105 | 302 | 540 | 436 | 406 | 621 | 91,8 |
| N’DAKRO | - | 106 | 621 | - | 297 | 324 | 621 | 91,8 |
| N’DRI KOUAKOUKRO | 6 | 117 | 615 | 230 | 446 | 399 | 845 | 111,9 |
| PLI-AKARRO | 1 | 352 | 2 368 | 39 | 1 169 | 1 237 | 2 407 | 94,5 |
| SAFOUKRO | 1 | 89 | 588 | 60 | 358 | 290 | 648 | 123,7 |
| ZANGOKRO | 9 | 218 | 1 226 | 220 | 745 | 701 | 1 446 | 106,3 |

### 19.3 Lolobo — page 29
Totaux sous-préfecture et secteur non communal : 8 campements ; 1 592 ménages ; 11 430 noyau ; 156 ensemble campements ; 5 790 hommes ; 5 796 femmes ; 11 586 total ; rapport 99,9.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AGBANOU | 2 | 184 | 1 551 | 32 | 807 | 776 | 1 583 | 104,0 |
| AHOUNZE | - | 355 | 2 353 | - | 1 229 | 1 124 | 2 353 | 109,3 |
| AHOUNZE KOUADIOKRO | - | 121 | 604 | - | 293 | 311 | 604 | 94,2 |
| ALLOKO SAKASSOU | - | 105 | 759 | - | 363 | 397 | 759 | 91,5 |
| APPANI MANGOUAKRO | 1 | 18 | 148 | 39 | 92 | 95 | 187 | 96,7 |
| ASSEKRO | 3 | 81 | 648 | 17 | 360 | 306 | 665 | 117,6 |
| DEMAKRO | - | 50 | 545 | - | 270 | 275 | 545 | 98,1 |
| DIERIBANOUAN | - | 62 | 593 | - | 290 | 303 | 593 | 95,5 |
| DRIMBO | - | 127 | 1 030 | - | 484 | 546 | 1 030 | 88,8 |
| KONGOLA | 2 | 40 | 174 | 68 | 127 | 115 | 242 | 110,1 |
| KUINDJANDA | - | 125 | 1 185 | - | 573 | 612 | 1 185 | 93,6 |
| LOLOBO | - | 204 | 921 | - | 455 | 466 | 921 | 97,6 |
| N’ZENGOUANOU | - | 120 | 920 | - | 449 | 471 | 920 | 95,5 |

### 19.4 Marabadjassa — page 31
Totaux sous-préfecture et secteur non communal : 15 campements ; 1 870 ménages ; 9 025 noyau ; 1 639 ensemble campements ; 5 673 hommes ; 4 991 femmes ; 10 664 total ; rapport 113,7.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ALLOKOKRO | - | 37 | 291 | - | 164 | 127 | 291 | 129,2 |
| BLIMPLO | 1 | 97 | 444 | 128 | 275 | 297 | 572 | 92,5 |
| KAMONOU | - | 49 | 198 | - | 99 | 98 | 198 | 101,1 |
| KPETESSOU | - | 94 | 468 | - | 242 | 226 | 468 | 107,0 |
| MANGOUA OKOUKRO | 3 | 174 | 763 | 135 | 466 | 431 | 898 | 108,1 |
| MARABADJASSA | 2 | 910 | 3 832 | 320 | 2 196 | 1 956 | 4 152 | 112,2 |
| PLIKRO | 2 | 161 | 318 | 899 | 624 | 593 | 1 217 | 105,2 |
| TOUDJAN 1 | 3 | 154 | 1 467 | 91 | 790 | 768 | 1 558 | 102,9 |
| TOUDJAN 2 | 4 | 194 | 1 244 | 66 | 816 | 494 | 1 310 | 165,4 |

### 19.5 N’Guessankro — page 33
Totaux sous-préfecture et secteur non communal : 10 campements ; 2 198 ménages ; 13 518 noyau ; 1 721 ensemble campements ; 7 533 hommes ; 7 706 femmes ; 15 239 total ; rapport 97,8.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ADJOKRO | - | 71 | 622 | - | 296 | 326 | 622 | 90,9 |
| ADOHOUSSOU | 1 | 198 | 971 | 287 | 614 | 644 | 1 258 | 95,4 |
| AGBAYANSI | - | 74 | 435 | - | 224 | 210 | 435 | 106,5 |
| AHOULIKRO | - | 118 | 809 | - | 390 | 419 | 809 | 93,2 |
| ANGOUAKRO | - | 105 | 492 | - | 241 | 251 | 492 | 96,2 |
| KISSIKRO | 1 | 43 | 338 | 13 | 184 | 167 | 351 | 110,1 |
| KONANBLEKRO | - | 78 | 510 | - | 243 | 266 | 510 | 91,3 |
| KONGOKRO | - | 63 | 317 | - | 160 | 158 | 317 | 101,3 |
| KONGOSSOU KOUADIOKRO | 2 | 189 | 1 090 | 151 | 587 | 654 | 1 241 | 89,7 |
| KONGOTI | - | 61 | 725 | - | 384 | 342 | 725 | 112,4 |
| KOUADIO-FINKRO | 1 | 72 | 465 | 25 | 252 | 238 | 490 | 105,8 |
| MESSOUKRO | 3 | 259 | 1 471 | 909 | 1 200 | 1 180 | 2 380 | 101,7 |
| MINAMBO | 1 | 113 | 852 | 10 | 440 | 422 | 862 | 104,3 |
| MYAN-GOKRO | - | 238 | 1 325 | - | 614 | 711 | 1 325 | 86,5 |
| N’GUESSANKRO | - | 161 | 791 | - | 371 | 421 | 791 | 88,1 |
| OUANGALI | 1 | 96 | 289 | 326 | 313 | 302 | 615 | 103,5 |
| PLIBO | - | 259 | 2 016 | - | 1 020 | 996 | 2 016 | 102,4 |

### 19.6 Kondrobo — page 35
Totaux sous-préfecture et secteur non communal : 13 campements ; 2 534 ménages ; 15 667 noyau ; 2 385 ensemble campements ; 9 653 hommes ; 8 400 femmes ; 18 052 total ; rapport 114,9.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|
| ANCIEN-BOUREBO | 1 | 200 | 1 223 | 81 | 698 | 606 | 1 304 | 115,2 |
| BOUREBO | 1 | 352 | 2 357 | 130 | 1 337 | 1 150 | 2 487 | 116,2 |
| KENDE-DAN | 3 | 209 | 982 | 468 | 747 | 703 | 1 450 | 106,2 |
| KENDE-KAN | - | 113 | 811 | - | 428 | 383 | 811 | 111,9 |
| KOKOFLE | 1 | 181 | 1 330 | 74 | 808 | 596 | 1 404 | 135,5 |
| KONDROBO | 4 | 446 | 2 205 | 847 | 595 | 1 458 | 3 052 | 109,4 |
| KOUASSI KOUAMEKRO | - | 347 | 2 028 | - | 1 015 | 1 013 | 2 028 | 100,2 |
| KOYARABO | 1 | 201 | 1 383 | 144 | 860 | 667 | 1 527 | 128,8 |
| ROUSSE | 1 | 141 | 1 085 | 44 | 611 | 518 | 1 129 | 118,0 |
| TOTOKRO | 1 | 344 | 2 263 | 597 | 1 555 | 1 305 | 2 860 | 119,2 |

### 19.7 Anomalies ouvertes
- **BEO-09 — Bodokro, page 26, KOUAKOUKRO :** 436 hommes + 406 femmes = 842, mais total imprimé 621. Valeur source conservée.
- **BEO-10 — Bodokro, page 26, GUIENZOUKRO :** 1 069 + 924 = 1 993, total imprimé 1 994.
- **BEO-11 — Bodokro, page 25, ABIKRO :** 363 + 272 = 635, total imprimé 634.
- **BEO-12 — Bodokro, page 25, AGBA-KOUASSIKRO :** noyau 23 et ensemble campements 602, total imprimé 625 ; valeur conservée sans interprétation.
- BEO-01 à BEO-08 restent ouvertes. Les autres lignes n’ont pas encore fait l’objet d’un audit arithmétique exhaustif.

### 19.8 État de progression
Contrôle visuel effectué sur les pages imprimées 25, 26, 29, 31, 33 et 35. Les sous-préfectures de Bodokro, Lolobo, Marabadjassa, N’Guessankro et Kondrobo sont transcrites dans cette section. Il reste à terminer les tableaux de Béoumi et à vérifier le rapprochement départemental, puis à traiter Botro (pages 62–74), Bouaké (40–57) et Sakassou (78–93), dans l’ordre du sommaire. Aucune donnée source n’a été corrigée. Aucun code, SQL, schéma, base de données, déploiement ou fusion n’a été touché.


## 20. Béoumi — complément final : Ando-Kekrenou

Le contrôle du sommaire et des pages rendues a révélé que la page imprimée 19, tableau d’Ando-Kekrenou, n’était pas encore transcrite dans le présent référentiel. La page 18 est la carte de la sous-préfecture ; la page 20 est la carte de Béoumi. Le tableau ci-dessous a été lu sur le rendu visuel de la page 19.

**Ando-Kekrenou — page 19.** Totaux imprimés : 12 campements ; 2 618 ménages ; 15 602 habitants du village noyau ; 1 224 habitants dans l’ensemble des campements ; 9 073 hommes ; 7 753 femmes ; 16 826 habitants au total ; rapport de masculinité 117,0. Le tableau indique le même total pour l’ensemble de la sous-préfecture et le secteur non communal.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AGONASSOU 1 | - | 69 | 477 | - | 238 | 239 | 477 | 99,6 |
| AGONASSOU 2 | - | 130 | 739 | - | 376 | 363 | 739 | 103,8 |
| ANDO | 1 | 259 | 1 449 | 17 | 759 | 706 | 1 466 | 107,5 |
| BONIKRO | - | 79 | 407 | - | 234 | 173 | 407 | 134,8 |
| DEKRETA | 2 | 136 | 817 | 72 | 489 | 400 | 889 | 122,5 |
| DJAMALA-NZUE | - | 68 | 388 | - | 216 | 172 | 388 | 125,2 |
| KEKRENOU | - | 304 | 1 320 | - | 706 | 613 | 1 320 | 115,2 |
| KENEFOUE | 2 | 152 | 846 | 247 | 611 | 482 | 1 093 | 126,8 |
| KOUADIO SAKASSOU | - | 123 | 924 | - | 547 | 377 | 924 | 144,8 |
| KOUEBO-KAN | - | 44 | 631 | - | 401 | 231 | 631 | 173,9 |
| KPALEBO | - | 55 | 315 | - | 173 | 142 | 315 | 122,4 |
| LINGUEBO | 4 | 269 | 1 694 | 558 | 1 195 | 1 057 | 2 252 | 113,0 |
| MANDANOU | 1 | 228 | 1 525 | 60 | 870 | 715 | 1 585 | 121,7 |
| MANGRE-DAN | 1 | 139 | 722 | 125 | 493 | 354 | 847 | 139,1 |
| SOKPA | 1 | 200 | 913 | 145 | 564 | 495 | 1 058 | 113,9 |
| TIESSOU AMOINKRO | - | 62 | 393 | - | 180 | 214 | 393 | 84,2 |
| TIESSOU 1 | - | 57 | 313 | - | 143 | 170 | 313 | 83,9 |
| TIESSOU-DEMAKRO | - | 106 | 748 | - | 367 | 381 | 748 | 96,4 |
| TIESSOU-LINGUEBO | - | 138 | 980 | - | 512 | 468 | 980 | 109,3 |

**Contrôle Béoumi :** le sommaire annonce les sous-préfectures d’Ando-Kekrenou (18–19), Béoumi (20–23), Bodokro (24–26), Lolobo (28–29), Marabadjassa (30–31), N’Guessankro (32–33) et Kondrobo (34–35). Les pages de tableaux correspondantes sont maintenant représentées dans les sections précédentes et dans cette section. Les pages 18 et 20 sont des cartes, et la page 27 est une page intercalaire/illustrée ; elles ne contiennent pas de tableau statistique à transcrire. Les anomalies BEO-01 à BEO-12 restent ouvertes.

## 21. Botro — tableaux transcrits après rendu visuel des pages 62 à 74

Les pages imprimées 62 à 74 ont été rendues en images et examinées. Les pages 62, 66 et 70/72 sont des cartes de sous-préfecture ; les pages 65 et 69 sont des pages photographiques. Les tableaux statistiques se trouvent aux pages 63–64 (Botro), 67–68 (Diabo), 71 (Krofoinsou) et 73–74 (Languibonou). Les transcriptions ci-dessous conservent l’ordre des colonnes du document source : localité ; campements ; ménages ; village noyau ; ensemble campements ; hommes ; femmes ; total ; rapport de masculinité.

### 21.1 Sous-préfecture de Botro — page 63, secteur communal

Totaux imprimés de la sous-préfecture : 28 campements ; 5 547 ménages ; 35 182 noyau ; 1 279 ensemble campements ; 18 482 hommes ; 17 979 femmes ; 36 461 total ; rapport 102,8. Secteur communal : 26 ; 5 094 ; 31 883 ; 1 266 ; 16 913 ; 16 236 ; 33 149 ; 104,2.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABEY-AHOUGNASSOU | - | 56 | 593 | - | 316 | 277 | 593 | 114,1 |
| ABEY-KOUADIOKRO | - | 69 | 714 | - | 334 | 380 | 714 | 88,0 |
| ADIEBONOU | - | 52 | 1 145 | - | 610 | 535 | 1 145 | 114,0 |
| BAMELA | - | 135 | 936 | - | 463 | 473 | 936 | 98,0 |
| BOTRO | - | 2 944 | 15 990 | - | 8 191 | 7 799 | 15 990 | 105,0 |
| DEMAKRO | 1 | 64 | 279 | 3 | 129 | 153 | 282 | 84,1 |
| DILA-BROUKRO | - | 70 | 1 015 | - | 520 | 495 | 1 015 | 105,1 |
| DILA-KOUAKOUKRO | - | 113 | 847 | - | 458 | 389 | 847 | 117,7 |
| DJEDOU-AHOUNZE | 1 | 126 | 930 | 30 | 483 | 477 | 960 | 101,3 |
| DJEDOU-PLI | - | 85 | 564 | - | 277 | 287 | 564 | 96,7 |
| KOMO | - | 85 | 508 | - | 241 | 266 | 508 | 90,5 |
| KOUKROUTIE | - | 187 | 1 382 | - | 707 | 675 | 1 382 | 104,9 |
| KOUMAMBO | 5 | 98 | 341 | 292 | 319 | 314 | 633 | 101,7 |
| KPLI-YEBOUESSOU | 2 | 126 | 292 | 202 | 252 | 242 | 494 | 103,9 |
| M’GBOKOUAKOUKRO | - | 31 | 266 | - | 160 | 107 | 266 | 149,5 |
| N’DOUAKRO | 1 | 67 | 739 | 56 | 385 | 410 | 795 | 93,8 |
| TAKRA-ADIEKRO | 1 | 153 | 1 015 | 33 | 527 | 521 | 1 048 | 101,0 |
| TAKRA-KONGODJAN | - | 100 | 747 | - | 431 | 315 | 747 | 136,9 |
| TAKRA-MANGOUAKRO | - | 115 | 1 469 | - | 752 | 717 | 1 469 | 104,9 |
| TOTOKRO | 15 | 225 | 613 | 650 | 648 | 614 | 1 263 | 105,5 |
| ZAGBLA | - | 36 | 256 | - | 105 | 151 | 256 | 69,2 |
| ZANIKRO | - | 157 | 1 243 | - | 605 | 639 | 1 243 | 94,7 |

### 21.2 Sous-préfecture de Botro — page 64, secteur non communal

Totaux imprimés : 28 campements ; 5 547 ménages ; 35 182 noyau ; 1 279 ensemble campements ; 18 482 hommes ; 17 979 femmes ; 36 461 total ; rapport 102,8. Secteur non communal : 2 ; 453 ; 3 299 ; 13 ; 1 569 ; 1 743 ; 3 312 ; 90,0.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| DELAKRO | 1 | 156 | 1 264 | 7 | 589 | 682 | 1 271 | 86,4 |
| GOSSOLI-KONANKRO | - | 104 | 635 | - | 310 | 326 | 635 | 95,1 |
| POKOU-YAOKRO | - | 107 | 878 | - | 428 | 449 | 878 | 95,3 |
| TIONANKRO | 1 | 86 | 522 | 6 | 242 | 285 | 528 | 84,8 |

### 21.3 Sous-préfecture de Diabo — page 67, secteur communal

Totaux imprimés de la sous-préfecture : 32 campements ; 5 539 ménages ; 29 683 noyau ; 6 078 ensemble campements ; 17 755 hommes ; 18 006 femmes ; 35 761 total ; rapport 98,6. Secteur communal : 8 ; 4 688 ; 27 666 ; 1 785 ; 14 526 ; 14 925 ; 29 451 ; 97,3.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ADJEKRO | 1 | 240 | 1 636 | 68 | 873 | 831 | 1 704 | 105,1 |
| AGBAKRO | - | 320 | 2 206 | - | 1 156 | 1 050 | 2 206 | 110,1 |
| AKOKOKRO | - | 49 | 352 | - | 180 | 172 | 352 | 104,3 |
| DIABO | 1 | 1 413 | 7 052 | 704 | 3 834 | 3 922 | 7 756 | 97,8 |
| DJAHA ANDOKRO | - | 65 | 568 | - | 281 | 287 | 568 | 98,2 |
| GROH | - | 158 | 985 | - | 512 | 474 | 985 | 108,0 |
| KITIPO | 1 | 30 | 139 | 34 | 90 | 84 | 173 | 107,6 |
| KOKOKRO | - | 91 | 382 | - | 171 | 210 | 382 | 81,4 |
| KONAN KPINKRO | - | 123 | 675 | - | 294 | 381 | 675 | 77,2 |
| KOUASSI GOLIKRO | - | 310 | 1 699 | - | 829 | 870 | 1 699 | 95,3 |
| KONDOUBO | 2 | 198 | 1 528 | 256 | 871 | 913 | 1 784 | 95,5 |
| LANGBO | - | 207 | 1 133 | - | 537 | 597 | 1 133 | 90,00 |
| MESSOUKRO | - | 69 | 608 | - | 280 | 328 | 608 | 85,5 |
| N’DOUMOUKRO | - | 231 | 1 267 | - | 607 | 660 | 1 267 | 91,9 |
| N’GATTAKRO | 1 | 79 | 438 | 192 | 314 | 316 | 630 | 99,3 |
| N’GUESSAN KOUAMEKRO | 1 | 79 | 336 | 271 | 308 | 299 | 607 | 102,8 |
| SELAKRO | - | 97 | 545 | - | 241 | 303 | 545 | 79,4 |
| SINZEKRO | 1 | 207 | 952 | 260 | 551 | 661 | 1 212 | 83,4 |
| SOUSSOUBO | - | 124 | 668 | - | 348 | 320 | 668 | 108,6 |
| TELEBOKAN | - | 112 | 1 140 | - | 571 | 569 | 1 140 | 100,4 |
| TELEBOKPLI | - | 195 | 1 224 | - | 605 | 620 | 1 224 | 97,6 |
| TIKAKRO | - | 117 | 866 | - | 438 | 428 | 866 | 102,2 |
| YOMIEN KOUADIOKRO | - | 175 | 1 266 | - | 635 | 630 | 1 266 | 100,8 |

### 21.4 Sous-préfecture de Diabo — page 68, secteur non communal

Totaux imprimés de la sous-préfecture : 32 campements ; 5 539 ménages ; 29 683 noyau ; 6 078 ensemble campements ; 17 755 hommes ; 18 006 femmes ; 35 761 total ; rapport 98,6. Secteur non communal : 24 ; 851 ; 2 017 ; 4 293 ; 3 229 ; 3 081 ; 6 310 ; 104,8.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ADJONOU | - | 49 | 512 | - | 248 | 263 | 512 | 94,4 |
| ASSEKRO | - | 39 | 491 | - | 232 | 259 | 491 | 89,4 |
| KONANBLEKRO | 4 | 156 | 187 | 1 028 | 638 | 577 | 1 215 | 110,4 |
| LANGAMA | 8 | 214 | 402 | 1 112 | 800 | 714 | 1 514 | 112,1 |
| N’GATTA KOFFIKRO | 12 | 393 | 426 | 2 153 | 1 311 | 1 268 | 2 579 | 103,4 |

### 21.5 Sous-préfecture de Krofoinsou — page 71

Totaux imprimés : 31 campements ; 1 999 ménages ; 8 491 noyau ; 4 911 ensemble campements ; 6 886 hommes ; 6 516 femmes ; 13 402 total ; rapport 105,7. Le secteur communal et le secteur non communal sont tous deux indiqués à 31 campements et aux mêmes totaux.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ALLAKRO | - | 34 | 221 | - | 108 | 113 | 221 | 95,3 |
| BALLEKRO | 2 | 111 | 335 | 424 | 392 | 367 | 759 | 106,9 |
| KOUABOUMANSOU | - | 71 | 484 | - | 237 | 247 | 484 | 95,7 |
| KOUAKOU KREMEKRO | 1 | 125 | 1 045 | 13 | 514 | 545 | 1 058 | 94,4 |
| KROFOINSOU | 12 | 486 | 1 301 | 1 219 | 1 297 | 1 223 | 2 520 | 106,0 |
| LOUGBONOU TOTOKRAKRO | - | 163 | 1 032 | - | 548 | 484 | 1 032 | 113,1 |
| NAMOUEKOUNGBA | 2 | 75 | 294 | 136 | 243 | 187 | 430 | 129,9 |
| N’GATTA KONGOUKEKRO | - | 70 | 461 | - | 211 | 250 | 461 | 84,7 |
| N’GORANKRO | 2 | 92 | 197 | 997 | 696 | 498 | 1 194 | 139,7 |
| N’GUESSAN-KANKRO | 8 | 239 | 543 | 1 184 | 878 | 849 | 1 727 | 103,4 |
| PLANHAN NAMOUENOU | - | 99 | 623 | - | 326 | 297 | 623 | 109,6 |
| PLIKE-SOMOLO | - | 94 | 491 | - | 236 | 255 | 491 | 92,5 |
| PLIKE-TOTOKRO | 3 | 327 | 1 436 | 899 | 1 162 | 1 173 | 2 335 | 99,1 |
| TIEVIESSOU | 1 | 13 | 28 | 39 | 39 | 27 | 67 | 142,3 |

### 21.6 Sous-préfecture de Languibonou — pages 73 et 74

Totaux imprimés : 23 campements ; 5 224 ménages ; 28 173 noyau ; 4 127 ensemble campements ; 15 449 hommes ; 16 851 femmes ; 32 300 total ; rapport 91,7. Les totaux sont répétés pour le secteur non communal.

**Page 73 :**

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABOLE KOUASSIKRO | - | 63 | 337 | - | 163 | 174 | 337 | 93,3 |
| ABOLIKRO | 8 | 570 | 2 042 | 2 036 | 2 044 | 2 034 | 4 078 | 100,5 |
| AKPROABO | - | 114 | 769 | - | 364 | 405 | 769 | 89,8 |
| ANDOKRO KOUAKOU | - | 129 | 625 | - | 300 | 325 | 625 | 92,5 |
| ANGOKOUN KPANGBASSOU | - | 94 | 548 | - | 241 | 307 | 548 | 78,6 |
| ANGOUA YAOKRO | - | 146 | 733 | - | 402 | 331 | 733 | 121,5 |
| AOUGNANFOUTOU | 2 | 233 | 1 299 | 24 | 632 | 690 | 1 323 | 91,6 |
| ASSAN KOUASSIKRO | - | 19 | 115 | - | 59 | 56 | 115 | 105,7 |
| ASSIEBLENOU | - | 144 | 890 | - | 439 | 451 | 890 | 97,2 |
| ASSINZE | 1 | 110 | 788 | 16 | 438 | 366 | 804 | 119,7 |
| BOUAKRO | - | 23 | 163 | - | 72 | 91 | 163 | 79,1 |
| BOUKEBO | 1 | 391 | 2 746 | 49 | 1 334 | 1 460 | 2 795 | 91,4 |
| GBANGAOUKAN | - | 118 | 699 | - | 313 | 386 | 699 | 81,1 |
| GBANGAO-KPLI | - | 111 | 806 | - | 355 | 450 | 806 | 78,9 |
| GBEHEKE | 2 | 236 | 1 376 | 46 | 720 | 702 | 1 422 | 102,6 |
| GOLIKRO | - | 123 | 613 | - | 268 | 346 | 613 | 77,4 |
| KATOKOSSOU | - | 103 | 868 | - | 430 | 438 | 868 | 98,3 |
| KIMOUKRO | - | 93 | 438 | - | 210 | 227 | 438 | 92,6 |
| KLEMEKRO | 2 | 313 | 1 508 | 213 | 759 | 962 | 1 721 | 78,9 |
| KONDEHINOU | 1 | 195 | 747 | 667 | 681 | 733 | 1 414 | 93,0 |
| KOUADIO BONOU | - | 53 | 296 | - | 143 | 153 | 296 | 93,1 |
| KOUAKOUBLEKRO | - | 120 | 503 | - | 234 | 270 | 503 | 86,7 |
| KOUAME YAOKRO | - | 95 | 646 | - | 297 | 349 | 646 | 85,2 |
| LANGUIBONOU | - | 366 | 1 666 | - | 771 | 895 | 1 666 | 86,1 |
| LANGUIKRO | - | 64 | 354 | - | 169 | 185 | 354 | 91,4 |
| LOKANOUAN | - | 79 | 554 | - | 240 | 314 | 554 | 76,4 |
| LOSSINKRO | 1 | 96 | 504 | 99 | 283 | 319 | 603 | 88,7 |

**Page 74 :**

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| OUESSENZUE | - | 91 | 495 | - | 242 | 253 | 495 | 95,8 |
| SAHEBO | 1 | 109 | 825 | 36 | 410 | 450 | 861 | 91,1 |
| SANGROBO | 2 | 179 | 812 | 332 | 541 | 603 | 1 144 | 89,8 |
| SAOUNDI | - | 273 | 1 846 | - | 856 | 990 | 1 846 | 86,4 |
| YRASSUENOU | 2 | 371 | 1 563 | 609 | 1 037 | 1 135 | 2 172 | 91,4 |

### 21.7 Anomalies et points à revoir

Les valeurs des tableaux ont été copiées telles qu’elles apparaissent sur les rendus. Les contrôles arithmétiques ci-dessous sont des signaux de vérification, pas des corrections :
- **BOT-01 — Botro, page 63, DEMAKRO :** 129 hommes + 153 femmes = 282, cohérent avec le total imprimé ; aucun écart.
- **BOT-02 — Botro, page 63, TOTOKRO :** 648 + 614 = 1 262, alors que le total imprimé est 1 263.
- **BOT-03 — Botro, page 64, DELAKRO :** 589 + 682 = 1 271, cohérent.
- **BOT-04 — Diabo, page 67, ADJEKRO :** 873 + 831 = 1 704, cohérent.
- **BOT-05 — Diabo, page 67, KONDOUBO :** 871 + 913 = 1 784, cohérent.
- **BOT-06 — Diabo, page 68, KONANBLEKRO :** 638 + 577 = 1 215, cohérent.
- **BOT-07 — Krofoinsou, page 71, TIEVIESSOU :** 39 + 27 = 66, alors que le total imprimé est 67.
- **BOT-08 — Languibonou, page 73, AOUGNANFOUTOU :** 632 + 690 = 1 322, total imprimé 1 323.
- **BOT-09 — Languibonou, page 73, KLEMEKRO :** 759 + 962 = 1 721, cohérent.
- **BOT-10 — Languibonou, page 74, SAHEBO :** 410 + 450 = 860, total imprimé 861.
- **BOT-11 — Languibonou, page 74, SAOUND I :** le nom est lu sur le rendu comme « SAOUND I » (espacement visuel) ; conserver provisoirement cette lecture et vérifier le libellé sur un agrandissement.
- Les totaux de sous-préfecture et de secteur, ainsi que les rapports, n’ont pas encore fait l’objet d’un audit arithmétique exhaustif. Les anomalies sont ouvertes.

### 21.8 État d'avancement

- Béoumi : complément Ando-Kekrenou page 19 transcrit ; pages 18 et 20 identifiées comme cartes ; la couverture des tableaux du département est désormais complète selon le sommaire, sous réserve des anomalies BEO-01 à BEO-12 et d’un contrôle de cohérence global.
- Botro : pages 62–74 rendues et examinées ; tableaux des sous-préfectures de Botro, Diabo, Krofoinsou et Languibonou transcrits depuis les pages 63–64, 67–68, 71 et 73–74.
- Aucune valeur source n’a été corrigée ou remplacée par une estimation.
- Bouaké (pages 40–57), puis Sakassou (pages 78–93) restent à traiter dans cet ordre.
- Aucun code, SQL, schéma, base de données, Supabase, déploiement, fusion ou branche principale n’a été modifié.


## 22. Bouaké — début de transcription, page 41

Le bloc Bouaké (pages imprimées 40–47) a été rendu en images. La page 40 est la carte de la sous-préfecture ; la page 41 est le premier tableau statistique. Transcription ci-dessous effectuée à partir du rendu visuel de la page 41.

**Sous-préfecture de Bouaké — page 41.** Totaux imprimés de la sous-préfecture : 158 campements ; 152 187 ménages ; 825 865 habitants du village noyau ; 6 506 habitants dans l’ensemble des campements ; 433 752 hommes ; 398 619 femmes ; 832 371 habitants au total ; rapport de masculinité 108,8. Secteur communal : 100 campements ; 147 659 ménages ; 798 402 noyau ; 4 064 ensemble campements ; 417 840 hommes ; 384 626 femmes ; 802 466 total ; rapport 108,6.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABAOU-ANGANKRO | - | 26 | 247 | - | 109 | 139 | 247 | 78,6 |
| ADIAMBRI KOFFIKRO | - | 18 | 163 | - | 91 | 72 | 163 | 126,5 |
| ADISSAKASSOU | - | 77 | 1 211 | - | 743 | 467 | 1 211 | 159,0 |
| AFFOUEKRO | - | 122 | 1 005 | - | 521 | 483 | 1 005 | 107,9 |
| AGBANGNASSOU (BOUAKE) | - | 247 | 1 737 | - | 843 | 895 | 1 737 | 94,2 |
| AGOUA-KONGOKRO | - | 83 | 818 | - | 400 | 419 | 818 | 95,5 |
| AHODJI | 5 | 59 | 778 | 191 | 545 | 424 | 969 | 128,4 |
| AKANZAKRO | - | 215 | 1 801 | - | 882 | 919 | 1 801 | 96,0 |
| AKPESSE | - | 31 | 343 | - | 176 | 167 | 343 | 105,1 |
| ALLOKO-YAOKRO | - | 22 | 183 | - | 97 | 86 | 183 | 113,6 |
| ALLOMABO | - | 91 | 700 | - | 364 | 336 | 700 | 108,2 |
| AMANIKRO (BOUAKE) | 1 | 83 | 626 | 45 | 345 | 327 | 671 | 105,5 |
| ANDOKRO | - | 42 | 283 | - | 140 | 144 | 283 | 97,1 |
| ANDO-SAKASSOU | 1 | 32 | 194 | 50 | 125 | 119 | 244 | 104,4 |
| ANGANKRO | - | 47 | 365 | - | 191 | 173 | 365 | 110,4 |
| ASSEMOUBLAKRO | - | 65 | 436 | - | 211 | 224 | 436 | 94,3 |
| ASSENGOUKAN | - | 37 | 438 | - | 220 | 218 | 218 | 101,0 |
| ASSENGOUKPLI | - | 151 | 1 222 | - | 625 | 597 | 1 222 | 104,6 |
| ASSOUMAKRO | 1 | 21 | 118 | 12 | 77 | 53 | 130 | 146,0 |
| ASSOUMAYAOKRO | 9 | 33 | 124 | 57 | 99 | 81 | 181 | 122,1 |
| ATTIEN-KONANKRO | - | 45 | 364 | - | 182 | 182 | 364 | 100,0 |
| BENDE KOUASSIKRO | 15 | 263 | 994 | 1 602 | 1 400 | 1 196 | 2 596 | 117,1 |
| BOBLENOU | - | 79 | 582 | - | 312 | 270 | 582 | 115,7 |

**Anomalie BOA-01 — page 41, ASSENGOUKAN :** hommes 220 + femmes 218 = 438, mais la colonne total paraît imprimée « 218 » sur le rendu. La lecture est conservée telle quelle et devra être confirmée par agrandissement du PDF original. Les autres écarts éventuels de la page restent à auditer.


### 22.2 Sous-préfecture de Bouaké — page 42

Page 42 du PDF officiel consultée en rendu visuel et transcription contrôlée à partir du tableau agrandi. Les totaux imprimés en haut de page sont :

- **Ensemble sous-préfecture :** 158 campements ; 152 187 ménages recensés ; 825 753 habitants du village noyau ; 6 618 habitants dans l’ensemble des campements ; 433 752 hommes ; 398 619 femmes ; 832 371 habitants au total ; rapport de masculinité 108,8.
- **Secteur communal :** 100 campements ; 147 659 ménages ; 798 290 habitants du noyau ; 4 176 habitants dans l’ensemble des campements ; 442 549 hommes ; 407 184 femmes ; 849 733 habitants au total ; rapport 108,7.
- **Ligne BOUAKE :** 138 771 ménages ; 728 733 habitants du noyau ; 379 862 hommes ; 348 871 femmes ; 728 733 total ; rapport 108,9.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ahougnansou (BOUAKE) | — | — | — | — | 7 981 | 7 955 | 15 936 | — |
| Allokokro | — | — | — | — | 718 | 607 | 1 325 | — |
| Bobo | — | — | — | — | 727 | 704 | 1 432 | — |
| Kanankro | — | — | — | — | 2 438 | 2 067 | 4 505 | — |
| Konankankro | — | — | — | — | 2 445 | 2 087 | 4 532 | — |
| Kouadio-Assèkro | — | — | — | — | 695 | 644 | 1 339 | — |
| N’Dakro (BOUAKE) | — | — | — | — | 237 | 251 | 487 | — |
| Amanibo | — | — | — | — | 1 808 | 1 448 | 3 257 | — |
| Angamblé-Konankro | — | — | — | — | 744 | 626 | 1 370 | — |
| Angouatanokro | — | — | — | — | 5 538 | 5 710 | 11 248 | — |
| Attienkro | — | — | — | — | 1 144 | 991 | 2 135 | — |
| Gnankoukro | — | — | — | — | 3 567 | 3 309 | 6 876 | — |
| Kamonoukro | — | — | — | — | 6 307 | 6 298 | 12 604 | — |
| Kotia-Koffikro | — | — | — | — | 8 430 | 7 713 | 16 143 | — |
| Mamianou | — | — | — | — | 1 599 | 1 383 | 2 982 | — |
| N’Gattakro | — | — | — | — | 7 285 | 7 291 | 14 576 | — |
| Oliénou | — | — | — | — | 6 094 | 5 366 | 11 460 | — |
| NIMBO | — | — | — | — | 4 488 | 4 812 | 9 300 | — |
| Brou | — | — | — | — | 1 103 | 988 | 2 091 | — |
| BROUKRO | — | 8 649 | 45 417 | — | 23 187 | 22 229 | 45 417 | 104,3 |
| TOLLA KOUADIOKRO | — | — | 42 445 | — | 23 078 | 19 366 | 42 445 | 119,2 |
| DIABO-SOKOURA | 1 | 47 | 244 | 19 | 151 | 112 | 263 | 134,9 |
| DJAMALABO | — | 97 | 554 | — | 302 | 252 | 554 | 120,2 |
| DJETOUANKRO | — | 43 | 487 | — | 243 | 244 | 487 | 99,6 |
| DJONGONOU | — | 84 | 677 | — | 367 | 310 | 677 | 118,4 |
| DOUAKANKRO | — | 115 | 828 | — | 408 | 420 | 828 | 97,2 |
| GOLIKRO | — | 209 | 1 284 | — | 634 | 649 | 1 284 | 97,7 |
| IKI | 2 | 59 | 458 | 12 | 232 | 238 | 470 | 97,8 |
| KOKOKRO | — | 38 | 293 | — | 154 | 139 | 293 | 111,5 |

**Anomalies et écarts à vérifier — page 42 :**
- **BOA-02 — totaux de synthèse :** les valeurs « noyau » et « ensemble campements » de la page 42 (825 753 et 6 618) diffèrent de celles de la page 41 (825 865 et 6 506), alors que le total de population demeure 832 371. Le secteur communal diffère également entre les deux pages : page 42, 798 290 + 4 176 = 802 466, tandis que la page 41 indique 798 402 + 4 064 = 802 466. Conserver les deux versions imprimées et vérifier l’origine de l’écart.
- **BOA-03 — Bobo :** 727 + 704 = 1 431, alors que le total imprimé est 1 432.
- **BOA-04 — N’Dakro (BOUAKE) :** 237 + 251 = 488, alors que le total imprimé est 487.
- **BOA-05 — Amanibo :** 1 808 + 1 448 = 3 256, alors que le total imprimé est 3 257.
- **BOA-06 — Kamonoukro :** 6 307 + 6 298 = 12 605, alors que le total imprimé est 12 604.
- **BOA-07 — GOLIKRO :** 634 + 649 = 1 283, alors que le total imprimé est 1 284.
- Les chiffres ont été conservés tels qu’imprimés. Aucun total n’a été corrigé.

### 22.3 État d’avancement Bouaké

- Page 41 : transcrite ; anomalie BOA-01 ouverte.
- Page 42 : transcrite depuis le rendu visuel agrandi ; anomalies BOA-02 à BOA-07 ouvertes.
- Pages 43 à 57 : restent à examiner et transcrire selon le sommaire, en distinguant les tableaux des cartes et de la page photographique.
- Sakassou reste en attente jusqu’à la fin de Bouaké.


### 22.4 Sous-préfecture de Bouaké — page 43

Page 43 du PDF officiel consultée en rendu visuel agrandi. Le tableau poursuit la liste des localités du secteur communal. Les tirets et cellules laissées vides sont conservés selon l’impression.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| KAHANKRO | — | 296 | 1 997 | — | 985 | 1 012 | 1 997 | 97,4 |
| KALOUKRO | — | 126 | 866 | — | 411 | 455 | 866 | 90,5 |
| KEKRE KOUAKOUKRO | — | 100 | 852 | — | 459 | 393 | 852 | 116,7 |
| KLOSSRANBO | — | 70 | 483 | — | 228 | 255 | 483 | 89,6 |
| KOBLEKRO | 1 | 73 | 438 | 97 | 237 | 298 | 535 | 79,4 |
| KOFFIKRO | — | 27 | 414 | — | 233 | 182 | 414 | 127,9 |
| KOKOFLETEKRO | — | 48 | 536 | — | 263 | 273 | 536 | 96,5 |
| KOLONGONOUAN | 2 | 148 | 1 177 | 53 | 597 | 632 | 1 230 | 94,5 |
| KONGODEKRO | 4 | 493 | 2 864 | 109 | 1 543 | 1 431 | 2 973 | 107,8 |
| KONGOUEKRO | — | 76 | 484 | — | 242 | 242 | 484 | 100,0 |
| KOUADIO-MIANKRO | — | 76 | 721 | — | 377 | 344 | 721 | 109,8 |
| KOUAKOUKRO | 4 | 72 | 480 | 114 | 315 | 279 | 594 | 112,9 |
| KOUAKOU YOBOUEKRO | 1 | 62 | 272 | 320 | 324 | 269 | 592 | 120,5 |
| KOUAKRO | — | 61 | 381 | — | 197 | 184 | 381 | 106,9 |
| KOUASSIBLEKRO | 6 | 293 | 1 335 | 255 | 824 | 767 | 1 590 | 107,4 |
| KORANDI | — | 40 | 537 | — | 327 | 210 | 537 | 155,3 |
| KPANGBAMBO | — | 264 | 2 391 | — | 1 212 | 1 179 | 2 391 | 102,8 |
| KPOKANHANKRO | 1 | 100 | 1 018 | 46 | 578 | 486 | 1 064 | 118,9 |
| KPOTI-TAKIKRO | 3 | 119 | 661 | 29 | 348 | 343 | 690 | 101,5 |
| LANGBASSOU | — | 97 | 816 | — | 424 | 392 | 816 | 108,1 |
| LOKANOU | [vide] | 11 | 112 | [vide] | 53 | 59 | 112 | 89,3 |
| LOMIBO | — | 62 | 831 | — | 441 | 390 | 831 | 113,0 |
| MAMIAN | 1 | 97 | 670 | 70 | 414 | 326 | 740 | 127,3 |
| MEBO (BOUAKE) | — | 152 | 1 626 | — | 782 | 844 | 1 626 | 92,7 |
| MINANKRO | — | 78 | 538 | — | 272 | 266 | 538 | 102,0 |

**Anomalies et écarts à vérifier — page 43 :**
- **BOA-08 — KOFFIKRO :** 233 + 182 = 415, alors que le total imprimé est 414.
- **BOA-09 — KOLONGONOUAN :** 597 + 632 = 1 229, alors que le total imprimé est 1 230.
- **BOA-10 — KONGODEKRO :** 1 543 + 1 431 = 2 974, alors que le total imprimé est 2 973.
- **BOA-11 — KOUAKOU YOBOUEKRO :** 324 + 269 = 593, alors que le total imprimé est 592.
- **BOA-12 — KOUASSIBLEKRO :** 824 + 767 = 1 591, alors que le total imprimé est 1 590.
- **BOA-13 — KPOTI-TAKIKRO :** 348 + 343 = 691, alors que le total imprimé est 690.
- **LOKANOU :** les colonnes « nombre de campements » et « ensemble campements » sont visuellement vides, et non marquées d’un tiret ; cette distinction est conservée.
- Les valeurs imprimées sont conservées sans correction.

### 22.5 État d’avancement Bouaké

- Pages 41 à 43 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-13 ouvertes.
- Pages 44 à 57 : restent à examiner et transcrire selon le sommaire, en distinguant tableaux, cartes et page photographique.
- Sakassou reste en attente jusqu’à la fin de Bouaké.


### 22.6 Sous-préfecture de Bouaké — page 44

Page 44 du PDF officiel consultée en rendu visuel agrandi. Les données sont retranscrites dans l’ordre du tableau. Les cellules vides de GBESSEKRO sont distinguées des tirets imprimés.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| N’DAKRO (GOSSAN FAAFOUES) | — | 58 | 487 | — | 237 | 237 | 487 | 94,5 |
| N’DOUAKRO (BOUAKE) | 1 | 79 | 703 | 78 | 467 | 314 | 781 | 148,8 |
| NDRIKRO (BOUAKE) | — | 42 | 368 | — | 174 | 193 | 368 | 90,2 |
| N’ZUEFOUFOUENOUAN | — | 54 | 394 | — | 196 | 199 | 394 | 98,4 |
| OKO-FARIS | 1 | 207 | 1 460 | 62 | 812 | 709 | 1 522 | 114,5 |
| PINIKRO (BOUAKE) | 2 | 60 | 614 | 93 | 401 | 307 | 707 | 130,7 |
| PITIESSI | 2 | 107 | 735 | 108 | 108 | 456 | 843 | 84,9 |
| MANIKRO LEPROSERIE | — | 91 | 774 | — | 360 | 414 | 774 | 86,7 |
| SESSENOUAN | — | 133 | 1 255 | — | 645 | 610 | 1 255 | 105,7 |
| SEZENOU | — | 54 | 387 | — | 195 | 192 | 387 | 101,1 |
| SUIBONOU | — | 55 | 479 | — | 250 | 229 | 479 | 108,8 |
| TAKI-KOUAMEKRO | 1 | 87 | 572 | 106 | 337 | 341 | 678 | 98,7 |
| TALIGBESSOU | — | 23 | 213 | — | 110 | 103 | 213 | 107,2 |
| TANOU-SAKASSOU | — | 159 | 676 | — | 371 | 305 | 676 | 121,9 |
| TOTIMBO | — | 60 | 471 | — | 235 | 236 | 471 | 99,6 |
| TOTOKRO (BOUAKE) | — | 41 | 244 | — | 113 | 131 | 244 | 86,3 |
| TROMABO | — | 31 | 228 | — | 103 | 126 | 228 | 81,5 |
| YAPO-KOUAKOUKRO | — | 96 | 752 | — | 409 | 343 | 752 | 119,4 |
| AKAWA | — | 46 | 1 157 | 179 | 638 | 519 | 1 157 | 122,8 |
| AKPATOUKRO | — | 61 | 540 | — | 321 | 219 | 540 | 146,9 |
| ANKO PRIKRO | — | 56 | 383 | — | 208 | 174 | 383 | 119,4 |
| GBESSEKRO | [vide] | 284 | 1 493 | [vide] | 786 | 708 | 1 493 | 111,1 |
| GLOUBOUEKRO | — | 33 | 589 | — | 373 | 216 | 589 | 173,0 |
| KARO-GLOBO | — | 102 | 846 | — | 438 | 408 | 846 | 107,3 |
| KOFFI KONANKRO | — | 39 | 576 | — | 290 | 287 | 576 | 101,1 |

**Anomalies et écarts à vérifier — page 44 :**
- **BOA-14 — N’DAKRO (GOSSAN FAAFOUES) :** 237 + 237 = 474, alors que le total imprimé est 487.
- **BOA-15 — NDRIKRO (BOUAKE) :** 174 + 193 = 367, alors que le total imprimé est 368.
- **BOA-16 — N’ZUEFOUFOUENOUAN :** 196 + 199 = 395, alors que le total imprimé est 394.
- **BOA-17 — OKO-FARIS :** 812 + 709 = 1 521, alors que le total imprimé est 1 522.
- **BOA-18 — PINIKRO (BOUAKE) :** 401 + 307 = 708, alors que le total imprimé est 707.
- **BOA-19 — PITIESSI :** 108 + 456 = 564, alors que le total imprimé est 843 ; les deux valeurs de sexe sont conservées telles qu’imprimées.
- **BOA-20 — TROMABO :** 103 + 126 = 229, alors que le total imprimé est 228.
- **BOA-21 — ANKO PRIKRO :** 208 + 174 = 382, alors que le total imprimé est 383.
- **BOA-22 — GBESSEKRO :** 786 + 708 = 1 494, alors que le total imprimé est 1 493.
- **BOA-23 — KOFFI KONANKRO :** 290 + 287 = 577, alors que le total imprimé est 576.
- **GBESSEKRO :** les colonnes campements et ensemble campements sont vides sur le document, non marquées par un tiret.
- Aucune valeur n’a été corrigée.

### 22.7 État d’avancement Bouaké

- Pages 41 à 44 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-23 ouvertes.
- Pages 45 à 57 : restent à examiner et transcrire selon le sommaire.
- Sakassou reste en attente jusqu’à la fin de Bouaké.


### 22.8 Sous-préfecture de Bouaké — page 45

Page 45 du PDF officiel consultée en rendu visuel agrandi. Transcription du tableau dans l’ordre d’impression :

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| KONAN N’GUESSANKRO | — | 32 | 377 | — | 200 | 178 | 377 | 112,5 |
| KONDOUNOU | 33 | 178 | 366 | 386 | 440 | 312 | 752 | 141,0 |
| KOUABO | — | 84 | 932 | — | 932 | 932 | 932 | 77,3 |
| MAHOUNOU | — | 48 | 577 | — | 302 | 275 | 577 | 110,0 |
| MBRAKRO DRANOUAN | — | 105 | 905 | — | 453 | 453 | 905 | 100,0 |
| MBRAKRO (BOUAKE) | — | 86 | 708 | — | 331 | 377 | 708 | 87,7 |
| MBRENZUE | — | 115 | 1 333 | — | 606 | 727 | 1 333 | 83,3 |
| MLAN-KOUASSIKRO | — | 108 | 1 070 | — | 504 | 566 | 1 070 | 89,2 |
| NIAMOUTIEKRO | — | 35 | 593 | — | 303 | 290 | 593 | 104,7 |
| OKO KAN GARE | — | 117 | 1 009 | — | 534 | 475 | 1 009 | 112,5 |
| OKO (N’DRANOUAN) | — | 79 | 723 | — | 382 | 342 | 723 | 111,8 |
| POKOUKRO | — | 73 | 600 | — | 332 | 268 | 600 | 124,1 |
| SOKOLO | 1 | 83 | 1 005 | 150 | 575 | 579 | 1 155 | 99,3 |
| TIEPLE | — | 158 | 1 202 | — | 578 | 624 | 1 202 | 92,7 |
| TOUNGBOSSOU | — | 70 | 397 | — | 187 | 209 | 397 | 89,4 |
| OUASSARASSOU | — | 25 | 164 | — | 105 | 59 | 164 | 176,8 |
| YEBOUEKOUADIOKRO | — | 96 | 745 | — | 394 | 351 | 745 | 112,3 |

**Anomalies et écarts à vérifier — page 45 :**
- **BOA-24 — KONAN N’GUESSANKRO :** 200 + 178 = 378, alors que le total imprimé est 377.
- **BOA-25 — KOUABO :** 932 hommes + 932 femmes = 1 864, alors que le total imprimé est 932. Le rapport imprimé est 77,3 ; toutes les valeurs sont conservées.
- **BOA-26 — MBRAKRO DRANOUAN :** 453 + 453 = 906, alors que le total imprimé est 905.
- **BOA-27 — OKO (N’DRANOUAN) :** 382 + 342 = 724, alors que le total imprimé est 723.
- **BOA-28 — SOKOLO :** 575 + 579 = 1 154, alors que le total imprimé est 1 155.
- **BOA-29 — TOUNGBOSSOU :** 187 + 209 = 396, alors que le total imprimé est 397.
- Aucune valeur n’a été corrigée.

### 22.9 État d’avancement Bouaké

- Pages 41 à 45 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-29 ouvertes.
- Pages 46 à 57 : restent à examiner et transcrire selon le sommaire.
- Sakassou reste en attente jusqu’à la fin de Bouaké.


### 22.10 Sous-préfecture de Bouaké — page 46

Page 46 du PDF officiel consultée en rendu visuel agrandi. La page ouvre le tableau du secteur non communal. Synthèse imprimée : 58 campements ; 4 528 ménages ; 27 463 habitants du village noyau ; 2 442 habitants dans l’ensemble des campements ; 15 912 hommes ; 13 992 femmes ; 29 905 habitants au total ; rapport 113,7.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| DJEKRO (ASSENDRE) | — | 38 | 309 | — | 174 | 134 | 309 | 129,9 |
| ABOKRO (BOUAKE) | — | 53 | 364 | — | 199 | 165 | 364 | 120,5 |
| ADIEKANKRO | — | 80 | 528 | — | 276 | 252 | 528 | 109,7 |
| ADJOUGBOTI | — | 33 | 206 | — | 104 | 103 | 206 | 101 |
| AFFOUVANSSOU | — | 114 | 952 | — | 952 | 430 | 952 | 121,1 |
| AHOUSSI TAKIKRO | — | 57 | 609 | — | 336 | 273 | 609 | 123,3 |
| AKAKRO (BOUAKE) | — | 142 | 844 | — | 520 | 324 | 844 | 160,8 |
| AKPLAASSOUMANKRO | — | 131 | 709 | — | 366 | 344 | 709 | 106,5 |
| AKPOKRO (BOUAKE) | — | 28 | 519 | — | 277 | 242 | 519 | 114,4 |
| AKROU KOUADIOKRO | 7 | 84 | 343 | 285 | 384 | 244 | 628 | 157,1 |
| ALLAKRO | 4 | 199 | 850 | 347 | 637 | 560 | 1 197 | 113,6 |
| ALLOMANOU | 18 | 224 | 1 061 | 131 | 595 | 596 | 1 192 | 99,8 |
| AMOIN KANOUKRO | — | 215 | 1 132 | — | 629 | 503 | 1 132 | 125,0 |
| ASSANDREKO | — | 25 | 207 | — | 124 | 84 | 207 | 148,1 |
| ASSANKOUADIOKRO | — | 64 | 298 | — | 153 | 145 | 298 | 105,8 |
| ASSOUAKRO (BOUAKE) | — | 94 | 367 | — | 193 | 173 | 367 | 111,6 |
| ASSOUMAN-DIEKRO | — | 173 | 1 140 | — | 571 | 569 | 1 140 | 100,4 |
| BAMORO-GARE | — | 86 | 355 | — | 178 | 178 | 355 | 100,0 |
| BAMORO-VILLAGE | — | 168 | 971 | — | 492 | 479 | 971 | 102,6 |
| BESSERI-TAKIKRO | — | 160 | 1 105 | — | 571 | 534 | 1 105 | 106,9 |
| FORO-FORO -DJIGBE | 3 | 161 | 378 | 375 | 419 | 334 | 753 | 125,3 |
| GODOKRO | — | 122 | 837 | — | 457 | 381 | 837 | 120,0 |
| KONANKRO-MIZRON | — | 202 | 1 813 | — | 925 | 888 | 1 813 | 104,2 |
| KOUADIOKRO | — | 12 | 149 | — | 78 | 71 | 149 | 110,4 |

**Anomalies et écarts à vérifier — page 46 :**
- **BOA-30 — ADJOUGBOTI :** 104 + 103 = 207, alors que le total imprimé est 206.
- **BOA-31 — AFFOUVANSSOU :** 952 hommes + 430 femmes ne correspond pas au total imprimé 952 ; le rapport imprimé est 121,1. Conserver les trois valeurs.
- **BOA-32 — AKPLAASSOUMANKRO :** 366 + 344 = 710, alors que le total imprimé est 709.
- **BOA-33 — AKROU KOUADIOKRO :** 384 + 244 = 628 ; total imprimé 628, cohérent.
- **BOA-34 — ALLOMANOU :** 595 + 596 = 1 191, alors que le total imprimé est 1 192.
- **BOA-35 — ASSANDREKO :** 124 + 84 = 208, alors que le total imprimé est 207.
- **BOA-36 — ASSOUAKRO (BOUAKE) :** 193 + 173 = 366, alors que le total imprimé est 367.
- **BOA-37 — BAMORO-GARE :** 178 + 178 = 356, alors que le total imprimé est 355.
- **BOA-38 — GODOKRO :** 457 + 381 = 838, alors que le total imprimé est 837.
- **BOA-39 — Synthèse secteur non communal :** 15 912 + 13 992 = 29 904, alors que le total imprimé est 29 905.
- Les valeurs sont conservées sans correction.

### 22.11 Sous-préfecture de Bouaké — page 47

Page 47 du PDF officiel consultée en rendu visuel agrandi. Le tableau poursuit le secteur non communal :

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| KOUAKOU-MIANKRO | — | 74 | 320 | — | 176 | 145 | 320 | 121,2 |
| KOUAKRO-MIZRON | — | 92 | 683 | — | 351 | 332 | 683 | 105,7 |
| KOUAME-ASSEKRO | — | 37 | 187 | — | 99 | 88 | 187 | 113,3 |
| LAMA-AMANIKRO | — | 87 | 462 | — | 238 | 224 | 462 | 106 |
| LATTEMA-KOFFIKRO | 3 | 18 | 87 | 28 | 76 | 39 | 115 | 194,6 |
| N’DRI-KOUAKOUKRO (NDRI KOUAKOUKRO) | — | 75 | 834 | — | 449 | 385 | 834 | 116,8 |
| N’DRIKRO | — | 71 | 825 | — | 401 | 424 | 825 | 94,5 |
| N-DENOU (BOUAKE) | 2 | 489 | 489 | 50 | 305 | 235 | 539 | 129,7 |
| NDOUA-KOUAMEKRO | — | 49 | 459 | — | 252 | 207 | 459 | 121,4 |
| N’GATTA-SAKASSOU | — | 145 | 611 | — | 303 | 308 | 611 | 98,6 |
| N’GUESSANKRO (BOUAKE) | — | 131 | 969 | — | 483 | 485 | 969 | 99,6 |
| N’VALIKRO (TABACO) | 5 | 107 | 535 | 327 | 476 | 386 | 862 | 123,3 |
| SIBIRIKRO | 5 | 132 | 620 | 140 | 404 | 356 | 760 | 113,4 |
| SOTTIKRO | 9 | 170 | 637 | 89 | 417 | 310 | 726 | 134,5 |
| TCHIMOU-ASSEKRO | — | 196 | 1 251 | — | 614 | 637 | 1 251 | 96,5 |
| TOUNGBAKRO | — | 35 | 738 | — | 404 | 334 | 738 | 120,9 |
| YANGAKRO | 2 | 208 | 547 | 670 | 653 | 564 | 1 217 | 115,9 |
| YEBOUEKRO (FAARIS) | — | 108 | 859 | — | 480 | 379 | 859 | 126,8 |
| AMANIKRO PREPRESSOU | — | 36 | 302 | — | 152 | 150 | 302 | 101,4 |

**Anomalies et écarts à vérifier — page 47 :**
- **BOA-40 — KOUAKOU-MIANKRO :** 176 + 145 = 321, alors que le total imprimé est 320.
- **BOA-41 — LATTEMA-KOFFIKRO :** 76 + 39 = 115, cohérent avec le total imprimé.
- **BOA-42 — N-DENOU (BOUAKE) :** 305 + 235 = 540, alors que le total imprimé est 539.
- **BOA-43 — N’GUESSANKRO (BOUAKE) :** 483 + 485 = 968, alors que le total imprimé est 969.
- **BOA-44 — N’VALIKRO (TABACO) :** 476 + 386 = 862, cohérent avec le total imprimé.
- **BOA-45 — SOTTIKRO :** 417 + 310 = 727, alors que le total imprimé est 726.
- **BOA-46 — YANGAKRO :** 653 + 564 = 1 217, cohérent avec le total imprimé.
- Les valeurs sont conservées sans correction.

### 22.12 État d’avancement Bouaké

- Pages 41 à 47 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-46 ouvertes.
- Page 48 : carte, pas de tableau de localités à transcrire.
- Pages 49, 51, 53, 54 et 57 : tableaux à transcrire.
- Page 50 et page 52 : cartes ; page 55 : photographie ; page 56 : carte.
- Sakassou reste en attente jusqu’à l’achèvement de la page 57.


### 22.13 Sous-préfecture de Bounda — page 49

Page 49 du PDF officiel consultée en rendu visuel agrandi. Cette page appartient à la séquence Bouaké du sommaire et porte le code 01302, sous-préfecture de Bounda.

Synthèse imprimée : 17 campements ; 1 975 ménages ; 14 506 habitants du village noyau ; 1 204 habitants dans l’ensemble des campements ; 8 593 hommes ; 7 117 femmes ; 15 710 habitants au total ; rapport 120,7. Les mêmes chiffres sont imprimés pour le secteur non communal.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ASSEKANKRO | 6 | 57 | 177 | 96 | 96 | 128 | 273 | 113,2 |
| BOPRI (BOUNDA) | — | 101 | 1 086 | — | 594 | 492 | 1 086 | 120,9 |
| BOUAKRO (DJEBONOUA) | 1 | 114 | 884 | 51 | 502 | 432 | 935 | 116,1 |
| BOUNDA | 1 | 175 | 1 543 | 25 | 822 | 746 | 1 568 | 110,1 |
| KOUADIANIKRO (BOUNDA) | — | 236 | 1 937 | — | 990 | 947 | 1 937 | 104,5 |
| KOUAKOU KOUADIOKRO | 2 | 79 | 560 | 128 | 406 | 282 | 688 | 143,8 |
| LANGBA BOKOHOU | 2 | 157 | 838 | 58 | 490 | 406 | 896 | 120,6 |
| LANGUIRA | 1 | 117 | 369 | 369 | 388 | 360 | 748 | 107,9 |
| NDOUMOU KOUASSIKRO | 1 | 117 | 532 | 328 | 447 | 412 | 860 | 108,5 |
| PINDIKRO | — | 276 | 1 794 | — | 975 | 819 | 1 794 | 119,0 |
| PRONOU | 1 | 154 | 1 416 | 38 | 911 | 542 | 1 454 | 168,0 |
| SOKOUAMEKRO | 1 | 193 | 1 484 | 79 | 878 | 685 | 1 563 | 128,1 |
| YAPIKRO (BOUNDA) | 1 | 72 | 564 | 22 | 316 | 270 | 586 | 117,3 |
| YEGUEBO | — | 127 | 1 324 | — | 730 | 594 | 1 324 | 122,8 |

**Anomalies et écarts à vérifier — page 49 :**
- **BOA-47 — ASSEKANKRO :** 96 + 128 = 224, alors que le total imprimé est 273.
- **BOA-48 — BOUAKRO (DJEBONOUA) :** 502 + 432 = 934, alors que le total imprimé est 935.
- **BOA-49 — BOUNDA :** 822 + 746 = 1 568, cohérent avec le total imprimé.
- **BOA-50 — LANGUIRA :** les colonnes « village noyau » et « ensemble campements » affichent toutes deux 369 ; population hommes + femmes = 748, total imprimé 748. Les données sont conservées comme imprimées.
- **BOA-51 — NDOUMOU KOUASSIKRO :** 447 + 412 = 859, alors que le total imprimé est 860.
- **BOA-52 — PRONOU :** 911 + 542 = 1 453, alors que le total imprimé est 1 454.
- Le total de synthèse 8 593 + 7 117 = 15 710 est cohérent.
- Aucune valeur n’a été corrigée.

### 22.14 État d’avancement Bouaké

- Pages 41 à 47 et page 49 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-52 ouvertes.
- Pages 48, 50 et 52 : cartes ; page 55 : photographie ; page 56 : carte.
- Pages 51, 53, 54 et 57 : tableaux restant à transcrire.
- Sakassou reste en attente jusqu’à l’achèvement de la page 57.


### 22.15 Sous-préfecture de Brobo — page 51

Page 51 du PDF officiel consultée en rendu visuel agrandi. Code 01303. Synthèse imprimée : 5 campements ; 4 123 ménages ; 22 376 habitants du village noyau ; 404 habitants dans l’ensemble des campements ; 11 261 hommes ; 11 519 femmes ; 22 780 habitants au total ; rapport 97,8. Les mêmes valeurs sont imprimées pour le secteur non communal.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABOUAKRO (BROBO) | — | 52 | 499 | — | 231 | 269 | 499 | 85,8 |
| AKROUGBANGBOKRO | 1 | 82 | 600 | 40 | 342 | 298 | 640 | 114,5 |
| ATTROKRO | — | 54 | 398 | — | 182 | 216 | 398 | 84,3 |
| BADIO-KOUAMEKRO | — | 102 | 895 | — | 444 | 451 | 895 | 98 |
| BONGRABO | 1 | 105 | 680 | 221 | 449 | 451 | 901 | 99,5 |
| BROBO SP | — | 2 695 | 12 764 | — | 6 441 | 6 323 | 12 764 | 101,9 |
| BROUKRO (BOUAKE) | — | 30 | 325 | — | 155 | 169 | 325 | 91,9 |
| DJAMALA-KOFFIKRO | — | 24 | 24 | — | 24 | 79 | 136 | 72 |
| DJAMALAKRO | — | 206 | 206 | — | 477 | 490 | 966 | 97,4 |
| BANGASSOU | — | 43 | 283 | — | 136 | 147 | 283 | 92,8 |
| KISSABO | — | 79 | 516 | — | 248 | 268 | 516 | 92 |
| KOFFI-KOFFIKRO | — | 64 | 456 | — | 456 | 456 | 456 | 88 |
| KONAN-SUIKRO | 1 | 38 | 165 | 43 | 112 | 96 | 208 | 116,5 |
| KOUASSI-ATTINKRO | — | 69 | 430 | — | 191 | 239 | 430 | 80,1 |
| OTTOKOUKRO | — | 42 | 434 | — | 226 | 207 | 434 | 109,2 |
| PRIKRO (BROBO) | 1 | 73 | 364 | 26 | 185 | 205 | 390 | 90,2 |
| SAKASSOU (BROBO) | — | 34 | 312 | — | 161 | 151 | 312 | 106,3 |
| SINANVESSOU (BROBO) | 1 | 331 | 2 153 | 74 | 1 009 | 1 218 | 2 227 | 82,8 |

**Anomalies et écarts à vérifier — page 51 :**
- **BOA-53 — ABOUAKRO (BROBO) :** 231 + 269 = 500, alors que le total imprimé est 499.
- **BOA-54 — AKROUGBANGBOKRO :** 342 + 298 = 640, cohérent avec le total imprimé.
- **BOA-55 — BONGRABO :** 449 + 451 = 900, alors que le total imprimé est 901.
- **BOA-56 — DJAMALA-KOFFIKRO :** 24 + 79 = 103, alors que le total imprimé est 136 ; rapport 72 également conservé tel qu’imprimé.
- **BOA-57 — DJAMALAKRO :** le total imprimé du tableau agrandi est 966 ; 477 + 490 = 967. La valeur 966 est conservée.
- **BOA-58 — KOFFI-KOFFIKRO :** 456 + 456 = 912, alors que le total imprimé est 456 ; rapport 88 conservé tel qu’imprimé.
- **BOA-59 — OTTOKOUKRO :** 226 + 207 = 433, alors que le total imprimé est 434.
- Les autres écarts visibles sont conservés sans correction.

### 22.16 État d’avancement Bouaké

- Pages 41 à 47, page 49 et page 51 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-59 ouvertes.
- Pages 48, 50 et 52 : cartes ; page 55 : photographie ; page 56 : carte.
- Pages 53, 54 et 57 : tableaux restant à transcrire.
- Sakassou reste en attente jusqu’à l’achèvement de la page 57.


### 22.17 Sous-préfecture de Djébonoua — page 53

Page 53 du PDF officiel consultée en rendu visuel agrandi. Code 01304. Synthèse imprimée : 8 campements ; 6 242 ménages ; 39 707 habitants du village noyau ; 774 habitants dans l’ensemble des campements ; 20 183 hommes ; 20 298 femmes ; 40 481 habitants au total ; rapport 99,4. Secteur communal : 7 campements ; 5 389 ménages ; 32 717 habitants du noyau ; 703 habitants dans l’ensemble des campements ; 16 702 hommes ; 16 718 femmes ; 33 420 habitants au total ; rapport 99,9.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABLEKRO | — | 37 | 355 | — | 190 | 165 | 355 | 115,4 |
| ADJEKRO | — | 94 | 762 | — | 373 | 373 | 762 | 95,9 |
| ADJOUASSOU | 1 | 128 | 611 | 611 | 348 | 422 | 770 | 82,5 |
| AFFERI-SENANGO KONANKRO | — | 49 | 289 | — | 140 | 149 | 289 | 93,6 |
| AKPUIBO | — | 97 | 819 | — | 395 | 424 | 819 | 93,3 |
| AOUGNASSOU | — | 26 | 368 | — | 207 | 161 | 368 | 128,9 |
| ASSENGOU | — | 74 | 494 | — | 270 | 224 | 494 | 120,3 |
| ASSOUAKRO | — | 299 | 1 527 | — | 707 | 819 | 1 527 | 86,3 |
| ATTAKRO | — | 62 | 485 | — | 248 | 237 | 485 | 104,9 |
| ATTOHOU | — | 123 | 573 | — | 303 | 270 | 573 | 112,5 |
| BATOKRO | — | 17 | 94 | — | 53 | 41 | 94 | 128,2 |
| BEHOUKRO | — | 86 | 427 | — | 203 | 224 | 427 | 90,6 |
| BLEDI | 1 | 218 | 1 650 | 10 | 892 | 768 | 1 660 | 116,3 |
| BOKASSOU | — | 53 | 397 | — | 166 | 231 | 397 | 72,0 |
| BOUAKRO | — | 64 | 265 | — | 132 | 133 | 265 | 99,2 |
| DJEBONOUA | — | 1 479 | 6 963 | — | 3 372 | 3 592 | 6 963 | 93,9 |
| DJEBONOUA VILLAGE | — | 136 | 1 017 | — | 504 | 513 | 1 017 | 98,4 |
| GBLESSOU | — | 36 | 422 | — | 208 | 214 | 422 | 97,5 |
| GOMO | 2 | 98 | 385 | 150 | 282 | 253 | 535 | 111,7 |
| KAHANKONOU | — | 23 | 141 | — | 72 | 69 | 141 | 104,6 |
| KANNOUAN | — | 153 | 1 036 | — | 610 | 426 | 1 036 | 143,2 |
| KOFFIKRO | — | 28 | 414 | — | 196 | 219 | 219 | 89,4 |
| KOMABO | — | 125 | 687 | — | 354 | 333 | 687 | 106,3 |
| KONDOUKRO | — | 90 | 685 | — | 388 | 297 | 685 | 130,6 |
| KONZO | — | 316 | 2 112 | — | 940 | 1 172 | 2 112 | 80,2 |

**Anomalies et écarts à vérifier — page 53 :**
- **BOA-60 — ADJOUASSOU :** 348 + 422 = 770, total imprimé 770 ; rapport 82,5 conservé.
- **BOA-61 — ASSOUAKRO :** 707 + 819 = 1 526, alors que le total imprimé est 1 527.
- **BOA-62 — BLEDI :** 892 + 768 = 1 660, cohérent avec le total imprimé.
- **BOA-63 — GOMO :** 282 + 253 = 535, cohérent avec le total imprimé.
- **BOA-64 — KOFFIKRO :** 196 + 219 = 415, alors que le total imprimé est 219.
- **BOA-65 — Synthèse secteur communal :** 16 702 + 16 718 = 33 420, cohérent avec le total imprimé.
- Aucune valeur n’a été corrigée.

### 22.18 Sous-préfecture de Djébonoua — page 54

Page 54 du PDF officiel consultée en rendu visuel agrandi. Le tableau poursuit le secteur communal puis présente le secteur non communal.

| Localité / secteur | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| KOUADIO AKAKRO | — | 72 | 380 | — | 193 | 186 | 380 | 104,0 |
| KOUADIO PRIKRO | — | 122 | 774 | — | 377 | 397 | 774 | 95,2 |
| KOUAKOU OUSSOUKRO | — | 117 | 856 | — | 473 | 384 | 856 | 123,1 |
| KOUAPRIKRO | — | 28 | 506 | — | 269 | 238 | 506 | 112,9 |
| KOUASSIBLE DJEKRO | — | 99 | 613 | — | 327 | 287 | 613 | 114,0 |
| LOGBAKRO | — | 95 | 824 | — | 416 | 408 | 824 | 101,8 |
| LOKASSOU | — | 157 | 622 | — | 290 | 332 | 622 | 87,3 |
| MEBO | — | 74 | 463 | — | 218 | 245 | 463 | 88,8 |
| N’DOUAKRO | 1 | 76 | 396 | 12 | 202 | 206 | 408 | 97,9 |
| PETESSOU | — | 78 | 377 | — | 203 | 174 | 377 | 116,4 |
| PLANGO | 1 | 98 | 589 | 103 | 364 | 328 | 692 | 111,0 |
| SARAKAKRO | — | 29 | 183 | — | 105 | 78 | 183 | 133,8 |
| SEMOUKRO | 1 | 55 | 178 | 269 | 258 | 189 | 447 | 136,3 |
| SESSEKRO | — | 202 | 1 758 | — | 863 | 896 | 1 758 | 96,3 |
| TANOU SAKASSOU | — | 77 | 465 | — | 225 | 240 | 465 | 93,8 |
| TOLA-TANOUKRO | — | 99 | 752 | — | 365 | 387 | 752 | 94,3 |
| SECTEUR NON COMMUNAL | 1 | 853 | 6 990 | 71 | 3 481 | 3 580 | 7 061 | 97,2 |
| ANDOKRO | — | 49 | 282 | — | 126 | 156 | 282 | 80,4 |
| KATIENOU | — | 176 | 1 008 | — | 474 | 534 | 1 008 | 88,7 |
| LENGBRE | 1 | 289 | 2 846 | 71 | 1 398 | 1 519 | 2 917 | 92,0 |
| NIANGBAN | — | 231 | 1 985 | — | 1 067 | 918 | 1 985 | 116,2 |
| TOUNGBOKRO | — | 108 | 869 | — | 417 | 453 | 869 | 92,1 |

**Anomalies et écarts à vérifier — page 54 :**
- **BOA-66 — KOUADIO AKAKRO :** 193 + 186 = 379, alors que le total imprimé est 380.
- **BOA-67 — KOUAKOU OUSSOUKRO :** 473 + 384 = 857, alors que le total imprimé est 856.
- **BOA-68 — KOUAPRIKRO :** 269 + 238 = 507, alors que le total imprimé est 506.
- **BOA-69 — KOUASSIBLE DJEKRO :** 327 + 287 = 614, alors que le total imprimé est 613.
- **BOA-70 — N’DOUAKRO :** 202 + 206 = 408, cohérent avec le total imprimé.
- **BOA-71 — PLANGO :** 364 + 328 = 692, cohérent avec le total imprimé.
- **BOA-72 — SEMOUKRO :** 258 + 189 = 447, cohérent avec le total imprimé.
- **BOA-73 — LENGBRE :** 1 398 + 1 519 = 2 917, cohérent avec le total imprimé.
- **BOA-74 — TOUNGBOKRO :** 417 + 453 = 870, alors que le total imprimé est 869.
- Les synthèses imprimées de la page 54 sont conservées sans recalcul ni correction.

### 22.19 État d’avancement Bouaké

- Pages 41 à 47, page 49, page 51, pages 53 et 54 : transcrites et contrôlées visuellement ; anomalies BOA-01 à BOA-74 ouvertes.
- Pages 48, 50 et 52 : cartes ; page 55 : photographie ; page 56 : carte.
- Page 57 : dernier tableau restant à transcrire avant clôture de Bouaké.
- Sakassou reste en attente jusqu’à l’achèvement de la page 57.


### 22.20 Sous-préfecture de Mamini — page 57

Page 57 du PDF officiel consultée en rendu visuel agrandi. Code 01305. Synthèse imprimée : 14 campements ; 2 953 ménages ; 18 891 habitants du village noyau ; 1 618 habitants dans l’ensemble des campements ; 10 836 hommes ; 9 674 femmes ; 20 509 habitants au total ; rapport 112,0. Les mêmes valeurs sont imprimées pour le secteur non communal.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ABOUOKRO | — | 44 | 326 | — | 132 | 193 | 326 | 68,3 |
| ADIKRO (MAMINI) | 1 | 68 | 595 | 11 | 261 | 345 | 606 | 75,8 |
| ADIKRO-FOUNDI | — | 30 | 229 | — | 104 | 126 | 229 | 82,4 |
| AHOUNZANKRO | — | 140 | 863 | — | 441 | 422 | 863 | 104,5 |
| ALLOUKRO | 2 | 130 | 800 | 141 | 462 | 479 | 941 | 96,5 |
| AYABO | 1 | 52 | 415 | 43 | 198 | 260 | 458 | 76,0 |
| BOBOKRO | — | 107 | 767 | — | 350 | 417 | 767 | 84,0 |
| BOKA KOUAMEKRO | — | 104 | 863 | — | 480 | 383 | 863 | 125,4 |
| BOKASSI | 1 | 33 | 116 | 154 | 131 | 139 | 270 | 94,7 |
| FETEKRO | 2 | 168 | 783 | 375 | 719 | 439 | 1 158 | 163,9 |
| FRONDOBO (MAMINI) | 1 | 34 | 198 | 197 | 231 | 164 | 395 | 140,6 |
| KANGUIERENOU | — | 32 | 205 | — | 114 | 91 | 205 | 125,6 |
| KIRAKRO | 1 | 133 | 709 | 202 | 555 | 356 | 911 | 155,8 |
| KOUAKRO (MAMINI) | 1 | 88 | 746 | 7 | 393 | 360 | 753 | 109,4 |
| KOUBEKRO | — | 35 | 456 | — | 275 | 181 | 456 | 152,0 |
| KPEKEKRO | — | 205 | 1 652 | — | 880 | 772 | 1 652 | 114,0 |
| MAMINI | — | 153 | 776 | — | 365 | 411 | 776 | 88,8 |
| N’DOKRO | 1 | 33 | 257 | 70 | 189 | 138 | 327 | 136,5 |
| NDRIKRO | — | 11 | 75 | — | 40 | 35 | 75 | 115,2 |
| SAMINIKRO | 1 | 219 | 1 486 | 75 | 823 | 738 | 1 561 | 111,5 |
| SARAKAKRO (MAMINI) | — | 276 | 1 579 | — | 819 | 759 | 1 579 | 107,9 |
| SOMELASSOU | — | 82 | 822 | — | 439 | 383 | 822 | 114,6 |
| TAKASSOU | — | 90 | 791 | — | 454 | 337 | 791 | 134,5 |
| TAKIKRO (MAMINI) | — | 168 | 786 | — | 421 | 365 | 786 | 115,4 |
| TANOU BROUKRO | — | 54 | 385 | — | 190 | 195 | 385 | 97,8 |
| TIEBISSOU (MAMINI) | 1 | 77 | 344 | 40 | 239 | 145 | 384 | 165,0 |
| YAO AMOINKRO | 1 | 163 | 618 | 303 | 303 | 418 | 921 | 120,5 |
| ZOUGBAN | — | 224 | 1 252 | — | 627 | 625 | 1 252 | 100,3 |

**Anomalies et écarts à vérifier — page 57 :**
- **BOA-75 — Synthèse sous-préfecture / secteur non communal :** 10 836 + 9 674 = 20 510, alors que le total imprimé est 20 509.
- **BOA-76 — ABOUOKRO :** 132 + 193 = 325, alors que le total imprimé est 326.
- **BOA-77 — ADIKRO-FOUNDI :** 104 + 126 = 230, alors que le total imprimé est 229.
- **BOA-78 — SAMINIKRO :** 823 + 738 = 1 561, cohérent avec le total imprimé.
- **BOA-79 — SARAKAKRO (MAMINI) :** 819 + 759 = 1 578, alors que le total imprimé est 1 579.
- **BOA-80 — YAO AMOINKRO :** 303 + 418 = 721, alors que le total imprimé est 921 ; rapport 120,5 conservé tel qu’imprimé.
- Aucune valeur n’a été corrigée.

### 22.21 Clôture de la transcription Bouaké — pages 41 à 57

**Tableaux transcrits et contrôlés visuellement :** pages 41, 42, 43, 44, 45, 46, 47, 49, 51, 53, 54 et 57.

**Pages sans tableau à transcrire dans cette séquence :**
- Page 48 : carte.
- Page 50 : carte.
- Page 52 : carte.
- Page 55 : photographie.
- Page 56 : carte.

**État :** la séquence Bouaké demandée, pages 41 à 57, est couverte ; les anomalies BOA-01 à BOA-80 restent ouvertes pour vérification. Les chiffres imprimés n’ont pas été corrigés. La transcription de Sakassou peut commencer dans une étape distincte, après contrôle de cette clôture.

Aucune intervention sur la production, Supabase ou la branche principale.


## 23. Sakassou — reprise ordonnée selon le sommaire

### 23.1 Pages d’ouverture et carte du département — pages 77 à 80

- Page 77 : page de séparation « Département de Sakassou ».
- Page 78 : carte du département de Sakassou et de ses sous-préfectures.
- Page 79 : tableau récapitulatif du département et des quatre sous-préfectures, transcrit ci-dessous.
- Page 80 : carte de la sous-préfecture d’Ayaou-Sokpa et de ses localités.
- Page 81 : tableau nominatif d’Ayaou-Sokpa, déjà transcrit dans la section 17.3 ; nouvelle lecture visuelle effectuée dans le cadre de la reprise de Sakassou. Les trois localités et les totaux imprimés sont conformes au relevé existant.

### 23.2 Département de Sakassou — page 79

Code 036 — Département de Sakassou.

| Circonscription | Campements | Ménages | Village noyau | Ensemble campements | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ENSEMBLE DÉPARTEMENT | 67 | 20 817 | 101 347 | 6 763 | 55 344 | 52 766 | 108 110 | 104,9 |
| AYOU-SOKPA | 31 | 3 431 | 12 405 | 3 873 | 8 809 | 7 469 | 16 278 | 117,9 |
| DIBRI-ASRIKO | 9 | 3 043 | 17 556 | 849 | 8 665 | 9 740 | 18 405 | 89,0 |
| SAKASSOU | 18 | 13 362 | 67 831 | 1 555 | 35 676 | 33 710 | 69 386 | 105,8 |
| TOUMODI SAKASSOU | 9 | 981 | 3 555 | 486 | 2 193 | 1 847 | 4 041 | 118,7 |

**Anomalie SAK-01 — ouverte :** page 79, TOUMODI SAKASSOU : 2 193 hommes + 1 847 femmes = 4 040, alors que le total imprimé est 4 041. Les chiffres imprimés sont conservés.

### 23.3 Ayou-Sokpa — page 81, contrôle de reprise

La page 81 a été relue visuellement. Le tableau complet déjà consigné en section 17.3 reste inchangé :

- AYAOU-SOKPA : 19 campements ; 1 517 ménages ; noyau 4 888 ; ensemble campements 2 039 ; hommes 3 796 ; femmes 3 131 ; total 6 927 ; rapport 121,2.
- SRAN-BELAKRO : 2 ; 1 154 ; 4 978 ; 1 228 ; 3 241 ; 2 965 ; 6 206 ; 109,3.
- SRAN-BONDOSSOU : 10 ; 760 ; 2 540 ; 606 ; 1 772 ; 1 374 ; 3 146 ; 129,0.
- Totaux imprimés : 31 campements ; 3 431 ménages ; noyau 12 405 ; ensemble campements 3 873 ; hommes 8 809 ; femmes 7 469 ; total 16 278 ; rapport 117,9.

Aucun changement aux données de la section 17.3.

### 23.4 Dibri-Asrikro — page 83

Page 83, code 03602. Synthèse imprimée : 9 campements ; 3 043 ménages ; village noyau 17 556 ; ensemble campements 849 ; hommes 8 665 ; femmes 9 740 ; total 18 405 ; rapport 89,0. La ligne « secteur non communal » reprend les mêmes valeurs.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| AFFELIKRO | — | 79 | 309 | — | 156 | 152 | 309 | 102,8 |
| AGBAYANOUAN | — | 21 | 161 | — | 66 | 95 | 161 | 68,9 |
| AHALE KPANGBASSOU | — | 33 | 213 | — | 97 | 115 | 213 | 84,4 |
| AHALEKPLI | — | 72 | 343 | — | 163 | 180 | 343 | 90,6 |
| AHUI-NIAMIENKRO | — | 15 | 115 | — | 53 | 62 | 115 | 84,7 |
| AKPOKRO | 1 | 54 | 341 | 12 | 179 | 174 | 353 | 102,4 |
| ALLOUBOTI | 1 | 40 | 82 | 176 | 124 | 134 | 258 | 92,1 |
| ANGAMANKRO | — | 167 | 1 229 | — | 578 | 650 | 1 229 | 88,9 |
| ANGAN KOUADIOKRO | 1 | 83 | 240 | 74 | 152 | 162 | 314 | 94,1 |
| ANOUGBLEKRO | — | 17 | 135 | — | 70 | 66 | 135 | 106,5 |
| APPIAKRO | — | 86 | 437 | — | 196 | 241 | 437 | 81,1 |
| ASSAMOIKRO | — | 41 | 456 | — | 220 | 236 | 456 | 93,3 |
| BAKADJASSOU | 1 | 62 | 235 | 35 | 134 | 135 | 270 | 99,2 |
| BELLA AHOUKRO | — | 25 | 172 | — | 84 | 89 | 172 | 94,0 |
| BONDA | — | 24 | 191 | — | 81 | 110 | 191 | 74,0 |
| BONDOUKOU-KPLI | — | 93 | 607 | — | 307 | 300 | 607 | 102,1 |
| DIBRI-ASRIKRO | — | 298 | 1 918 | — | 939 | 979 | 1 918 | 95,9 |
| DILA | — | 67 | 318 | — | 147 | 171 | 318 | 85,8 |
| DJONGONOUAN | — | 82 | 747 | — | 381 | 366 | 747 | 104,0 |
| FOTO-KOUAMEKRO | — | 140 | 830 | — | 400 | 430 | 830 | 92,9 |
| GBANI FETENOUAN | — | 48 | 443 | — | 222 | 221 | 443 | 100,5 |
| GBANI-KOKORENOU | 1 | 190 | 337 | 109 | 185 | 261 | 446 | 70,9 |
| GBANI-KONGOSSOU | 1 | 52 | 144 | 110 | 113 | 141 | 254 | 80,5 |
| GBANI-KOUAMEKRO | — | 29 | 182 | — | 95 | 87 | 182 | 109,8 |
| GBANI-YA-SAKASSOU | — | 54 | 156 | — | 69 | 88 | 156 | 78,3 |

**Anomalies à vérifier — page 83 :**
- **DIB-03 — AFFELIKRO :** 156 + 152 = 308, total imprimé 309.
- **DIB-04 — AHALE KPANGBASSOU :** 97 + 115 = 212, total imprimé 213.
- **DIB-05 — ANGAMANKRO :** 578 + 650 = 1 228, total imprimé 1 229.
- **DIB-06 — ANOUGBLEKRO :** 70 + 66 = 136, total imprimé 135.
- **DIB-07 — BAKADJASSOU :** 134 + 135 = 269, total imprimé 270.
- **DIB-08 — BELLA AHOUKRO :** 84 + 89 = 173, total imprimé 172.
- **DIB-09 — GBANI-YA-SAKASSOU :** 69 + 88 = 157, total imprimé 156.
- Les autres valeurs sont conservées telles qu’imprimées, y compris les champs de campements.

### 23.5 Dibri-Asrikro — page 84

Page 84, suite du tableau de la sous-préfecture de Dibri-Asrikro. La synthèse imprimée est identique à celle de la page 83.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| GOGONOUAN | — | 46 | 302 | — | 134 | 168 | 302 | 79,9 |
| GOHOUNOUAN | — | 59 | 274 | — | 130 | 144 | 274 | 90,4 |
| GOLIBO | — | 44 | 250 | — | 113 | 136 | 250 | 82,9 |
| KOKONI-SAKASSOU | — | 29 | 331 | — | 166 | 165 | 331 | 100,6 |
| KOMOKONOUAN | — | 40 | 417 | — | 203 | 214 | 417 | 95,0 |
| KPETESSOU | — | 31 | 155 | — | 74 | 81 | 155 | 90,9 |
| LATANI-AKANZAKRO | — | 29 | 236 | — | 112 | 124 | 236 | 90,6 |
| LATANI KOUASSIAKAKRO | 1 | 34 | 182 | 38 | 109 | 111 | 220 | 98,1 |
| MAMELA PLI II | — | 68 | 571 | — | 251 | 320 | 571 | 78,2 |
| MAMELA-PLI I | — | 38 | 256 | — | 110 | 146 | 256 | 75,4 |
| MEBO | — | 21 | 169 | — | 72 | 97 | 169 | 73,9 |
| MOLOUKRO | — | 133 | 592 | — | 261 | 331 | 592 | 78,9 |
| N’DAKRO | — | 61 | 374 | — | 161 | 214 | 374 | 75,2 |
| N’GANDOBONOU | — | 56 | 584 | — | 266 | 317 | 584 | 84,0 |
| N’GUESSAN POKOUKRO | — | 120 | 740 | — | 339 | 401 | 740 | 84,7 |
| OUASSOU | — | 80 | 322 | — | 149 | 173 | 322 | 86,0 |
| SANGUIEKRO | — | 67 | 371 | — | 166 | 205 | 371 | 80,9 |
| SOLA-AHOUGNANOU | 1 | 24 | 65 | 98 | 66 | 97 | 163 | 67,4 |
| SOLA-BONI BROUKRO | 1 | 81 | 311 | 197 | 228 | 279 | 508 | 81,8 |
| SOLLA TENGBE | — | 20 | 209 | — | 102 | 108 | 209 | 94,1 |
| SUIBONOU | — | 66 | 370 | — | 178 | 192 | 192 | 92,3 |
| YA-ASSEKRO | — | 24 | 135 | — | 66 | 66 | 135 | 93,9 |

**Anomalies à vérifier — page 84 :**
- **DIB-01 — SUIBONOU :** 178 + 192 = 370, mais le total imprimé est 192. Anomalie déjà signalée en section 17.3 ; maintenue ouverte.
- **DIB-02 — YA-ASSEKRO :** 66 + 66 = 132, mais le total imprimé est 135. Anomalie déjà signalée en section 17.3 ; maintenue ouverte.
- **DIB-10 — GOLIBO :** 113 + 136 = 249, total imprimé 250.
- **DIB-11 — N’DAKRO :** 161 + 214 = 375, total imprimé 374.
- **DIB-12 — N’GANDOBONOU :** 266 + 317 = 583, total imprimé 584.
- **DIB-13 — SOLA-BONI BROUKRO :** 228 + 279 = 507, total imprimé 508.
- **DIB-14 — SOLLA TENGBE :** 102 + 108 = 210, total imprimé 209.
- Aucune valeur n’a été corrigée.

### 23.6 État d’avancement Sakassou

- Pages 77 à 80 : pages d’ouverture et cartes identifiées ; page 79 récapitulative transcrite.
- Page 81 : tableau Ayou-Sokpa déjà transcrit et relu visuellement.
- Page 82 : carte de Dibri-Asrikro.
- Pages 83 et 84 : tableaux Dibri-Asrikro transcrits et relus visuellement.
- Anomalies SAK-01 et DIB-01 à DIB-14 : ouvertes.
- Suite du sommaire à traiter : pages 86 à 90 (Sakassou), puis pages 92 à 93 (Toumodi-Sakassou). Les pages intermédiaires 85, 87, 91 doivent être identifiées selon leur contenu (carte/photo/tableau) avant transcription.
- Les anomalies BOA-01 à BOA-80 restent ouvertes dans les sections précédentes et ne sont pas modifiées.
- Aucun changement en production, Supabase ou branche principale.


### 23.7 Sakassou — page 87

Code 03603. Synthèse imprimée de la sous-préfecture : 18 campements ; 13 362 ménages ; noyau 67 831 ; ensemble campements 1 555 ; hommes 35 676 ; femmes 33 710 ; total 69 386 ; rapport 105,8. Secteur communal : 6 campements ; 8 953 ménages ; noyau 47 460 ; ensemble campements 658 ; hommes 24 731 ; femmes 23 387 ; total 48 118 ; rapport 105,7.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ADJEKRO | — | 92 | 419 | — | 197 | 222 | 419 | 88,6 |
| ADJO-BLESSOU | — | 125 | 545 | — | 283 | 261 | 545 | 108,5 |
| ADJOUGOUANSOU | — | 149 | 790 | — | 389 | 401 | 790 | 97,1 |
| AGBANOU | — | 121 | 682 | — | 331 | 351 | 682 | 94,3 |
| AGWALA | — | 13 | 87 | — | 55 | 32 | 87 | 173,3 |
| AHOUE-BROUKRO | — | 71 | 413 | — | 205 | 208 | 413 | 98,5 |
| AHOUE-KANSI | — | 60 | 325 | — | 180 | 145 | 325 | 124,1 |
| AHOUE N’ZISSIESSOU | — | 33 | 206 | — | 95 | 111 | 206 | 85,7 |
| AHOUGNANSOU | — | 131 | 707 | — | 340 | 367 | 707 | 92,8 |
| AHOUNDJO | — | 101 | 807 | — | 394 | 412 | 807 | 95,6 |
| ALLOUKRO | — | 17 | 124 | — | 52 | 72 | 124 | 72,1 |
| ANDOBO-ALLUIBO | — | 190 | 1 282 | — | 657 | 625 | 1 282 | 105,1 |
| ANDOFOUE-BONOU | — | 211 | 1 071 | — | 565 | 506 | 1 071 | 111,5 |
| ASSABOU DJEJDEKRO | — | 38 | 303 | — | 167 | 136 | 303 | 122,5 |
| ASSABOU KOUASSIKRO | — | 75 | 416 | — | 205 | 210 | 416 | 97,5 |
| ASSABOU-KPANDJI YAOKRO | — | 43 | 232 | — | 111 | 121 | 232 | 92,1 |
| ASSAFOU N’ZENGOUANOU | — | 54 | 498 | — | 256 | 242 | 498 | 105,7 |
| ATTIAKRO | — | 81 | 473 | — | 222 | 251 | 473 | 88,6 |
| AYA SAKASSOU | — | 87 | 389 | — | 192 | 197 | 389 | 97,8 |
| BOWALI | — | 23 | 147 | — | 71 | 76 | 147 | 93,1 |
| DIEGOKRO-AKETE | — | 146 | 752 | — | 363 | 389 | 752 | 93,2 |
| FONVONOU ATTIENKRO | — | 125 | 660 | — | 360 | 300 | 660 | 119,7 |
| GNAMIEMBO | — | 76 | 442 | — | 228 | 214 | 442 | 106,9 |
| GOLIBLENOU | — | 198 | 755 | — | 362 | 393 | 755 | 91,9 |

**Contrôle page 87 :** plusieurs additions hommes + femmes ne correspondent pas au total imprimé :
- **SAK-02 — ADJO-BLESSOU :** 283 + 261 = 544, total imprimé 545.
- **SAK-03 — AHOUNDJO :** 394 + 412 = 806, total imprimé 807.
- Les autres lignes de la page sont conservées telles qu’imprimées. Aucun chiffre n’est rectifié.

### 23.8 Sakassou — page 88

Suite du secteur communal, synthèse identique à la page 87.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| GOLI-POKOUKRO | 1 | 48 | 193 | 123 | 156 | 160 | 316 | 98,0 |
| KAHAKRO | — | 111 | 463 | — | 220 | 243 | 463 | 90,4 |
| KANANGO PLI | — | 217 | 1 050 | — | 487 | 563 | 1 050 | 86,7 |
| KANANGO-AHOBE | — | 151 | 907 | — | 435 | 473 | 907 | 91,9 |
| KANANGO POKOUKRO | — | 95 | 670 | — | 291 | 380 | 670 | 76,6 |
| KANGRE | 1 | 153 | 341 | 355 | 343 | 353 | 696 | 97,0 |
| KOHOUNKRO | — | 47 | 385 | — | 191 | 193 | 385 | 98,9 |
| KONANKRO | — | 168 | 910 | — | 440 | 471 | 910 | 93,5 |
| KOUBENOU | — | 36 | 125 | — | 53 | 72 | 125 | 73,5 |
| KPANGBASSOU | — | 65 | 361 | — | 193 | 167 | 361 | 115,8 |
| KPANIGOKRO | — | 52 | 408 | — | 205 | 203 | 408 | 101,0 |
| KPATANOU | — | 124 | 1 016 | — | 528 | 489 | 1 016 | 108,0 |
| KPETEBONOU | — | 121 | 698 | — | 365 | 333 | 698 | 109,5 |
| LOMO-PO KOUASSIKRO | — | 77 | 441 | — | 215 | 226 | 441 | 94,9 |
| LOMO-SOUKPEBO | — | 92 | 792 | — | 386 | 406 | 792 | 95,1 |
| LONGBO N’GATTAKRO | 1 | 40 | 247 | 17 | 133 | 131 | 264 | 101,6 |
| MAHOUNOU KONGODJAN | — | 104 | 440 | — | 182 | 258 | 440 | 70,5 |
| MAHOUNOU KOUAKOUKRO | — | 84 | 524 | — | 292 | 233 | 524 | 125,5 |
| MAHOUNOU N’ZUESSI | — | 58 | 281 | — | 152 | 129 | 281 | 118,0 |
| MAHOUNOU KROFOINSOU | — | 128 | 518 | — | 254 | 264 | 518 | 96,0 |
| MANGOFI | — | 62 | 436 | — | 197 | 239 | 436 | 82,3 |
| NGBEDJO KOFFIKRO | — | 111 | 555 | — | 248 | 307 | 555 | 81,0 |
| N’GBEDJO KONGODJA | — | 92 | 475 | — | 248 | 226 | 475 | 109,8 |

**Contrôle page 88 :**
- **SAK-04 — GOLI-POKOUKRO :** 156 + 160 = 316, cohérent.
- **SAK-05 — KANGRE :** 343 + 353 = 696, cohérent.
- **SAK-06 — KOHOUNKRO :** 191 + 193 = 384, total imprimé 385.
- **SAK-07 — KONANKRO :** 440 + 471 = 911, total imprimé 910.
- **SAK-08 — KPANGBASSOU :** 193 + 167 = 360, total imprimé 361.
- **SAK-09 — KPATANOU :** 528 + 489 = 1 017, total imprimé 1 016.
- **SAK-10 — MAHOUNOU KOUAKOUKRO :** 292 + 233 = 525, total imprimé 524.
- **SAK-11 — N’GBEDJO KONGODJA :** 248 + 226 = 474, total imprimé 475.
- Les données sources restent inchangées.

### 23.9 Sakassou — page 89

Suite du tableau : fin du secteur communal, puis début du secteur non communal.

| Localité / secteur | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| N’ZOKOSSOU | — | 61 | 532 | — | 292 | 240 | 532 | 121,6 |
| ODIAHE | 2 | 153 | 745 | 156 | 476 | 425 | 901 | 111,9 |
| SAKASSOU | — | 3 725 | 18 198 | — | 9 877 | 8 322 | 18 198 | 118,7 |
| SANDO | 1 | 114 | 782 | 7 | 383 | 406 | 789 | 94,3 |
| SINGOLI | — | 61 | 417 | — | 203 | 214 | 417 | 95,0 |
| TAYAMOUKRO | — | 53 | 327 | — | 179 | 148 | 327 | 120,7 |
| YABLASSOU | — | 189 | 1 081 | — | 526 | 554 | 1 081 | 95,0 |
| YABLASSOU KOFFIKRO | — | 65 | 357 | — | 170 | 187 | 357 | 91,0 |
| SECTEUR NON COMMUNAL | 12 | 4 409 | 20 371 | 897 | 10 946 | 10 323 | 21 268 | 106,0 |
| ABOUSSOU | — | 32 | 218 | — | 125 | 93 | 218 | 134,1 |
| AGOKRO | — | 56 | 375 | — | 179 | 197 | 375 | 90,9 |
| AKETE-DJABO | — | 48 | 252 | — | 124 | 128 | 252 | 96,7 |
| AKRETIA | — | 116 | 668 | — | 372 | 296 | 668 | 125,7 |
| ALLOKO-DJEKRO | — | 255 | 996 | — | 515 | 481 | 996 | 107,0 |
| ANDO-BLE | — | 93 | 450 | — | 265 | 185 | 450 | 143,4 |
| ANDO-DOUGBA | — | 160 | 730 | — | 368 | 362 | 730 | 101,8 |
| ANDO-SIMBO | — | 71 | 399 | — | 213 | 186 | 399 | 114,2 |
| ANDO-ZUME | — | 239 | 1 122 | — | 580 | 541 | 1 122 | 107,2 |
| ANGOSSE | — | 28 | 115 | — | 66 | 50 | 115 | 131,9 |
| ASSANDRE | 3 | 769 | 3 187 | 182 | 1 710 | 1 659 | 3 369 | 103,1 |
| ASSOUNVOUE BEUGRENOU | — | 48 | 209 | — | 107 | 103 | 209 | 104,1 |
| BLEKRO | — | 23 | 132 | — | 64 | 68 | 132 | 95,3 |
| KLOKO-SAKASSOU | — | 23 | 132 | — | 64 | 68 | 132 | 95,3 |
| KOKOYALE | — | 20 | 119 | — | 63 | 56 | 119 | 113,2 |
| KONANMOUKRO | — | 109 | 778 | — | 385 | 393 | 778 | 97,8 |

**Contrôle page 89 :**
- **SAK-12 — ODIAHE :** 476 + 425 = 901, cohérent.
- **SAK-13 — SAKASSOU :** 9 877 + 8 322 = 18 199, alors que le total imprimé est 18 198.
- **SAK-14 — SANDO :** 383 + 406 = 789, cohérent.
- **SAK-15 — YABLASSOU :** 526 + 554 = 1 080, total imprimé 1 081.
- **SAK-16 — ANGOSSE :** 66 + 50 = 116, total imprimé 115.
- **SAK-17 — ASSANDRE :** 1 710 + 1 659 = 3 369, cohérent.
- **SAK-18 — ASSOUNVOUE BEUGRENOU :** 107 + 103 = 210, total imprimé 209.
- Les valeurs imprimées sont conservées.

### 23.10 Sakassou — page 90

Suite du secteur non communal.

| Localité | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| KONDROBO | — | 224 | 718 | — | 418 | 300 | 718 | 139,1 |
| KOUASSI-KLOKRO | — | 148 | 878 | — | 448 | 429 | 878 | 104,4 |
| KOUMELE | — | 47 | 269 | — | 139 | 130 | 269 | 106,5 |
| KPATO | 1 | 170 | 822 | 2 | 400 | 424 | 824 | 94,3 |
| MANDEKE-KAHABO | 1 | 90 | 517 | 6 | 294 | 229 | 523 | 128,1 |
| MANDEKE-KPON KOUAKOUKRO | 2 | 153 | 599 | 185 | 185 | 329 | 784 | 138,3 |
| N’DA-OKOUKRO | — | 68 | 271 | — | 132 | 139 | 139 | 95,4 |
| N’GBEDJO BROUKRO | — | 49 | 265 | — | 122 | 144 | 265 | 84,6 |
| N’GBEDJO KANOUAN | — | 42 | 329 | — | 181 | 148 | 329 | 122,1 |
| NIANDA | — | 66 | 427 | — | 206 | 221 | 427 | 93,3 |
| NINKOUMANOU | 1 | 71 | 297 | 192 | 250 | 239 | 239 | 104,4 |
| PONDOSSOU | 1 | 40 | 191 | 14 | 112 | 93 | 205 | 120,5 |
| SOKOBO | — | 270 | 1 200 | — | 575 | 625 | 1 200 | 92,0 |
| SOUAFOUE DJACOHOU | — | 130 | 729 | — | 369 | 360 | 729 | 102,6 |
| SOUAFOUE-DJAHAN | 1 | 159 | 824 | 32 | 410 | 446 | 856 | 91,9 |
| SOUAFOUE-DJEHOU | — | 135 | 753 | — | 753 | 353 | 753 | 113,2 |
| SOUAFOUE KOUEKRO | 1 | 117 | 427 | 133 | 269 | 292 | 560 | 92,0 |
| YA-KOUAKOUKRO | 1 | 273 | 663 | 663 | 409 | 405 | 814 | 101,0 |

**Contrôle page 90 :**
- **SAK-19 — KOUASSI-KLOKRO :** 448 + 429 = 877, total imprimé 878.
- **SAK-20 — MANDEKE-KAHABO :** 294 + 229 = 523, cohérent.
- **SAK-21 — N’DA-OKOUKRO :** 132 + 139 = 271, mais total imprimé 139.
- **SAK-22 — NINKOUMANOU :** 250 + 239 = 489, mais total imprimé 239.
- **SAK-23 — SOUAFOUE-DJEHOU :** 753 + 353 = 1 106, mais total imprimé 753.
- **SAK-24 — SOUAFOUE KOUEKRO :** 269 + 292 = 561, total imprimé 560.
- **SAK-25 — YA-KOUAKOUKRO :** 409 + 405 = 814, cohérent.
- Les chiffres sont reproduits comme imprimés, même lorsque le total ou les colonnes semblent incohérents.

### 23.11 Toumodi-Sakassou — page 91 et carte page 92

- Page 91 : photographie, sans tableau de localités.
- Page 92 : carte de la sous-préfecture de Toumodi-Sakassou et de ses localités.
- Page 93 : tableau statistique, transcrit ci-dessous.

### 23.12 Toumodi-Sakassou — page 93

Code 03604. Synthèse imprimée : 9 campements ; 981 ménages ; noyau 3 555 ; ensemble campements 486 ; hommes 2 193 ; femmes 1 847 ; total 4 041 ; rapport 118,7. La même synthèse est répétée pour le secteur non communal.

| Localité / secteur | Camp. | Ménages | Noyau | Ens. camp. | Hommes | Femmes | Total | Rapport |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| ENSEMBLE SOUS-PRÉFECTURE | 9 | 981 | 3 555 | 486 | 2 193 | 1 847 | 4 041 | 118,7 |
| SECTEUR NON COMMUNAL | 9 | 981 | 3 555 | 486 | 2 193 | 1 847 | 4 041 | 118,7 |
| KONGO | 4 | 341 | 1 485 | 321 | 978 | 828 | 1 806 | 118,1 |
| TOUMODI-SAKASSOU | 5 | 640 | 2 070 | 165 | 1 215 | 1 020 | 2 235 | 119,2 |

**Contrôle page 93 :**
- **SAK-26 — Synthèse de Toumodi-Sakassou :** 2 193 + 1 847 = 4 040, alors que le total imprimé est 4 041. Cette anomalie est cohérente avec SAK-01 relevée sur la page 79 ; les deux occurrences sont conservées.
- Les sous-totaux KONGO et TOUMODI-SAKASSOU sont conservés tels qu’imprimés.

### 23.13 État d’avancement du département de Sakassou

- Page 77 : page de séparation.
- Page 78 : carte départementale.
- Page 79 : récapitulatif transcrit.
- Page 80 : carte Ayou-Sokpa.
- Page 81 : tableau Ayou-Sokpa relu et confirmé.
- Page 82 : carte Dibri-Asrikro.
- Pages 83–84 : tableaux Dibri-Asrikro transcrits.
- Page 85 : photographie.
- Page 86 : carte de Sakassou.
- Pages 87–90 : tableaux de la sous-préfecture de Sakassou transcrits.
- Page 91 : photographie.
- Page 92 : carte de Toumodi-Sakassou.
- Page 93 : tableau de Toumodi-Sakassou transcrit.
- Anomalies SAK-01 à SAK-26 et DIB-01 à DIB-14 : maintenues ouvertes ; aucun chiffre source corrigé.
- Anomalies BOA-01 à BOA-80 : maintenues ouvertes dans les sections Bouaké.

**Fin de la séquence du sommaire consacrée au département de Sakassou, pages 77 à 93.** Les pages 94 et suivantes appartiennent à la suite du document et ne sont pas engagées ici.

Aucune intervention sur la production, Supabase ou la branche principale.


## 24. Préparation de l’audit complet des anomalies — 22/12/2026

### 24.1 Inventaire du registre existant — lecture seule

L'inventaire des identifiants d'anomalies uniques présents dans le présent document a été effectué sans modifier les transcriptions ni les valeurs sources. Il recense **143 identifiants** répartis comme suit :

| Groupe | Identifiants | Nombre |
|---|---|---:|
| Bouaké | BOA-01 à BOA-80 | 80 |
| Dibri-Asrikro | DIB-01 à DIB-14 | 14 |
| Sakassou | SAK-01 à SAK-26 | 26 |
| Gbêkê — synthèse régionale | GBK-01 | 1 |
| Agnéby-Tiassa | AGN-01 à AGN-03 | 3 |
| Tchologo | TCH-01 à TCH-07 | 7 |
| Béoumi | BEO-01 à BEO-12 | 12 |
| **Total** | | **143** |

Cet inventaire compte les identifiants distincts, et non les occurrences de leurs mentions dans le document. Les répétitions d'un même identifiant dans les journaux d'avancement ne créent pas de nouvelles anomalies.

### 24.2 Ordre de vérification retenu

La vérification sera conduite dans cet ordre, en respectant les pages imprimées et le sommaire de chaque répertoire :

1. **Bouaké : BOA-01 à BOA-80**, en commençant par les premières pages concernées, puis en avançant jusqu'à la page 57.
2. **Dibri-Asrikro : DIB-01 à DIB-14**, pages 83–84.
3. **Sakassou : SAK-01 à SAK-26**, pages 79, 87–90 et 93, avec comparaison des pages liées lorsque nécessaire.
4. **Gbêkê : GBK-01**, comparaison des tableaux récapitulatifs régionaux et départementaux.
5. **Agnéby-Tiassa : AGN-01 à AGN-03**, selon les pages sources déjà référencées dans les sections 11 à 16.
6. **Tchologo : TCH-01 à TCH-07**, comparaison des tableaux régionaux, départementaux et détaillés.
7. **Béoumi : BEO-01 à BEO-12**, en suivant les pages et sous-préfectures consignées dans les sections 18 à 20.

Si une anomalie renvoie à plusieurs pages, toutes les pages concernées seront examinées avant de statuer. Les anomalies liées entre elles seront rapprochées, sans les fusionner ni supprimer leurs identifiants.

### 24.3 Fiche de contrôle obligatoire pour chaque anomalie

Chaque vérification devra consigner séparément :

- identifiant de l'anomalie ;
- région, département, sous-préfecture et localité, si applicables ;
- numéro de page imprimé et numéro de page PDF ;
- libellé exact de la ligne et des colonnes ;
- **valeurs imprimées**, reproduites à l'identique ;
- calcul de contrôle indépendant, dans un champ distinct ;
- comparaison avec les tableaux récapitulatifs ou les pages liées ;
- qualité de lecture de la source (lisible, partiellement lisible, illisible) ;
- résultat du contrôle et justification ;
- statut : **ouverte**, **confirmée comme écart du document source**, **erreur de transcription démontrée**, **non concluante / à revoir**, ou **résolue après preuve documentaire**.

Aucune valeur calculée ne doit remplacer une valeur imprimée dans la transcription. Une correction documentaire ne pourra être proposée que si une preuve lisible et traçable démontre une erreur de transcription ; elle sera documentée séparément et ne réécrira pas silencieusement la source ANStat.

### 24.4 Règles de décision

- Une différence arithmétique ne suffit pas, à elle seule, à prouver une erreur de transcription ou une erreur ANStat.
- Un chiffre inhabituel, un ratio atypique ou une différence entre deux tableaux doit rester signalé jusqu'à comparaison visuelle des sources.
- Les sommes et sous-totaux seront recalculés indépendamment, mais conservés à côté des valeurs imprimées.
- En cas de scan flou, de colonne décalée ou de doute sur un chiffre, le statut restera **non concluante / à revoir**.
- Les divergences entre deux pages officielles seront consignées comme telles ; aucune des deux versions ne sera privilégiée sans élément probant.
- Les anomalies répétées ou liées seront croisées, mais chaque identifiant restera traçable.

### 24.5 Accès aux sources et limites au démarrage

Le PDF officiel Gbêkê précédemment archivé est référencé dans le journal de travail, mais sa récupération binaire directe n'a pas abouti lors de cette préparation. L'audit visuel des pages concernées est donc **en attente d'un accès effectif au PDF**. Aucun contrôle visuel nouveau n'est déclaré dans cette section.

L'inventaire du registre et la préparation de la méthode ont été réalisés en lecture seule. Aucun chiffre original, aucune transcription antérieure et aucune anomalie n'ont été modifiés ou clôturés.

### 24.6 Protection des environnements

Cette préparation concerne uniquement la documentation de travail sur la branche `ux/ameliorations-prototype-original`. Elle n'autorise ni ne réalise aucune modification de Supabase, de la production, de la branche principale, aucun déploiement, aucune migration, ni aucune dépense supplémentaire. Toute intervention de cette nature nécessitera une autorisation distincte et explicite.
