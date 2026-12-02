# Tests et critères d’acceptation

## IMPÉRATIF
Aucun test déclaré réussi sans exécution. Distinguer unité, intégration navigateur, test manuel, appareil réel, inspection statique et cible future. Un test non applicable est justifié; un test bloqué est signalé, non marqué réussi. Ne pas supprimer une assertion pour cacher une régression.

| ID | Test | Résultat attendu |
|---|---|---|
| SIM-01 | Même graine/commandes, répétitions | Même état logique |
| SIM-02 | Observation sans commande | Activités autonomes et changements d’état |
| SIM-03 | Rendu désactivé ou autre FPS | Issue logique identique |
| AI-01 | Chef contrôlé, voisins variés | Réactions selon contexte/personnalité |
| PWR-01 | Cible invalide ou énergie insuffisante | Refus sans débit |
| PWR-02 | Poule, retournement, démarche | Effets distincts, expiration et libération |
| PWR-03 | Cible disparue, contrôle concurrent | Pas de blocage ni action impossible |
| WAVE-01 | Vague résolue/défaite | Transition unique (quand implémentée) |
| UI-01 | Portrait/paysage, rotation | Aucun chevauchement ou commande perdue |
| UI-02 | Tactile/souris, sélection/zoom | Pas de conflit entre caméra et HUD |
| I18N-01 | Inventaire clés et bascule FR/EN | Pas de clé manquante, traduction dynamique |
| ART-01 | Capture réelle dans le moteur | Comparaison à la référence, pas à une image conceptuelle |
| ART-02 | Chargement GLB/animation | Pas d’asset absent, transitions cohérentes |
| PERF-01 | Trois profils, charge représentative | Mesures consignées, mêmes règles de jeu |
| SAVE-01 | Save/load et replay | État et continuation équivalents |
| NET-01 | Coupure, retry, concurrence | Pas de doublon ni perte silencieuse |
| SEC-01 | Deux comptes, accès direct privé | Aucun accès intercompte, refus des routes privées |
| BUILD-01 | Archive propre, installation | Pas de fichiers privés ou inutiles distribués |

## Exécution actuelle
`npm test` pour le moteur Node; `php -l server/public/api.php` pour la syntaxe PHP. Tests navigateur Playwright et appareils réels à introduire. `docs/TESTS.log` atteste les neuf tests initiaux, pas tous les tests de cette matrice. Une validation visuelle nécessite le rendu en fonctionnement et des captures; la référence ne démontre pas la qualité du prototype.

## Rapport de recette
Pour chaque ID applicable : version, environnement, commande/scénario, résultat, preuve, limites. Les fonctionnalités non encore implémentées restent « non disponibles », pas « réussies ». Le passage Alpha dépend de la validation des critères pertinents, pas du nombre de versions publiées.
