# ARKHÉ — End is Fatality
# INFINITAS · Cahier des charges fonctionnel, scientifique et technique R1
**2 décembre 2026 — Référentiel de conception complémentaire de CIVILIS.**

> Une forme devient un geste. Un geste devient une pratique. Une pratique devient une tradition. Une civilisation finit par chercher l'origine des anomalies.

[Registre des 110 exigences, propriétaires, statuts et raccordements](INFINITAS-REGISTRE.md) · [CIVILIS](CIVILIS.md) · [Autorités](CIVILIS-ARCHITECTURE.md) · [Registre CIVILIS](CIVILIS-REGISTRE.md).

## 1. Objet et ambition
Créer un simulateur de civilisation et d'émergence ouverte, ludique dès les premières minutes et intéressant à observer à long terme. Le Veilleur observe, influence, expérimente, s'incarne, démontre, se divertit et protège le secret de l'Arche. Les habitants n'exécutent pas un catalogue fini de comportements : ils perçoivent, élaborent des hypothèses, composent des gestes, expérimentent dans un monde physique, apprennent, évaluent et transmettent. Une même perception peut inspirer une configuration anatomique, un artefact, un signe, un rythme ou une règle de jeu. Aucun succès commercial, infinité mathématique des configurations ou éternité biologique n'est garanti. Les capacités sont extensibles, les ressources de calcul finies et les résultats conditionnés par les modèles.

Le programme conserve les 80 objectifs LUDUS, MIMESIS, CHOREIA, ARTIFEX, AESTHESIS, CULTURA, EVOLUTIO et AETERNUM ; ajoute PHONOS (10), AGON (10), UNIVERSALIS (10). Ces 110 exigences complètent CIVILIS : elles ne remplacent ni les jalons 0.0.48–1.0.0 ni les 226 obligations historiques et 10 exigences VITA. Les identifiants sont locaux à INFINITAS, distincts des tickets et identifiants homonymes natifs. Aucune version native imposée. Les propositions d'ordonnancement, de schéma et de seuils ci-dessous sont des choix de conception à contractualiser, pas des API ou preuves déjà acquises.

