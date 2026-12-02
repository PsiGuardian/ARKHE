# Imposteurs et sprites directionnels

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.

CIBLE : conserver la silhouette, l'ancrage et la cohérence de lumière à distance.
- Commencer par 8 azimuts réguliers, avec convention documentée de l'axe avant et angle de caméra. Prévoir des bandes d'élévation si le test en plongée révèle des défauts.
- Produire toutes les vues à partir du même modèle et de ses clips, avec caméra orthographique, cadrage constant, fond alpha et lumière neutre. Pas de génération indépendante des huit silhouettes.
- Le shader ou le moteur choisit la vue selon l'orientation relative de l'agent et de la caméra; préserver la phase et le pivot des pieds. Éviter la transparence triée lorsque l'alpha test suffit.
- Les imposteurs de profondeur/octaédriques restent une option ultérieure, pas une fonctionnalité livrée. Une vue plane ne doit pas servir au gros plan.
- Recette : orbite complète, silhouette au sol, contre-jour, mouvement, bascule LOD, sélection et occlusion.
