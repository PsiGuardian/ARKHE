# ARKHÉ — décision fondatrice 3D
La présente révision prime sur les passages Canvas 2D et sprites du cahier original. La référence artistique est conservée à titre documentaire privé, pas distribuée dans le jeu. Créer des ressources originales.

## Principes validés
Immersion 3D semi-réaliste naturaliste, autonomie des agents, ciblage individuel, émergence sociale, évolution culturelle. L'Arche cubique sombre, gravée de labyrinthes et dotée d'une ouverture dorée, reste reconnaissable à travers les âges. Les gardiens ne font pas de dégâts directs : les trois premiers pouvoirs fictifs sont le retournement, la poule, la démarche main-pied. Un monde vivant indépendamment du joueur est une exigence de conception.

## Architecture
HTML/CSS/JS ES modules, Three.js/WebGL, glTF/GLB et modèles squelettiques Blender à terme, textures WebP/KTX2. PHP/MariaDB pour la persistance serveur future, IndexedDB pour le local, Tauri Android ultérieur. Simulation à pas fixe 30 Hz, rendu indépendant. Les personnages procéduraux de cette version ne sont pas des assets définitifs. Le jeu ne doit pas être jugé visuellement sur cette version de fondation.

## Prochaine tranche
Produire les modèles originaux (Arche, Homo sapiens, Gardien), terrain et végétation, clips d'animation réutilisables, faune, navigation et collisions. Intégrer le chargement GLB, tester le rendu sur Chromium et Android, profiler les appareils faibles. Ajouter les conditions de victoire, vagues multiples, sauvegarde complète avec état du générateur pseudo-aléatoire, IndexedDB et contrats serveur versionnés.
