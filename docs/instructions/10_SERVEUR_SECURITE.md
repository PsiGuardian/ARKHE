# Serveur, sauvegarde et sécurité

## IMPÉRATIF
PHP/MariaDB InnoDB pour les données serveur; IndexedDB local. Contrats API versionnés, HTTPS en production, authentification et autorisation par ressource côté serveur. DEV et PROD isolés (bases, secrets, domaines, logs et comptes). Ne pas exposer les modules internes, sauvegardes, migrations, configurations ou outils de supervision. La racine API est `server/public/`.

Requêtes préparées, validation des données et limites de taille, transactions atomiques pour progression/récompenses, contraintes uniques et clés idempotentes, isolation des comptes et tests de concurrence. CORS limité aux origines autorisées; protection CSRF adaptée au mécanisme de session, cookies sécurisés si utilisés, gestion des erreurs sans traces ou secrets. Rate limiting, journalisation privée et minimisation des données personnelles.

## CIBLE — Sauvegarde fiable
Snapshot versionné avec état du RNG, tick, agents, monde, pouvoirs actifs, ressources, progression et état de vague. Sauvegarde atomique et récupération après interruption, points de contrôle entre vagues. Une simple graine et un tick ne suffisent pas à reprendre si l’état RNG est perdu. La sauvegarde 0.0.1 est une structure partielle sans restauration persistante.

Séparer local, en attente, confirmé, conflit et erreur. Retry borné avec backoff et idempotence; ne pas créditer une récompense serveur avant confirmation. En cas de divergence irréconciliable, proposer un choix explicite plutôt qu’écraser silencieusement. Ne jamais mélanger des comptes. Une restauration d’achat ultérieure ne doit pas redonner un avantage consommé.

## CIBLE — Classements et monitoring
Un résultat local n’est pas homologué. Pour le classement, définir autorité serveur ou replay vérifié, version des règles et protection contre falsification; la vérification d’un journal ne prouve pas à elle seule une intervention humaine. Monitoring privé : erreurs, latence, charge, stockage, files d’attente et ressources par service. Ne pas publier de résultats sensibles ni d’identifiants. Le prototype n’a qu’une route health, pas de sécurité serveur opérationnelle complète.
