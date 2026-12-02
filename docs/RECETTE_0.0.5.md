# Recette 0.0.5 — G3/ECO/SOC partiels

Base 0.0.4 : manifeste SHA-256 et 34 tests de référence vérifiés avant modification; base conservée intacte. 42/42 tests Node exécutés après modification, dont les 34 tests historiques. Syntaxe de tous les modules JS par `node --check`, PHP par `php -l`. API health HTTP 200, version 0.0.5; route inconnue 404. Journaux joints.

## Observation reproductible
Graine 27, 12 humains, aucune commande, 10 000 ticks à 30 Hz : premier abri achevé au tick 776 (~26 s de simulation), deuxième au tick 1000 (~33 s); 42 sessions de conversation initiées et 23 liens renforcés distincts à l'issue de cette exécution. Aucun bois transporté inutilement après achèvement. Ces chiffres sont propres à ce scénario et aux réglages de prototype.

## Limites et arbitrages
- Three.js 0.180.0 non disponible localement; test Chromium tenté, bloqué par `net::ERR_BLOCKED_BY_ADMINISTRATOR` dès la navigation locale. Aucun rendu 0.0.5, FPS, contact anatomique ou appareil mobile certifié. La capture utilisateur 0.0.2 ne valide pas 0.0.5.
- HUM-001 v0.3 : tête continue déformée mathématiquement, reliefs et détails séparés, coloration de sommet originale, même rig; 28 928 triangles, 1 251 708 octets. Pas de sculpture artistique Blender, photogrammétrie, textures PBR de peau ou clips d'artiste. Le poids et la complexité augmentent par rapport à v0.2; profils de LOD humains encore à produire. Visuel semi-réaliste à valider.
- Construction : sites fixes, bois renouvelable abstrait, trois unités par abri, progression collective, états visibles; le feu initial est prédéfini. Pas de coupe d'arbres physique, choix du site, gestion des collisions avec les abris, outils ni extension dynamique du village. Les seuils, vitesses et emplacements sont des paramètres proposés, non l'équilibrage final.
- Conversations : deux agents, affinité mutuelle bornée qui influe sur les réactions futures, durée/cooldown; pas de langage, rassemblements de groupe, rivalités, généalogie ou sauvegarde des liens entre sessions de jeu. Les pouvoirs et l'assaut restent prioritaires.
- Faune : trois mammouths à destination partagée et alerte collective en cas d'approche humaine, brins de fourrure instanciés; pas de contact physique, prédation, chasse ou contrôle animal. Les autres espèces et la rivière restent inchangées.
- Snapshot logique version 4, aucun stockage persistant ni migration. Pas de modification du coût/durée des pouvoirs, ni de nouvelle époque ou route serveur.

## Recette utilisateur
Installer/préparer Three.js selon le README, puis lancer le serveur web. Observer sans assaut pendant une minute : stock de bois, transport, apparition progressive des poteaux et des peaux, compteur des abris. Continuer plusieurs minutes : discussions, pêche, repos et mammouths. Observer les visages de près et vérifier gestes des trois pouvoirs, pause, reprise, reset, profils graphiques, FR/EN, souris/tactile et deux orientations. Envoyer capture, erreurs console et, si possible, FPS.
