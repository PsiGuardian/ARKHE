# FLUIDITAS A — instrumentation du client
3 décembre 2026 · premier incrément de développement vers 0.0.49, non distribué.

## Référence et limites
ARKHÉ main avant travail 0a161487e7abc1a30711613cc78e392d96712f35, composition déclarée ARKHÉ 0.0.48 / 89184f9, ZETA 1.22.0 / b2aa679, HYDROS 1.0.14 / 0ced163, MORPHOS 1.1.7 / 8eca4f9 ; versions package.json vérifiées aux SHA des pins COUPLING. COUPLING main inspecté 854a249, package 0.6.0. Les têtes candidates ne remplacent pas les pins. Le manifeste runtime complet et les fichiers servis n'ont pas été vérifiés : DNS GitHub indisponible dans le terminal, workspace complet absent. Aucun changement de release, pin, profil ou schéma ; publication progressive de développement sur main, non livraison de 0.0.49.

## Périmètre
- FLU-01 : comparaison versions/pins partielle ; manifeste et composition installable à qualifier.
- FLU-03 : fenêtres bornées de 512 échantillons par catégorie, millisecondes monotones, p50/p95/p99 (rang supérieur), maximum et nombre strictement >50 ms. Attente du travail admis, durée de travail, aller-retour du port SessionSlot.invoke (y compris IPC/worker et éventuel refus, pas durée exclusive du solveur), projection/interface, intervalle RAF et soumission CPU du rendu. Pas de temps GPU ni de résultat cognitif déduit. Init/restore via replace ne sont pas inclus dans le round-trip invoke. Aucun journal d'identités ou payload.
- FLU-04/06 : observations seulement ; aucune modification d'horloge, trajectoire, qualité, population ni ordonnanceur. L'intervalle après suspension est exclu. Échantillons conservés sur la fenêtre glissante de la session navigateur.
- FLU-08 : titre de démarrage ARKHÉ au lieu d'OPTIMISATIO ; libellé de profil et diagnostics FR/EN.
- FLU-02/05/07/09/10 : ouverts ; recette DOM, natif, focus, locomotion, GPU, IndexedDB et pin non réalisés. Aucun passage G0.

## Preuves
Node 22.16.0 : quatre tests unitaires isolés du module fluiditas.js réussis avec node --test tests/fluiditas.test.js ; fenêtres, rangs, suspension, temps invalides, indépendance du snapshot. Empreintes SHA-256 des deux fichiers testés :
- web/js/fluiditas.js a5943962a154bcbf44918863f1913f0050e222a3e25048fd935680438eedc520
- tests/fluiditas.test.js 592b63ea53c718a618f3ef9322c254a07ba2722fb4a3d338066de990da1a6320

Les raccordements main.js et tempus.js, l'affichage DOM et les régressions existantes n'ont pas été exécutés localement. Les deux JSON ont été parsés lors de la préparation. Aucun FPS réel annoncé. Les diagnostics sont accessibles dans renderStats (p95/p99 image et détail au survol). La composition distribuée 0.0.48 demeure le retour de référence. Avant livraison : exécuter les suites complètes sur les pins, vérifier manifestes, quatre formats et 30 min à ×1 puis accéléré, documenter régressions, incrémenter conjointement les versions et coordonner le pin avec COUPLING.

Prochain incrément : FLU-02 et FLU-07, contrôle du focus et des refus/états incertains, puis séparation des temps natifs via contrat COUPLING si exposés.
