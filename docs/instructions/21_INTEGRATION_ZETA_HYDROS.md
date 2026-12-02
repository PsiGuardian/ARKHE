# Note de révision R3 — 1er décembre 2026

Ce document conserve le contrat historique fondé sur ZETA 0.4.0. Les faits de version, interfaces, disponibilité de HYDROS et le partage d’autorité proposés ci-dessous sont remplacés, lorsque contradictoires, par [27_COUPLAGE_ZETA_GAME_BRIDGE.md](27_COUPLAGE_ZETA_GAME_BRIDGE.md). Les principes de séparation, mesure indépendante et prudence scientifique restent valables.

# ARKHÉ — Contrat préparatoire ZETA / HYDROS

Date : 30 novembre 2026. Révision : 0.1. Statut : proposition d’architecture, intégration future approuvée dans son principe. Destination : `docs/instructions/21_INTEGRATION_ZETA_HYDROS.md`. Ajouter à `00_INDEX.md` et au registre des décisions à la prochaine livraison. Ne remplace aucun invariant existant.

## 1. Mission et périmètre

- ARKHÉ : monde 3D vivant, rendu hybride envisagé, caméra, interactions, Gardiens, assauts, contrôle mental fictif, animation et ergonomie.
- ZETA : moteur expérimental indépendant d’évolution des agents, savoirs, transmission et sociétés.
- HYDROS : futur moteur physique indépendant, dédié aux fluides et à leurs interactions avec le milieu. Aucun solveur HYDROS n’est fourni dans cette livraison.
- Les trois projets gardent leurs versions, tests et responsabilités propres. Ne jamais substituer le laboratoire ZETA au moteur actuel sans migration et recette.
- Priorité immédiate d’ARKHÉ : réalisme graphique, modèles légers articulés à proximité, textures détaillées, imposteurs/sprites directionnels à distance. Le changement de LOD ne modifie ni l'identité ni les décisions d'un agent.

## 2. État de référence inspecté

Sources : archive `ZETA-Evolution-Framework-0.4.0(1).zip`, notamment `docs/INTEGRATION.md`, `docs/ENTROPY.md`, `src/index.js`, `src/protocol.js`, `src/worker.js`, et `web/js/world.js` d’ARKHÉ 0.0.5. Les 38 tests ZETA ont été réexécutés sous Node 22.16.0 : 38 réussis, zéro échec. Pas de test d'intégration ni de validation Lean effectués ici.

ZETA 0.4.0 inclut GENESIS, GRH/CAUSALITY, THETA, ENTROPY et neuf modes expérimentaux. La configuration borne les simulations à 20 000 pas, avec une grille de 2 à 16 cellules par axe et une population configurée plafonnée à 2 000. Le modèle représente six matériaux, des agents occupant des cellules discrètes et des connaissances bornées à 56 types. Aucun langage ouvert ni système de connaissances récursives n’est livré. Un pas ZETA n'est pas une année historique.

## 3. Contrat d’autorité et d’identité (proposition)

| Domaine | Autorité avant migration | Cible après migration |
|---|---|---|
| Identité, cycle de vie, savoirs | ARKHÉ pour ses agents ; ZETA pour son laboratoire | ZETA pour les agents migrés, une seule identité stable |
| Position précise, locomotion, collisions | ARKHÉ | ARKHÉ, avec mapping vers cellules ZETA |
| Décisions ordinaires, besoins, ressources | Chaque moteur dans son domaine séparé | Autorité unique par variable, contrat explicite |
| Assauts, pouvoirs imposés, intégrité de l'Arche | ARKHÉ | ARKHÉ pour les commandes et leurs conséquences de gameplay |
| Mesures culturelles | ENTROPY dans ZETA | Observateur en lecture seule |
| Courants, vents, eau, chaleur | Milieu procédural ARKHÉ | HYDROS lorsque validé |
| Représentation graphique | ARKHÉ | ARKHÉ uniquement |

Ne pas compter deux fois une naissance, un décès, une consommation, une construction ou une acquisition. Un agent possède un identifiant persistant et une correspondance vérifiée avec son entité graphique. Un modèle GLB ou sprite n'est jamais source d'état logique. Ne pas supprimer un agent du moteur parce qu'il est hors caméra.

## 4. Transport et contrats

Le Worker ZETA livré accepte `{id, command, args}` et répond `{id, ok, value}` ou `{id, ok:false, error}`. Commandes existantes : `init`, `step`, `snapshot`, `restore`, `summary`, `influence`, `clearInfluence`, `traceStep`, `opportunity`, `assertInvariants`, `enableEntropy`, `entropyReport`.

Les deltas, le mapping d'identités et les adaptateurs Three.js sont à développer. Contrats cibles à versionner :
- ARKHÉ → ZETA : observations de terrain, événements de gameplay, commandes autorisées et résultats physiques ;
- ZETA → ARKHÉ : intentions, naissances/décès, acquisitions de savoirs, changements sociaux ;
- HYDROS → ZETA/ARKHÉ : échantillons de vitesse, profondeur, risques et disponibilités de ressources ;
- ZETA/ARKHÉ → HYDROS : modifications validées de frontières, obstacles ou usages des ressources.

