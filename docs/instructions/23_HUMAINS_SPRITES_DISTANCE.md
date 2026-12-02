# HUM — sprites animés à distance

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.

CIBLE : atlas directionnel cohérent avec le GLB humain.
- Au moins 8 directions azimutales; commencer par idle/marche/course/poule/rire/inquiétude/combat et compléter les autres comportements existants avant substitution intégrale. Une action non couverte conserve le GLB.
- Proposition initiale : 128–256 px par frame, 8–12 frames par boucle selon le mouvement; calculer le coût texture et réduire selon les tests. Atlas WebP/PNG alpha ou KTX2 après vérification de qualité et support.
- Générer avec le même rig, même clip, caméra et pivot au sol. Documenter chaque frame, azimut et phase. Les mouvements ne doivent pas être appliqués deux fois (translation logique et root motion).
- Précharger un atlas avant la bascule. Conserver la phase au passage GLB/sprite, l'orientation, les dimensions et la cible du pointeur.
- Recette : orbite 360°, vue haute, changements d'état pendant une bascule, foule, profil graphique faible et mémoire GPU. Les sprites sont une optimisation de rendu, pas des agents distincts.
