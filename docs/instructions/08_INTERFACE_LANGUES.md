# Interface, accessibilité et langues

## IMPÉRATIF
Interface HTML/CSS au-dessus du rendu 3D, adaptée au portrait et au paysage. Aucun chevauchement ni bouton inaccessible; ne jamais dépendre d’une résolution fixe. Souris, clavier et tactile doivent partager les mêmes commandes logiques. La sélection d’un personnage ne doit pas être confondue avec un geste caméra. L’état d’un bouton (pause/reprise, pouvoir, cible) reflète l’état réel.

FR/EN pris en charge dès le prototype; aucune chaîne traduisible en dur dans le HTML, le JS, les messages d’erreur, les labels accessibles ou les assets distribués. Clés stables, paramètres, pluriels, fallback explicite. Chaque nouvelle langue doit faire l’objet d’un audit complet; prévoir langues longues et RTL avant leur activation. Pas de texte incorporé dans les décors ou icônes sauf nécessité validée.

## PROPOSITION — Ergonomie
HUD minimal : intégrité, énergie, vague, sélection, pouvoirs, pause. Panneau de détails escamotable; caméra ne doit pas bouger lors d’une interaction HUD. Respect des safe areas, zoom/pincement, tailles tactiles visées d’au moins 44 px CSS, navigation clavier et focus visible. Les dialogues et tutoriels ne bloquent pas le moteur indéfiniment; animation passable sans perte de récompense.

Tester changement de langue en jeu et dans tous les menus, rotation pendant assaut, petits écrans, zoom navigateur, retour système Android, ouverture/fermeture de panneaux, reprise après arrière-plan. Prévoir réglage audio, effets visuels réduits et mode graphique faible. Un signal de pouvoir doit être compréhensible sans son et sans couleur seule.
