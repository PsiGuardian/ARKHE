# Référentiel permanent R3 (historique R1/R2 conservé)
Date : 30 novembre 2026. Version du jeu de référence : 0.0.1. Ce référentiel n’est pas une nouvelle version exécutable.

## Comment lire
**IMPÉRATIF** : règle adoptée ou garde-fou opérationnel applicable. **CIBLE** : objectif approuvé à réaliser, non assertion d’implémentation. **PROPOSITION** : choix de mise en œuvre ou de réglage à valider; ne pas le rendre obligatoire sans décision. Les exigences de fond proviennent du cahier initial et de la révision 3D; les précisions techniques et seuils nouveaux sont proposés ici pour rendre les exigences vérifiables.

| Document | Domaine | À lire pour |
|---|---|---|
| [01_VISION](01_VISION.md) | Identité et invariants | Tous les lots |
| [02_DIRECTION_ARTISTIQUE](02_DIRECTION_ARTISTIQUE.md) | Rendu 3D et cohérence | Graphismes, UI, assets |
| [03_MONDE_VIVANT](03_MONDE_VIVANT.md) | Environnement et agents | Simulation, contenu |
| [04_IA_EMERGENTE](04_IA_EMERGENTE.md) | Décisions et société | IA et pouvoirs |
| [05_POUVOIRS_ASSAUTS](05_POUVOIRS_ASSAUTS.md) | Gameplay et Gardiens | Combat, équilibre |
| [06_ARCHITECTURE](06_ARCHITECTURE.md) | Modules et contrats | Code, intégration |
| [07_ASSETS_ANIMATIONS](07_ASSETS_ANIMATIONS.md) | Production 3D | Blender, glTF |
| [08_INTERFACE_LANGUES](08_INTERFACE_LANGUES.md) | UX et i18n | UI, mobile |
| [09_PERFORMANCES](09_PERFORMANCES.md) | Budgets et qualité | Rendu, simulation |
| [10_SERVEUR_SECURITE](10_SERVEUR_SECURITE.md) | Persistance, sécurité | API, stockage |
| [11_TESTS_ACCEPTATION](11_TESTS_ACCEPTATION.md) | Vérification | Tout changement |
| [12_LIVRAISON](12_LIVRAISON.md) | Déploiement et traçabilité | Toute livraison |
| [13_ROADMAP](13_ROADMAP.md) | Étapes et état réel | Planification |
| [14_DECISIONS](14_DECISIONS.md) | Arbitrages | Changement structurant |
| [15_PROGRESSIONS_EPOQUES](15_PROGRESSIONS_EPOQUES.md) | Histoire et progression | Contenu et économie |

## Sources internes à conserver
- `../../AGENTS.md` et `../../UPDATE_RULES.md` : points d’entrée.
- `../CAHIER_DES_CHARGES_ORIGINAL.md` : cahier fondateur, incluant la première architecture 2D désormais remplacée.
- `../DIRECTION_3D.md` et `../REFERENCE_ARTISTIQUE.png` : décision 3D et référence visuelle privée.
- `../TESTS.log`, `../../README.md`, `../../CHANGELOG.md` : état historique de la livraison 0.0.1, non preuve de l’état d’une future version.

Toute nouvelle instruction spécialisée doit être ajoutée à cet index; toute modification de fond doit être tracée dans 14_DECISIONS.

## Révision documentaire R2 — registre d'améliorations
Voir [registre vivant](../ameliorations/00_REGISTRE.md) : petites évolutions et retours du joueur, sans modification de la hiérarchie. Les exigences R1 restent applicables.

## Révision R3 — rendu hybride et couplage

Priorité : humains et mammouths, puis ZETA. Voir les documents suivants.

- [16_MOTEUR_GRAPHIQUE_HYBRIDE](16_MOTEUR_GRAPHIQUE_HYBRIDE.md)
- [17_IMPOSTEURS_3D](17_IMPOSTEURS_3D.md)
- [18_TEXTURES_PHOTOREALISTES](18_TEXTURES_PHOTOREALISTES.md)
- [19_LOD_ADAPTATIFS](19_LOD_ADAPTATIFS.md)
- [20_PIPELINE_PRODUCTION_ASSETS](20_PIPELINE_PRODUCTION_ASSETS.md)
- [21_INTEGRATION_ZETA_HYDROS](21_INTEGRATION_ZETA_HYDROS.md)
- [22_HUMAINS_GLBS](22_HUMAINS_GLBS.md)
- [23_HUMAINS_SPRITES_DISTANCE](23_HUMAINS_SPRITES_DISTANCE.md)
- [24_MAMMOUTHS_GLBS](24_MAMMOUTHS_GLBS.md)
- [25_FOURRURE_TEXTUREE](25_FOURRURE_TEXTUREE.md)
- [26_PIPELINE_ASSETS_HUMAINS_MAMMOUTHS](26_PIPELINE_ASSETS_HUMAINS_MAMMOUTHS.md)
- [27_COUPLAGE_ZETA_GAME_BRIDGE](27_COUPLAGE_ZETA_GAME_BRIDGE.md)

## Référentiel R4 / espace W1
- [28_PRODUCTION_ARTISTIQUE](28_PRODUCTION_ARTISTIQUE.md) : recette artistique obligatoire.
- [29_ZETA_1_0_WORKSPACE](29_ZETA_1_0_WORKSPACE.md) : référence API et organisation communes actuelles. Prime sur les faits obsolètes de 21 et 27.

## W2 — candidats artistiques
- [30_RECETTE_ARTISTIQUE_W2](30_RECETTE_ARTISTIQUE_W2.md) : candidats animés, optimisation, sprites pilotes, critères de promotion et limitations.

## R5 — nouvelle décision prioritaire
- [31_SPRITES_GAMEPLAY](31_SPRITES_GAMEPLAY.md) : décision D018, sprites animés pour les êtres vivants et priorité au gameplay. Prime sur D004/D015 et les exigences graphiques contradictoires de 02, 07, 16–20, 22–26, 28 et 30, ainsi que sur les anciens jalons de 13 et 29. Les contrats scientifiques, licences, tests et invariants non graphiques restent valables. Les documents historiques ne sont pas effacés.

## W3 — ZETA 1.7.0
- [32_COUPLAGE_ZETA_1_7](32_COUPLAGE_ZETA_1_7.md) : référence scientifique actuelle, laboratoire isolé, limites et contrats futurs. Prime sur les anciennes références de version ; R5 reste prioritaire pour les graphismes.

## W4 — nettoyage et migration sprites
- [33_SPRITES_EXCLUSIFS_NETTOYAGE](33_SPRITES_EXCLUSIFS_NETTOYAGE.md) : contrat actif 0.0.7, retrait des anciens modèles et des chargeurs de personnages, atelier sprites. Les instructions et rapports antérieurs sur les masters et les GLB vivants sont historiques.
