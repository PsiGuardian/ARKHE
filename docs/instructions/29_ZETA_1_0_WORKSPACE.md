# W1 — Référence ZETA 1.0.0 et espace de travail

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.


Ce complément actualise les faits de version du document 27 (historique 0.8.0) et du document 21. Les invariants précédents restent en vigueur. Aucune intégration exécutable ARKHÉ/ZETA n'a été effectuée.

## API actuelle
ZETA 1.0.0 conserve les règles 0.9.0. Référence normative locale : `../../../ZETA/docs/INTEGRATION-1.0.md` et exports du package. SDK `ZetaClient`, `createSessionProtocol`, `workerTransport`, `src/session-worker.js`, `adapters/visual-host.js` ; transport JSONL et canal Ψ public disponibles. Ψ n'accepte pas d'action imposée : ne pas confondre pression adaptative et pouvoirs actuels d'ARKHÉ. Lire les capacités du moteur avant utilisation.

- ZETA possède l'identité, les décisions, le cycle de vie, les savoirs et les cellules des agents ; HYDROS possède les calculs MATTER et stocks physiques ; ARKHÉ possède la présentation, commandes, permissions et horloge graphique. Aucune double autorité sur les agents.
- `exportSave`/`replaySave` gèrent un journal et un checkpoint ; conserver la version exacte du moteur. Rejeu déterministe dans le runtime testé, pas homologation ni preuve cryptographique. Ne pas réémettre aveuglément une mutation après perte du transport.
- `setFluidField` reçoit des champs en SI ; ne constitue pas un solveur de Navier–Stokes. La projection spatiale continue et la migration d'agents ARKHÉ restent à concevoir. L'API ne permet pas l'import arbitraire des habitants existants.
- Phase suivante après validation graphique : laboratoire isolé, mapping des identités, Worker, projection visuelle, tests du cycle de vie et sauvegarde ; seulement ensuite décider du contrat des pouvoirs et de la migration d'autorité.

## État W1
53 tests ARKHÉ (atelier compris), 120 tests ZETA, 6 tests HYDROS passent ; démo ZETA integration réussie (`verified:true`). Ces résultats ne prouvent pas le couplage au jeu. Les trois bases anatomiques, le master humain A1 et le mammouth Mint sont disponibles hors de web/ ; aucun modèle actif remplacé. L'accès aux masters depuis l'atelier utilise le sélecteur de fichiers local. Voir README à la racine et Art/ASSETS_LICENSES.md.
