# CIVILIS — Autorités, contrats et interdiction de duplication
R1 · 2 décembre 2026 · règle de développement ARKHÉ. Complément de [AGENTS.md](../AGENTS.md) et [UPDATE_RULES.md](../UPDATE_RULES.md).
Références : [architecture du Workspace](https://github.com/PsiGuardian/COUPLING/blob/56a2a6db4f9fbfdb773b35c734837d34dfa7d198/workspace/docs/governance/02_ARCHITECTURE.md), [découplage HYDROS](https://github.com/PsiGuardian/COUPLING/blob/56a2a6db4f9fbfdb773b35c734837d34dfa7d198/workspace/docs/governance/03_DECOUPLAGE_HYDROS.md), [VITA AETERNA](https://github.com/PsiGuardian/COUPLING/blob/56a2a6db4f9fbfdb773b35c734837d34dfa7d198/workspace/docs/governance/14_VITA_AETERNA.md).

## 1. Règle impérative

ARKHÉ ne doit jamais recréer une fonction métier dont l'autorité appartient à HYDROS, MORPHOS ou ZETA. Cette interdiction couvre la duplication de code, l'implémentation simplifiée, les états parallèles, les recettes artificielles, les valeurs inventées et les fallbacks silencieux. Ne pas déplacer une fonction native dans un fichier de jeu sous prétexte d'optimisation ou d'urgence.

Les frameworks restent indépendants, exécutables et testables séparément. Leurs propres feuilles de route et versions ne sont pas remplacées par les jalons ARKHÉ. Les développeurs natifs choisissent et versionnent leurs API. COUPLING est la frontière de composition ; le jeu consomme les ports et projections publics, jamais les états internes mutables. Les autorités effectives des profils existants ne sont pas transférées sans contrat et recette de migration.

| Composant | Responsable | Autorité |
|---|---|---|
| [HYDROS](https://github.com/PsiGuardian/HYDROS) | Développeur 1 | Physique, contraintes, stocks, matière, énergie, transport, contacts, transformations, stabilité, dégradation et réparation |
| [MORPHOS](https://github.com/PsiGuardian/MORPHOS) | Développeur 2 | Géométrie, anatomies, profils visuels, poses, attaches, assemblages représentés et représentation tissulaire |
| [ZETA](https://github.com/PsiGuardian/ZETA) | Développeur 3 | Identités, états et intentions des agents, apprentissage, mémoire, transmission, démographie, cognition et sociétés |
| [COUPLING](https://github.com/PsiGuardian/COUPLING) | Développeur 3 | Ports publics, adaptateurs, admission inter-moteurs, sessions, événements, reçus, projections, synchronisation et reprise |
| [ARKHÉ](https://github.com/PsiGuardian/ARKHE) | Développement du jeu | Interaction joueur, interface, caméra, animation graphique, ergonomie, présentation, conditions de partie et expression des interventions Ψ via contrats existants |

Les règles des ondes fictives, budget et possession déjà exécutées dans COUPLING conservent leur autorité ; ARKHÉ ne les réimplémente pas. Les travaux AETAS restent au développeur 3, avec la collaboration HYDROS/MORPHOS et l'observatoire physiologique ARKHE#1 coordonné avec son propriétaire. Les 226 obligations historiques et les dix exigences VITA restent applicables.

## 2. Matrice fonctionnelle

La colonne « ARKHÉ » est le périmètre client, pas un droit de réaliser un solveur ou une décision de remplacement. Les autres colonnes décrivent les capacités à contractualiser, non des API présumées existantes.

| Fonction | HYDROS | MORPHOS | ZETA | COUPLING | ARKHÉ |
|---|---|---|---|---|---|
| IDENTITAS | Contraintes/états physiques exposés | Profils morphologiques, sexe, géométrie, poses et variations | Sexe natif, ID, filiation, âge et état confirmé | DTO anatomique et identitaire | Instanciation 3D, sélection et affichage |
| MANUS | Portée, contact, charge, masse, transfert et propriété | Attaches mains, volume, pose, représentation tenue | Intention, capacité corporelle, possession autorisée | Admission et reçu de manipulation | Visée, geste demandé, commandes et rendu |
| TERRA | Excavation, volume, registre de sol, dépôt conservatif | Représentation du relief et de la matière | Intention, coût et apprentissage observé | Transaction et projection des modifications | Outil de ciblage, prévisualisation et rendu |
| AQUA | Volume, écoulement, transfert, récipients et pertes | Géométrie/contours du récipient, rendu | Intentions, besoins et pratiques | Port de collecte/versement et reçu | Interface de collecte, quantité demandée et effets visuels |
| MIXTURA | Mélanges, fractions, conservation, propriétés et transitions | Forme et apparence de la matière transformée | Expérience et interprétation | Contrat d'entrée, résultat et provenance | Geste, visualisation de la transformation |
| STRUCTURA / HABITAT | Contacts, contraintes, stabilité, rupture, entretien, isolation | Géométrie des pièces, attaches, surfaces et rendu | Intentions de construction, usages, savoirs | Transaction d'assemblage et projection | Placement proposé, aperçu, interaction et observation |
| INSTRUMENTUM / TEXTILIS | Coupe, déformation, assemblage, frottement, coût et matière | Formes d'outils, fibres, vêtements et équipement | Utilisation, découverte de fonctions et apprentissage | Reçus et contrats d'utilisation | Manipulation et représentation des objets confirmés |
| IGNIS | Chaleur, énergie et transformations thermiques | Représentation des foyers et matières | Perception, intention, apprentissage | Événements thermiques et résultats | Interaction, éclairage et effets |
| MAGISTER | Résultats matériels des démonstrations et essais | Gestes et formes observables | Observation accessible, hypothèses, imitation, amélioration, mémoire et transmission | Événements, visibilité et provenance | Mode démonstration, chroniques, commandes |
| AGRICULTURA / OECONOMIA | Sol, eau, ressources, énergie et inventaires physiques | Formes végétales/animales et artefacts | Agents, croissance/démographie, besoins, travail et choix | Synchronisation physique-vivant | Observation des cultures, outils de jeu et tableaux |
| COMMERCIA / SOCIETAS / URBANIA | Échanges et stocks conservatifs, contraintes physiques | Habitats et artefacts représentés | Relations, groupes, échanges, institutions et décisions | Contrats sociaux et physiques | Interface, carte et historique |
| CULTURA / INSTITUTIO / DIPLOMATIA | Conséquences physiques validées | Représentation des signes et artefacts | Savoirs, normes, autorité, culture et relations | Événements publics et projections | Interface de jeu et chroniques |
| CONSCIENTIA / OCCULTATIO / CONFLICTUS | Résultats physiques des actions admises | Représentations confirmées | Hypothèses, convictions, décisions et conflits autonomes | Liaison Ψ, admission et provenance | Commandes d'influence fictive et observation non omnisciente |
| DEFENSIO / FATALITAS | Intégrité matérielle si contrat disponible | État visuel de l'Arche et structures | Actions autonomes des civilisations | Résultats, état confirmé, conditions contractuelles | Présentation de la défense et fin de partie |
| MEMORIA / AETERNUM | Checkpoint physique | Données géométriques versionnées si nécessaires | Checkpoint natif, identités et histoire | Sauvegarde/rejeu coordonnés | Bibliothèque, métadonnées et export client |
| FLUIDITAS / TACTILIS / AESTHETICA | Aucun solveur ajouté pour le rendu | Poses/profils publics | Aucun tick ajouté pour le rendu | Projection native | Framerate, interpolation, cache DOM, caméra, commandes et art |

Les domaines tardifs — électricité, optique, électronique, industrie, exploration — nécessitent une extension des capacités natives avant la présentation en jeu. Les questions de propriété cognitive et physique doivent rester explicites ; aucun registre parallèle. Pour la position native actuelle, préserver le port de navigation HYDROS et l'autorité de session ZETA/COUPLING existants jusqu'à une évolution contractualisée.

## 3. Cas de référence : terre, pierres, eau et maçonnerie

1. ARKHÉ sélectionne l'individu, la zone visée et les paramètres de l'action. Un aperçu visuel local est permis, clairement non confirmé.
2. COUPLING vérifie session, possession/intentions autorisées, versions et port disponible. L'absence de capacité désactive l'action ou produit un refus explicite.
3. ZETA fournit l'identité, les intentions et les capacités natives nécessaires. Aucun état mental ou acte autonome n'est inventé par le client.
4. HYDROS résout la collecte, la masse, le mélange, l'assemblage, l'humidité, les contraintes et la stabilité selon les capacités réellement supportées. Une opération échouée ne crée pas de matière. Ne pas prétendre que le moteur sait déjà réaliser toutes ces opérations.
5. COUPLING publie les reçus, projections et événements confirmés, avec corrélation des opérations et erreurs. Un timeout n'est pas un refus confirmé.
6. MORPHOS représente les formes et poses compatibles avec les résultats reçus. Une forme dessinée n'est pas une preuve de stabilité ni une nouvelle réserve de matière.
7. ARKHÉ affiche le résultat confirmé, la raison d'un refus ou l'état incertain. Aucun résultat n'est validé par le seul clic ni par l'animation.
8. ZETA peut apprendre de l'expérience ou des témoignages disponibles. Un témoin peut ignorer, mal comprendre, essayer, réussir, échouer ou améliorer la pratique. ARKHÉ ne débloque pas de connaissance.
9. La sauvegarde coordonnée préserve les états, événements et provenance requis ; la reprise reproduit les résultats dans les limites documentées.

Cette séquence est un contrat conceptuel à préciser avec les trois développeurs ; elle ne remplace pas l'ordre d'exécution natif existant.

## 4. Portes de livraison obligatoires

Avant chaque lot ARKHÉ :
- Auditer les exports, versions, contrats et tests réellement disponibles. Identifier le propriétaire de chaque donnée, calcul et mutation.
- Vérifier les dépendances avant de coder. Si un port manque, ouvrir ou actualiser un ticket auprès du propriétaire ; fournir une interface désactivée ou un prototype isolé clairement signalé, jamais un substitut natif dans le runtime.
- Décrire le contrat requis : capacités, identités, unités, repère spatial, entrées/sorties, admissibilité, refus, causalité/provenance, atomicité/reprise, version de sauvegarde et projections. Les signatures effectives sont décidées après audit, pas imposées par la timeline du jeu.
- Exiger les tests du moteur propriétaire et l'intégration avec les véritables ports. Les doubles de test restent dans les tests/laboratoires et ne sont pas présentés comme une capacité native.

Avant publication du runtime :
- Auditer imports statiques/dynamiques, duplications de formules, accès aux états internes, stock/agent unique, absence de fallback silencieux et de seconde simulation.
- Tester conservation ou invariants selon le domaine, refus sans mutation non autorisée, identités stables, session/tick, ordonnancement, restauration/rejeu, confidentialité de la vue subjective.
- Tester la boucle d'interaction réellement disponible en FR/EN, souris/tactile, paysage/portrait. La recette DOM seule ne prouve ni WebGL ni jouabilité sur appareil.
- Maintenir les contrats, versions et manifeste des fichiers runtime ; COUPLING fixe les commits compatibles. Ne pas mettre à jour les frameworks arbitrairement.
- Publier sur main, sans force-push, après contrôle de la tête et sans écraser les travaux étrangers. Mettre à jour le registre et lier les preuves : commit, tests, recette, limitations et tickets de dépendance.

## 5. Non-régression et périmètre

Aucun assaut manuel, aucune vague forcée, aucun dégât direct de l'Arche, aucune commande de reproduction. Ondes fictives exclusivement ; aucune capacité de manipulation réelle n'est postulée. L'observation n'est ni une mutation ni un accès omniscient. Les 120 références et 15 combinaisons historiques demeurent au registre, sans promotion arbitraire de disponibilité. Respecter l'autonomie du vivant, la recherche physique de ressources et VITA AETERNA (âge chronologique sans échéance intrinsèque, réparations financées, longévité indéfinie conditionnelle non démontrée).

La rupture de compatibilité des anciennes sauvegardes pendant le développement a été autorisée ; toute nouvelle rupture doit être documentée. Ne pas effacer silencieusement les nouveaux mondes. Le rendu humain actif reste exclusivement 3D. Les calculs de caméra, de projection visuelle, d'interpolation, de prévisualisation non autoritaire et de présentation sont légitimes dans ARKHÉ tant qu'ils ne modifient pas les lois, les états ni les résultats des moteurs.

Un lot n'est pas « jouable validé » tant que son scénario n'a pas été exécuté avec le vrai moteur et les contrôles du jeu. Documenter les résultats négatifs et les limites, sans les confondre avec des fonctionnalités achevées.
