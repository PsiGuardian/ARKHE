# ARKHÉ — Instructions permanentes R6
Lire le `../AGENTS.md` du Workspace et l'ensemble des documents applicables dans `../docs/governance/`. Ce fichier remplace les anciennes prescriptions de défense à vagues et de rendu hybride. Les anciens documents de `docs/instructions/` sont historiques pour leurs clauses contradictoires. Conserver les règles de livraison, sécurité, traduction, tests et performances de `UPDATE_RULES.md` compatibles avec R6.

ARKHÉ est un simulateur de civilisation autonome et un jeu de défense émergente. Le joueur incarne l'Arche et ses Gardiens : il observe, influence, possède et agit indirectement à travers les êtres vivants. Aucun assaut manuel, aucune vague forcée, aucun dégât direct de l'Arche. Les civilisations choisissent leurs actions selon leurs observations, connaissances et ressources. Aucune télépathie, omniscience ou technologie réelle ne sont présumées : les ondes sont fictives.

Le frontend conserve Three.js, HTML/CSS/ES modules, les humains procéduraux 3D proches et leurs sprites distants, le gardien en sprite, les GLB animaux autorisés, et le décor 3D. Aucun GLB humain, MakeHuman ou master humain réaliste dans le runtime. MORPHOS compose les apparences et les équipements physiques validés, sans créer de matière. Le rendu ne modifie aucun état de simulation.

ZETA, HYDROS et MORPHOS sont des moteurs indépendants. ARKHÉ ne les réimplémente pas et ne modifie pas leurs états internes. Les échanges passent par les contrats et adaptateurs du couplage. Les populations historiques du jeu et du laboratoire ne peuvent pas devenir deux populations faisant autorité dans une même partie. Tests avant et après toute modification, FR/EN, souris/tactile, paysage/portrait, sauvegarde et reprise. Documenter les incompatibilités et les résultats non observés.

W11-B : `web/js/main.js` consomme exclusivement les projections COUPLING. `legacy/` est une référence de tests, non servie, jamais une seconde simulation. Le suivi et les caméras ne doivent émettre aucune commande cognitive. Le mode yeux est optique, non une perception subjective vérifiée. Le serveur du Workspace fait autorité pour les routes de ressources.

W11-C : utiliser exclusivement les atlas actifs 256 px dans le jeu. Les références anatomiques 128 px sont des fixtures historiques isolées. Lire `../docs/governance/12_VITA_LOCOMOTION.md`. Aucune naissance artificielle, aucune jauge physiologique inventée ; implémentation VITA à venir.

W12 : la liaison Ω est distincte de l’observation. Seul le SDK public reçoit les intentions suggérées ; aucune commande de reproduction ni d’assaut par possession. Consulter la matrice de couverture R6.2 avant chaque lot.

## W13-A — DOMINIUM
Port moteur natif testé, contrôle par cellule et réserve native isolée ; W13 reste partiel. W13-B : navigation continue, collisions dynamiques et composition du corps équipé à 256 px, recette visuelle. Ne pas contourner les moteurs ni permettre la reproduction ou le déclenchement d’un assaut par commande de possession. VITA reste obligatoire, puis W14–W17 ; aucune exigence V–XV ne disparaît.

## W13-B — CORPUS
Candidat partiel : pas fins validés et journalisés, franchissement ZETA, composition rigide à 256 px sur les six actions actives. `docs/architecture/W13-B-CORPUS.md` à la racine et contrat CORPUS v1. Aucun retour au GLB humain ni réduction des sprites humains actifs. Ne pas déclarer la dynamique collective, les vêtements déformables ni la faune résolus ; recette interactive et unification des horloges restent ouvertes. VITA est le prochain chantier, en conservant le reliquat CORPUS ; les 226 exigences restent obligatoires.

## W13-C — CONSOLIDATION
Recette utilisateur W13-B.1 : 784 tests distincts, WebGL Intel accéléré, vidéo, trois exports réels 23/38/45 confirmant possession, marche fine et transfert de pierre. W13-C : restauration des trois exports validée sous Node 22.16.0, tolérance maximum 4 ULP limitée aux scores dérivés MATTER rigidity/insulation. Interdire toute tolérance globale ou sur données autoritaires ; refuser tout écart de décision, inventaire, masse, position ou journal. Sauvegardes IndexedDB locales, export portable, vendor Three.js vérifié. Recette WebGL/IndexedDB nouvelle version non exécutée ici ; ne pas clore les défauts de vêtements, locomotion autonome ni collisions simultanées par simple déclaration. VITA reste prochain lot, préserver le reliquat et 226 exigences. Voir docs/reports/W13-C/VALIDATION.md.

## W13-VITA-A — 2026-12-01
Profil VITA v1 natif ZETA 1.8.0 actif pour les nouvelles parties. Les anciens journaux 1.7.2 conservent leurs lois et ne sont pas convertis en généalogies inventées. Conceptions mutuelles, gestation, registre à deux parents, cinq jauges et croissance testés ; proximité cellulaire et réserves écologiques abstraites, non bilan HYDROS. Aucun assaut manuel, aucun contrôle reproductif direct, aucun GLB vivant. W13-VITA-B (faune et ports spécifiques), W13-VITA-C (physiologie physique, enfance, apparences et besoins complémentaires), recette interactive restent à traiter. Les 226 exigences V–XV demeurent obligatoires, avant RESONANCE lorsque dépendance. Voir `docs/architecture/W13-VITA-A.md` et `Coupling/contracts/vita-port-v1.md` à la racine.

