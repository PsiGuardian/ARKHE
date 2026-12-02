# ARKHÉ — INFINITAS / LUDUS
## Plan opérationnel de développement du client R1
3 décembre 2026 · [Cahier des charges](INFINITAS.md) · [110 exigences](INFINITAS-REGISTRE.md) · [CIVILIS](CIVILIS.md) · [Architecture](CIVILIS-ARCHITECTURE.md).

Ce plan organise le travail du développeur ARKHÉ exclusivement. Les versions CIVILIS restent les jalons cibles ; les lots et portes G0–G6 sont des unités de travail et de qualification transversales. Aucun numéro n'est imposé aux frameworks. Aucun code runtime ni pin n'est modifié par cette préparation. Les tâches ci-dessous sont ouvertes, même si certaines briques existent.

## 1. Objectif produit
Le joueur doit pouvoir s'amuser immédiatement, puis s'attacher à un individu, observer les conséquences d'une intervention, découvrir une nouvelle possibilité et suivre sa transformation au cours du temps. L'interface n'est pas le laboratoire : par défaut, des actions contextuelles simples, un monde occupant la majeure partie de l'écran, des retours intelligibles ; les réglages scientifiques restent accessibles en mode avancé. Le jeu reste libre, sans mission imposant un résultat. Le joueur peut ignorer les suggestions et rester observateur.

### Boucle cible G0
- 0–2 min : accueil, création/reprise du monde, orientation caméra, temps, sélection.
- 2–5 min : sélection humaine/animale, suivi, pouvoir rapide (par exemple danse, imitation, écho), devis puis émission native et observation.
- 5–8 min : liaison contestée, incarnation si autorisée, marche et manipulation simple déjà supportée, libération confirmée ou retour après perte.
- 8–10 min : accélération du temps, observation, favoris et chronique, sauvegarde/reprise.
Ces durées sont des cibles ergonomiques, pas des événements ni un succès de possession garantis. Tester aussi le refus, l'absence de réaction et la libération impossible à confirmer.

### Boucle cible G2/G3
Observer un objet → cibler l'attention si le port le permet → examiner une forme réellement perçue → composer ou démontrer une hypothèse gestuelle/matérielle → soumettre au moteur natif → observer exécution/refus → quitter incarnation → suivre les essais et variantes autonomes. La danse de la branche et la maçonnerie sont des recettes de qualification, jamais des scripts de production. Une forme arbitraire doit être admissible comme source d'hypothèse ; les branches, danses et murs ne sont pas des types de récompense codés en dur.

