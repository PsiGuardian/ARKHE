# INFINITAS — Registre des 110 exigences et matrice des autorités (R1)

Date de référence : 2 décembre 2026. [Cahier des charges](INFINITAS.md). Ce registre distingue le code natif, son raccordement à COUPLING et son exposition à ARKHÉ. Les 80 objectifs initiaux LUDUS–AETERNUM sont conservés, complétés par 30 exigences PHONOS, AGON et UNIVERSALIS. Ce n'est pas une nouvelle séquence de versions.

## Légende obligatoire

H = HYDROS (D1), M = MORPHOS (D2), Z = ZETA (D3), C = COUPLING (D3), A = ARKHÉ (client). Les lettres dans les colonnes d'état signifient **D** : capacité existante dans le périmètre documenté ; **I** : raccordement déjà présent dans le jeu, limité au périmètre indiqué ; **P** : brique partielle réutilisable ; **C** : candidat ou recette expérimentale publiée, pas qualification générale ; **N** : capacité complète non établie par les sources consultées, à auditer/développer ; **—** : pas de tâche native spécifique. Les états mixtes I/P ou C/P ne valent pas une validation. Une absence de preuve ne signifie pas absence absolue de code. Les identifiants H1, M1, Z1, C1, A1 etc. renvoient à la bibliographie immuable en fin de registre. Chaque état vise le périmètre précis de l'exigence, non la maturité générale du module. Les ports candidats et recettes en laboratoire ne sont pas assimilés à la composition distribuée.

**Règle d'intégration :** COUPLING adapte et orchestre les ports propriétaires, ne refait ni lois physiques, ni géométrie native, ni cognition. ARKHÉ ne crée aucun état métier parallèle. Une ligne N ne peut pas être contournée par une simulation de substitution. Le pilote de chaque cycle coordonne les propriétaires indiqués, sans imposer leur version.

## Matrice

