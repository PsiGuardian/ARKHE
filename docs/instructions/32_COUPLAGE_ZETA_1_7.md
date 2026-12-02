# W3 — Couplage expérimental ZETA 1.7.0 / MORPHOS

Décision de développement : ZETA 1.7.0 CONFLUENCE remplace 1.0.0 comme référence scientifique. Ce lot ne remplace ni le monde actif ARKHÉ 0.0.6 ni ses trois pouvoirs. R5 et MORPHOS R1 restent prioritaires sur tout ancien objectif de GLB réaliste. Le laboratoire W3 représente exclusivement les agents ZETA à l'aide des anciens sprites dans la vallée 3D, via un Worker local et le SDK public v1. Voir `Coupling/README.md` à la racine du Workspace.

## Autorités et limites
- ZETA possède l'identité, les décisions, les connaissances, la démographie. La projection utilise la clé composée `[worldId, agentId]`. La position intra-cellule est un placement déterministe de présentation, pas un état physique. Ni la caméra ni le cache ne modifient ZETA. Le laboratoire n'instancie pas `createWorld()` d'ARKHÉ.
- Les horloges restent distinctes : ticks abstraits ZETA, temps de présentation en secondes, futur gameplay ARKHÉ à 30 Hz. L'interpolation ne représente pas une vitesse physique. Les actions affichées textuellement sont exactes ; idle et walk ne sont que des poses visuelles, pas une traduction de toutes les actions ZETA.
- Ψ est une pression adaptative opt-in, pas un ordre déterministe de faire la poule, de combattre ou de marcher sur une main. Aucun agent fictif ne reçoit spontanément une influence attribuée au joueur. Les trois anciens pouvoirs restent inchangés dans le jeu historique ; le futur contrat combat doit traiter les arbitrages et l'autorité d'exécution explicitement.
- CONFLUENCE suit les racines des connaissances abstraites. Un porteur baseline n'est pas nécessairement inventeur. Ne jamais identifier un masque de connaissance à une recette, un objet ou un stock. Ne pas annoncer de retour culturel ou d'institution durable si les expériences ne l'observent pas.
- HYDROS garde la physique et les stocks. MORPHOS reste un projet séparé, uniquement ses instructions sont jointes. Voir `MORPHOS/docs/13_PROVENANCE_ARTIFACTS.md` ; aucune commande de fabrication arbitraire n'est disponible dans ZETA 1.7.0.

## Suite de développement proposée
1. Recette réelle du laboratoire W3 (sprites, sélection, portrait/paysage, sauvegarde et Worker).
2. Couverture sprite de tous les anciens états de combat et d'écologie ; génération dynamique avec MORPHOS lorsque le moteur sera disponible.
3. Définir contrat d'action entre ZETA et ARKHÉ : passage cellule/position, navigation, résolution physique, contraintes de pouvoir, vie/décès, inventaire ; éviter deux autorités. Expérimentation derrière un mode distinct.
4. Concevoir la migration sauvegardée et les tests de rejeu conjoints ; ne pas assimiler un export de session ZETA à une sauvegarde complète ARKHÉ.
5. Enrichir les stratégies de défense et observer les effets émergents sans coder des résultats culturels obligatoires.
