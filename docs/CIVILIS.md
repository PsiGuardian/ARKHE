# CIVILIS — L'émergence des civilisations
Référentiel de conception R1 · 2 décembre 2026 · direction validée par le responsable du projet.
Base de livraison : ARKHÉ 0.0.47 STABILITAS, commit e6e193bad502886888c71344b85043b66768f3d6. Cette publication documentaire ne constitue pas une livraison de fonctionnalités.

- [Registre d'avancement et critères de recette](CIVILIS-REGISTRE.md)
- [Architecture, autorités et portes d'intégration](CIVILIS-ARCHITECTURE.md)
- [Premier cycle du moteur client](IMPERIUM.md)
- [Correctifs STABILITAS](STABILITAS.md)
- [Synopsis officiel](../README.md)

## 1. Vision et boucle de jeu

Le joueur est le Veilleur de l'Arche, et non un humain en permanence. L'incarnation humaine est un pouvoir temporaire, contestable, soumis aux ressources et résistances natives. Observer, influencer, expérimenter, enseigner, protéger ou perturber les civilisations, dissimuler l'origine des anomalies et survivre à leur découverte sont les axes de jeu. Le monde évolue de manière autonome ; un effet désiré n'est jamais garanti.

L'expérience matérielle doit être la signature du jeu : prendre un objet, le déplacer, le combiner ou le transformer physiquement, démontrer une utilisation, quitter l'incarnation et observer si des témoins la comprennent, la reproduisent, l'améliorent et la transmettent. Aucune recette prédéterminée ne crée instantanément un objet. Aucun arbre technologique n'impose les découvertes. Les listes suivantes sont des objectifs et des scénarios de validation, non un catalogue fermé de transformations autorisées ni des capacités déjà disponibles.

## 2. IDENTITAS — Des êtres reconnaissables

Maintenir le rendu humain 3D à toutes les distances (décision STABILITAS). Les sprites humains distants ne reviennent pas ; le sprite du Veilleur et les GLB animaux historiques restent autorisés. La différenciation masculine/féminine provient du sexe biologique exposé par ZETA, jamais d'un tirage ou d'un second registre ARKHÉ. MORPHOS est responsable des profils morphologiques, formes et poses. L'interface et les animations représentent uniquement les données confirmées.

| Caractéristique | Objectif |
|---|---|
| Sexe biologique | Apparences masculines et féminines reconnaissables, anatomie cohérente |
| Visage | Variations individuelles stables |
| Chevelure | Longueur, couleur et forme variables |
| Barbe | Développement selon les caractéristiques individuelles |
| Morphologie | Taille, corpulence, proportions |
| Âge | Apparence progressive compatible avec les états natifs |
| Filiation | Ressemblances héréditaires, uniquement si caractère natif disponible |
| Fatigue | Postures et animations correspondant à l'état observé |
| Grossesse | Évolution corporelle cohérente |
| Blessures | Représentation des lésions réellement simulées |
| Vêtements | Formes et matières issues des fabrications |
| Identité | Individu reconnaissable au cours de sa vie et après reprise |

Ne pas définir arbitrairement l'intelligence, les aptitudes ou les rôles sociaux à partir du sexe. Aucun vieillissement imposé par une texture ou un compteur d'âge. L'axe VITA AETERNA reste applicable : maintien indéfini conditionnel dans la physique fictive, jamais une immortalité garantie.

## 3. ARTIFEX — Vocabulaire de manipulation

Le Veilleur doit agir à travers un corps : portée, force, préhension, outil, position, matière et énergie sont des conditions contrôlées par les autorités natives. Un refus est un résultat valide de l'expérience. Une prévisualisation ne crée ni matière ni objet.

| Domaine | Opérations candidates |
|---|---|
| Préhension | Saisir, ramasser, tenir, lâcher |
| Transport | Porter, tirer, pousser, traîner |
| Positionnement | Poser, orienter, retourner, déplacer |
| Excavation | Creuser, gratter, retirer de la terre |
| Géométrie | Couper, tailler, percer, sculpter |
| Déformation | Plier, tordre, étirer, comprimer |
| Fragmentation | Casser, concasser, broyer, émietter |
| Assemblage | Empiler, emboîter, coincer, attacher |
| Mélange | Mélanger, pétrir, diluer, agiter |
| Liquides | Remplir, verser, transvaser, absorber |
| Séparation | Filtrer, trier, tamiser, décanter |
| Thermique | Chauffer, refroidir, sécher, cuire |
| Surface | Polir, lisser, recouvrir, enduire |
| Fibres | Nouer, tresser, tisser, coudre |
| Entretien | Nettoyer, réparer, renforcer, démonter |
| Mesure | Comparer, peser, mesurer, compter |
| Expérimentation | Tester, observer, recommencer, modifier |

Exemple de référence : creuser, récupérer une quantité réelle de terre, prendre des pierres, collecter et verser de l'eau, mélanger, empiler et déposer le mélange dans les joints. La forme, l'humidité, la masse, la cohésion, les contacts, les charges et la stabilité déterminent le résultat. Un assemblage peut tenir, se déformer ou s'effondrer. Aucun objet « mur » n'apparaît par simple sélection d'une recette.

## 4. Catalogue ouvert d'expérimentations technologiques

### A. Construction et habitat
| Découverte | Applications envisageables |
|---|---|
| Empilement de pierres | Murets, fondations, délimitations |
| Mélange terre-eau | Boue, enduits, joints |
| Terre compactée | Sols, parois, plateformes |
| Séchage de la terre | Éléments de construction durcis |
| Assemblage de branches | Abris, ossatures |
| Entrecroisement végétal | Claies, cloisons |
| Fibres | Ligatures, consolidation |
| Couverture végétale | Toitures, protection climatique |
| Excavation | Fosses, réserves, abris enterrés |
| Drainage | Évacuation des eaux |
| Isolation thermique | Protection contre le froid et la chaleur |
| Structures porteuses | Poutres, piliers, arches |
| Assemblages complexes | Maisons, ponts, bâtiments collectifs |

Dégradation, effondrement, entretien et réparation font partie du même domaine physique.

### B. Outils et mécanique
| Principe | Applications envisageables |
|---|---|
| Pierre taillée | Découpe et façonnage |
| Pierre polie | Outils plus réguliers |
| Manche | Préhension |
| Levier | Déplacement de charges |
| Coin | Séparation de matériaux |
| Plan incliné | Transport vertical |
| Rouleaux | Déplacement d'objets lourds |
| Roue | Transport, mécanismes rotatifs |
| Axe | Transmission de rotation |
| Poulie | Levage |
| Engrenage | Transmission mécanique |
| Ressort | Stockage d'énergie mécanique |
| Contrepoids | Équilibrage |
| Roulement | Réduction du frottement |
| Pompe | Déplacement de fluides |

La découverte d'un principe doit ouvrir des usages non anticipés et non une liste fermée de recettes.

### C. Eau, fluides et hydraulique
| Expérimentation | Applications envisageables |
|---|---|
| Creuser un canal | Détourner une circulation |
| Collecter la pluie | Réserves hydriques |
| Construire un bassin | Stockage, irrigation |
| Filtrer l'eau | Séparation de certaines impuretés |
| Fabriquer un récipient | Transport et conservation |
| Construire une digue | Régulation de l'écoulement |
| Exploiter une pente | Distribution gravitaire |
| Fabriquer des conduites | Transport de fluides |
| Roue hydraulique | Énergie mécanique |
| Pression | Systèmes hydrauliques |
| Réseau | Alimentation collective |

Volumes, conservation, pressions et écoulements relèvent de HYDROS ; une animation d'eau ne constitue pas un transfert.

### D. Feu et transformations thermiques
| Domaine | Applications envisageables |
|---|---|
| Feu | Chauffage, éclairage, cuisson |
| Foyer | Concentration et maintien de chaleur |
| Séchage | Conservation et transformation |
| Fumage | Transformation et conservation alimentaire |
| Cuisson de l'argile | Céramiques |
| Four | Environnement thermique contrôlé |
| Charbon | Combustible transformé |
| Fusion | Transformation de certains matériaux |
| Moulage | Production de formes |
| Alliages | Matériaux aux propriétés nouvelles |
| Traitements thermiques | Modification des propriétés |
| Machines thermiques | Conversion énergétique |

Température, pertes d'énergie et propriétés des matières déterminent le résultat.

### E. Agriculture et domestication
| Domaine | Applications envisageables |
|---|---|
| Observation des végétaux | Compréhension des cycles de croissance |
| Collecte de graines | Réserves |
| Semis | Culture volontaire |
| Travail du sol | Préparation des surfaces |
| Irrigation | Accès à l'eau |
| Sélection végétale | Évolution des cultures |
| Fertilisation | Matières organiques |
| Récolte | Production alimentaire |
| Stockage | Réserves saisonnières |
| Domestication | Relations durables avec les animaux |
| Élevage | Gestion des populations animales |
| Traction animale | Assistance mécanique |
| Agriculture collective | Organisation du travail |

La domestication ne résulte pas de l'activation d'une technologie. Les besoins exigent une recherche physique, déplacement, accès et consommation réelle.

### F. Vêtements, textiles et artisanat
Fibres végétales et matières animales : cordes, filets, paniers, vêtements, couvertures, sacs, chaussures, tapis, voiles, éléments décoratifs et protections thermiques. MORPHOS représente les formes issues des assemblages ; HYDROS valide les propriétés physiques et la matière réellement disponible. Aucun équipement gratuit créé par un modèle visuel.

### G. Santé et physiologie
| Découverte | Conséquence possible dans la simulation |
|---|---|
| Hygiène | Réduction de certains risques sanitaires simulés |
| Eau traitée | Amélioration sanitaire |
| Repos | Récupération physiologique |
| Protection thermique | Réduction des pertes énergétiques |
| Immobilisation | Assistance à la récupération |
| Nutrition diversifiée | Équilibre des besoins |
| Observation anatomique | Acquisition de connaissances corporelles |
| Soins collectifs | Assistance aux individus vulnérables |
| Instruments d'observation | Compréhension physiologique |
| Médecine expérimentale | Hypothèses et traitements évalués |

Axe dépendant de VITA AETERNA, AETAS et des contrats de réparation, circulation et stabilité. Pas de guérison artificielle dans ARKHÉ ; ces règles de jeu ne sont pas des prescriptions médicales.

### H. Transport, énergie et industrie
| Domaine | Applications envisageables à long terme |
|---|---|
| Transport terrestre | Traîneaux, chariots, véhicules |
| Transport fluvial | Radeaux, embarcations |
| Navigation maritime | Navires, exploration |
| Énergie éolienne | Voiles, moulins |
| Énergie hydraulique | Machines entraînées par l'eau |
| Énergie thermique | Machines à vapeur et moteurs |
| Électricité | Production, transport et stockage |
| Magnétisme | Moteurs et instruments |
| Optique | Lentilles, microscopes, télescopes |
| Électronique | Composants et circuits |
| Informatique | Calcul et traitement de l'information |
| Automatisation | Machines autonomes |
| Robotique | Systèmes mécaniques intelligents |
| Technologies spatiales | Observation et exploration |

Ces horizons nécessitent de nouveaux domaines physiques, représentations et contrats ; aucune disponibilité n'est présumée.

## 5. MAGISTER — Enseigner sans imposer

Incarnation temporaire → démonstration physique → observation accessible aux sens du témoin → hypothèse éventuelle → reproduction → expérimentation/amélioration → transmission → tradition possible.

Exemple : le Veilleur construit une petite maçonnerie. Un témoin peut ignorer la démonstration, un autre tenter de la reproduire, un troisième améliorer sa stabilité, un autre l'utiliser pour un abri. Une famille peut transmettre cette pratique à ses descendants. Une société voisine peut découvrir une solution différente. Le joueur ne déverrouille pas une technologie par un bouton et un témoin ne reçoit pas une connaissance certaine par simple proximité. Les témoins utilisent les résultats de leurs propres expériences ; ZETA reste l'autorité de la mémoire, des hypothèses et des apprentissages. La démonstration peut échouer et la pratique peut être oubliée.

## 6. Développement intellectuel et social
| Domaine | Émergences possibles |
|---|---|
| Communication | Gestes, signes, sons |
| Langage | Vocabulaire, syntaxe, dialectes |
| Numération | Comptage et comparaison |
| Mathématiques | Géométrie, arithmétique, abstraction |
| Mémoire collective | Récits, symboles, traditions |
| Écriture | Enregistrement durable |
| Enseignement | Transmission spécialisée |
| Art | Peinture, sculpture, musique |
| Croyances | Mythes, rites, représentations |
| Famille | Filiation, entraide, transmission |
| Économie | Échanges, propriété, spécialisation |
| Commerce | Marchés et routes commerciales |
| Monnaie | Unités d'échange et de valeur |
| Droit | Règles collectives et institutions |
| Politique | Autorité, gouvernance, succession |
| Diplomatie | Alliances, traités, rivalités |
| Science | Hypothèses, expériences, réfutations |
| Industrie | Organisation productive |
| Information | Réseaux de communication |
| Conflits | Tensions et affrontements autonomes |

Des groupes peuvent diverger culturellement, technologiquement et politiquement ; les résultats restent émergents et fictifs.

## 7. Grandes époques observables
| Époque | Caractéristiques |
|---|---|
| I — L'origine | Survie, collecte, exploration, premiers assemblages |
| II — Maîtrise de la matière | Outils, feu, abris et artisanat |
| III — Sédentarisation | Agriculture, élevage, villages et stockage |
| IV — Premières cités | Architecture, échanges, écriture et institutions |
| V — Empires | États, diplomatie, commerce et conflits |
| VI — Éveil scientifique | Mathématiques, observation et expérimentation |
| VII — Puissance mécanique | Industrie, machines, urbanisation |
| VIII — Maîtrise des ondes | Électricité, électronique, télécommunications |
| IX — Intelligence artificielle | Calcul, automatisation, recherche avancée |
| X — Confrontation | Technologies avancées et investigation de l'Arche |

Classification de capacités effectivement observées, non calendrier qui impose le progrès. Plusieurs groupes peuvent coexister à des niveaux différents, régresser, perdre ou redécouvrir leurs savoirs.

## 8. Gameplay du Veilleur et CONSCIENTIA
Bienveillance (confort), enseignement (démonstrations), absurdité (situations comiques fictives), incarnation (expériences), observation (découvertes autonomes), dissimulation (préserver le secret), influence culturelle et politique fictive, diplomatie indirecte, protection des civilisations, division, défense de l'Arche, exploration et survie dans la durée.

Échelle conceptuelle de prise de conscience, à ne pas confondre avec une jauge omnisciente :
0. Ignorance.
1. Découverte de la structure.
2. Curiosité.
3. Observation d'anomalies.
4. Corrélation des événements.
5. Formulation d'hypothèses.
6. Expérimentation collective.
7. Identification d'une influence.
8. Compréhension de la menace.
9. Action autonome contre l'Arche.

Les individus et groupes peuvent atteindre des niveaux différents ; la transmission, la confiance et les expériences déterminent ce qu'ils savent. Aucun scénario garanti, aucun assaut manuel, aucune vague forcée, aucun dégât direct de l'Arche, aucune reproduction commandée. Les conséquences des décisions sociales fictives émergent des autorités natives ; aucune connaissance de l'origine Ψ n'est injectée chez les témoins.

## 9. Feuille de route ARKHÉ

Versions cibles, non calendrier contractuel. Ce programme remplace la proposition IMMERSIO pour le client, sans remplacer les timelines des frameworks, les 226 obligations historiques ni les dix exigences VITA. Les dépendances natives peuvent imposer un ordre de réalisation différent : documenter tout décalage. Aucun numéro de lot ne force les versions de ZETA, HYDROS ou MORPHOS.

### Cycle I — VITA LUDICA
| Version cible | Lot | Mission |
|---|---|---|
| 0.0.47 | STABILITAS | Correctifs interactifs et visuels, publiés ; recette utilisateur ouverte |
| 0.0.48 | IDENTITAS | Différenciation masculine, féminine et individuelle |
| 0.0.49 | FLUIDITAS | Fluidité réelle, locomotion et recette graphique |
| 0.0.50 | PORTALIS | Accueil, création et reprise des mondes |
| 0.0.51 | CUSTOS | Identité du Veilleur et interface de l'Arche |
| 0.0.52 | AESTHETICA | Direction artistique et HUD immersif |
| 0.0.53 | AMBIENTIA | Sons, nature et ambiance |
| 0.0.54 | COSMOS | Jour, nuit, éclairage et environnement |
| 0.0.55 | TACTILIS | Commandes mobiles et interactions ergonomiques |

### Cycle II — ARTIFEX
| Version cible | Lot | Mission |
|---|---|---|
| 0.0.56 | MANUS | Préhension et manipulation tridimensionnelle |
| 0.0.57 | TERRA | Excavation, déplacement et dépôt de terre |
| 0.0.58 | AQUA | Collecte, transport et versement des liquides |
| 0.0.59 | MIXTURA | Mélanges et transformations de matières |
| 0.0.60 | STRUCTURA | Empilement et assemblages physiques |
| 0.0.61 | INSTRUMENTUM | Fabrication et utilisation d'outils |
| 0.0.62 | IGNIS | Interactions thermiques et foyers |
| 0.0.63 | TEXTILIS | Fibres, attaches et vêtements |
| 0.0.64 | HABITAT | Abris, bâtiments et entretien |

### Cycle III — MAGISTER
| Version cible | Lot | Mission |
|---|---|---|
| 0.0.65 | DEMONSTRATIO | Démonstrations physiques par incarnation |
| 0.0.66 | IMITATIO | Reproduction des opérations observées |
| 0.0.67 | EXPERIMENTUM | Expérimentations et retours observables |
| 0.0.68 | TRADITIO | Transmission culturelle des pratiques |
| 0.0.69 | INVENTIO | Découvertes autonomes et améliorations |
| 0.0.70 | LOGOGRAPHIA | Représentation symbolique des connaissances |
| 0.0.71 | CHRONICA | Histoire des individus et inventions |

### Cycle IV — CIVILIS
| Version cible | Lot | Mission |
|---|---|---|
| 0.0.72 | AGRICULTURA | Agriculture et élevage |
| 0.0.73 | OECONOMIA | Subsistance et activité économique |
| 0.0.74 | COMMERCIA | Échanges et commerce |
| 0.0.75 | SOCIETAS | Groupes, familles et organisation sociale |
| 0.0.76 | URBANIA | Villages et villes |
| 0.0.77 | INSTITUTIO | Institutions et gouvernance |
| 0.0.78 | CULTURA | Identités et divergences culturelles |
| 0.0.79 | DIPLOMATIA | Relations entre civilisations |

### Cycle V — OCCULTATIO
| Version cible | Lot | Mission |
|---|---|---|
| 0.0.80 | INFLUENTIA | Influence sociale et politique fictive |
| 0.0.81 | DIVERGENTIA | Division et recomposition des sociétés |
| 0.0.82 | CONSCIENTIA | Découverte progressive de l'influence |
| 0.0.83 | OCCULTATIO | Dissimulation et incertitude sur l'origine des anomalies |
| 0.0.84 | CONFLICTUS | Conflits autonomes entre civilisations |
| 0.0.85 | DEFENSIO | Protection de l'Arche |
| 0.0.86 | FATALITAS | Conditions de défaite et fin de partie |
| 0.0.87 | AETERNUM | Continuité historique et survie du Veilleur |
| 0.0.88 | CONSOLIDATIO | Stabilisation et recette complète |
| 0.1.0 | CIVILIS | Première alpha stratégique jouable |

### Cycle VI — Horizons majeurs
| Version cible | Horizon |
|---|---|
| 0.2.0 | ANTIQUITAS — Cités anciennes et métallurgie |
| 0.3.0 | IMPERIA — Royaumes et empires |
| 0.4.0 | SCIENTIA — Révolution scientifique |
| 0.5.0 | INDUSTRIA — Industrialisation |
| 0.6.0 | ELECTRA — Électricité et communications |
| 0.7.0 | INFORMATICA — Informatique et automatisation |
| 0.8.0 | QUANTUM — Technologies avancées |
| 0.9.0 | REVELATIO — Confrontation avec l'Arche |
| 1.0.0 | END IS FATALITY — Jeu complet |

Le détail de ces horizons sera contractualisé progressivement. Les capacités et la recette, non le numéro de version, déterminent l'acceptation.

## 10. Première démonstration jouable

Le scénario de référence complet est défini dans le [registre de recette](CIVILIS-REGISTRE.md). Priorité immédiate : IDENTITAS, puis FLUIDITAS, en préparant les contrats ARTIFEX avec les propriétaires natifs. Le référentiel reste vivant : actualiser le registre et les rapports à chaque livraison sur main.

## Complément transversal — INFINITAS
Le [cahier des charges INFINITAS](INFINITAS.md) et son [registre de 110 exigences](INFINITAS-REGISTRE.md) détaillent la création ouverte, les analogies, les mouvements, les préférences, le son et les jeux émergents, ainsi que leurs dépendances natives. Ils complètent les jalons CIVILIS sans les remplacer.
