# Pipeline de production des assets

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.

1. Références, provenance et licence; conventions de mètres, axes, pivot et rig.
2. Master sculpté/texturé; retopologie et UV; bake PBR; clips et contacts; LOD dérivés.
3. Export glTF/GLB avec textures et clips, validation des buffers, nœuds, poids, squelettes et matériaux.
4. Rendu des sprites depuis le master pour les espèces concernées; atlas avec métadonnées (direction, frame, durée, pivot, dimensions).
5. Import Three.js; fallback explicite et diagnostic en cas d'échec; aucune dépendance CDN obligatoire en jeu.
6. Recette réelle : captures proche/moyenne/lointaine, mouvements, éclairages, transparences et performances.
7. Conserver les sources de création séparées des fichiers distribués; versionner licences, manifeste, hash, budget et rapport de recette.
IMPÉRATIF : une image de concept ne constitue pas un GLB, un clip ni une validation artistique.
