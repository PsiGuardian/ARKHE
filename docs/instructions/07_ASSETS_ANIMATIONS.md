# Production des ressources 3D

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.


## IMPÉRATIF
Créer des assets originaux ou dont les droits de redistribution sont vérifiés. Les illustrations de référence restent privées. Ne pas intégrer une image issue d’une recherche comme texture ou modèle sans autorisation. Blender est l’outil de production cible; GLB/glTF pour la distribution; textures WebP/KTX2 selon compatibilité réelle.

## CIBLE — Registre initial
ARK-001 Arche; HUM-001/002 humains; GRD-001 Gardien; ANI-001 mammouth; ANI-002 oiseau; ENV-001 vallée; ENV-002 rivière; ENV-003 végétation; ENV-004 relief/rochers; ENV-005 campement. Chaque asset a un ID, version, provenance/licence, chemin, budget, états et dépendances. Conserver les masters hors frontend, exporter seulement les ressources utiles au jeu.

## PROPOSITION — Convention
Unités en mètres; axes glTF usuels (Y vertical dans le moteur); origine au sol pour agents; direction avant documentée et validée à l’import. Squelettes humanoïdes compatibles, noms d’os stables, matériaux PBR, niveaux de détail et collisions simplifiées. Normaliser les échelles avant export. Manifestes de clips (idle, walk, run, attack, chicken, gait, rest, forage, reaction, down) avec durée et boucle; prévoir blends et interruptions. Les noms sont des conventions proposées.

La démarche main-pied doit réellement mobiliser une main et un pied dans l’animation définitive, pas simplement incliner le modèle. Le clip ne décide jamais de la collision ni du résultat de l’action. Contrôler le pied au sol, les transitions, la silhouette, la cohérence des ombres et la lisibilité à distance.

## Acceptation
Fichier chargeable, absence de texture manquante, taille et licence consignées, animations fonctionnelles, aucun remplacement silencieux d’un asset validé. La forme procédurale est admise temporairement pour le prototype; ne pas la déclarer finale.
