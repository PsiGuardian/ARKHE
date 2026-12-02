# Processus de livraison et prévention des régressions

## IMPÉRATIF
Suivre `../../UPDATE_RULES.md`. Une livraison modifie uniquement le périmètre demandé et ses dépendances nécessaires. Les archives contiennent les fichiers finaux à leurs chemins réels; pas de script d’installation de patch. Des instructions de compilation et de synchronisation fonctionnelles restent autorisées.

### 1 — Référence
Identifier version, commit ou empreinte des sources reçues. Examiner modifications locales. Si base inconnue, ne pas inventer de compatibilité; fournir un lot indépendant ou signaler le blocage. Conserver une copie intacte.

### 2 — Développement
Décrire le lot, les fichiers et les critères. Préserver les comportements existants; tester avant et après quand possible. Actualiser le registre des décisions si un arbitrage a été validé. Les changements de schéma doivent être versionnés, testés sur DEV et accompagnés d’une stratégie de restauration.

### 3 — Recette
Contrôler tests logiques, intégration et UI pertinents; audit i18n, sécurité et performances selon le lot. Vérifier version cohérente, chemins, licences, absence de secrets et fichiers inutiles. Ne jamais supprimer des données ou réinitialiser un environnement de production sans autorisation.

### 4 — Publication
Inclure CHANGELOG pour les versions de code, instructions de déploiement, inventaire et SHA-256. Distinguer archive complète de remplacement et lot de fichiers. Le manifeste d’un lot ne remplace pas celui du projet entier. Les documents privés ne sont pas publiés dans web/ ni server/public/.

### 5 — Rapport
Livré / testé / non testé / reste à faire; raisons des limites, décisions non guidées, compatibilité et retour arrière. Ne pas annoncer une compilation, un upload, un test physique ou un déploiement non réalisé. Une livraison documentaire R1 ne change pas la version exécutable 0.0.1.
