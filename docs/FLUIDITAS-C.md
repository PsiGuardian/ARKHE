# FLUIDITAS C — MOTILITAS (candidat)
3 décembre 2026 · développement vers 0.0.49, non distribué.

## Référence et périmètre
ARKHÉ main 54399e0b979b96a3ea6aa9668a88a55e42eefd03, archive FLUIDITAS B. Composition native inchangée : COUPLING a9e37ffb549c7adabeab0460c3b5f84980b44e8d, ZETA b2aa679, HYDROS 0ced163, MORPHOS 8eca4f9. 561 empreintes runtime conformes avant intervention. La version officielle reste 0.0.48. Aucun nouveau port, aucune modification de population, position native, physique, décisions ou sauvegarde ; aucune migration.

## MOT-01 à MOT-08
- MOT-01 : TEMPUS à ×1 attend la convergence graphique de tous les acteurs avant d'admettre un tick. Les diagnostics distinguent maintenant nombre d'humains/animaux en convergence, écart maximal (m), attente de convergence observée au poll, dernière attente terminée. Les intervalles occupés par les ports natifs ne sont pas attribués à cette attente. Les statistiques de population sont masquées dans les vues optiques. L'attente globale reste en place : le port ne fournit pas de flux continu de trajectoires autoritaires ; ne pas prétendre avoir supprimé toutes les pauses.
- MOT-02 : fonctions in-place réservées aux modèles de présentation, mêmes cibles natives, vitesse bornée en lecture normale, arrivée exacte, aucun changement de pose/position à dt=0. Un reçu sans changement de cible ne réinitialise pas une interpolation accélérée active. Les wrappers purs historiques restent disponibles pour les tests. Les segments de présentation ne certifient pas un itinéraire sans obstacle. Les vitesses d'instantanés accélérés existantes ne sont pas des vitesses physiques.
- MOT-03 : la phase de marche demeure liée au déplacement affiché ; son échelle suit geometryScale du profil MORPHOS natif, ou l'échelle du corps historique selon le mode. Rephasage proportionnel lors d'un changement d'échelle ; pas de double croissance. Les changements de pose marche/repos restent discrets, sans preuve de contact de pied ni de continuité biomécanique intégrale.
- MOT-04 : phase décorative et gestuelle accumulée sur dt visuel borné, indépendante des ticks et des sauts d'horloge RAF après suspension. Le RAF brut reste utilisé pour mesurer la cadence. Aucun tick supplémentaire, même politique TEMPUS. Une suspension de la simulation ne supprime pas les animations décoratives tant que le jeu est visible.
- MOT-05 : matrice temporaire Three.js réutilisée par le renderer natif ; cache des couleurs par emplacement de batch, mise à jour seulement si couleur différente, capacité et ordre préservés. Les matrices sont toujours soumises. Pas de nouvelle géométrie ni de changement de LOD.
- MOT-06 : états animaux réutilisés ; échantillonnage du chemin visuel du poisson le long de la rivière HYDROS existante, limitation du déplacement horizontal par pas (recherche bornée si nécessaire), phase liée à la distance réellement affichée entre échantillons, arrivée exacte. Le terrain/altitude affichés restent ceux des projections existantes ; ni longueur d'arc physique ni vitesse verticale terrestre certifiées. GLB et teinte du mammouth inchangés.
- MOT-07 : suppression d'une copie d'objet par acteur et par image dans les boucles actives, pas de tableau temporaire pour les tests de convergence, corpusBody évalué une seule fois par corps existant/reçu au lieu de deux. Les caches préexistants, culling et ressources restent en place. Pas d'affirmation sur les allocations du solveur.
- MOT-08 : benchmark CPU isolé ci-dessous, à effectif et nombre d'instances identiques. GPU, FPS réel, fluidité du monde, endurance et qualification des modes sur appareil restent ouverts.

## Preuves
Node 22.16.0, Linux x64, AMD EPYC 9V74 : 181/181 tests avant, 192/192 après, 11 nouveaux. Test avec une session COUPLING/ZETA native : projection humaine et animale durant 200 échantillons, effectif constant, projection et checkpoint identiques après observation. Deux recettes DOM Chromium sur quatre dimensions chacune, 8/8 (1080×620, 390×844, 844×390, 320×568). Nouveau lancement de la recette navigateur réelle : serveur démarré, navigation locale bloquée par ERR_BLOCKED_BY_ADMINISTRATOR, aucune preuve WebGL/Worker/IndexedDB en jeu. Les tests de frameworks de B sont historiques, non réexécutés dans C ; aucune modification de leur code.

### Benchmark reproductible (tests/motilitas-benchmark.mjs)
Fixture isolée, tous les humains visibles en LOD proche, moitié marche/moitié repos, même représentation native, 60 images de chauffe, 450 mesures par mode et effectif, ordre de comparaison alterné. Temps CPU de préparation des instances Three.js (hors GPU, décor, worker, simulation et affichage réel) ; mesure de locomotion séparée, n humains et n oiseaux. Valeurs en ms, non des FPS.

| Humains | p95 B | p95 C | Instances (B/C) | Lots (B/C) | Locomotion CPU médiane B/C |
|---:|---:|---:|---:|---:|---:|
| 24 | 0.411 | 0.245 | 795/795 | 2/2 | 0.00667 / 0.00381 |
| 64 | 1.009 | 0.529 | 2120/2120 | 2/2 | 0.01759 / 0.01018 |
| 128 | 2.179 | 1.116 | 4239/4239 | 2/2 | 0.03626 / 0.02037 |

Ces chiffres sont locaux et sensibles au JIT et à la charge de la machine ; pas de garantie de gain équivalent sur l'ordinateur du joueur. Aucun agent masqué, aucun changement de qualité entre les deux fixtures. Le benchmark candidat seul s'exécute avec `node tests/motilitas-benchmark.mjs` depuis ARKHE ; comparaison optionnelle avec un répertoire ARKHE-base voisin contenant les sources exactes B.

## Suite et retour
Conserver B séparément pour retour arrière. Avant promotion : comparer les deux modes 3D sur le vrai jeu, examiner les attentes de convergence à ×1 et en accéléré, vérifier les transitions marche/repos, le déplacement de poissons, le pelage, les commandes, les quatre formats, l'export/reprise et 30 minutes d'endurance. Aucun passage G0. Le verrou de l'archive C est un verrou local de candidat, recalculé après modifications intentionnelles ; les pins de distribution restent inchangés. FLU-04/05/06/09/10 demeurent partiels. Prochain incrément FLUIDITAS D : recette interactive et optimisation guidée par les mesures, puis promotion coordonnée 0.0.49 si les critères sont satisfaits.
