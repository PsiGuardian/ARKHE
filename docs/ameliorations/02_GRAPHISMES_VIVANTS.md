# ART — Améliorations de rendu

> **Décision D018 / R5 (1er décembre 2026) :** Le chantier ART-01/02/08 est réorienté vers des sprites expressifs; le réalisme GLB et les masters externes ne sont plus des prérequis. Voir [31](../instructions/31_SPRITES_GAMEPLAY.md).


Référence officielle : `../REFERENCE_ARTISTIQUE.png` et `../DIRECTION_3D.md`. Rendu semi-réaliste naturaliste, scènes réelles 3D. Ne pas substituer une image statique ou des modèles protégés récupérés sur le Web.

| ID | Chantier | État |
|---|---|---|
| ART-01 | Humanoïdes détaillés, proportions naturelles, traits du visage, peaux et fourrures, variations d'apparence. | Prototype HUM-001 0.0.3, production artistique finale ouverte |
| ART-02 | Squelette commun, marche, course, combat, poule, démarche main-pied, repos et réactions. | Rig et poses procédurales 0.0.3; clips d'artiste, contacts et transitions à valider |
| ART-03 | Tronc irrégulier, feuillage ramifié, herbe en touffes, fleurs, rochers naturels. | Végétation procédurale améliorée 0.0.3, rendu à valider |
| ART-04 | Sol détaillé, zones d'herbe et terre, matières, mousse. | Texturation procédurale initiale 0.0.3; textures PBR finales à faire |
| ART-05 | Eau crédible : reflets, transparence, courant et berges. | Cible; shader 0.0.2 préservé |
| ART-06 | Arche obsidienne, gravures, lumière dorée et stades d'éveil. | GLB 0.0.2 conservé; affinage à faire |
| ART-07 | Éclairage atmosphérique, ombres naturelles, météo et saisons. | Cible |
| ART-08 | Mammouth, oiseaux, poissons et campements, Gardien original. | À produire |

Chaque amélioration doit être observable en caméra rapprochée et en vue stratégique. Maintenir les profils graphiques. Pour les animations : aucun glissement excessif, membres anatomiquement cohérents, main et pied au sol dans la démarche absurde; mesurer et corriger sur une capture réelle. Le caractère comique vient des comportements, non d'une direction artistique caricaturale.

## État 0.0.4
ART-01/02 : surfaces continues et pondérations progressives locales du torse et des membres; couleur de sommet, 17 408 triangles, même rig. Aucun rendu vérifié; sculpture et animations d'artiste ouvertes. ART-08 : premiers modèles procéduraux de mammouths, oiseaux, poissons et camp; Gardien inchangé.

## État 0.0.5
ART-01 : HUM-001 v0.3, tête continue à reliefs anatomiques, mèches et pigmentation, 28 928 triangles, rig inchangé; pas de texture PBR ni sculpture artistique validée. ART-08 : construction progressive visible et fourrure instanciée sur les mammouths. Recette réelle nécessaire.
