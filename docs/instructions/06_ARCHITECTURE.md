# Architecture technique

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.


## IMPÉRATIF
HTML5/CSS/JS ES modules; Three.js/WebGL pour le monde 3D; modèles Blender exportés GLB/glTF. PHP et MariaDB/InnoDB pour les services; IndexedDB pour la persistance locale; Tauri/Rust pour Android ultérieurement. Un seul frontend éditable (`web/`); build natif à partir de cette source. Canvas 2D peut servir à une mini-carte ou un graphique, jamais remplacer le rendu principal.

## Découpage cible
| Couche | Responsabilité | Ne doit pas |
|---|---|---|
| Simulation | État, horloge, RNG, règles | Dépendre du DOM, du GPU, du réseau |
| Agents/IA | Perception, intentions, relations | Créer des meshes |
| Pouvoirs/assauts | Commandes, effets, vagues | Dépendre des animations |
| Renderer/animation | Afficher un état interpolé | Modifier l’autorité logique |
| Input/UI | Commandes et présentation | Créditer des récompenses |
| Storage/network | Sauvegarde, transport, synchronisation | Contourner les règles métier |
| Data/i18n | Catalogues versionnés | Contenir des secrets |

Le prototype réel utilise `web/js/world.js`, `renderer.js`, `main.js`; le découpage en sous-modules doit être progressif, sans restructuration massive non demandée. Utiliser des interfaces stables. Simulation à pas fixe 30 Hz (cible actuelle), indépendante du rafraîchissement. Horloge de rendu via requestAnimationFrame; borner le rattrapage après suspension. Aucun temps système ni Math.random dans la simulation déterministe sans injection contrôlée.

## PROPOSITION — Contrats
Commandes datées en ticks, identifiant de cible, identifiant d’action, paramètres validés. Événements de domaine immuables avec ordre déterminé. Snapshots sérialisables sans fonctions ni références au renderer; version du schéma et des règles, état RNG, file de commandes et état social. Replays à graine et journal identiques; vérifier les divergences entre navigateurs avant toute homologation.

Dépendances épinglées, verrou npm à conserver dès qu’il peut être généré et testé. Ressources et bibliothèques nécessaires au jeu hors ligne servies localement en production; le fallback CDN du prototype ne satisfait pas encore cet objectif. Ne pas télécharger de code exécutable à la volée dans l’application distribuée. Les secrets, outils, archives et tests sont hors racine publique.
