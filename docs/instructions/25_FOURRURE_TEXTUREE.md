# Fourrure par plans texturés

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.

CIBLE : volume apparent sans géométrie par poil.
- Atlas alpha de mèches effilées de longueurs/couleurs variables. Base du corps texturée pour éviter les trous aux LOD réduits.
- Cartes ancrées à la surface, orientées selon la pousse : nuque, dos, flancs, tête, bas des pattes et queue; distribution non uniforme, éviter l'effet hérisson. Les cartes suivent le skinning local.
- Préférer alpha mask/alpha test (et alpha-to-coverage si compatible), mipmaps préservant la couverture, double face si nécessaire; mesurer overdraw et ombres. Pas de matériaux transparents par mèche.
- Budgets progressifs par LOD; aucun seuil de densité définitif avant mesure. Garder les défenses et les yeux dégagés.
- Vérifier silhouette, contre-jour, angles rasants, mouvement, disparition à distance, mémoire et GPU mobile. Les mèches ne sont pas un système physique.