## 2. Situation de référence vérifiée
| Dépôt | Tête inspectée | Version déclarée main | Composition distribuée |
|---|---|---|---|
| ARKHÉ | [0bdf0b2](https://github.com/PsiGuardian/ARKHE/commit/0bdf0b24dffc59703f637b4fd8089a6ec040122b) | 0.0.48 (PERTURBATIO candidat non monté) | 0.0.48 / 89184f9 |
| HYDROS | [4619145](https://github.com/PsiGuardian/HYDROS/commit/4619145e9cb91d3ae41947413260840831761d4b) | 1.5.0 candidat | 1.0.14 / 0ced163 |
| MORPHOS | [57a6c13](https://github.com/PsiGuardian/MORPHOS/commit/57a6c138b491492a1db35f54221b68d6c6fe59e9) | 1.2.0-alpha.15 | 1.1.7 / 8eca4f9 |
| ZETA | [d73b033](https://github.com/PsiGuardian/ZETA/commit/d73b0330657cd2597428d74bac86caae8b1d8a44) | 1.28.0 candidat | 1.22.0 / b2aa679 |
| COUPLING | [a7cbd37](https://github.com/PsiGuardian/COUPLING/commit/a7cbd37caf32c59e8f1dec054abbbecb27d22d3c) | 0.6.0 + candidats | 0.6.0 (composition de référence) |

Sources : C1/C2 du registre. HYDROS ORGANOGENESIS G ajoute une recette de 64 échantillons, 8 s physiques, qualification CI annoncée en attente ; ce n'est pas une durée de vie démontrée. MORPHOS RADIATIO fournit un recensement en lecture seule sous lignée et associations attestées ; pas d'émergence de nouvelle espèce prouvée. ZETA RECIPROCITAS A étend l'archive et le diagnostic d'associations d'apports : consentement et exécution restent attestés par hôte, pas de preuve générale d'assistance causale. Le document RECIPROCITAS rapporte 295/295 pour la CI de COOPERATIO A, pas pour tout le head. CULTURA VITALIS B emploie trois générations synthétiques, pas trois générations natives effectivement nées et autonomes. INVENTIO 1.26.0 a une CI documentée 204/204 et une recette FABER (excavation, hypothèse de destination, essais mesurés) ; objectifs et contexte sont pilotés. SAPIENTIA rapporte 219/219 et une recette de mélange de 50 g en 13 ticks et quatre transactions, distincte de l'assemblage de trois corps. Les trois populations de 40 terminent à 16, 3 et 21 en 200 ticks. Aucun de ces résultats ne prouve une partie INFINITAS complète. Les 19 primitives partielles du catalogue historique de 120 ondes, les 15 combinaisons historiques, la possession et les projections ne sont pas 120 pouvoirs qualifiés.

Audit statique des têtes, package.json, pins, contrats et rapports sélectionnés. Aucun test réexécuté ni CI récente vérifiée individuellement. Les statuts N signifient absence de preuve suffisante dans cet audit, pas certitude d'absence de fonction. La composition n'est pas mise à jour par ce document.

## 3. Principes non négociables
1. Monde autonome : aucune action, survie, reproduction, découverte ou adoption positive forcée.
2. Pas de recette fermée, de comportement codé par objet nommé, d'arbre technologique imposé ou d'époque déclenchée par l'âge du monde. Les capacités physiques et leurs paramètres sont ouverts à l'extension ; les hypothèses restent finies à chaque cycle.
3. Perception locale et incertaine : formes/sons/gestes réellement accessibles à l'individu, pas d'accès à la vérité du moteur ou à la mémoire privée des pairs.
4. Distinction stricte hypothèse, aperçu, intention, admissibilité, action exécutée, reçu, observation du résultat, apprentissage. Aucune réussite déduite d'un clic.
5. Les lois natives déterminent les possibilités. Toute matière, dépense et transformation est portée par l'autorité physique. Une pose dessinée n'est pas une action physique.
6. Apprentissage par expériences personnelles et observations, jamais transfert automatique de savoir. Consentement individuel pour l'activité sociale ; refus, absence, silence, retrait et échec distincts.
7. Le goût, l'humour, la culture et les règles de jeu sont des modèles fictifs révisables, pas une valeur universelle ni une affirmation psychologique réelle. Pas de rôles sociaux déterminés par le sexe.
8. VITA AETERNA : pas de durée de vie maximale intrinsèque pour les nouveaux profils ; longévité indéfinie conditionnelle non certifiée. Réparation financée, aucune invulnérabilité, aucun stock arbitraire, distinction âge chronologique/état tissulaire.
9. L'Arche agit par des mécanismes fictifs autorisés. Aucun assaut manuel, vague forcée, dommage direct, reproduction commandée, savoir révélé par code. PERTURBATIO est distinct des ondes cognitives historiques : aucun passage de points E à des microjoules sans contrat natif explicite.
10. Trois frameworks autonomes, COUPLING orchestrateur, ARKHÉ client. Les humains demeurent en 3D à toutes distances. Ne pas réintroduire de sprites humains lointains ; conserver ressources historiques autorisées et direction artistique.

## 4. Expérience utilisateur
Sept manières de jouer, non des classes verrouillées : Veilleur (observation, temps, favoris), Incarné (corps, interaction), Précurseur (démonstration), Farceur (comportements fictifs et surprise), Expérimentateur (hypothèses matérielles et gestuelles), Architecte de l'Histoire (influence et observation des sociétés), Survivant (risque d'être découvert).

Boucle courte : observer → viser → demander une intervention → constater un résultat confirmé → observer les réactions. Boucle créative : incarnation → choisir cible réelle → prévisualiser → soumettre mouvement ou manipulation → résultat natif → mémoriser si perceptible. Boucle longue : quitter incarnation → suivre les habitants → accélérer le temps → observer imitation, invention, transmission ou abandon → réorienter ou s'abstenir. Boucle stratégique : plus le monde acquiert des connaissances, plus il peut enquêter sur des anomalies ; le Veilleur doit survivre sans imposer un assaut.

Interface cible : HUD débutant contextuel et laboratoire avancé, sélection spatiale, vision optique et troisième personne, bibliothèque de séquences et objets confirmés, compositeur gestuel, carnet d'expériences, carte du monde, favoris, filiations et chroniques. Différencier explicitement aperçu et confirmé, capacité indisponible, commande refusée, délai incertain. Modes de jeu libre et observation ; conditions de partie dérivent de règles documentées, pas d'événements scénarisés garantis.

## 5. Vocabulaire ouvert et modèle fonctionnel
### Perception
Une observation n'est ni l'objet complet ni sa signification. Décrire des fragments visibles, orientation, proportions, connexions, courbure, symétrie, mouvement, rythmes et sons ; contexte de perception, repère, résolution, incertitude et occlusion. ZETA compare des traits mémorisés ; MORPHOS fournit des descriptions géométriques accessibles par le capteur ; HYDROS fournit le réel physique, jamais un substitut dans le client. Pour l'attention Ψ, une suggestion de focalisation est une intervention distincte de l'injection d'une connaissance. L'individu peut ignorer la suggestion.

### Assimilation transversale
Un graphe relationnel perçu peut inspirer un autre domaine sans identité sémantique imposée. Exemples de validation : branche → posture/assemblage ramifié/signe ; oiseau → gestuelle ; toile → structure de liens ; rivière → parcours/rythme ; spirale → tracé ; écho → motif sonore. Ce sont des cas de test, interdits comme tables de correspondance déclenchant automatiquement un résultat. Le moteur de recherche doit proposer correspondances partielles, changement d'échelle et de repère, variation et composition sous budget, confronter les résultats et conserver les contre-exemples. Il doit pouvoir fonctionner sur des formes inconnues au moment de la programmation.

### Mouvement et matière
Mouvements : tête, visage, bras, mains, torse, jambes, corps, contact, rythme et composition ; paramètres natifs plutôt que liste de danses. MORPHOS décrit corps/attaches/poses et transformations géométriques ; HYDROS admet et exécute les commandes physiques financées ; ZETA propose, compose et évalue ; COUPLING lie les épisodes. Les animations purement graphiques restent légitimes comme présentation et jamais comme preuve physique.
Matière : saisir, lâcher, porter, pousser, tirer, orienter, creuser, déposer, fragmenter, couper, percer, lier, empiler, compacter, mélanger, filtrer, verser, chauffer, sécher, refroidir, réparer, tisser, mesurer. Les effets résultent de lois et propriétés natives. Vocabulaire extensible, pas de mur ou outil qui apparaît à partir d'une recette. Domaines à ouvrir progressivement : habitat, outils/mécanismes, hydraulique, thermique, textiles, agriculture, transport, santé, énergie, industrie et sciences. Le catalogue détaillé CIVILIS reste référent.

### Aesthesis, culture et jeux
Un individu peut développer des préférences en fonction de ses expériences, de l'effort, du contexte et des réactions accessibles. Une préférence n'est pas une récompense globale de civilisation. Une pratique peut être acceptée, imitée imparfaitement, modifiée, contestée ou oubliée. Les groupes émergent de relations et pratiques, jamais d'un simple seuil de compteur. Une activité ludique peut acquérir un objectif, une règle, des participants et un résultat observable ; la règle elle-même évolue. Les joueurs peuvent participer en incarnation sans décider de la réussite des autres.
PHONOS étend ce principe aux motifs acoustiques : sons naturels et produits, gestes et objets sonores, rythme, variation, convention et signification apprise. L'audio d'ambiance non simulé est un rendu distinct ; les agents ne peuvent l'utiliser comme preuve acoustique native.

### Évolution, histoire, divergence
Les organismes adaptent comportements et éventuellement morphologies suivant les mécanismes propriétaires. Distinguer variante symbolique, essai natif, avantage mesuré, admission corporelle et transmission biologique. Ni RADIATIO ni HEREDITAS de MORPHOS ne prouvent une nouvelle espèce ou une hérédité génétique. Le vivant peut perdre des pratiques et disparaître. Les époques sont des classifications de capacités effectivement attestées, non des âges obligatoires. Chroniques causales, généalogies des individus, inventions et pratiques ; mondes ramifiés par sauvegardes distinctes, comparaison de trajectoires, export portable. Un partage public éventuel nécessite contrôles de taille, contenu et confidentialité.

## 6. Architecture et frontières
| Propriétaire | Domaine exclusif | Livrable attendu |
|---|---|---|
| HYDROS / D1 | Physique, contact, stocks, énergie, admission, exécution, équilibre, intégrité, transformations, propagation si modélisée | ports publics, observations/transactions SI, reçus, preuves et benchmarks |
| MORPHOS / D2 | Formes, profils, graphes géométriques, anatomie/attaches, poses, morphogenèse, représentations | DTO renderer-neutral, versions, contraintes et preuves de replay |
| ZETA / D3 | Attention, mémoire, analogies, intentions, choix, apprentissage, préférence, consentement, culture, lignée et sociétés | cognition privée, propositions et événements publics autorisés, tests multi-graines |
| COUPLING / D3 | Composition, capteurs de confiance, identités, unités, transport, barrières, provenance, admission inter-moteurs, sessions, sauvegarde commune | contrats négociés, adaptateurs, validation et projection, pins qualifiés |
| ARKHÉ | Gameplay, caméra, ciblage, interface, rendu, commandes, audio de présentation, feedback et règles de partie | client de ports natifs, recette réelle joueur, aucune copie métier |

La chaîne cible : monde natif → capteur local attesté → ZETA (hypothèse/intention) → descripteur MORPHOS → admission/exécution HYDROS → reçu et projection COUPLING → observation localement accessible → mémoire/apprentissage ZETA. Cet ordre conceptuel ne remplace pas l'ordre des barrières existantes. Pour chaque action, un seul propriétaire de la mutation, un seul état et une seule avance de temps. Pas de double monde physique ni de conversion silencieuse d'unités. Une projection n'est pas un inventaire.

### Contrats candidats à négocier (pas des signatures existantes)
| Contrat logique | Informations minimales | Autorité / orchestration |
|---|---|---|
| Observation perceptive | scope, tick, révision, observateur, sujet perceptible, capteur, repère, traits observés, intervalle temporel, incertitude, provenance | ZETA admet ; HYDROS/MORPHOS fournissent les mesures ; C filtre |
| Forme | identité/révision, graphe/relations, repère et unités, partie visible, paramètres, référence native | MORPHOS, C expose fragment |
| Séquence de mouvement | ID/version, corps/rig, repère, temps, poses/contraintes, contacts et demandes d'effort, limites | MORPHOS décrit, ZETA propose, HYDROS admet |
| Hypothèse/intention | agent, référence locale, but, alternative, preuve observée, statut, expiration | ZETA |
| Commande physique | transactionId, expectedRevision, acteur autorisé, action et arguments SI, capacité, identité du monde | HYDROS via C |
| Reçu | identité commande, révisions avant/après, statut natif, changements mesurés, coûts, refus ou incertitude | HYDROS, C corrèle |
| Épisode exécuté | action réellement effectuée, trajectoire/poses/résultats attestés, intervalle, reçu, visibilité | C depuis ports propriétaires, ZETA reçoit uniquement ce qui est perceptible |
| Préférence et pratique | sujet, contexte, observations personnelles, révision, provenance, statut, consentement | ZETA ; pas de score global imposé |
| Transmission | offre, source, destinataire, rencontre, acceptation/refus, version pratique, essai personnel ultérieur | ZETA ; C transporte sans injecter de savoir |
| Archive | scope, versions/pins, checkpoints opaques, barrière commune, références, hash, reprises, segmentation sans perte d'unicité | C coordonne, chaque moteur valide son état |
| Projection joueur | IDs stables, positions, apparences, capacités confirmées, événements autorisés, distinction null/zéro | C ; ARKHÉ affiche |

Ces schémas sont des exigences sémantiques ; réutiliser PERCEPTIO, REPRESENTATION, AUCTORITAS, MOTUS, TRANSACTIO, PERSISTENTIA, etc., avant de créer un nouveau codec. Chaque fournisseur vérifie erreurs, unités, domaine, version et invariants. Ne pas introduire de protocole parallèle si l'existant est extensible.

## 7. Paliers de démonstration et ordre de travail
Les cycles peuvent avancer en parallèle. Priorité P0 = jouabilité/qualification et socle, P1 = premières boucles vivantes, perceptives et gestuelles, P2 = extension créative, culturelle et stratégique. Les 110 tâches ne constituent pas une chaîne séquentielle. L'ordre recommandé doit rester indépendant des numéros de version natifs.

| Porte | Scénario | Conditions minimales |
|---|---|---|
| G0 LUDUS | 10 minutes de jeu libre | observation, pouvoirs existants rapides, sélection, incarnation, sortie, interface stable ; matériel réel et mesure |
| G1 VIVENS | Population qui peut apprendre à s'entretenir | ressource localisée, acquisition/consommation, circulation, réparation, mémoire, naissance/mort, replay ; cas de déclin documentés |
| G2 MIMESIS–CHOREIA | Danse de la branche | percevoir une forme arbitraire, proposer un geste, l'exécuter nativement, témoin local, variante, préférence, transmission possible et échecs |
| G3 MANUS–ARTIFEX | Naissance de la maçonnerie | prendre pierres, excaver terre, collecter eau, mélange, assemblage, stabilité et restauration ; aucun mur par recette |
| G4 MAGISTER–CULTURA | Une pratique traverse des générations | individus indépendants, observation, essai, adoption, abandon, amélioration, provenance après décès et naissances réelles |
| G5 PHONOS–AGON | Musique et jeu imprévus | source sonore ou geste réel, motif composé, règle locale, consentement, résultat mesuré, variante et participation |
| G6 CIVILIS–AETERNUM | Histoire divergente et menace | groupes réellement formés, apprentissage, archives divergentes, enquête autonome, conditions de survie de l'Arche |

G2 est une priorité de démonstration et peut commencer avec un corps supporté et un modèle physique réduit natif dûment déclaré ; elle n'attend pas l'endurance universelle d'un organisme articulé. G3 peut progresser en parallèle via les recettes natives FABER/FABRICATIO/CONSTRUCTIO, sans créer un monde concurrent. Ne pas promouvoir une démonstration contrôlée en comportement autonome non démontré. G0 peut utiliser les pouvoirs existants sans attendre G1–G6.

## 8. Recettes détaillées
### R-MIM : danse de la branche
Placer plusieurs formes non prédéfinies dans un environnement contrôlé. Capteur atteste les fragments visibles à un agent ; témoin masqué ne perçoit pas. Le joueur peut diriger son attention, sans donner la solution. ZETA propose une correspondance corporelle ; MORPHOS traduit les contraintes de rig ; HYDROS admet/exécute ou refuse. Enregistrer l'épisode effectivement exécuté. Un témoin réellement exposé peut tenter une variante ; comparer essai, effort, préférence et réaction. Une invitation peut être refusée. Sur plusieurs graines, enregistrer adoption, oubli, absence de découverte et dérivation ; suivre éventuellement les descendants nés après l'événement. Critère : la chaîne est ouverte et causalement traçable, pas un taux de réussite imposé. Contrôles : forme sans étiquette, nouvelle géométrie, inversion, occultation, articulation impossible, absence témoin, budget épuisé, reproduction interrompue, rejet social, restauration.

### R-ART : maçonnerie
Une incarnation autorisée saisit/dépose de vraies pierres, excave une quantité mesurable de terre, collecte un volume/masse d'eau dans un contenant admissible, mélange et empile. Mesurer les stocks et effets physiques, stabilité/rupture, rendu des objets confirmés. Un témoin peut expérimenter et réutiliser le principe, sans déverrouillage d'une technologie. Contrôles : portée, collision, quantité insuffisante, instabilité, déconnexion, replay, échec de transmission. Relier CIV-001 à CIV-014 sans déclarer ces critères déjà satisfaits.

### R-VIV : entretien vivant
Simuler plusieurs populations avec des ressources natives finies. Observer recherche, navigation, acquisition distincte d'ingestion, métabolisme, circulation, réparation, dépenses et effets, naissance/admission, mort/retrait, apprentissage et transmission postnatale. Tester une perturbation Ψ seulement si contrat distinct autorisé, sans dégâts directs ni âge imposé. Contrôles : refus, manque de réserve, déficit local, absence de ressource, extinction, migration anatomique, retour au nominal, replay. Publier taux et causes observées sur plusieurs graines, ne jamais modifier la démographie pour satisfaire un objectif.

### R-AGO : jeux émergents
Introduire des affordances de mouvement et d'objet, sans coder un sport particulier. Un agent observe une répétition et peut proposer une règle/objectif mesurable. Deux agents peuvent accepter ou refuser séparément, effectuer leurs gestes, comparer des mesures natives et réviser la règle. Le joueur peut participer par incarnation. Contrôles : absence d'accord, erreur de mesure, interruption, ex aequo, retrait, variante non reconnue. Une activité scriptée ne valide pas cette recette.

### R-PHO : naissance d'un motif sonore
Une source physique admise produit un motif accessible. L'agent observe des traits, tente une imitation avec des capacités existantes, compose une variante, réagit à la répétition et peut proposer un motif commun. Contrôles : hors portée, occlusion selon modèle, silence, rythme impossible, refus, signification contradictoire. L'audio décoratif ne valide pas le scénario.

### R-HIS : histoire et risque
Sauvegarder un monde, créer deux trajectoires sans partager d'état mutable, reproduire l'origine d'une pratique et ses variantes. Vérifier l'histoire attestée après disparition des acteurs et le secret des états privés. Les groupes peuvent enquêter sur les anomalies ou ne jamais en trouver l'origine ; aucune attaque n'est programmée comme résultat obligatoire. La fin de partie doit être une conséquence d'un état natif contractuel.

## 9. Exigences non fonctionnelles
- Performance : budgets explicites par agent et monde, recherche progressive, réutilisation et cache, LOD humains exclusivement 3D, interpolation visuelle sans autorité, sommeil/réveil physique uniquement par HYDROS avec invariants. Mesurer séparément tick, rendu, commande, mémoire, nombre de corps et événements. Cibles initiales proposées (non garanties) : 30 FPS minimum sur configuration de référence à définir, p95 image ≤33,3 ms, p99 et latence commande mesurés, aucun blocage durable ; tester 24/64/128 agents selon capacités. Aucun nombre de FPS n'est déclaré acquis. Échelle de temps physique et temps perçu documentés ; ne pas accélérer en sautant silencieusement les événements.
- Persistance : reprise isolée, IDs exacts, absence de doubles débits, checkpoint commun et segmentation vérifiable, comparaison déterministe ou tolérances justifiées. Autorisation existante de rupture des anciennes sauvegardes en développement ne vaut pas effacement silencieux des mondes récents.
- Robustesse : opérations atomiques où contrat le garantit, traitement des erreurs/timeout non résolus, aucune réémission non idempotente, refus conservatif des versions incompatibles, pas de fallback métier. Vérifier l'origine et l'authentification des ports en production ; un hôte de confiance dans un test n'est pas une preuve de sécurité.
- Qualité : tests unitaires propriétaires, contrats négatifs, tests de composition avec vrais ports, preuves multi-graines incluant résultats nuls, recette interactive WebGL, souris/tactile physique, FR/EN, paysage/portrait, matériel modeste. Rapports distinguent tests simulés, natifs, CI, intégration et recette réelle. Aucun benchmark isolé ne vaut validation du jeu.
- Ludique : feedback compréhensible, commandes courtes, visibilité des changements, possibilité de suivre un individu ou une création, actions rapides et créativité longue ; mesurer les parcours utilisateur sans prétendre déduire le plaisir d'un nombre de tests.
- Extensibilité : les catégories et descripteurs sont ouverts par contrats versionnés ; les seuils et budgets techniques sont déclarés, les résultats incertains restent tels. Éviter la combinatoire exhaustive. Les agents ne sont pas omniscients et la génération ne bypass pas les lois.
- Séparation : respecter le découplage strict, conserver la gouvernance AETAS et les profils natifs historiques jusqu'à migration qualifiée. Pas de développement de la logique métier des frameworks dans ARKHÉ. Les travaux physiques et cognitifs avancés restent fictifs/simulés, pas des affirmations scientifiques de manipulation réelle ou de médecine.

## 10. Actions immédiates par équipe
D1 HYDROS : auditer H1–H9 ; produire une capacité d'exécution de mouvements composables sur rig supporté et poursuivre la manipulation/terre/eau/assemblage ; définir port d'observation locale, coût et refus. Ne pas imposer PHYSICAL WORLD v5 à toute la partie avant qualification. Continuer VIVENS/ORGANOGENESIS.
D2 MORPHOS : finaliser identité/performances tout-3D via profils natifs ; descripteurs de traits et graphes géométriques perceptibles, séquence de poses composable, contraintes et correspondances géométriques ; transformations matérielles confirmées. La recherche morphogénétique reste native, ne pas appeler un essai symbolique héritage biologique.
D3 ZETA : étendre PERCEPTIO/ABSTRACTIO/INVENTIO aux analogies interdomaines, épisodes corporels et préférences, adoption et consentement ; réutiliser HEREDITAS/CULTURA/CIVILITAS/COOPERATIO, sans généraliser les tests vitaux à l'art par simple renommage. Continuer la qualification de la vie autonome.
D3 COUPLING : inventorier les capacités réellement montées, distinguer laboratoire et runtime ; définir contrats MIM/CHO et session d'essai isolée avec vrai port, relier FABER/FABRICATIO/CONSTRUCTIO, VIVENS et archive, promouvoir uniquement une composition qualifiée. Pas de mise à jour brute des quatre pins. Transporter observations et reçus, pas des décisions simulées.
ARKHÉ : poursuivre FLUIDITAS et LUDUS sans attendre tous les moteurs, raccourcis des primitives autorisées, favoris, chroniques, compositeur en aperçu non autoritaire jusqu'au port natif, recette utilisateur. Tout nouveau pouvoir désactivé avec explication tant que sa capacité native n'est pas disponible.

## 11. Gouvernance, livraison et suivi
Le [registre INFINITAS](INFINITAS-REGISTRE.md) est la matrice officielle de travail documentaire de cette proposition. Chaque lot doit citer les IDs satisfaits, preuves natives, commit et version du port, test d'intégration, projection ARKHÉ, recette utilisateur, limites et prochain travail. Ne pas cocher un critère sur simple déclaration. Promouvoir successivement prototype isolé, candidat natif, candidat couplé, runtime intégré, recette en jeu ; ne pas confondre ces étapes. Publication progressive sur main, sans branche de travail ni force-push, vérification de HEAD et préservation du travail d'autrui. Les frameworks demeurent autonomes et établissent leurs propres versions. Aucune modification runtime ou pins par cette publication. Les statuts sont à réauditer à chaque livraison.

## 12. Phase opérationnelle du client ARKHÉ
Voir [INFINITAS-ARKHE-DEVELOPPEMENT.md](INFINITAS-ARKHE-DEVELOPPEMENT.md) pour les lots G0, FLU-01..10, demandes ARC-C01..10 et préparation parallèle des interfaces créatives. Ce plan conserve les versions CIVILIS et ne change pas les exigences natives.
