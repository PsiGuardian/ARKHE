# TEMPUS — ARKHÉ 0.0.41

Lot client, sans modification de physique, cognition, anatomie ni de profil de sauvegarde.
- SimulationClock : intervalle nominal 700 ms, contrôle 100 ms, vitesses 1/2/4/8/32, pas de dette de rattrapage, marche graphique terminée avant tick normal.
- CommandGate : admission exclusive ; demande concurrente refusée, jamais mise en file ni relancée silencieusement. Pause autorisée pendant un lot natif déjà envoyé.
- SessionSlot : préparation d'une nouvelle session avant remplacement, rejet de reçus tardifs après fermeture. Échec de restauration native conserve la session précédente ; échec de projection est fatal, sans prétendre restaurer un rendu partiellement modifié.
- Horloge graphique existante indépendante ; remise à zéro du delta après suspension ou changement de monde. Onglet masqué : pause et relâchement du mouvement, pas de reprise automatique.
- Sauvegardes et commandes passent par le port public existant. Pas de nouvelle capacité Ψ. Aucun assaut manuel.

Validation locale : 119 tests ARKHÉ (20 nouveaux), suite native pause/Ω/accélération/export/restauration invalide/restauration/rejeu exact. Manifeste du workspace et suite inter-frameworks vérifiés. HTTP : 253 ressources, refus des chemins privés conservé. Test locomotion historique adapté uniquement à la déclaration mutable de l'horloge visuelle. Pas de mesure de FPS, de recette WebGL/Worker/IndexedDB ni tactile réelle dans ce lot. Le temps mural ne garantit pas un nombre fixe de ticks ; un lot déjà accepté ne peut pas être annulé. Une erreur de transport ambiguë n'est pas automatiquement rejouée. Prochain chantier : RESONANCE, console opérationnelle.
