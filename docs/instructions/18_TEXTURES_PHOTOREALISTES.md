# Textures réalistes et matériaux

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.

CIBLE : détails visuels issus des matériaux plutôt que du seul nombre de triangles.
- Albedo en sRGB, normal/roughness/AO en espace linéaire, métallicité adaptée aux matériaux réels. Éviter les ombres directionnelles inscrites dans l'albedo.
- Point de départ proposé : atlas 1024² par famille, résolution supérieure seulement si la recette le justifie. UV sans recouvrements involontaires, marges pour mipmaps, coutures discrètes.
- Peau, cheveux, peaux animales, bois et ivoire ont des rugosités distinctes. Cartes alpha pour cheveux/barbe/fourrure, éviter les contours blancs.
- Conserver les masters hors web; exporter GLB, textures et licences dans un manifeste. Images originales ou licence de redistribution vérifiée. Aucune référence web utilisée comme texture sans autorisation.
- Comparer le résultat à la référence artistique dans le vrai moteur, sous plusieurs éclairages.
