# W2 — Candidats artistiques et porte de validation

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.


Lot de production artistique indépendant : `Art/Candidates/W2/` dans le Workspace parent. Les modèles actifs et le gameplay d'ARKHÉ 0.0.6 sont inchangés. Consulter le README du lot pour métriques et limitations. Les modèles CC0 amont et master A1 sont intacts. Les fichiers `Art/Tools/build_candidates.py`, `preview_candidates.py`, `verify_candidates.py` reproduisent les candidats et leurs contrôles ; les scripts ne sont pas nécessaires pour jouer.

## Candidats livrés
- HUM-001 A2, 27 756 triangles (109 854 auparavant), 53 os, 12 clips issus de RIG-001. Simplification par regroupement de sommets, non retopologie artistique. La démarche main-pied exige encore un solveur compatible. La correction verticale aux keyframes n'est pas un contact IK complet.
- ANI-001 Mint B1 : 18 654 triangles et 15 os, 6 clips ; B2 : 12 383 triangles de corps et 1 920 de fourrure alpha (960 cartes). B1 et B2 restent des variantes de comparaison ; ne pas choisir uniquement sur le nombre de triangles.
- 9 atlas WebP (576 images, 8 directions, 3 élévations) limités à idle/walk/chicken. Aucun atlas actif remplacé.

## Recette obligatoire
1. Comparer les GLB dans /artlab/ par sélection locale, lumière du jour, soleil bas et studio neutre. Conserver les captures et retours du responsable.
2. Réparer les défauts visibles : vêtements, cheveux, expressions, appuis, déformation et raccords de boucle. Évaluer la fourrure B2, ses ancrages et son overdraw. Ne pas sacrifier l'anatomie au budget.
3. Introduire un adaptateur de rendu versionné pour le rig 53 os et le rig quadrupède; repli ancien modèle si un pouvoir n'a pas d'animation compatible. Ne pas faire évoluer la simulation selon les clips. Intégrer le nouveau pack sprite avec sa géométrie correspondante, mesurer bascules et consommation GPU.
4. Vérifier la scène complète, la sélection et les trois pouvoirs, le portrait/paysage, les profils graphiques. Critère : validation artistique du responsable et aucune régression avant promotion des modèles actifs. Une capture CPU n'est pas une capture WebGL.
5. Après la recette, initier le couplage ZETA 1.0.0 par une population de laboratoire séparée, selon 29 ; pas de double autorité ni remplacement des pouvoirs par Ψ sans contrat explicite. Aucun couplage dans W2.

Statut : 9 tests Python du lot W2 réussis ; 53 tests ARKHÉ, 120 ZETA, 6 HYDROS réexécutés. Démo SDK `verified:true`. Three.js absent du cache npm : rendu navigateur non vérifié. Aucun test de performance GPU ni validation de l'art définitif. Aucun incrément de la version de jeu pour ce lot de ressources séparées.
