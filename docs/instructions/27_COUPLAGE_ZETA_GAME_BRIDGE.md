> **Historique R3 (ZETA 0.8.0).** La référence actuelle est [ZETA 1.0.0 / W1](29_ZETA_1_0_WORKSPACE.md). Les faits d’API/version ci-dessous décrivent uniquement l’ancienne archive ; les invariants de séparation restent valables.

# Couplage ZETA — Game Bridge v1
Révision R3 — 1er décembre 2026. CIBLE approuvée : après le lot graphique humains/mammouths, intégrer l'archive ZETA fournie. Pas d'intégration exécutable dans R3.

## Référence vérifiée
Archive `ZETA-Evolution-Framework-0.8.0-coupling(1).zip` ; SHA-256 `045e6a2d6b78be947768003c27bfa2da37574548b33cb9fb4f5d8644277a4dc6`. Sources : `package.json`, `docs/GAME-BRIDGE.md`, `docs/evolution/INTEGRATION-0.8.0.md`, `src/game-bridge.js`, `src/game-worker.js`. Moteur effectif 0.7.0, protocole public v1, préparation EVOLUTION 0.8.0. Node 22.16.0 : `npm test` 83/83, `npm run test:hydros` 6/6, `npm run game:demo` succès (événement expiré au tick 12). Ni test de couplage ARKHÉ ni certification Lean réalisés.

## Autorité et identité
- ARKHÉ possède caméra, rendu, commandes, ergonomie, permissions, assauts et présentation. ZETA possède l'identité, les décisions, la mémoire et l'horloge de la population migrée, ainsi que sa cellule discrète; HYDROS demeure autorité physique pour son domaine. Ne jamais faire avancer les mêmes agents dans deux moteurs autonomes concurrents.
- Associer `(worldId, agentId)` à une entité de rendu, avec identifiant de session distinct pour les branches exposées simultanément. Les positions graphiques continues interpolent les cellules ZETA; leur autorité physique, collisions et obstacles nécessitent un contrat ultérieur. Ne pas inventer d'API de déplacement continu.
- Les GLB, sprites et LOD ne modifient jamais l'état ZETA. Un agent hors champ reste simulé. Distinguer une population de laboratoire séparée d'une population réellement migrée.

## API effective
Utiliser `ZetaGameBridge` / `createGameProtocol()` et le Worker public `src/game-worker.js`; servir le dossier `src/` complet ou installer le paquet local privé. Protocole JSON {id,apiVersion:1,command,args} et réponse {id,apiVersion:1,ok,value} ou erreur. `init`, `restore`, `capabilities`, `observe`, `step`, `emitInfluence`, `cancelInfluence`, `event`, `checkpoint`, `enableDiscovery`, `enableEntropy`.
- Lire `capabilities()` à l'initialisation. `psiEvolution:false` et seul canal `action-suggestion`. Ce canal module un score, ne force pas une action et ne reproduit pas poule, démarche main-pied ou retournement. Ne pas présenter ces pouvoirs comme supportés par ZETA; préserver les trois pouvoirs ARKHÉ et différer la migration de leur domaine tant que le contrat adapté n'existe pas.
- Intensité signée [-1,1], durée 1–1000 ticks, une influence active par agent, identifiant d'événement unique et stable sur retry. Maximum 10 000 événements par monde, 256 ticks par step. Annuler avant remplacement; ne pas effacer arbitrairement le registre. Gérer refus, expiration, décès et annulation.
- `observe()` renvoie une copie avec worldId, tick, grille, agents vivants (id, cellule, âge, action, parent), résumé et influences actives. Pas d'exposition directe d'état mutable. `checkpoint()`/`restore()` permettent la reprise avec registre; sauvegarde non signée, donc non fiable pour homologation serveur.
- Sérialiser les messages de simulation; identifiant de requête = corrélation, eventId = idempotence. Opérations de confiance réservées à l'hôte; origin déclaratif ne vaut pas authentification. Un tick ZETA ne vaut pas une seconde. Choisir la cadence par mesures et barrières de synchronisation.

## Plan après validation graphique
1. Épingler l'archive et reproduire les tests dans un laboratoire isolé; ne pas remplacer le moteur ARKHÉ existant.
2. Créer adaptateur versionné et Worker; afficher une population ZETA de démonstration distincte. Vérifier identité, projection grille/monde, cycle de vie, erreurs, capacités, replay et restauration. Aucun effet de gameplay sur la population existante.
3. Concevoir la migration d'autorité, notamment ressources, décisions et temps, avec tests d'absence de double comptage. Le contrôle mental imposé nécessite un arbitrage/port explicite ; Ψ futur est une pression adaptative, pas une garantie de soumission.
4. Brancher ENTROPY en observation neutre, selon ce que la projection publique expose réellement. Ne pas inventer de champs. Conserver les relations sociales existantes jusqu'à migration validée.
5. HYDROS : tests existants réussis, mais pas de fluides continus intégrés dans ARKHÉ; définir et vérifier le couplage physique séparément. Ne pas assimiler shader d'eau et solveur.
6. Valider sauvegarde conjointe (checkpoint + mapping + état gameplay), récupération, sécurité, temps CPU/GPU, mémoire et non-régression des trois pouvoirs. Garder un retour au moteur 0.0.5/0.0.6.

## Points non résolus
Canal Ψ non implémenté; comportements imposés non représentés par action-suggestion; conversion spatiale continue et temps à définir; migrations de sauvegarde et backend de simulation non livrés. Les tests autonomes ne prouvent ni sécurité réseau, ni intégration, ni certification formelle.
