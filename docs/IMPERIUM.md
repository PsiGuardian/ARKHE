# IMPERIUM — Moteur de jeu et centre de commande de l'Arche

Statut : feuille de route proposée, publiée sur main. Base inspectée : ARKHÉ 0.0.39, RESILIENTIA, commit dceb6c58dc30f70814fdbbd666cb9fcc55f58134. Aucun changement de runtime dans cette livraison documentaire.

## Périmètre et autorités
AETAS est confié au développeur 3 ; les travaux natifs HYDROS, MORPHOS et ZETA suivent leurs propres contrats et tickets. Notre chantier porte exclusivement sur l'expérience joueur et le moteur client ARKHÉ. Ne pas anticiper les champs AETAS ni modifier l'observatoire physiologique du ticket ARKHE#1 sans coordination avec son propriétaire. COUPLING est la frontière publique des commandes et projections ; aucun accès direct aux états internes des frameworks. Le joueur incarne l'Arche : observation, influence et possession contestable ; les civilisations déclenchent elles-mêmes leurs actions et assauts. Aucun bouton d'assaut, aucun dégât direct, aucune reproduction commandée. Les 226 obligations historiques et les dix exigences VITA restent applicables.

## État initial vérifié
- web/index.html : pied de page unique regroupant FAUNA, VITA, sélection, caméras, horloge, sauvegardes, PSYCHE, RESONANCE, DOMINIUM et fins de suivi ; observatoire dans un aside.
- web/css/main.css : footer scrollable limité à 46dvh ; la scène occupe la ligne restante.
- web/js/main.js : orchestration des commandes, rendu, horloge, sauvegardes, locale, observation et éditeur d'ondes concentrés dans un point d'entrée.
- La composition jusqu'à quatre ondes, la sélection d'un individu ou d'un rayon, les fronts, devis et annulations existent déjà ; la disponibilité dépend du catalogue et du contrat natif. Ne pas déclarer les 120 ondes exécutables.

## Lots successifs (noms proposés, versions à fixer à la livraison)
1. IMPERIUM — Centre de commande : organiser les outils existants en espaces Monde, Observation, Influence, Incarnation, Chroniques et Archives. Barre compacte de contexte (tick, population, énergie réelle, cible, lecture/pause) ; panneau repliable, adaptatif et utilisable au clavier et au tactile. Conserver les identifiants DOM et toutes les commandes existantes lors du premier refactor. Respecter les restrictions en vue subjective et en possession ; aucun changement d'état autoritaire par navigation dans les panneaux.
2. TEMPUS — Orchestration client : séparer horloge, cycle de session, file de commandes et rendu. Une commande en vol, refus explicites, sérialisation des transitions, suspension en arrière-plan, restauration et annulation cohérentes. Aucun second tick ou état de simulation.
3. RESONANCE — Poste opérationnel : catalogue avec recherche par famille et état d'exécution, composition et estimation publiques, prévisualisation du ciblage et du front, état des émissions, annulation et journal. Prévisualisation sans commande ni débit ; coût réel uniquement après reçu natif. Les 120 ondes et 15 combinaisons historiques restent au registre, sans nouvelles capacités fictivement déclarées implémentées.
4. OCULUS — Observation : commandes de caméra, suivi, sélection humaine/faune, contexte, chroniques, overlays accessibles ; les données AETAS seront intégrées uniquement lorsque le contrat public sera disponible et en coordination avec ARKHE#1.
5. DOMINIUM — Ergonomie : états de liaison, prise et sortie de contrôle explicites, contrôle clavier/tactile, inventaire et interactions existantes ; aucun contournement des validations natives.
6. MEMORIA — Sessions : bibliothèque, reprise, export, diagnostic de compatibilité et états d'erreur ; aucun effacement automatique des sauvegardes.
7. OPTIMISATIO — Recette : performances, paysage/portrait, FR/EN, souris/tactile, focus clavier, test de reprise, absence de fuite d'informations subjectives, scènes chargées et défauts réseau/worker.

## Acceptation du premier lot
- Inventaire de tous les contrôles historiques et test de présence/identité unique ; aucun contrôle natif supprimé.
- Navigation du panneau sans appel host.command, host.step, host.init ou mutation du checkpoint.
- Aucun accès aux commandes interdites par les états busy/failed, vue subjective ou incarnation ; pas de contrôle clavier capturé par les onglets.
- FR/EN complets, navigation clavier, retour du focus, réduction du panneau, portrait/paysage ; viewport utilisable en permanence.
- Exécuter les suites existantes et les nouveaux tests UI ; documenter séparément les recettes interactives réellement effectuées et celles restant à faire.
- Publier nos lots cohérents directement sur main, sans force-push. En cas de conflit, relire la tête et coordonner avant écriture. Pour toute modification runtime : versionnement conforme à UPDATE_RULES, synchronisation des pins et du manifeste d'intégrité dans COUPLING. Ne pas modifier les versions des frameworks sans nécessité.

## Livraison 0.0.40 — candidat partiel
Six espaces repliables, temps permanent, contexte énergie/cible natif, traduction FR/EN et focus restauré. Montage par déplacement des contrôles existants, aucune nouvelle commande de simulation. Tests Node 99/99 et DOM Chromium 4 formats (1080×620, 390×844, 844×390, 320×568). Le navigateur local interdit la navigation HTTP ; recette WebGL complète, appareil tactile, performance, reprise réelle et validation intégrée restent à confirmer. AETAS et les moteurs natifs non modifiés.

## Succession — CIVILIS (2 décembre 2026)
Les sept premiers lots du cycle client ont reçu des livraisons partielles 0.0.40–0.0.46, suivies du correctif STABILITAS 0.0.47. Les reliquats de recette restent ouverts. La feuille de route active du jeu est désormais [CIVILIS](CIVILIS.md), avec [registre d'avancement](CIVILIS-REGISTRE.md) et [portes d'intégration](CIVILIS-ARCHITECTURE.md). Les règles historiques non supplantées restent applicables.
