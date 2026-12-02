# Performance et qualité adaptative

## CIBLES (non mesurées à ce jour)
60 FPS nominal, 30 FPS économique, simulation logique 30 Hz, 100 agents simultanés à terme proche et 500 sur matériel adapté à terme. Ces objectifs hérités doivent être rebaselinés à partir de mesures 3D réelles. Aucun engagement universel de 60 FPS ou 500 modèles skinnés.

## IMPÉRATIF
Trois profils graphiques faible/moyen/élevé; ils ne modifient ni les règles ni les résultats. En cas de GPU non compatible, afficher une erreur explicite plutôt qu’un écran vide. Charger les assets par zone/époque, libérer textures, géométries, animations, écouteurs et ressources lors des transitions. Ne pas multiplier les appels réseau pendant le solo; une partie locale ne dépend pas du serveur.

## PROPOSITION — Stratégie
Instancing pour végétation et accessoires répétés; LOD, frustum culling, textures compressées, ombres ajustables, résolution dynamique plafonnée, regroupement des appels de rendu. Limiter la complexité des squelettes et animations à distance, sans modifier la simulation. Indexation spatiale et fréquence de réflexion IA distincte du pas logique; éviter les recherches O(n²) non bornées. Profil faible avant d’augmenter la population.

## Mesure
Consigner appareil, OS, navigateur/WebView, résolution, profil, scène, population, durée, FPS médian et percentiles de temps de frame, temps simulation/rendu, mémoire et taille des ressources. Comparer à conditions identiques. Tester au moins un appareil modeste réel et un smartphone avant d’annoncer la compatibilité. Les budgets triangles/textures/draw calls seront fixés par mesure, pas inventés comme des seuils certifiés.
