# LOD adaptatifs

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.

CIBLE : qualité de près et populations importantes de loin.
- Choisir le LOD selon la hauteur projetée en pixels, non seulement la distance mondiale. Proposition initiale : humain LOD0 > 160 px, LOD1 entre 70 et 160 px, sprite < 70 px; seuils à calibrer et hystérésis d'environ 15 %.
- Garantir un modèle 3D détaillé pour une cible sélectionnée ou inspectée de près, dans la limite des budgets mesurés. Pas de sprite pour un angle non couvert par l'atlas.
- Une seule représentation active par agent, sauf fondu borné. Libérer les ressources inutilisées sans libérer l'état logique. Partager géométries, textures et matériaux lorsque possible.
- Continuité de phase, pose, orientation, échelle et ancrage lors des bascules. Limiter les changements par frame et éviter le clignotement.
- Tester caméra, sélection, disparition/réapparition, 30/60 FPS cibles et profils faible/moyen/élevé. Documenter appareils, résolution, effectifs et résultats, sans annoncer de performance non mesurée.