### LUDUS — plaisir immédiat / P0
Pilote de coordination : A (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| LUD-01 | Commandes sans interruption, simulation et rendu indépendants | H:P coût solveur H4; M:P poses M2; Z:P worker/profils Z13 | I/P TEMPUS existant A5; maintenir file unique et latence mesurée | P STABILITAS + [FLUIDITAS A](FLUIDITAS-A.md) et [CONTINUITAS B](FLUIDITAS-B.md), [MOTILITAS C](FLUIDITAS-C.md) et [CONVERGENTIA D](FLUIDITAS-D.md) : mesures CPU, tests DOM historiques et transitions ; recette native interactive ouverte | 30 min sans perte de focus, refus lisible, mesurer p95/p99 image et commande |
| LUD-02 | Identité visuelle homme/femme, âge et variations stables | Z:D sexe VITA Z13; M:C IDENTITAS V2 M1; H:— | C REPRESENTATION C3; qualifier et promouvoir pin | C mode ?morphos=1 A3; intégrer profils sans sprites | reconnaissance sans anneaux, mêmes profils après reprise, contrôles enfants/adultes |
| LUD-03 | Interface immersive, accès débutant et avancé | Z:P états privés/publics Z13; H:—; M:— | I projections existantes; aucun nouveau solveur | P IMPERIUM + [PORTALIS A](PORTALIS-A.md) · [REDITUS B](PORTALIS-B.md), accueil, retour et guide contextuel ; [CUSTOS A](CUSTOS-A.md) · [POTESTAS B](CUSTOS-B.md) : HUD et favoris scène ; parcours complet ouvert | test de tâches débutant sans ouvrir laboratoire |
| LUD-04 | Pouvoirs rapides de l'Arche | Z:P PSYCHE/KINESIS/PHANTASIA Z13; H:P NATURA; M:D KINESIS M2 | I/P RESONANCE A2, réutiliser devis et reçus | P [CUSTOS A](CUSTOS-A.md) · [POTESTAS B](CUSTOS-B.md) : sept raccourcis filtrés, devis individuels/collectifs revalidés et reçus ; laboratoire 19 entrées exécutables | viser, devis, refus, émission et résultat distingués |
| LUD-05 | Sélection par scène, zone et entité | M:P géométrie M1; H:P repères/position; Z:D identité Z13 | I/P OCULUS A10; corréler IDs et espace | P [CUSTOS A](CUSTOS-A.md) · [POTESTAS B](CUSTOS-B.md) : sélection existante et marqueurs du plan ; picking à qualifier | cible correcte après mouvement, pas de cible cachée en subjectif |
| LUD-06 | Incarnation ergonomique première/troisième personne | Z:P DOMINIUM Z13; H:P admission motrice; M:P poses M2 | I/P DOMINIUM A1; commandes natives existantes | P caméra, clavier/tactile et transitions | prise, marche, refus et libération sans blocage |
| LUD-07 | Favoris, suivi, identité durable | Z:D identité/filiation Z13; H:—; M:P représentation M1 | I/P projections existantes; lier IDs stables, pas de données privées | N favoris persistants complets à créer | retrouver favori vivant ou décès attesté après reprise |
| LUD-08 | Chroniques et notifications remarquables | Z:P ECHO/événements Z1 Z13; H:P reçus; M:P représentation | P A10 et C11; exposer événements observables et provenance | P [CUSTOS A](CUSTOS-A.md) · [POTESTAS B](CUSTOS-B.md) : changements de programmes observés · [VIGILANTIA C](CUSTOS-C.md) : reçus directs filtrés par individu, activité échantillonnée et ECHO distincts ; provenance native complète ouverte | notification fondée sur événement, absence distinguée |
| LUD-09 | Ambiance, météo et cycle lumineux | H:P thermique; M:P géométrie; Z:P perception/besoins Z13 | N modèle environnemental synchronisé à auditer; rendu décoratif non autoritaire possible | N ambiance complète, sons et transitions | paysage/portrait, son réglable, météo physique seulement si native |
| LUD-10 | Recette des premières minutes | H:P; M:P; Z:P capacités précédentes | P C3 A1 A2; qualifier combinaison sans mises à jour sauvages | P [PORTALIS A](PORTALIS-A.md) · [REDITUS B](PORTALIS-B.md), recette DOM et init/restore natif avec retour vérifié ; parcours utilisateur réel ouvert | 10 minutes : observer, viser, pouvoir, incarnation, libération, retour sans incident |

### MIMESIS — perception et analogie / P1
Pilote de coordination : Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| MIM-01 | Capteur local de caractéristiques perceptibles (forme, matériau apparent, position, occultation) | H:P observation physique H1; M:P géométrie M4; Z:P EventMemory Z1 | P C3 C9; créer fournisseur sensoriel local, jamais maillage omniscient | N visualiser ce qui est perceptible | objet visible admis, objet masqué refusé, incertitude et distance |
| MIM-02 | Mémoire des proportions, orientations et ramifications | Z:P signaux et concepts Z1 Z2; M:P formes M4; H:— | N codec forme/repère/échelle et versions à intégrer | N observation de la forme retenue si autorisée | même structure sous translation/rotation, mémoire partielle et révision |
| MIM-03 | Perception de trajectoires, poses et changements | Z:P épisodes Z1; H:P positions/contrôleurs H4; M:P rig M2 M9 | C C9; ajouter échantillons visibles et causalité temporelle | N historique de mouvements observés | occlusion, trajectoire tronquée, temps monotone |
| MIM-04 | Perception des sons et rythmes | Z:P PHANTASIA Z13; H:N acoustique générale non établie; M:P gestes/sources visibles | P stimuli fictifs A2; N mesures acoustiques locales génériques | N affichage de traces sonores | source audible vs hors portée, bruit et silence, pas de son inventé par agent |
| MIM-05 | Comparaison de structures et relations | M:P graphes de formes M4 M9; Z:P analogies de signaux Z2; H:— | N descripteurs comparables avec provenance | N inspection de la similarité sans verdict cognitif forcé | formes nouvelles, ressemblances partielles, faux positifs corrigibles |
| MIM-06 | Hypothèses analogiques transdomaines | Z:P ABSTRACTIO/INVENTIO Z2 Z3, généralisation interdomaines non établie; M:P graphes M4; H:— | N contrat d'hypothèse typée et données locales | N affichage des propositions permises | branche → pose ou assemblage proposé sans association branche=danse codée |
| MIM-07 | Transposition d'une forme en configuration corporelle | Z:N recherche de correspondance corporelle; M:P rig/poses M2 M9; H:P limites/moteurs H4 | N proposition de pose → admission native | N aperçu de pose non confirmé | correspondance partielle, articulation inaccessible refusée |
| MIM-08 | Transposition d'une forme en artefact | Z:P INVENTIO Z3 et CONFIGURATIO Z11; M:P FORM M3; H:P matière H3 | C C4 C6 partiels; généraliser géométrie et retours | N mode expérimental d'assemblage | forme inspirée non prédéfinie, matière insuffisante refusée |
| MIM-09 | Attention sélective par Ψ sans connaissance injectée | Z:P PHANTASIA/PSYCHE Z13; M:P représentation M2; H:P position, H6 distinct | I/P A2 stimuli existants; N port attention vers forme locale | N ciblage d'attention et retour d'incertitude | témoin peut ignorer la forme, aucun fait ajouté directement |
| MIM-10 | Assimilation autonome testable | Z:P INVENTIO Z3; M:P M2 M3; H:P H2 H4 | C C5; N boucle transdomaines de bout en bout | N chronique de l'essai | plusieurs formes inédites, réussite/échec sans script, provenance exacte |

### CHOREIA — mouvements composables / P1
Pilote de coordination : M (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| CHO-01 | Format générique de mouvement paramétré (corps, repère, articulations, temps, effort demandé) | M:P humanoidPose M2 M9; H:P contrôleurs H4; Z:P épisodes KINESIS Z13 | N contrat séquences versionné, pas une liste de danses | N lecteur de séquences | forme sérialisée, unités et IDs valides, rejet hors anatomie |
| CHO-02 | Composition, inversion, variation, répétition et transitions | M:P poses historiques M2, composition arbitraire non établie; Z:P INVENTIO Z3; H:P contraintes | N port de composition et admission étape par étape | N éditeur visuel de gestes | nouvelle séquence, transitions et annulation déterministes |
| CHO-03 | Contraintes anatomiques, attaches, amplitude et contact | M:P ANATOMIA M9; H:P articulations H4; Z:— | C C9; associer rig et contrôleur natifs | N limites visibles, aucune anatomie locale | pose hors amplitude ou attache inconnue refusée |
| CHO-04 | Exécution physique d'un mouvement avec coût et équilibre | H:C H2 H4, endurance limitée; M:P pose M2; Z:P intention Z13 | C MOTUS C9; N port générique d'épisodes confirmés | N état exécuté distinct d'aperçu | pas de téléportation, perte d'équilibre et interruption confirmées |
| CHO-05 | Compositeur corporel pendant incarnation | M:P M2; H:C H4; Z:P contrôle natif Z13 | P A1; N commandes articulaires compatibles | N création de gestes souris/clavier/tactile | composer, prévisualiser, soumettre, obtenir reçu ou refus |
| CHO-06 | Enregistrement des gestes réellement exécutés | H:P reçus H2; M:P poses; Z:P événements Z1 | C C9; N codec épisode multi-échantillons | N recorder et bibliothèque locale de créations confirmées | interruption tronque épisode, replay visuel ne vaut pas exécution |
| CHO-07 | Imitation imparfaite et variation autonome | Z:P INVENTIO Z3; M:P M2; H:C H4 | N capteur geste et exécution dans une session | N montrer original/variante observable | témoin distinct, bruit limité, aucun copier-coller automatique |
| CHO-08 | Évaluation subjective d'une séquence | Z:P évaluation d'expérience Z3, préférence esthétique N; H:P coût; M:P forme | N événements plaisir/effort/réaction sans score global imposé | N réactions natives visualisées | même geste apprécié/refusé par deux agents |
| CHO-09 | Synchronisation collective volontaire | Z:P coopération Z5; H:C H4; M:P M2 | C C7 transport; N rendez-vous et phases multi-acteurs | N vue groupe et participation | décalage, retrait, collision/refus, pas de synchronisation forcée |
| CHO-10 | Transmission des gestes et leur évolution | Z:P HEREDITAS/CULTURA vitales Z6 Z7; M:P séquences à généraliser; H:P exécution | N port pratique gestuelle et provenance; réutiliser C7 C11 | N arbre de variantes observées | transfert volontaire, essai personnel, oubli, descendant sans savoir inné |

### ARTIFEX — matière et construction / P2
Pilote de coordination : H (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| ART-01 | Saisir, porter, tirer, pousser, lâcher et transporter | H:C H2; M:P attaches M9; Z:P intentions Z15 | I/P inventaire historique A1; C C4 prises dynamiques; raccorder gestes natifs | P pickup/drop simple; N interaction générale | portée, masse, budget, perte de prise et inventaire cohérents |
| ART-02 | Placement, orientation et rotation | H:C H1 H2; M:P FORM M3; Z:P CONFIGURATIO Z11 | C CONSTRUCTIO C6; généraliser admission sans pose imposée | N manipulation spatiale et aperçu | placer un corps, collision/refus, pas de snap créateur de matière |
| ART-03 | Excaver et déposer sol ou fragments | H:P H3, FABER Z3; M:P formes M3; Z:D INVENTIO excavation Z3 | C C5 et recette FABER Z3; ajouter terrain visible et identité stock | N creuser/déposer in-game | masse exacte avant/après, topographie confirmée, source épuisable |
| ART-04 | Collecter, transporter, verser et stocker des fluides | H:P H3, transfert C10; M:P récipient M4; Z:P subsistance Z10 | C C10, aucun système complet de versement démontré | N interaction liquide, volume et récipient | conservation, débordement/absence de capacité explicites |
| ART-05 | Mélanges et transformations (terre/eau, séchage, température) | H:P H3, mélange piloté C5; M:P M3; Z:P Z3 Z15 | C FABRICATIO C5; intégrer propriétés et phase confirmées | N mélanger dans scène, retour matière | mélange 50 g reproduit avec reçu puis variations; pas de recette nommée |
| ART-06 | Empilement, liaison, résistance, réparation et rupture | H:C H1 H2; M:P assemblages M3; Z:P Z11 | C C4 C6, chaîne complète non certifiée | N construction visible après transaction | structure stable ou effondrement, réparation financée |
| ART-07 | Déformation, fragmentation, coupe, perçage, abrasion | H:P H3, lois générales à qualifier; M:D géométrie FORM M3; Z:P Z3 | N unir transformations visuelles et débit/énergie physique | N outils de transformation | aucune coupe graphique créant matière, débris et pertes comptés |
| ART-08 | Découvrir usages (levier, récipient, outil, abri) | Z:P INVENTIO/SAPIENTIA Z3 Z4; H:P mécanique H1 H2; M:P M3 | C C5 C6; N objectifs et capteur d'usage génériques | N carnet d'expériences | usage découvert via essai, contre-exemple et abandon possibles |
| ART-09 | Reproduire, améliorer et enseigner une technique | Z:P Z3 Z6 Z7 Z15; H:P H2 H3; M:P M3 | C C5; N boucle motrice autonome et transmission matérielle | N démonstrations et traces | un témoin autonome exécute, améliore ou échoue sans script |
| ART-10 | Structures persistantes, évolution et habitat | H:P H1 H3; M:P FORM/FABRICA M3 M8; Z:P Z4 | C C6 C11; N archive commune complète en partie | N monde modifiable et sauvegarde des constructions | mur de terre/pierres restauré, usage et entretien confirmés |

### AESTHESIS — préférences et amusement / P1
Pilote de coordination : Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| AES-01 | Mémoire subjective multimodale et contextualisée | Z:P ECHO/EventMemory Z1 Z13; H:P événements; M:P représentation | P A2 C11; N observations esthétiques sans données cachées | N lecture des manifestations publiques | privé isolé, perception n'implique pas vérité |
| AES-02 | Préférences personnelles révisables (utile, agréable, inconfort) | Z:P Z3 Z5 Z10; préférence esthétique générale N; H:P mesures; M:P formes | N canal d'évaluation subjective et historique propre | N affichage seulement des réactions exprimées | deux individus divergent, contre-expérience modifie préférence |
| AES-03 | Exploration ludique volontaire distincte des besoins vitaux | Z:P agenda SAPIENTIA Z4; H:P coût; M:P gestes | C C5; N objectif ludique avec arbitrage natif | N observer jeu spontané | repos/besoins/consentement prioritaires, activité non forcée |
| AES-04 | Curiosité, nouveauté et exploration combinatoire bornée | Z:P INVENTIO Z3; M:P recherche M6; H:P admission | N budget de recherche par agent et cycle | N montrer essais et variantes | explorer une nouveauté, abandonner répétition, pas de boucle explosive |
| AES-05 | Surprise et réactions émotionnelles simulées | Z:P PHANTASIA/ECHO Z13; M:P poses M2; H:— | P A2; N réaction nouvelle validée par ZETA | N expressions et notifications | réaction possible mais non garantie; pas d'inférence de sentiments réels |
| AES-06 | Imitation comique contextuelle | Z:P KINESIS Z13; M:D M2; H:P mouvement | I/P A2; N variantes autonomes via CHOREIA | P effets rapides à rendre accessibles | une imitation native, réaction ou indifférence, aucune boucle forcée |
| AES-07 | Appréciation des formes et motifs | Z:P analogies Z2, appréciation N; M:P M4; H:P perceptibilité | N features et comparaison locales | N observation art visuel | préférence varie avec histoire, sans beauté universelle codée |
| AES-08 | Appréciation des rythmes et sons | Z:P signaux Z1, goût musical N; H:N acoustique générale; M:P pose | N PHONOS + mémoire temporelle | N audio des motifs réellement joués | rythme aimé, ignoré ou rejeté, coût et volume |
| AES-09 | Attachement à objets, personnes et pratiques | Z:P relations/ECHO Z13 Z6; H:P identité objet; M:P identité forme | P C11; N provenance et observations de choix | N favoris et scènes d'attachement manifesté | perte d'objet, changement d'intérêt, pas de valeur magique |
| AES-10 | Divergence de goûts et styles locaux | Z:P CULTURA vitalis Z6, esthétique N; M:P formes; H:— | N diagnostic social dérivé sans nourrir cognition | N carte de pratiques observées | graines et contextes divergents, pas de culture assignée |

### CULTURA — création collective / P2
Pilote de coordination : Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| CUL-01 | Percevoir les réactions et pratiques d'autrui | Z:P SOCIETAS/EventMemory Z1 Z5; M:P signes; H:P proximité | C C7 présence; N preuve de perception multimodale | N événements sociaux | réaction publique vue, pensée privée non divulguée |
| CUL-02 | Proposer une activité commune | Z:P coopération Z5; H:P actions; M:P gestes | C C7 demande/réponse; généraliser aux activités | N interface participant et observateur | demande locale, expiration, retrait et silence distincts |
| CUL-03 | Consentement indépendant de chaque participant | Z:C Z5 Z7; H:—; M:— | C C7; relier consentement attesté à action, sans autorité moteur | N présentation de l'accord et refus | refus vital, concurrent ou absent n'est pas réécrit |
| CUL-04 | Adoption, variation, rejet et abandon des pratiques | Z:C Z6 Z7 pour vital; généralisation N; H:P résultat; M:P geste | N transport pratique multimodale; journal d'essai | N visualiser adoption publique | adoption observée après essai, échec et oubli possibles |
| CUL-05 | Formation de conventions et règles collectives | Z:P LINGUA/INSTITUTION Z13 Z4; règles arbitraires N; H:P mesures; M:P signes | N protocole règles et consentement versionnés | N carnet des règles réellement exprimées | groupe accepte une règle locale et peut la modifier |
| CUL-06 | Jeux émergents et activités spontanées | Z:N règles ludiques génériques; H:P actions; M:P formes | N contrat AGON (voir cycle) | N participation joueur et observation | activité non prédéfinie, résultat observable, retrait possible |
| CUL-07 | Conventions gestuelles, sonores et symboliques | Z:P LINGUA Z13; M:P pose/forme M2 M4; H:N son général | N CHOREIA et PHONOS, associations contexte/signification | N présentation des signes observés | sens non universel, incompréhension puis révision |
| CUL-08 | Traditions artistiques et cérémonies | Z:C CULTURA vitalis Z6, art N; M:P représentation; H:P exécution | N événements de répétition et rassemblement | N chronique et suivi des événements | pratique répétée, variante distincte, groupe volontaire |
| CUL-09 | Transmission entre générations sans savoir inné | Z:C HEREDITAS B/CULTURA B Z6 Z7; H:P vie; M:P identité | N brancher lignées réelles et témoignages, C8 partiel | N généalogie de pratiques | trois générations réellement nées, essai propre et provenance |
| CUL-10 | Divergence culturelle durable et échanges | Z:P CIVILITAS Z12/RECIPROCITAS Z8, convergence réelle N; H:P ressources; M:P formes | N mesure sur populations autonomes, C11 archive | N carte temporelle et différences | plusieurs groupes, persistance, convergence ou extinction sans garantie |

### EVOLUTIO — vivant et trajectoires ouvertes / P1
Pilote de coordination : H+M+Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| EVO-01 | VIVENS : boucle ressource, circulation, entretien, action, apprentissage | H:C H5 H7; M:C M6 M7; Z:C Z9 Z10 Z14 | C C12 C14 C10; assembler un seul monde natif | N observatoire VIVENS en partie | cycle complet sur population, consommation réelle, reprise |
| EVO-02 | Stabilité démographique sans garantie de survie | Z:P VITA/FAUNA Z13, déclin Z4; H:C H5 H7; M:C M7 | C C8 C9 C10; lier naissance, corps, mort et ressources | N graphiques de population et causes attestées | plusieurs graines, publier extinctions et natalité, pas de respawn |
| EVO-03 | Adaptations comportementales aux besoins | Z:C Z9 Z10 Z14; H:C H5; M:P poses | C C14; N dispatch régulation et décision dans même boucle | N effets visibles et historique | agent change stratégie à preuve personnelle, refus indépendant |
| EVO-04 | Transformations anatomiques conservatives | H:C H7 H8 H9; M:C M6; Z:P intentions | C TRANSFIGURATIO C13; nouvelles partitions à qualifier | N représentation des corps confirmés | bilan matière/énergie, refus mouvement incompatible, replay |
| EVO-05 | Évaluer fonction et coût des variantes | H:C H4 H5; M:C recherche/adaptation M6 M7; Z:P Z3 | C C13; N essai comparatif propre et conditions identiques | N comparaison non autoritaire | mesures avant/après et échecs, pas d'aptitude déduite d'un mesh |
| EVO-06 | Transmission biologique des caractères (distincte du savoir) | Z:N mécanisme génétique physique établi non observé; M:C HEREDITAS symbolique M5; H:C croissance H7 | N contrat filiation/caractère et admission C8; jamais copie de mémoire | N arbre biologique et provenance | naissance native, héritage explicable, apprentissage distinct |
| EVO-07 | Diversification morphologique et populations | M:C RADIATIO M7; Z:P FAUNA/VITA Z13; H:C H7 | N association de lignées et populations en monde partagé | N visualisation des variantes | variantes persistantes, identité espèce native, pas de taxon inventé |
| EVO-08 | Coevolution organisme/environnement | Z:P modèles historiques Z13; H:P stocks/milieux H3; M:C M7 | N boucle écologique conservative complète | N cartographie et événements | ressources modifiées, adaptation puis retour, pas d'injection |
| EVO-09 | Nouvelles niches et capacités locomotrices | H:P contrôleurs et contact H4, diversité N; M:C M6 M7; Z:P objectifs Z4 | N capacités par anatomie et milieu, pas de classe figée | N observer déplacement selon capacités | nouvelle utilisation admissible, échec dans milieu incompatible |
| EVO-10 | Qualification multigénérationnelle et endurance | H:C 64 échantillons H7, 23 pas longue campagne H4; M:C M7; Z:C Z6 Z14 | N qualification longue unique C8 C11; gérer archives | N temps accéléré fiable et chroniques | multi-graines, ressources finies, plusieurs naissances/décès, bilan et replay |

### AETERNUM — histoire et stratégie / P2
Pilote de coordination : A+Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| AET-01 | Chroniques du monde causales et persistantes | Z:P ECHO Z13 et CIVILITAS Z12; H:P reçus; M:P provenance M5 | C C11; N index événementiel commun et visibilité | P MEMORIA A6; N chroniques longues | historique conserve événements après mort, distingue inférence |
| AET-02 | Généalogie des organismes | Z:D VITA/filiation Z13; M:C M7; H:C H7 | C C8; relier IDs et événements corporels | P détails familiaux; N arbre interactif | parenté native, adoptifs/non renseignés distincts |
| AET-03 | Généalogie des inventions | Z:P INVENTIO Z3; M:C M5; H:P reçus | N registre dérivation, références immuables et usages | N historique de création | original, variante, provenance alternative, aucun faux inventeur |
| AET-04 | Généalogie culturelle | Z:C CULTURA/CIVILITAS Z6 Z12; M:P signes; H:P actions | N archive pratique générale; C11 persistance | N carte de transmission | survie des archives sans savoir injecté aux vivants |
| AET-05 | Cartographie des civilisations et territoires | Z:P groupes/associations Z4 Z12; H:P positions; M:C RADIATIO M7 | N projection de groupes réellement formés et marges | N atlas historique | pas de frontière/civilisation créée par simple densité |
| AET-06 | Époques technologiques observées | Z:P INVENTIO Z3; H:P capacités; M:P artefacts | N indicateurs de capacités attestées, sans arbre imposé | N classification lisible et révisable | groupes à niveaux différents, régression possible |
| AET-07 | Mondes divergents à partir d'une sauvegarde | Z:P checkpoints; H:P checkpoints; M:P replay | C C11, archive unique quatre moteurs à qualifier | P MEMORIA A6; N fork de monde et ID distinct | même point initial, trajectoires indépendantes, aucune contamination |
| AET-08 | Partage de mondes, inventions et chroniques | Z:P export; H:P export; M:P export | C C11; N validation, format versionné et quotas | N export/import partageable sans compte obligatoire | archive corrompue/refusée, confidentialité, hash non signature |
| AET-09 | Découverte autonome de l'Arche par les civilisations | Z:P ECHO/CAUSA/INQUISITIO Z13; H:P effets H6; M:P stimuli | I/P A2; C A7; N enquête collective et causalité native | N chroniques de menace sans omniscience | indices observés, hypothèses fausses, pas de révélation forcée |
| AET-10 | Survie stratégique, défense et fin de partie | Z:P décisions sociales Z4; H:P intégrité H5, Arche à contractualiser; M:P représentation | N conditions natives, pas de bouton assaut | N règles de partie et feedback | menace autonome, défense admise, fin seulement sur état confirmé |

### PHONOS — expression acoustique et langage / P2
Pilote de coordination : H+Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| PHO-01 | Sources acoustiques : contact, souffle, eau, voix simulée | H:N acoustique générale non établie; M:P géométrie; Z:P PHANTASIA Z13 | N format source/événement audio; distinguer ambiance | N rendu des sources réellement émises | contact/voix produisent signal selon modèle, silence sans source |
| PHO-02 | Propagation et audition locale réduites | H:N loi acoustique native qualifiée; M:P obstacles visibles; Z:P perception Z1 | N port distance/obstacle/atténuation/incertitude | N mode auditif subjectif fidèle | hors portée/occlusion selon modèle, pas d'écoute omnisciente |
| PHO-03 | Descripteurs de fréquence, durée, intensité, rythme | H:N mesure acoustique; Z:P signaux Z1; M:— | N codec temporel d'observation | N visualisation motifs | unités explicites, échantillonnage et absence |
| PHO-04 | Mémoriser et comparer des motifs sonores | Z:P ABSTRACTIO Z2; H:N signaux audio natifs; M:— | N capture et mémoire séquence | N carnet de motifs observés | comparaison malgré variation temporelle, faux rapprochements possibles |
| PHO-05 | Imiter un son avec organe ou objet | Z:P INVENTIO Z3; H:N modèle émission qualifié; M:P géométrie | N intention d'imitation et résultat acoustique | N contrôle de production sonore pendant incarnation | imitation imparfaite, capacité physique et coût |
| PHO-06 | Composer des séquences et rythmes nouveaux | Z:P composition Z3, domaine sonore N; H:N acoustique; M:P gestes M2 | N séquence PHONOS/CHOREIA et reçu | N éditeur de rythmes et prévisualisation | composition inédite, reproduction sans recette fixe |
| PHO-07 | Découvrir des instruments et résonances | H:P mécanique H2, acoustique N; M:P M3; Z:P Z3 | N relier matériau/géométrie/contact au signal | N jouer objet confirmé | changement forme ou matériau change signal selon modèle |
| PHO-08 | Associer signe sonore/gestuel à un contexte | Z:P LINGUA Z13; M:P geste M2; H:N son natif | N transport perceptif et référence locale | N lexique des signes attestés | apprentissage contextuel, pas de traduction omnisciente |
| PHO-09 | Musique collective et synchronisation volontaire | Z:P Z5; H:N acoustique/coordination; M:P gestes | C C7; N timing et sons communs | N observer/participer | désaccord, décalage, motif modifié ou abandonné |
| PHO-10 | Transmission de motifs et évolution linguistique | Z:P Z6 Z7 Z13; M:P signes; H:N son | N archive pratique multimodale et apprentissage | N chroniques de sons/significations | motif hérité culturellement après expérience, variantes locales |

### AGON — jeux inventés / P2
Pilote de coordination : Z (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| AGO-01 | Reconnaître répétition volontaire d'une activité | Z:P EventMemory Z1; H:P gestes; M:P poses | N association d'épisodes réels sans catégorie jeu imposée | N repérer répétitions observées | distinction travail, exploration, jeu non garantie |
| AGO-02 | Formuler objectif ludique et métrique observable | Z:P SAPIENTIA Z4, objectifs ludiques N; H:P mesures; M:P géométrie | N contrat règle candidate et mesure native | N présenter objectif volontaire | métrique mesurable et non ambiguë, aucun résultat prédit comme réel |
| AGO-03 | Inventer des règles et variantes de règles | Z:P LINGUA/INSTITUTION Z13, logique générique N; H:P mesures; M:P signes | N représentation versionnée des règles proposées | N éditeur de règles démontrées en incarnation | règle nouvelle reconnue ou incomprise, pas de liste de sports |
| AGO-04 | Proposer et accepter une partie | Z:C Z5; H:—; M:— | C C7; N activité générique et retrait | N rejoindre/quitter en incarnation | aucun participant forcé, accord expiré |
| AGO-05 | Établir espace, objets et durée du jeu | H:P position/stock H1 H3; M:P forme; Z:P objectif | N lier objets réels et consentement sans réservation implicite | N afficher aire et objets confirmés | objets indisponibles, interruption, règle révisable |
| AGO-06 | Exécuter actions et mesurer résultats | H:C H2 H4; M:P M2; Z:P intentions | C C9 C4; N session de jeu et mesure native | N contrôle et retour du geste | score fondé sur mesures et règle acceptée, pas de victoire inventée |
| AGO-07 | Observer comparaison, réussite et désaccord | Z:P Z1 Z2; H:P mesure; M:P représentation | N preuves locales et arbitrage, pas de juge omniscient | N résultats observables, contestation | incertitude et ex aequo, incompréhension possible |
| AGO-08 | Développer intérêt, réputation locale et coopération | Z:C Z5 Z8; H:P coûts; M:P expressions | N événements répétés et résultats individuels | N manifestations sociales, pas de score global caché | variation d'intérêt et refus, réputation seulement si native |
| AGO-09 | Transmettre et faire évoluer règles/jeux | Z:C Z6 Z7 pour vital, extension N; M:P signes; H:P actions | N provenance des règles et essais | N historique des variantes | nouvelle génération peut abandonner ou modifier règle |
| AGO-10 | Recette d'un jeu imprévu avec participation joueur | Z:N chaîne autonome complète; H:P H2; M:P M2 | N boucle AGON + CHOREIA + CULTURA | N partie libre au sein du monde | règle issue d'observations non scriptées, consentement, résultat et replay |

### UNIVERSALIS — intégration, performance et qualification / P0
Pilote de coordination : C (les propriétaires de chaque capacité restent ceux de la colonne native).

| ID | Exigence | Frameworks : état natif, brique et preuve | COUPLING : état et action restante | ARKHÉ : état et travail | Critère d'acceptation |
|---|---|---|---|---|---|
| TEC-01 | Registre de capacités/version/compatibilité et pins immuables | H:D métadonnées H9; M:D versions; Z:D versions | I C1 C2; maintenir capacités candidates distinctes et pins qualifiés | I manifestes; actualiser UI des capacités | refus mélange incompatible, port absent signalé |
| TEC-02 | Schéma commun perception/forme/pose/intention/reçu/pratique | H:P observations; M:P descripteurs; Z:P Z1 Z2 | C contrats partiels C3 C9 C14; N schéma composable | N consommer DTO publics uniquement | IDs, unités, repère, incertitude, version et propriétaire vérifiés |
| TEC-03 | Autorité unique du monde et barrières de temps | H:C v5 H7; M:P projection; Z:C AUCTORITAS Z7 | C C8 C9 C11; N migration/session unique | P worker actuel; N port commun production | pas de double tick, double stock, ou corps fantôme |
| TEC-04 | Journal transactionnel idempotent et provenance | H:P reçus; M:P replay M5; Z:C archive Z8 | C C11 C14; N reprise durable des opérations conjointes | P MEMORIA A6; état incertain explicite | crash avant/après, même ID, aucun double débit |
| TEC-05 | Sauvegarde multi-moteurs et segmentation exacte | H:P checkpoint; M:P historique; Z:P segments culture Z12 | C C11; N segmentation reçus et checkpoint global | P A6; N reprise des mondes ouverts | rejeu exact ou tolérance explicitée, test archives volumineuses |
| TEC-06 | Budgets de calcul, mémoire et exploration | H:P H4; M:P instancing/recherche bornée M6; Z:P Z3 | N ordonnanceur et limites techniques déclarées, pas de coupure cognitive cachée | P A4 A5; mesure p95/p99 et mémoire | profil 24/64/128 agents cible; mesurer, ne pas annoncer FPS non testés |
| TEC-07 | Observation privée/public, isolation et sécurité | Z:P Z1 Z5; H:P autorisations H6; M:P représentation | P A2 C12; N validation identité et portée, filtrage central | P vue subjective; tests de fuite | pas de lecture mémoire privée, reçu non falsifié, refus natif |
| TEC-08 | Accessibilité, souris/tactile, FR/EN et matériel modeste | H:—; M:P LOD 3D M1; Z:— | P C3; aucun nouveau solveur requis | P interface existante; N vraie recette appareils | clavier, tactile, paysage/portrait, contraste, réglages audio |
| TEC-09 | Recettes multi-graines, contrôle négatif et non-régression | H:C H4 H7; M:C M5 M7; Z:P Z4 Z6 Z8 | C recettes isolées C4 C5 C6; N campagne de bout en bout | N scénarios LUDUS/VIVENS/MIMESIS/ARTIFEX/AGON | publier cas nuls, traces, seeds, versions, temps et défauts |
| TEC-10 | Promotion progressive laboratoire → candidat → jeu | H:P; M:P; Z:P | I/P C1 C2; qualification avant promotion de port et pin, garder fallback désactivé explicite | N intégration continue et recette en jeu | vérifier SHA et lock, CI, démarrage réel, rollback vers composition compatible |

## Registre de qualification
Au démarrage R1, aucune des 110 exigences complètes n'est déclarée recettée en jeu de bout en bout. Cela n'annule pas les validations historiques isolées. Pour chaque ID, ajouter une preuve à la livraison : propriétaire, commit natif, version du contrat, commit COUPLING, pin workspace, commit ARKHÉ, scénario exécuté, données et résultats positifs/négatifs, limites, statut et prochain responsable. Les états techniques initiaux restent une photographie et non un indicateur arbitraire de pourcentage.

## Sources de la photographie
- **A1** — [ARKHE/docs/DOMINIUM.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/DOMINIUM.md)
- **A2** — [ARKHE/docs/RESONANCE.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/RESONANCE.md)
- **A3** — [ARKHE/docs/INTEGRATIO.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/INTEGRATIO.md)
- **A4** — [ARKHE/docs/FLUIDITAS-MORPHOS.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/FLUIDITAS-MORPHOS.md)
- **A5** — [ARKHE/docs/STABILITAS.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/STABILITAS.md)
- **A6** — [ARKHE/docs/MEMORIA.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/MEMORIA.md)
- **A7** — [ARKHE/docs/instructions/PERTURBATIO-CANDIDATE.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/instructions/PERTURBATIO-CANDIDATE.md)
- **A8** — [ARKHE/docs/CIVILIS.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/CIVILIS.md)
- **A9** — [ARKHE/docs/CIVILIS-ARCHITECTURE.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/CIVILIS-ARCHITECTURE.md)
- **A10** — [ARKHE/docs/OCULUS.md](https://github.com/PsiGuardian/ARKHE/blob/0bdf0b24dffc59703f637b4fd8089a6ec040122b/docs/OCULUS.md)
- **H1** — [HYDROS/docs/RELEASE-1.1.1.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/RELEASE-1.1.1.md)
- **H2** — [HYDROS/docs/ACTUATED-MANIPULATION-v1.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/ACTUATED-MANIPULATION-v1.md)
- **H3** — [HYDROS/docs/PHYSICAL-MANIPULATION-ROADMAP.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/PHYSICAL-MANIPULATION-ROADMAP.md)
- **H4** — [HYDROS/docs/PERPETUITAS-VALIDATION.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/PERPETUITAS-VALIDATION.md)
- **H5** — [HYDROS/docs/AETERNITAS-v1.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/AETERNITAS-v1.md)
- **H6** — [HYDROS/docs/PERTURBATIO-v1.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/PERTURBATIO-v1.md)
- **H7** — [HYDROS/docs/ORGANOGENESIS-G.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/ORGANOGENESIS-G.md)
- **H8** — [HYDROS/docs/DIFFERENTIATIO-D.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/DIFFERENTIATIO-D.md)
- **H9** — [HYDROS/docs/RELEASE-1.5.0.md](https://github.com/PsiGuardian/HYDROS/blob/4619145e9cb91d3ae41947413260840831761d4b/docs/RELEASE-1.5.0.md)
- **M1** — [MORPHOS/docs/IDENTITAS.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/IDENTITAS.md)
- **M2** — [MORPHOS/docs/KINESIS.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/KINESIS.md)
- **M3** — [MORPHOS/docs/FORM.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/FORM.md)
- **M4** — [MORPHOS/docs/GENESIS.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/GENESIS.md)
- **M5** — [MORPHOS/docs/HEREDITAS.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/HEREDITAS.md)
- **M6** — [MORPHOS/docs/MORPHOGENESIS-SEARCH.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/MORPHOGENESIS-SEARCH.md)
- **M7** — [MORPHOS/docs/RADIATIO.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/RADIATIO.md)
- **M8** — [MORPHOS/docs/FABRICA.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/FABRICA.md)
- **M9** — [MORPHOS/docs/ANATOMIA.md](https://github.com/PsiGuardian/MORPHOS/blob/57a6c138b491492a1db35f54221b68d6c6fe59e9/docs/ANATOMIA.md)
- **Z1** — [ZETA/src/perceptio-events.mjs](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/src/perceptio-events.mjs)
- **Z2** — [ZETA/src/abstractio.mjs](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/src/abstractio.mjs)
- **Z3** — [ZETA/docs/INVENTIO-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/INVENTIO-candidate.md)
- **Z4** — [ZETA/docs/SAPIENTIA-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/SAPIENTIA-candidate.md)
- **Z5** — [ZETA/docs/COOPERATIO-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/COOPERATIO-candidate.md)
- **Z6** — [ZETA/docs/CULTURA-VITALIS-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/CULTURA-VITALIS-candidate.md)
- **Z7** — [ZETA/docs/HEREDITAS-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/HEREDITAS-candidate.md)
- **Z8** — [ZETA/docs/RECIPROCITAS-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/RECIPROCITAS-candidate.md)
- **Z9** — [ZETA/docs/HOMEOSTASIS-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/HOMEOSTASIS-candidate.md)
- **Z10** — [ZETA/docs/SUSTENTATIO-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/SUSTENTATIO-candidate.md)
- **Z11** — [ZETA/docs/CONFIGURATIO-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/CONFIGURATIO-candidate.md)
- **Z12** — [ZETA/docs/CIVILITAS-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/CIVILITAS-candidate.md)
- **Z13** — [ZETA/README.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/README.md)
- **Z14** — [ZETA/docs/PERENNITAS-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/PERENNITAS-candidate.md)
- **Z15** — [ZETA/docs/FABRICATIO-candidate.md](https://github.com/PsiGuardian/ZETA/blob/d73b0330657cd2597428d74bac86caae8b1d8a44/docs/FABRICATIO-candidate.md)
- **C1** — [COUPLING/workspace/pins.json](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/workspace/pins.json)
- **C2** — [COUPLING/workspace/workspace.json](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/workspace/workspace.json)
- **C3** — [COUPLING/contracts/integratio-browser-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/integratio-browser-candidate.md)
- **C4** — [COUPLING/contracts/artifex-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/artifex-v1-candidate.md)
- **C5** — [COUPLING/contracts/fabricatio-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/fabricatio-v1-candidate.md)
- **C6** — [COUPLING/contracts/constructio-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/constructio-v1-candidate.md)
- **C7** — [COUPLING/contracts/cooperatio-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/cooperatio-v1-candidate.md)
- **C8** — [COUPLING/contracts/continuitas-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/continuitas-v1-candidate.md)
- **C9** — [COUPLING/contracts/motus-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/motus-v1-candidate.md)
- **C10** — [COUPLING/contracts/subsistentia-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/subsistentia-v1-candidate.md)
- **C11** — [COUPLING/contracts/persistentia-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/persistentia-v1-candidate.md)
- **C12** — [COUPLING/contracts/vascularis-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/vascularis-v1-candidate.md)
- **C13** — [COUPLING/contracts/transfiguratio-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/transfiguratio-v1-candidate.md)
- **C14** — [COUPLING/contracts/metabolica-v1-candidate.md](https://github.com/PsiGuardian/COUPLING/blob/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c/contracts/metabolica-v1-candidate.md)

## Actualisation documentaire — 3 décembre 2026
[Plan opérationnel ARKHÉ](INFINITAS-ARKHE-DEVELOPPEMENT.md), photographie actualisée. MIM-03/05/07/08 et CHO-01/02/06/07 disposent désormais de candidats natifs supplémentaires MORPHOS MIMESIS/INVENTIO et ZETA IMITATIO/CREATIO ; la correspondance automatique générale et l'exécution restent ouvertes. AES-01/02/03/04/08 et CUL-02/03/04/07/09 : PRAEFERENTIA, CONSENSUS, TRADITIO ACTIVITAS apportent des candidats symboliques/attestés, pas d'autonomie complète. ART-01/02/06/07/10 : FABRICATIO D/REALISATIO apporte une chaîne native explicite, autorité fichier et projection candidate ; pas de partie intégrée. Les états initiaux R1 restent la photographie du 2 décembre, ces compléments prévalent comme constat de nouvelles briques, aucun statut de recette ne change. Les liens immuables, limites et demandes de ports sont dans le plan. FLU-01..10 : prochain lot ARKHÉ. Aucun test nouveau ni changement runtime/pin.
