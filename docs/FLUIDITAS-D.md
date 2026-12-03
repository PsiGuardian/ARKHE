# FLUIDITAS D — CONVERGENTIA (candidat)
3 décembre 2026 · développement vers 0.0.49, non distribué.

## Référence et décisions
ARKHÉ main 3b64bd252b3d458d8e7d2e3afe4f25253a19737a ; composition native historique inchangée (COUPLING a9e37ff, ZETA b2aa679, HYDROS 0ced163, MORPHOS 8eca4f9). 561 empreintes runtime vérifiées à l'entrée. Aucun changement de pin, de version distribuée, d'autorité ni de sauvegarde. Publication sur main uniquement, sans archive utilisateur.

## Développement
- CNV-01 : fenêtre bornée à 256 admissions normales, p95 et maximum de l'attente de convergence observée au poll, en complément des mesures C. Ce n'est pas le temps solveur. Les périodes occupées ne sont pas ajoutées à l'attente.
- CNV-02 : le verrou de convergence à ×1 et la politique de non-rattrapage TEMPUS restent inchangés. Aucun flux continu autoritaire inventé. Régulation générale de latence encore ouverte.
- CNV-03 : interpolation smoothstep des six angles de jambes et de la hauteur visuelle du bassin historique sur 180 ms de temps visuel borné ; inversion depuis la pose affichée. Les bras et gestes natifs restent cibles immédiates. Paramètre de présentation, pas une loi physique ni un solveur de contact. Profil MORPHOS, renderer historique et renderer procédural existants concernés.
- CNV-04 : la cible de cap inclut désormais l'orientation KINESIS avant le lissage circulaire ; le même cap affiché sert à la caméra humaine. Aucun cap autoritaire modifié.
- CNV-05 : compensation de translation de la même ancre visuelle suivie avant lissage orbital ; changement d'identité/mode ne réutilise pas le déplacement précédent. Vue optique toujours exacte relativement à la pose affichée. Aucune perception cognitive inventée.
- CNV-06 : jetons de layout statique et de matrice scène-locale par emplacement d'instance ; conservation des matrices inchangées, invalidation sur déplacement, réordonnancement, disparition, LOD, changement de profil. Matrices dynamiques toujours écrites. Marquage du buffer complet si une matrice change ; aucun gain GPU mesuré.
- CNV-07/08 : qualification partielle seulement, pas de promotion 0.0.49.

## Preuves
Node 22.16.0 : 192/192 en référence, 202/202 après modification (10 tests supplémentaires). Les essais incluent 600 images de transitions pour le renderer MORPHOS et pour le renderer historique à deux échelles ; fixtures CPU Three.js, non WebGL. Aucun changement des frameworks. Le navigateur a refusé la navigation localhost avec ERR_BLOCKED_BY_ADMINISTRATOR. Pas de nouvelle recette DOM complète, Worker, IndexedDB, GPU, tactile physique ni endurance 30 min démontrée.

### Benchmark CPU mixte (même fixture MOTILITAS, 450 mesures par configuration et effectif)
Deux campagnes, comparaison C/D, p95 en ms ; même nombre d'instances et de lots, moitié marche/moitié repos, LOD proche. Ne pas extrapoler aux FPS.

| Humains | Instances | C essai 1 | D essai 1 | C essai 2 | D essai 2 |
|---:|---:|---:|---:|---:|---:|
| 24 | 795 | 0.246 | 0.214 | 0.208 | 0.161 |
| 64 | 2120 | 0.528 | 0.443 | 0.508 | 0.426 |
| 128 | 4239 | 1.068 | 1.189 | 1.111 | 1.020 |

Le résultat à 128 varie de -8,2 % à +11,3 % de coût p95 ; aucune accélération générale démontrée. La seconde campagne confirme une baisse CPU à 24 et 64 ; pas d'optimisation du solveur ni diminution de population. Recette réelle obligatoire avant promotion.

## Suite
Conserver le pin officiel et la version 0.0.48. Vérifier les deux modes 3D, la latence des commandes, les poses, caméras, pelage, les quatre formats, sauvegarde/reprise et 30 minutes à ×1 puis accéléré sur machine de référence. PORTALIS peut être préparé sans déclarer G0 validé. Retour : composition de distribution inchangée ou commit C pour le client candidat, sans migration.
