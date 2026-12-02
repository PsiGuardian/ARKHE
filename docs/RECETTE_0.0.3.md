# Recette ARKHÉ 0.0.3

Base : archive ARKHE-0.0.2.zip, manifeste global vérifié avant copie. Aucune source Git ou modification locale de l'utilisateur fournie. Capture 0.0.2 reçue : rendu jouable sur son ordinateur. Le référentiel R1 est préservé; R2 ajoute un registre de cinq fichiers. Aucune migration ni donnée privée nouvelle; la référence visuelle privée reste hors web/.

## Lot et résultats
| Contrôle | Statut | Preuve / limite |
|---|---|---|
| SIM-01/02, PWR-01/02, navigation | Réussi (unitaire) | 14 tests d'origine conservés; aucun changement aux coûts/durées des pouvoirs. |
| AI-01, PWR-03 (partiel) | Réussi (unitaire) | 7 nouveaux tests : perception d'un chasseur, rire, personnalité/affinité, libération, mémoire par occurrence, priorité contrôle, mort de cible, mémoire bornée (certains dans un même test). |
| ART-02 | Partiel | 4 nouveaux tests : GLB, inverse bind, poids/indices, poses, traduction. Import géométrique statique trimesh; aucun chargement WebGL testé. |
| I18N-01 | Partiel | Clés identiques, labels HTML et nouvelles réactions FR/EN; bascule réelle non exécutée. |
| Syntaxe | Réussi | JS `node --check`, PHP `php -l`; HTTP health 200, inconnue 404, POST 405. |
| UI-01/02, ART-01, PERF-01 | Bloqué | Chromium ERR_BLOCKED_BY_ADMINISTRATOR sur localhost; Three.js indisponible hors ligne. Aucune mesure FPS ni capture réelle 0.0.3. |
| WAVE-01, SAVE-01, NET-01, SEC-01 | Non disponible | Systèmes futurs, API health conservée. |
| BUILD-01 | Partiel | Manifestes et archive vérifiés; dépendance locale à préparer par `npm run vendor`, test d'appareil à faire. |

## Assets et décisions de prototype
HUM-001 original : 781052 octets, 21072 triangles, 16 articulations, 9 primitives effectivement utilisées; matériaux PBR simples. Géométrie procédurale avec poids rigides par pièce et chevauchements aux articulations : ce n'est pas encore un maillage anatomique à pondérations continues ou une création Blender finalisée. La démarche main-pied utilise un solveur de contact approché sur terrain horizontal; l'appui et les transitions doivent être contrôlés en jeu. Les couleurs, proportions, seuils et durées de réaction, registre R2 et densité végétale sont des choix de prototype révisables. La référence artistique reste impérative.

Les relations sont une affinité initiale déterministe entre deux agents, non une histoire sociale persistante. L'inquiétude mène à une approche et un geste, pas un soin effectif. Pas de propagation récursive, culte ni changement de chef. Pas de nouveau pouvoir. La faune, les clips artistiques, le Gardien définitif, la persistance et le cycle complet d'assauts restent à faire.

## Recette sur le poste du joueur
Installer les dépendances locales (`npm install`, `npm run vendor`), démarrer PHP, observer les personnages à distance et en zoom. Tester sélection, poule, démarche, retournement, réaction d'un voisin, libération, pause, assaut, FR/EN, profils faible/moyen/élevé. Contrôler particulièrement les appuis main/pied, raccords des articulations, ombres et fluidité. En cas d'erreur, transmettre capture et console navigateur. Ne pas traiter une illustration de référence comme une capture de recette. Journal réel : `TESTS_0.0.3.log`.
