# Recette 0.0.4 — G3/ECO partiels

Base : archive 0.0.3, conservée intacte. 25/25 tests de référence exécutés avant modification. 34/34 tests Node après modification (voir TESTS_0.0.4.log). Syntaxe des modules JS contrôlée par node --check; PHP par php -l. Les nouvelles assertions vérifient notamment le déterminisme écologique, les mouvements des trois espèces, la présence des poissons dans la rivière, la subsistance, le repos, la priorité du contrôle, les poses et les poids/couleurs GLB.

## Limites / décisions provisoires
- Rendu WebGL : non validé. Three.js non installé dans cet environnement; `python tests/browser.py` tenté, échoue à la navigation locale `net::ERR_BLOCKED_BY_ADMINISTRATOR`. Pas de capture, test tactile, mesure FPS ni validation artistique 0.0.4.
- HUM-001 : modèle procédural, surfaces continues des membres et torse, pondérations progressives locales, couleur de sommet. Tête, mains, pieds, vêtements restent pièces séparées. Pas de sculpture artistique, de clips intégrés ni de preuve de contacts anatomiques.
- Population animale : 3 mammouths, 5 oiseaux, 9 poissons, réglages prototypes; mammouths alternent marche et pâture, trajectoires cycliques pour oiseaux et poissons. Poissons rebouclent à l'extrémité du cours d'eau. Aucune collision avec la faune, chasse, prédation, contrôle animal ni reproduction. Faune procédurale rendue en JS, pas encore GLB d'artiste. L'eau demeure opaque; la visibilité des poissons est à contrôler en jeu.
- Camp initial prédéfini et non constructible; mobilier non obstacle logique. Pêche et cueillette consomment des stocks abstraits; aucune simulation physique d'outil ou capture individuelle de poisson. Seuils et vitesses de régénération provisoires. Aucune nouvelle époque ni modification du catalogue des trois pouvoirs.
- Snapshot version 3 ajoute l'écologie; pas de mécanisme persistant, ni migration. API health uniquement; aucune nouvelle route. Trois profils graphiques : faune simplifiée en faible, logique identique. Dépendances inchangées.

## Recette utilisateur
Installer les dépendances, lancer `npm test` puis `php -S 127.0.0.1:8080 -t web`. Observer sans déclencher d'assaut pendant plusieurs minutes; examiner humains au camp et sur berge, zoom sur les articulations, faune derrière la vallée et près de la rivière. Vérifier les trois pouvoirs et libération, pause, reprise, reset, français/anglais, profils graphiques et orientation. Joindre capture et éventuels messages console; mesurer FPS avant d'augmenter la population.

API locale : health HTTP 200 et version 0.0.4, route inconnue HTTP 404 vérifiés.
