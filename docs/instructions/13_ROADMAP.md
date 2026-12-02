# Feuille de route et état réel

## Référence 0.0.1 — fondations techniques livrées
Le README, les sources et le journal initiaux indiquent : simulation 12 agents, pas fixe 30 Hz, trois pouvoirs logiques, réaction sociale simple, assaut de démonstration, renderer procédural Three.js, FR/EN, API PHP health. Neuf tests Node et syntaxe PHP réussis lors de la livraison initiale. La dépendance Three.js n’était pas accessible dans cet environnement; rendu, mobile et performances non validés. Pas de modèles GLB finaux, de faune, d’animation squelettique, de sauvegarde persistante, d’authentification ou de cycle complet de vagues.

## CIBLE immédiate — tranche verticale graphique
Valider scène réelle : Arche originale cubique, terrain naturel, rivière animée, lumière, premier Homo sapiens animé, premier Gardien, perspective/zoom/déplacement, sélection individuelle, trois pouvoirs, portrait/paysage et trois profils. La référence artistique est le niveau d’ambition, pas un rendu actuellement obtenu. Ne pas multiplier les chapitres avant cette recette.

## Étapes (plan initial adapté à la 3D, numéros futurs à confirmer)
| Lot | Priorité et sortie attendue |
|---|---|
| R1 | Référentiel permanent; aucun changement exécutable |
| G1 | Dépendances locales, rendu vérifié, caméra et capture reproductible |
| G2 | Arche, vallée, eau, matériaux et lumière originaux |
| G3 | Humanoïde squelettique, clips et Gardien |
| G4 | Navigation, sélection, trois pouvoirs visuellement cohérents |
| G5 | Optimisation, tests tactile/portrait/paysage et validation artistique |
| S1 | IA sociale approfondie, vagues complètes, victoire non létale |
| S2 | Sauvegardes, replays, progression, API et monitoring |
| A1 | Première Alpha Paléolithique intégrée et testée |
| E1 | Époques suivantes et adaptation culturelle |
| M1 | Tauri Android, appareils physiques et distribution |

Ne pas confondre les lots G/S avec des numéros de version validés. Les contrats de stockage et de réseau se conçoivent dès les fondations même si leur implémentation complète vient plus tard. Les autres systèmes (coopération, achats, OAuth, éditeur, bac à sable) restent hors périmètre de la tranche graphique.

## État 0.0.2 — G1/G2 partiel
Voir `../RECETTE_0.0.2.md`. Modèle GLB ARK-001 original, vallée procédurale, dépendance locale et contrôles caméra/HUD, 14 tests Node et API vérifiés. G1 reste ouvert : installation Three.js et recette réelle bloquées. G2 reste ouvert : aucune validation artistique. G3 (humanoïdes et animations squelettiques) est le prochain chantier de production d'assets après vérification graphique de ce lot. Les invariants demeurent.

## État 0.0.3 — G3 partiel et SOC-01/02/03
Capture utilisateur 0.0.2 : fonctionnement de la scène et intérêt ludique constatés sur son ordinateur, sans mesure FPS ni validation artistique. Nouveau prototype HUM-001 skinné, RIG-001 à 16 articulations, animations procédurales, sol et végétation améliorés, réactions sociales locales. Rendu 0.0.3 à vérifier; 25 tests Node réussis. Voir `../RECETTE_0.0.3.md` et `../ameliorations/00_REGISTRE.md`. Prochaine priorité : capture de recette, qualité du personnage, corrections de contacts/animations, Gardien et faune originaux; ne pas lancer les époques suivantes prématurément.

## État 0.0.4 — G3 et écologie partiels
25 tests de référence conservés et 9 supplémentaires. Modèle humain à surfaces continues/pondérations progressives, faune et subsistance de première génération. Le lot reste un prototype, sans validation visuelle 0.0.3/0.0.4 ni performance. Prochaine priorité : capture de recette, qualité artistique humaine et du Gardien, animation/contacts, puis enrichissement écologique.

## État 0.0.5 — G3/ECO/SOC partiels
42 tests Node. Construction autonome, conversations et affinités évolutives, mammouths en troupeau, visage humain remanié. Les quatre axes sont ouverts pour approfondissement et validation artistique; priorité à une capture réelle avant de multiplier les chapitres. Voir `../RECETTE_0.0.5.md`.

## R3 — priorité 0.0.6 et couplage ultérieur
Lot graphique exclusivement HUM/ANI : [26](26_PIPELINE_ASSETS_HUMAINS_MAMMOUTHS.md). Réaliser les GLB, les sprites humains et la fourrure, puis valider le rendu réel et les tests. Ensuite seulement préparer le couplage ZETA Game Bridge v1 selon [27](27_COUPLAGE_ZETA_GAME_BRIDGE.md). Aucun numéro de version de couplage arrêté; aucun code modifié dans R3.

## État 0.0.6 — tranche hybride partielle
HUM-001 texturé et allégé, 18 atlas directionnels, ANI-001 GLB avec cartes de fourrure. 48 tests Node. Pas de validation artistique ni WebGL ; vrais assets artistiques, animations et LOD intermédiaire encore à produire. ZETA différé selon R3. Voir `../RECETTE_0.0.6.md`.

## W2 — production de candidats artistiques (jeu 0.0.6 inchangé)
HUM A2 : rig 53 os, 12 clips, simplification géométrique, 9 atlas/576 images pilotes. Mammouth Mint B1 articulé, B2 avec corps simplifié et cartes de fourrure. 9 tests de fabrication réussis. Aucun remplacement actif, validation des contacts et qualité visuelle à réaliser. Voir 30 pour la recette avant adaptation des rigs au moteur ; couplage ZETA 1.0.0 ensuite selon 29.

## R5 — réorientation approuvée (prime sur les anciennes priorités)
S0 : sprites pour humains et mammouths, puis autres êtres vivants, couverture des actions et recette minimale. Z1 : couplage ZETA 1.0.0 avec tests d'autorité, horloges, identité, sauvegarde et pouvoirs. J1/J2 : assauts, gameplay mental, interactions et civilisation émergente. Aucun nouveau master GLB réaliste n'est requis. W2 reste une archive de recherche artistique. Voir 31 pour critères. Le code actif reste 0.0.6 jusqu'à la migration effective.

## Ajustement W3
ZETA 1.7.0 est disponible. Un premier laboratoire de projection des agents est développé indépendamment du jeu 0.0.6. Les lots S0 (couverture des sprites) et Z1 (intégration de l'autorité et du gameplay) ne sont pas déclarés achevés ; lire 32_COUPLAGE_ZETA_1_7.md. La provenance des objets et la fabrication ouverte attendent MORPHOS et les contrats physiques nécessaires.

## W4 — ARKHÉ 0.0.7 SPRITES
S0 : migration exécutable des humains, mammouths, Gardien, oiseaux et poissons vers sprites, sans repli GLB. Tests statiques et logiques réussis ; recette WebGL et contacts à vérifier. Z1 : poursuivre après cette recette, avec ZETA 1.7.0, et non 1.0.0. MORPHOS : intégrer l'implémentation indépendante lorsqu'elle est disponible ; ce Workspace contient uniquement le référentiel R2 reçu en W3.
