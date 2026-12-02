# R5 — Sprites directionnels et priorité au gameplay

Décision D018 approuvée par le responsable du projet le 1er décembre 2026. Le style des anciens personnages est préféré aux candidats GLB réalistes de W2. Le photoréalisme n'est plus un objectif bloquant. Ce document prime sur toutes les prescriptions antérieures exigeant un GLB articulé affiché de près, la production de fourrure 3D ou la recette des masters W2 avant la suite du développement.

## Périmètre impératif
- Représenter les humains et les mammouths par des sprites animés, quelle que soit la distance de la caméra. Étendre cette convention aux autres êtres vivants et Gardiens au fil des migrations, sans supprimer leurs comportements.
- Conserver le monde spatial de Three.js : Arche, terrain, rivière, décor, caméra et interactions. Les sprites sont positionnés dans le monde, pas plaqués sur une image de fond.
- Conserver le style visuel expressif des anciens personnages. Les volumes existants peuvent être utilisés hors ligne comme sources de sprites; ils ne constituent plus la représentation finale des êtres vivants. Les masters réalistes, MakeHuman et les candidats W2 restent archivés, avec leurs licences, hors frontend. Aucun travail de sculpture réaliste n'est requis pour reprendre le gameplay.
- Ne pas supprimer les fonctions actives ni transformer artificiellement une action en une autre pour masquer un atlas absent. Garder la version exécutable 0.0.6 tant que la migration sprite n'est pas fonctionnelle. Un repli GLB pendant la transition est une limite déclarée, pas la cible finale.

## Convention technique proposée
- Atlas transparents WebP locaux, 8 directions azimutales et 3 inclinaisons comme point de départ, ancrage au sol stable, temps d'animation indépendant du rendu. Augmenter la résolution uniquement si les captures montrent un besoin.
- Un seul composant de présentation pour les agents; choisir les images à partir de leur état logique, orientation et phase. Éviter les matériaux et textures dupliqués par individu. Gérer chargement, erreur, profondeur, occlusion, ombre de contact, sélection tactile et souris. Aucun changement de collider, identité ou action selon la représentation.
- Atlas couvrant les actions réellement présentes : marche, repos debout, attaque, poule, démarche main-pied, imitation, rire, observation, inquiétude, conversation, pêche, cueillette, récolte/transport du bois, construction, repos au camp, fuite et neutralisation. Reprendre les noms d'état exacts du moteur. Mammouths : déplacement, pâture, vigilance/alerte et fuite. Ajouter oiseaux et poissons ensuite sans casser leur écologie.
- Les seuils de détail deviennent des choix de résolution/échantillonnage, jamais un retour imposé à un GLB réaliste. Les sprites peuvent être générés hors ligne à partir d'une source cohérente, ou réalisés artistiquement, avec provenance et droits de redistribution documentés.

## Critères de recette minimale
1. Toutes les actions existantes restent accessibles et distinguables, notamment les trois pouvoirs. La démarche main-pied reste reconnaissable; le transport conserve son accessoire visible.
2. La sélection individuelle et le suivi caméra fonctionnent à tous les zooms. Le changement de vue n'altère ni l'orientation logique ni les décisions; les pieds restent ancrés au sol dans la mesure permise par la technique.
3. Les silhouettes ne disparaissent pas durant une action ou un changement d'angle. Les textures se partagent; les ressources manquantes sont détectées avant livraison. Comparer les coûts mémoire et FPS à configuration identique, sans promettre de gain avant mesure.
4. Tests de non-régression de la simulation, des pouvoirs, des langues et de l'écologie; recette en portrait/paysage et sur une capture du jeu. L'objectif est une représentation lisible et plaisante, non le photoréalisme.

## Nouvel ordre des travaux
- Lot S0 : migration des êtres vivants vers sprites et vérification des actions. Cette migration est bornée; pas de nouveau cycle de sculpture, de rigging externe, ni d'attente de perfection artistique.
- Lot Z1 : préparer et tester le couplage ZETA 1.0.0 (contrat 29 et SDK), autorité unique des états, identités stables, horloges, événements, sauvegardes et déterminisme. ZETA reste indépendant jusqu'à l'intégration testée. Ne pas assimiler un pouvoir imposé à une simple suggestion probabiliste.
- Lot J1 : approfondir la défense par vagues, les chaînes d'interactions mentales, la résistance, les réactions sociales et les stratégies non létales. Conserver les pouvoirs existants et leurs contraintes; les nouveaux réglages sont proposés puis testés.
- Lot J2 : civilisation émergente et progression au fil des générations, connaissances, clans, technologies; observatoire et conséquences des interventions. HYDROS garde son contrat indépendant.

Ces lots définissent une priorité, pas une livraison de fonctionnalités déjà réalisées. Les anciens jalons graphiques restent historiques. Les versions et seuils exacts sont à arrêter selon les tests.