Ajouter identifiants de messages, version de schéma, ticks source/cible, ordre de traitement, accusés, erreurs et limites de file. Enregistrer les commandes et checkpoints nécessaires à une reproduction. Les deltas ne sont pas un protocole existant de ZETA 0.4.0.

## 5. Temps et influence fictive

ARKHÉ utilise actuellement un pas logique de 1/30 s ; maintenir cette cadence indépendante du rendu. Cadences ZETA et HYDROS distinctes à définir par mesures et cohérence dimensionnelle ; ne pas convertir arbitrairement un pas ZETA en secondes historiques. HYDROS doit respecter les contraintes de stabilité numérique de son solveur, éventuellement avec sous-pas. Synchroniser les échanges aux barrières explicites, éviter les boucles de rétroaction implicites. Le LOD graphique ne doit pas régler la fidélité scientifique.

L'influence ZETA est une suggestion bornée [-1,1] pour 1 à 1000 pas, révocable, sans garantie d'action ni contournement de prérequis. Les pouvoirs actuels d'ARKHÉ imposent au contraire poule, démarche et retournement. Conserver cette distinction ; ne pas faire passer l'un pour l'autre. Introduire plus tard un contrat de perturbation externe explicite, journalisé et soumis aux invariants. Aucun dégât direct de l'Arche ou des Gardiens.

## 6. ENTROPY : observabilité indépendante

Échantillonnage uniforme des couples vivants (agent, savoir) : H(K)=H(K|A)+I(K;A|C)+I(K;C), où la cellule C est déterminée par l'individu A. Mesurer diversité effective, redondance, spécialisation, pertes, réémergence et couverture verticale. M_t=M_0+O_t+I_t+T_t+B_t-D_t compte les incidences culturelles, pas une énergie ou des bits conservés. Si un futur mécanisme supprime des savoirs autrement que par décès, étendre le bilan explicitement.

Les mesures ENTROPY ne doivent modifier ni les décisions ni l'aléa du moteur. Une disparition est constatée en fin de pas ; une perte et réapparition intra-pas échappent à cet indicateur. Un détenteur unique signale une fragilité, pas une probabilité de disparition. Les composantes connexes ne prouvent pas l'existence de communautés durables. La règle actuelle transmet au plus un savoir par naissance. Les neuf modes sont expérimentaux ; aucun avantage spécifique n'est démontré par les comparaisons fournies.

Une interface d'observation (archives de l'Arche) pourra afficher ces données en lecture seule, sans en faire des récompenses ni des règles de progression automatiques.

## 7. HYDROS : stratégie progressive

Commencer par un solveur de référence vérifiable (cas tests analytiques ou manufacturés, conservation, convergence, stabilité). Pour rivières et inondations, envisager les équations d'eau peu profonde 2D ; pour vents locaux, modèles simplifiés ; pour régions nécessitant un traitement fin, solveur 3D et maillage adaptatif selon indicateurs d'erreur, gradients et vorticité. Ne pas assimiler rendu de l'eau et simulation physique. La caméra ne doit pas déclencher des changements physiques arbitraires. Les propriétés matériaux et couplages avec MATTER restent à définir.

Les annonces 2026 sur les singularités Navier–Stokes sont des pistes scientifiques communiquées par le responsable du projet, non vérifiées ici. Les analyser indépendamment (hypothèses, domaine, forçage, régularité, certificats) avant toute utilisation comme référence. Une singularité annoncée ne justifie pas à elle seule une méthode de raffinement ni ne prouve la stabilité d'un solveur. Pas de revendication de certification Lean sans exécution et audit.

## 8. Étapes et critères de passage

1. Conserver ARKHÉ fonctionnel et développer sa qualité artistique ; documenter des interfaces sans installer ZETA en production.
2. Importer une version épinglée de ZETA dans un laboratoire isolé. Tester le Worker, les erreurs, les checkpoints et le déterminisme.
3. Construire un adaptateur en mode observation, sans autorité sur le monde actuel ; tester sur un petit scénario et vérifier le mapping d'agents et de cellules. Ne pas assimiler deux populations indépendantes à une population commune.
4. Migrer une fonction à la fois (savoirs puis décisions/cycle de vie selon un plan validé), avec une seule source d'autorité, tests de non-régression des trois pouvoirs et possibilité de retour à la base de référence.
5. Ajouter TOPOLOGY et MATTER lorsqu'ils sont stables et documentés. Les versions futures restent des cibles, non des dépendances garanties.
6. Développer HYDROS séparément, vérifier ses résultats numériques puis brancher ses champs physiques aux besoins des agents et au rendu.
7. Mesurer mémoire, latence, FPS et coût de simulation sur appareils réels. Prévoir snapshots versionnés des trois couches, sauvegarde IndexedDB/PHP/MariaDB, restauration cohérente, permissions et journal de synchronisation.

Tests obligatoires à terme : identité stable malgré LOD, replay reproductible sous configuration épinglée, absence de double comptage, ENTROPY neutre, restauration inter-moteurs, coupures Worker/réseau, budgets temps/mémoire, contrôles fictifs préservés, validations numériques HYDROS et tests portrait/paysage. Aucune intégration ni performance inter-moteurs n'est annoncée comme validée dans ce document.
