# R4 — Production artistique des humains et mammouths

> **Décision D018 / R5 (1er décembre 2026) :** Lire [31](31_SPRITES_GAMEPLAY.md) en priorité. Les prescriptions de GLB vivants à proximité, de photoréalisme, de promotion W2 ou de validation artistique préalable au couplage sont remplacées. Conserver les informations historiques et les contrats non contradictoires.


Décision du responsable : dépasser le plafond des ressources procédurales et viser une qualité artistique aboutie. Ce document complète 16–26 ; ZETA reste différé jusqu’à validation visuelle. ARKHÉ 0.0.6 reste la base exécutable. Aucune promotion de modèle candidat sans recette.

## Méthode impérative

1. Partir d'une sculpture, d'une anatomie de qualité (ou d'une photogrammétrie autorisée), de références de proportions et d'une direction artistique commune. Conserver la référence officielle dans docs/REFERENCE_ARTISTIQUE.png.
2. Fabriquer ou sélectionner un maître haute définition; documenter auteur, provenance, licence de redistribution commerciale et modifications. Ne pas utiliser les assets de jeux tiers extraits sans permission. Les sources CC0/CC BY ci-dessous sont seulement des pistes.
3. Retopologie et UV propres; transférer les détails par cuisson des normales et AO. Base color sans éclairage incrusté excessif; normal map tangent-space, rugosité, textures de peau et vêtement cohérentes. Matériaux PBR. Cheveux, barbe et fourrure par cartes alpha-mask, éviter les grandes couches transparentes. Prévoir mipmaps et bordures d'alpha.
4. Rig et transfert des poses, vérifier la compatibilité RIG-001 ou fournir un adaptateur testé; animaux : poids de peau et trompe, pattes, tête. Les clips fournis par un modèle ne garantissent pas la compatibilité avec les poses d'ARKHÉ.
5. Exporter un GLB autonome, tester dans l'atelier `/artlab/`, vérifier les échelles réelles séparément de la comparaison normalisée; puis intégrer dans une branche graphique uniquement. Générer les atlas depuis le même modèle, poses et éclairage de référence. Aucun changement de simulation ou de ZETA.

## Critères artistiques bloquants

| Humain | Mammouth |
|---|---|
| Silhouette et proportions humaines naturelles, visage et mains crédibles | Silhouette laineuse, épaules hautes, petites oreilles, dos et trompe naturels |
| Peau non plastique, variation de matière, yeux vivants | Fourrure dense en sous-couche avec mèches plus longues sur les flancs |
| Vêtements en peaux/fibres crédibles, aucune tenue contemporaine | Défenses courbes en ivoire, pieds et trompe cohérents |
| Flexions sans rupture, marche, poule, démarche main-pied, combat et vie quotidienne | Pâture, marche, fuite, alerte, trompe et transitions |

Recette à lumière du jour, soleil bas, neutre; vues frontales, profil, arrière et gros plan. Tester les contacts au sol et le rendu dans la vraie vallée, pas uniquement en studio. Validation explicite par le responsable. Un candidat séduisant mais statique ou incompatible reste un candidat, jamais un remplacement silencieux. Les budgets sont des objectifs à mesurer: humain proche ~4–15k triangles (total à préciser), mammouth corps 5–10k hors fourrure, textures 1–2k selon mesure; conserver la qualité du maître même si un LOD optimisé est nécessaire. Mesurer aussi mémoire GPU, draw calls, overdraw et FPS réel. Aucun chiffre n'est une preuve de qualité.

## Pistes externes non intégrées (à vérifier visuellement et juridiquement)

- MakeHuman / MPFB : https://static.makehumancommunity.org/mpfb/faq/is_it_really_free.html — base anatomique et ressources fondamentales annoncées CC0; vérifier les licences des extensions, vêtements et cheveux tiers. Adapter le personnage au Paléolithique et exporter GLB riggé depuis Blender.
- Mint : https://mint.gg/free-3d-models/woolly-mammoth — annoncé CC0, GLB statique, 18 654 triangles et textures intégrées; nécessite rig, animation et éventuellement retopologie. Téléchargement local bloqué ici; modèle non inspecté.
- Vinish : https://vinish.dev/free-3d-models/ice-age-animals — mammouth annoncé CC BY 4.0, 59 506 triangles, clips Idle/Walk/Run; nécessite attribution et optimisation. Il est décrit avec mèches géométriques, non comme notre fourrure par cartes. Modèle non inspecté.

## État

Atelier de comparaison livré séparément; modèles artistiques définitifs non produits ni intégrés. Les deux GLB procéduraux de la 0.0.6 restent les références techniques provisoires. Ne pas incrémenter la version du jeu pour cette livraison indépendante. L'ajout d'une future dépendance externe exige sa vérification et un fichier de provenance.

## Actualisation W1
Le mammouth Mint et les trois bases anatomiques sont désormais reçus. Le master HUM-001 A1 texturé est disponible dans Art/Masters à la racine de l'espace de travail. Le mammouth a 18 654 triangles, sans squelette ni animation. Voir Art/ASSETS_LICENSES.md. Aucun modèle n'est promu en jeu. Les mentions antérieures de téléchargement bloqué sont historiques.
