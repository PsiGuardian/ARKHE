# W4 — SPRITES EXCLUSIFS / NETTOYAGE

## Invariants
- Seul GLB autorisé dans le frontend actuel : `assets/models/ARK-001.glb`. Le décor, le terrain, les bâtiments et les objets de sélection restent des géométries Three.js ; ils ne sont pas des personnages.
- HUM-001, ANI-001/002/003 et GRD-001 utilisent exclusivement des atlas directionnels transparents. Aucun chargement de modèle, aucun SkeletonUtils, aucune bascule vers un maillage à proximité. Les textures peuvent charger à la demande ; un atlas de repos préchargé sert de repli temporaire, jamais un GLB.
- Le style est celui de la chaîne procédurale originale, pas les candidats MakeHuman/W2. Les fonctions de pose et les générateurs sont hors frontend, dans `tools/`. Les GLB intermédiaires régénérables sont écrits exclusivement dans `tools/source-models/` (ignoré de Git et exclu des livraisons).
- Les inventaires, comportements, géométrie des collisions et décisions du jeu restent indépendants de la présentation. Le bois porté reste visible dans l'atlas de transport. Les générations d'objets arbitraires et de vêtements relèvent de MORPHOS ; ce lot ne fournit pas encore ces fonctions.
- Anciennes prescriptions de promotion W2, GLB de proximité, atelier d'import GLB et budgets de rig d'exécution : historiques, non applicables au jeu actif.
- Ne pas réintroduire les masters historiques dans un Workspace de développement actif ; conserver leurs archives séparément avec licences.

## Contrôles de livraison
Vérifier la liste des GLB du dossier public, les références du manifeste, les dimensions et la couverture des atlas, toutes les actions, la sélection, la caméra, le cycle écologique et les assauts. Le serveur Coupling ne sert que le modèle de l'Arche. La recette graphique sur appareil réel reste nécessaire, notamment la perspective, l'ancrage et les transitions de sprites.