## 2. Photographie technique et contrats
Composition installable inchangée : ARKHÉ 0.0.48 / 89184f9, ZETA 1.22.0 / b2aa679, HYDROS 1.0.14 / 0ced163, MORPHOS 1.1.7 / 8eca4f9 ; COUPLING 0.6.0 avec développements candidats. [Pins inspectés](https://github.com/PsiGuardian/COUPLING/blob/c68acf027144b3725055ada9d46f8d8b1763d7f1/workspace/pins.json). Main ARKHÉ 0440d09 avant ce document, HYDROS f819e06, MORPHOS 2e48bb9, ZETA 11a2e27, COUPLING c68acf0. Ne pas substituer leurs têtes aux pins. Vérifier la composition complète, y compris les fichiers COUPLING eux-mêmes, avant tout test de livraison.

| Domaine | Capacité aujourd'hui | Condition de mise en jeu |
|---|---|---|
| Temps, commandes | TEMPUS, ClientCommandLane et SessionSlot ; ticks de 700 ms et attente du rendu settled à vitesse normale dans la politique actuelle | Mesurer latences ; conserver la file unique, éviter régénération DOM et dette de rattrapage |
| Rendu | Candidat MORPHOS via ?morphos=1, lots d'instances, LOD 3D, profils natifs ; historique par défaut | Recette visuelle et GPU/CPU sur composition exacte avant promotion |
| Résonances | Catalogue de 120, 19 primitives partielles déclarées exécutables ; planWave/planFront, reçus | Raccourcis filtrés par disponibilité réelle, devis natif, pas de nouveau pouvoir local |
| Possession | DOMINIUM v2, commandes motrices et pickup/drop limités, possession contestée | Respecter autorisation, focus, arrêt/libération, mode subjectif ; aucun déplacement physique inventé |
| Sauvegardes | MEMORIA IndexedDB + export, checkpoints natifs, 64 interventions | Vérifier vraie persistance et worldId, ne pas recréer checkpoint des moteurs |
| MIMESIS | MORPHOS C21 extraction d'épisodes et transposition de joints ; INVENTIO C22 matching borné (jusqu'à 8 parties), correspondances et hypothèses géométriques | Ports d'observation locale, liaison anatomie et admission, publication COUPLING ; pas de correspondance arbitraire native prouvée |
| CHOREIA | ZETA IMITATIO séquences 1..8, CREATIO composition 1..16 et motifs ; MORPHOS séquences géométriques | Contrat d'exécution HYDROS et épisode confirmé, non seulement prévisualisation ; pas de danse autonome prouvée |
| AESTHESIS / CULTURA | ZETA PRAEFERENTIA choix attestés, CONSENSUS offre locale, TRADITIO ACTIVITAS archive externe | Capteur et réalisation/consentement, archive, sources attestées ; pas d'émotion inventée ni transmission automatique |
| ARTIFEX | COUPLING FABRICATIO D + REALISATIO : plan explicite natif, CAS fichier local, projection d'assemblage et récupération de feedback ; MORPHOS INSTRUMENTUM ; ZETA MANUFACTURA | Hôte autorisé, vraie session de jeu, ports d'actions et observations accessibles ; aucun assemblage libre production qualifié |
| VIVENS / Ψ | PERTURBATIO client non monté ; contrats vasculaires et organogenèse candidats | Attendre session native commune et reçu, garder E et microjoules distincts |
| Son / jeux / espèces | Candidats cognitifs et géométriques réutilisables ; exécution générale non établie | PHONOS/AGON, perception acoustique, règles et évolution native ; pas de contenu automatique |

