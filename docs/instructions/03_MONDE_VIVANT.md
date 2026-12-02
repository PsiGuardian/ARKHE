# Monde vivant et écologie

## IMPÉRATIF
La simulation existe indépendamment du rendu et des commandes. Chaque entité possède un identifiant stable et un état logique; les animations représentent cet état, elles ne le déterminent pas. La vie quotidienne ne disparaît pas automatiquement entre ou pendant les vagues; les intentions peuvent changer selon le danger.

## CIBLE — Systèmes
- Territoire : relief, eau, obstacles, zones de ressources, campements, chemins accessibles et zones dangereuses.
- Individus : besoins, fatigue, santé, mémoire, relations, activités de subsistance et réactions au contexte.
- Faune : déplacement autonome, interactions avec environnement et agents; contrôle animal envisagé à terme, non requis dans le premier prototype.
- Société : clans, autorité, coopération, rivalité, transmission de connaissances et adaptation historique.
- Temps : cycle naturel du monde; pause explicite; règles de reprise documentées. Aucune simulation hors application obligatoire à ce stade.

## PROPOSITION — Modèle minimal
`WorldState` contient horloge logique, graine et état RNG, entités, ressources, groupes, état de vague, événements et versions de règles. Un agent possède position, orientation, besoins, rôle, relations, intention, action et contrôle actif. Les références sont des identifiants, pas des objets Three.js. Les systèmes traitent les événements dans un ordre stable.

Navigation : commencer par des destinations validées et évitement local; introduire une grille/navmesh quand les obstacles le nécessitent. Interdire traversée du cube, téléportation accidentelle et agents immobilisés indéfiniment par un chemin invalide. Un échec de navigation doit déclencher une nouvelle décision.

## Acceptation
Observer sans intervenir : plusieurs activités motivées par les besoins doivent être visibles et changer avec le temps. Une panne de rendu ou une caméra éloignée ne doit pas modifier l’issue logique. Le prototype 0.0.1 dispose de déplacements, recherche de nourriture et repos simplifiés; il ne constitue pas encore une écologie complète.