## W13-VITA-B — décision R6.3, 2026-12-01
Le responsable autorise les animaux en GLB et demande le mammouth historique et les formes historiques des poissons et oiseaux. Humains et gardien restent en sprites. Le registre FAUNA v1 appartient uniquement à ZETA ; la projection ne crée ni ne déplace logiquement les animaux. Espèces fondatrices fixes pour ce lot ; à terme spéciation, hérédité morphologique et bifurcations évolutives véritables à partir de quelques espèces de base. Les besoins et réserves animaux sont encore abstraits et séparés du bilan HYDROS ; aucune possession animale ni navigation physique complète dans ce premier lot. Les interdictions historiques des GLB animaux sont supplantées, pas les autres exigences. Voir `docs/architecture/W13-VITA-B-FAUNA.md` à la racine.

## W13-VITA-B.1 — MORPHOGENESIS (R6.4)
Retour au style humain procédural 0.0.2, orientation de rendu supersédant R6.3 pour les humains. MORPHOS 1.1.0 expose profil et IK indépendants du renderer ; ARKHÉ 0.0.17 instancie Three.js, LOD proche/distant, portage rigide. Garde des archives historiques ; faune GLB et ZETA 1.8.1 inchangés. Pas de modification des sauvegardes ou de la logique. Le rendu hybride n’est pas une évolution génétique. Recette WebGL, locomotion sur relief, tissus, morphologies héritables et possession animale restent ouverts. Les 226 exigences restent obligatoires ; prochain chantier PHYSIOLOGIA.


## W15 — ECHO (candidat partiel)
ZETA 1.10.0, COUPLING 0.2.21, ARKHÉ 0.0.30 ; HYDROS 1.0.8 et MORPHOS 1.1.4 inchangés. Profil `echo-v1` activé pour les nouveaux mondes. Mémoire bornée, témoignage local, témoin moteur, biais de décision et non-récurrence ; aucun identifiant de source Ψ dans les souvenirs. Six tests nouveaux distincts ; campagne complète 941 tests distincts sans échec, 102 exécutions autonomes ZETA redondantes. Pilotes libres 3 graines : 4 souvenirs persistants par graine, aucun témoignage à 24 ticks. Pas de preuve d'adoption culturelle ni d'hypothèse causale. Les 226 exigences, 120 ondes et 15 combinaisons restent au registre. Recette interactive et reliquats W14 ouverts. Voir `docs/architecture/W15-ECHO.md`, `Coupling/contracts/echo-v1.md`, `docs/reports/W15/VALIDATION.md`.


## W15-C.1-B — CIRCULATIO (candidat partiel)
ZETA 1.16.0, HYDROS 1.0.11, MORPHOS 1.1.5, COUPLING 0.2.27, ARKHÉ 0.0.36. Profil `circulatio-v1` : quatre régions corporelles, transport passif conservatif, déficit local et signal physiologique. Pas de pompe, de dissipation SI, de réparation, de maîtrise apprise ni de longévité indéfinie démontrée. 980 tests distincts réussis par suites, six nouveaux. Pilotes libres 120 ticks : déficits avec réserve >=40 observés, déclin démographique persistant. Nouvelle partie pour le nouveau profil. Les 226 obligations historiques restent applicables. Voir `docs/architecture/W15-C.1-B-CIRCULATIO.md`, `Coupling/contracts/circulatio-v1.md`, `docs/reports/W15-C.1-B/VALIDATION.md`. Prochain lot RHYTHMOS.



## W15-C.1-C — RHYTHMOS (candidat partiel)
ZETA 1.17.0, HYDROS 1.0.13, MORPHOS 1.1.7, COUPLING 0.2.29, ARKHÉ 0.0.38. Profil `circulatio-v3` : oscillateurs attachés aux régions ANATOMIA, coût local conservatif VITALIS, résistance dynamique et gradient actif normalisé. 994 tests distincts réussis, sept nouveaux ; trois pilotes libres avec déficits/désynchronisations et déclin démographique. Pas de circuit fermé, de raccordement direct Ψ, de régénération ou de longévité démontrée. Nouvelle partie, v2 non migré. Les 226 obligations historiques et dix critères VITA demeurent applicables. Voir `docs/architecture/W15-C.1-C-RHYTHMOS.md`, `Coupling/contracts/circulatio-v3.md`, `docs/reports/W15-C.1-C/VALIDATION.md`.

## STABILITAS — décision utilisateur
Le rendu humain actif est exclusivement 3D à toutes les distances ; aucun basculement vers les sprites humains. Les atlas historiques restent des références privées ou des ressources de laboratoire, et le gardien conserve son sprite. Cette décision supplante les clauses antérieures de LOD humain hybride. Le GLB mammouth historique est conservé ; teinte brune des mèches au rendu.