Sources immuables : [FLUIDITAS](https://github.com/PsiGuardian/ARKHE/blob/0440d093c0f9e69a071309b9fcdfa7a053c78f03/docs/FLUIDITAS-MORPHOS.md), [INTEGRATIO](https://github.com/PsiGuardian/ARKHE/blob/0440d093c0f9e69a071309b9fcdfa7a053c78f03/docs/INTEGRATIO.md), [TEMPUS code](https://github.com/PsiGuardian/ARKHE/blob/0440d093c0f9e69a071309b9fcdfa7a053c78f03/web/js/tempus.js), [MIMESIS](https://github.com/PsiGuardian/MORPHOS/blob/2e48bb9dd5bee2f031172d2ff4db01af9d6e14b0/docs/MIMESIS.md), [INVENTIO](https://github.com/PsiGuardian/MORPHOS/blob/2e48bb9dd5bee2f031172d2ff4db01af9d6e14b0/docs/INVENTIO.md), [IMITATIO](https://github.com/PsiGuardian/ZETA/blob/11a2e2705cf8adc512df4b3bdc9d0af984531243/docs/IMITATIO-candidate.md), [CREATIO](https://github.com/PsiGuardian/ZETA/blob/11a2e2705cf8adc512df4b3bdc9d0af984531243/docs/CREATIO-candidate.md), [PRAEFERENTIA](https://github.com/PsiGuardian/ZETA/blob/11a2e2705cf8adc512df4b3bdc9d0af984531243/docs/PRAEFERENTIA-candidate.md), [CONSENSUS](https://github.com/PsiGuardian/ZETA/blob/11a2e2705cf8adc512df4b3bdc9d0af984531243/docs/CONSENSUS-candidate.md), [TRADITIO ACTIVITAS](https://github.com/PsiGuardian/ZETA/blob/11a2e2705cf8adc512df4b3bdc9d0af984531243/docs/TRADITIO-ACTIVITAS-candidate.md), [REALISATIO](https://github.com/PsiGuardian/COUPLING/blob/c68acf027144b3725055ada9d46f8d8b1763d7f1/contracts/realisatio-candidate.md), [FABRICATIO D](https://github.com/PsiGuardian/COUPLING/blob/c68acf027144b3725055ada9d46f8d8b1763d7f1/contracts/fabricatio-d-transactio-candidate.md), [ATTRITIO](https://github.com/PsiGuardian/HYDROS/blob/f819e0621ce5ced9ec02fda6c1923d3162e12f8d/docs/ATTRITIO-A.md). Tous les nouveaux candidats ne sont pas recettés ; consulter leurs rapports et CI lors de l'intégration. Les sources rapportent notamment CREATIO 16 pas symboliques, non exécution, et REALISATIO une fixture à deux joints et 6000 g, CI en attente, non construction autonome.

## 3. Livraisons client
A = ARKHÉ, C = COUPLING, H = HYDROS, M = MORPHOS, Z = ZETA. Statut « prêt » signifie travail client possible sur le socle actuel après qualification, pas résultat acquis. « Port requis » signifie interface/preview préparables mais action désactivée tant que le contrat n'est pas réellement exposé. Tous les lots préservent les versions cibles CIVILIS.

| Version cible | Lot | Travail client et résultat | Dépendances / état | INFINITAS |
|---|---|---|---|---|
| 0.0.49 | FLUIDITAS | Instrumentation frame/tick/commande, DOM stable, latence, reprise, locomotion visuelle cohérente, manifeste et recette native 3D | A prêt ; M/C candidat à qualifier ; H/Z pas de nouvelle physique | LUD-01/02, TEC-01/06/08/09/10 |
| 0.0.50 | PORTALIS | Accueil, nouveau monde/graine autorisée, bibliothèque, reprise, réglages, tutoriel facultatif de découverte | A prêt ; C/Z init/restore existants, pas de nouveaux profils inventés | LUD-03/10, TEC-05/08 |
| 0.0.51 | CUSTOS | HUD du Veilleur, pouvoirs rapides, cible, devis, confirmation et retours, centre de contrôle avancé conservé | A prêt ; C/Z catalogue et commandes existants, M/H effets existants seulement | LUD-03/04/05, TEC-07 |
| 0.0.52 | AESTHETICA | Identité visuelle, sélection/favoris, cartes contextuelles, interface d'incarnation et états de liaison, chronique initiale | A prêt partiel ; M IDENTITAS, C projection ; Z événements publics | LUD-02/05/06/07/08 |
| 0.0.53 | AMBIENTIA | Ambiance sonore spatialisée de présentation, réglages, effets et événements confirmés, accessibilité audio | A prêt pour décoratif ; H/Z/C PHONOS requis pour perception réelle | LUD-09, PHO-01/02 partiels |
| 0.0.54 | COSMOS | Éclairage, ciel, transitions, temps visible, météo esthétique distincte de météo physique | A prêt pour décoratif ; H/Z/C si effets physiques | LUD-09, TEC-06 |
| 0.0.55 | TACTILIS | Caméra/commandes souris, clavier et tactile, portrait/paysage, recette G0 complète | A prêt ; C admission existante ; appareils réels à tester | LUD-01/05/06/10, TEC-08/09 |
| 0.0.56–64 | ARTIFEX | Ciblage d'objet/surface, main, outil, quantité, aperçu et reçu, terre/eau/mélanges/assemblage/instruments/feu/textiles/habitat | C/H/M/Z ports requis ; réutiliser FABRICATIO D/REALISATIO au lieu d'inventer une recette | ART-01..10, MIM-08, G3 |
| 0.0.65–71 | MAGISTER | Expérience par incarnation, compositeur gestuel, attention, comparaison et variations, carnet et chroniques | C/H/M/Z ports MIMESIS/CHOREIA requis ; aperçu client non autoritaire possible plus tôt | MIM-01..10, CHO-01..10, AET-01..04, G2/G4 |
| 0.0.72–79 | CIVILIS | Observation subsistance, échanges, villages, cultures, institutions, diplomatie ; activités, sons et jeux émergents | C/H/M/Z capacités natives qualifiées ; pas de ville ou métier précréé | EVO, AES, CUL, PHO, AGO, AET-05/06, G1/G5 |
| 0.0.80–88 | OCCULTATIO | Menace observable, défense et survie, chroniques, comparaison des mondes, fin de partie et consolidation | C/Z/H conditions natives, M rendu ; pas d'assaut manuel | AET-07..10, G6 |
| 0.1.0 | CIVILIS | Alpha stratégique jouable, seulement après recette | Toutes autorités et preuves | G0–G6 selon périmètre qualifié |

Le développement du client créatif G2 peut commencer en parallèle de G0 et G3 sous forme d'aperçu isolé et de contrats, sans avancer artificiellement une version CIVILIS. Les futures époques 0.2.0–1.0.0 restent dans CIVILIS. Aucun changement de séquence ni promotion automatique d'une capacité.

## 4. Premier lot exécutable — FLUIDITAS 0.0.49
Entrée : composition exacte ci-dessus, état du candidat natif, code réel. Fichiers à examiner : web/js/main.js (cycle accept/refresh, démarrage, libellé OPTIMISATIO codé en dur), web/js/tempus.js (SimulationClock, CommandGate, ClientCommandLane, SessionSlot), web/js/observation.js (timePlan), web/js/performance.js (FrameMetrics, syncChildren, catchupSpeed), web/js/scene/oculus.js et modules natifs humains/animaux, web/index.html, styles, locales et tests. Réutiliser les mécanismes existants ; ne pas réécrire le moteur.

| ID | Travail | Autorité / dépendance | Critère |
|---|---|---|---|
| FLU-01 | Assembler et vérifier le manifeste de référence ; comparer HEAD/pins/versions et fichiers servis | A/C existants | rapport exact, tout défaut bloquant explicite ; pas de régénération du lock pour cacher un écart |
| FLU-02 | Reproduire et instrumenter interruptions de focus, rafraîchissement DOM et changements de cible | A | identité des contrôles préservée pendant ticks ; options obsolètes refusées nativement |
| FLU-03 | Mesurer file de commande, latence foreground/background, durée native, projection et rendu | A/C existants | horodatages monotones et distincts, pas de promesse de résultat avant reçu |
| FLU-04 | Examiner attente settled à ×1, trajectoires, lissage et rafales à vitesse accélérée | A ; H/Z restent autorité de position | aucun double tick ni mouvement natif inventé ; sauts visuels documentés, pas de blocage global par décor |
| FLU-05 | Stabiliser rendu humain tout-3D, comparer historique et candidat natif ; mammouth brun | A/M/C ; profils existants | silhouette/identité, pas de sprites lointains, pas de croissance appliquée deux fois |
| FLU-06 | Mesurer allocations/draw calls/triangles, cache/LOD, culling, textures et FPS | A/M ; H/Z inchangés | rapport par mode et qualité, pas de réduction secrète de population |
| FLU-07 | Rétablir interface après refus, timeout, perte de contrôle, blur, visibilité et changement de monde | A/C | arrêt sûr des commandes ; état incertain explicite, pas de retry aveugle |
| FLU-08 | Corriger les incohérences d'affichage de version et de description runtime, sans modifier la simulation | A ; métadonnées C coordonnées si nécessaire | titre, version réelle, profils et capacités distingués ; aucune documentation obsolète présentée comme active |
| FLU-09 | Recettes DOM, vrais ports, WebGL/Worker, IndexedDB, FR/EN et quatre tailles ; 30 min à ×1 puis accéléré sur machine de référence | A/C/M/Z/H | rapport des réussites, échecs et blocages ; ne pas déclarer G0 validé |
| FLU-10 | Publication progressive sur main, preuve et intégration du pin ARKHÉ avec le mainteneur C | A/C | commit, tests, lock, versions cohérentes et retour vérifié ; registre actualisé |

Mesures initiales proposées : p95 frame ≤33,3 ms à qualité adaptée et 24 agents sur machine de référence à définir, p99 et longues images consignés, latence de sélection/entrée locale et délai natif séparés. Essais 64/128 si le profil permet de produire cette population naturellement ou via fixture isolée clairement étiquetée. Ne pas réduire artificiellement la simulation pour obtenir le benchmark. G0 exige un parcours réel sans blocage ; l'atteinte du seuil FPS ne garantit pas la jouabilité. Si environnement local inaccessible, publier les preuves partielles et laisser la promotion ouverte.

## 5. Conception de l'interface et des interactions
Le monde reste visible ; HUD repliable, commandes accessibles au clavier, souris et tactile. Deux couches : jeu (actions contextuelles) et laboratoire (tous paramètres, mesures et journaux). Ne pas dupliquer les gestionnaires existants. Pour chaque commande : sélectionner cible stable → choisir une capacité réellement exposée → aperçu/devis → soumission via file native unique → attente → reçu confirmé/refusé/incertain → observation et journal. Un reçu accepté ne vaut pas réaction de l'agent.

Écrans : PORTALIS (nouveau/reprendre, réglages, aide), Veilleur (temps et pouvoirs rapides, cibles et réactions publiques), Incarné (contrôles et objets accessibles, libération), Atelier (hypothèse, forme/pose/matière, aperçu non physique), Chroniques (favoris, filiations et provenance), laboratoire (diagnostics avancés). Les favoris et préférences du joueur sont des métadonnées client séparées et isolées par monde ; ils n'agissent pas sur ZETA. Les chroniques sont des vues des événements confirmés, sans inventer des histoires. Toute vue subjective doit masquer les informations non accessibles ; aucun pouvoir d'émission hors cadre autorisé.

Raccourcis CUSTOS initiaux : Χ01, Χ02, Χ04, Χ05, Ψ01, Ψ03, Λ09 si la capacité exacte est déclarée et le devis valide ; dériver du catalogue de COUPLING, ne pas coder une puissance ou un coût parallèle. Réglages d'amplitude/durée et portée restent soumis à planWave/planFront. Préserver les 120 références et 15 combinaisons historiques.

Atelier créatif : états visuels brouillon → hypothèse → aperçu → soumis → confirmé/refusé/incertain. Les séquences sont des données de présentation avant admission ; aucune conséquence physique ni apprentissage avant exécution attestée. Afficher les capacités manquantes et l'autorité responsable. Les exemples « branche », « danse », « mur » sont des aides de découverte et recettes de test, pas des règles de génération.

## 6. Demandes d'intégration à COUPLING (à contractualiser, pas signatures d'API)
| ID client | Besoin | Autorités | Porte de mise en jeu |
|---|---|---|---|
| ARC-C01 | Inventaire des capacités réellement disponibles et provenance des versions ; distinguer historique, candidat, production | C avec H/M/Z | TEC-01/10 ; jeu désactive ce qui manque |
| ARC-C02 | Projection identitaire/rendu native validée et cache stable | M/C, identité Z | LUD-02 ; promotion après recette graphique |
| ARC-C03 | Événements observables et réactions attestées, filtre subjectif, références stables, archive publique | Z/C, reçus H | LUD-07/08, AET-01 |
| ARC-C04 | Intention d'attention et observations géométriques locales (pas de connaissance injectée) | Z/M/H/C | MIM-01/09 |
| ARC-C05 | Descripteur/sequence générique et aperçu de correspondance, commande physique et épisode attesté | M/H/Z/C | MIM-07, CHO-01..06 |
| ARC-C06 | Manipulation native de matière : prise, placement, excavation, eau, mélange, assemblage, refus et persistance | H/M/Z/C | ART-01..10 ; adapter FABRICATIO/REALISATIO, pas de conversion automatique des traces |
| ARC-C07 | Imitation, composition, préférence, invitation et transmission observables | Z/M/H/C | CHO-07..10, AES/CUL ; respecter caractère privé |
| ARC-C08 | Projection VIVENS et Ψ physiologique, état et reçu du même monde | H/M/Z/C | EVO-01, G1 ; aucun pont E→uJ inventé |
| ARC-C09 | Source audio, règle de jeu émergente et mesure réellement admise | H/Z/M/C | PHO/AGO |
| ARC-C10 | Checkpoint unique, reprise des commandes et monde ramifié | H/M/Z/C | TEC-03..05, AET-07 |

Coordonner ces demandes avec le développeur 3. Ne pas ouvrir un nouveau ticket si un contrat ou ticket équivalent existe ; d'abord auditer. Ne pas introduire de second transport d'une même opération. Les ports expérimentaux sont activés explicitement dans une composition compatible, jamais en important à l'aveugle des fichiers main.

## 7. Definition of done et preuves
- Référence exacte et diff limité au client ; revoir les exports propriétaires et la disponibilité avant d'ajouter un contrôle. Tout modèle physique, géométrique ou cognitif manque : blocage natif, pas de substitut.
- Tests ciblés avec cas négatifs, suite ARKHÉ et intégration du workspace. Vérifier affichage et interactions réels, droits de vue, persistance, version et HTTP. Ne pas contourner les restrictions du navigateur de test ; indiquer la recette manquante.
- Rapport : IDs du registre, SHA natifs/COUPLING/ARKHÉ, versions, méthode, résultats, scénarios ouverts et mesure de performance. Un test de fixture ou un résultat CI ancien ne vaut pas jeu qualifié. Aucun résultat prévu comme réalisé.
- Publication directe main sans force-push, vérification de la tête, préservation des travaux concurrents. Le mainteneur d'intégration promeut le pin compatible et actualise le manifeste. Ne pas éditer les fichiers générés de façon incohérente. Garder la composition de référence jusqu'à qualification du nouveau runtime.
- Mettre à jour INFINITAS-REGISTRE et CIVILIS-REGISTRE avec preuves, sans remplacer la photographie historique. Pas de nouvelle branche, pas de migration forcée des anciens mondes. Préserver VITA, absence d'assaut manuel, tout-3D humain, séparation des autorités.

## 8. État de préparation
- [x] Cahier des charges et 110 exigences INFINITAS publiés.
- [x] Audit ciblé du client, pins et nouveaux candidats pour planifier la phase.
- [ ] FLU-01 à FLU-10 : premier lot opérationnel.
- [ ] PORTALIS à TACTILIS : boucle G0.
- [ ] Demandes ARC-C01 à ARC-C10 : auditer et convenir des ports avec responsables, au fur et à mesure.
- [ ] G1–G6 : qualification intégrée, aucun succès présumé.

Décisions de structuration : garder les numéros CIVILIS existants, organiser G0 en livraisons 0.0.49–55, préparer l'atelier créatif en parallèle sans activer de fonctions non intégrées ; fixer la première recette à 10 minutes et une endurance interactive de 30 minutes comme cibles. Ces seuils sont des objectifs et peuvent être révisés sur mesures. Aucun test exécuté pour cette publication documentaire. Aucun état de recette modifié. Prochain développement : FLUIDITAS 0.0.49, FLU-01 à FLU-10.
