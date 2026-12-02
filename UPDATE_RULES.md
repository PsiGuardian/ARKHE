# Règles impératives de modification et de livraison
Référentiel R1 — remplace le fichier de règles initial 0.0.1 en conservant ses obligations.

## Avant modification
- Vérifier la version réelle (`web/VERSION`, `package.json`, API, `CHANGELOG.md`), les sources reçues et les changements Git; ne jamais écraser des modifications étrangères au lot, ni repartir d’une ancienne version sans autorisation.
- Lire `AGENTS.md` et les instructions spécialisées; identifier dépendances, risques, critères d’acceptation et périmètre. Sauvegarder la référence avant modification; ne pas réinitialiser ou nettoyer les données sans demande explicite.

## Pendant modification
- Conserver une seule source web; exclure archives, dépendances de développement, anciens APK, secrets et stockage privé de la racine publique.
- Séparer simulation, rendu, données et UI; aucun texte traduisible en dur; auditer toutes les langues prises en charge (FR/EN à ce stade).
- Ne pas modifier une fonctionnalité indépendante du lot. Ne pas supprimer un contrôle ou une validation pour faire passer un test.
- Séparer DEV/PROD; requêtes préparées, transactions, idempotence, isolation des comptes et droits côté serveur lors de leur mise en œuvre.
- Ne jamais présenter une partie locale comme homologuée; séparer états confirmés et en attente.

## Validation et livraison
- Tester les règles métier, les interactions souris/tactile, le portrait et le paysage, les performances et la reprise selon la nature du lot. Signaler chaque test non exécuté et son motif.
- Pour une livraison de code, incrémenter de manière cohérente VERSION, package.json, API et CHANGELOG; maintenir versions natives si elles existent. Ne pas incrémenter le jeu pour un simple ajout documentaire indépendant; mettre à jour le référentiel documentaire.
- Publier un manifeste SHA-256 de la livraison, sans auto-référence. Régénérer le manifeste global lors de la constitution d’une archive complète du projet.
- Livrer des fichiers finaux aux chemins correspondants, sans scripts de patch; les scripts fonctionnels de build, préparation de dépendances, tests et synchronisation sont autorisés.
- Documenter installation, migrations, compatibilité, retour arrière, tests et risques. N’inclure ni secrets ni données de joueurs.
- Appliquer `docs/instructions/11_TESTS_ACCEPTATION.md` et `12_LIVRAISON.md` avant de déclarer une livraison prête.
