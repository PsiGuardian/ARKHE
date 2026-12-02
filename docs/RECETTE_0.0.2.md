# Rapport de recette 0.0.2 — 30 novembre 2026

Base : archive ARKHE-0.0.1 et ARKHE_Instructions_R1. Aucun dépôt Git fourni. Copie indépendante. Référentiel R1 inchangé dans ses invariants. Choix de lot G1/G2 partiel, numéro 0.0.2, dimensions et relief du modèle, profil de densité, caméra et marge d'obstacle : décisions de prototype révisables, pas d'arbitrage artistique final.

| Contrôle | Statut | Preuve / limite |
|---|---|---|
| SIM-01/02, AI-01, PWR-01/02 | Réussi (unitaire) | Neuf tests d'origine conservés; déterminisme, autonomie, trois pouvoirs, réaction sociale, défaite. |
| Navigation | Réussi (unitaire) | Contournement et assaut hors du cube sur 1500 ticks maximum. Pas de navmesh complète. |
| ART-02 | Partiel | GLB 2.0 : structure, buffers, matériaux, normales, absence de référence externe; relu par trimesh. Chargement Three.js non exécuté. |
| Terrain | Réussi (unitaire) | Fonctions déterministes, altitude centrale, rivière sous les berges et relief. Shader non exécuté. |
| I18N-01 | Partiel | Clés FR/EN identiques, labels HTML couverts; bascule réelle non testée. |
| PHP | Réussi | `php -l`, GET health 200 (0.0.2), route inconnue 404, POST 405. Aucune authentification ni persistance. |
| UI-01/02, ART-01, PERF-01 | Bloqué | Chromium via Playwright: ERR_BLOCKED_BY_ADMINISTRATOR sur localhost; npm registry DNS inaccessible. Aucune capture réelle ni mesure FPS. |
| WAVE-01, SAVE-01, NET-01, SEC-01 | Non disponible | Systèmes futurs; seul assaut de démonstration. |
| BUILD-01 | Partiel | Archive complète et manifeste vérifiés; installation npm non exécutée, appareil réel non testé. |

## Modèle
ARK-001.glb : 730596 octets, 8628 triangles, 6 maillages/matériaux, origine au sol et axe avant +Z. Dimensions approximatives 5,51 × 5,41 × 5,68 m. Modèle original produit par géométrie paramétrique; pas une reproduction de l'image de référence. Ni texture tierce ni modèle commercial. Maillage temporaire à évaluer en jeu.

## Limites fonctionnelles
Les humains et le Gardien restent procéduraux. Démarche main-pied non certifiée visuellement. La simulation autonome initiale conserve ses besoins et réactions simplifiés; pas encore de faune, campements autonomes, chasse/pêche ni économie culturelle. Pas de cycle complet jour/nuit. Les profils graphiques n'ont pas fait l'objet de mesures. Aucun nouveau pouvoir ajouté avant recette graphique.

## Journal
`TESTS_0.0.2.log` : sortie réelle des tests Node, PHP et blocages. La trace historique `TESTS.log` reste celle de 0.0.1.
