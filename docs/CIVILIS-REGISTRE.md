# CIVILIS — Registre vivant d'avancement
R1 · 2 décembre 2026 · [feuille de route et catalogue](CIVILIS.md) · [règles d'architecture](CIVILIS-ARCHITECTURE.md).

## Lecture du registre
Les états ne sont pas des pourcentages arbitraires. « Publié partiel » : code publié avec preuves limitées. « À faire » : cible planifiée sans livraison CIVILIS. « Dépendance à auditer » : existence d'un port non confirmée pour le scénario. « Validé » : critères de recette du lot effectivement exécutés, résultats et versions liés. Un état historique partiel ne vaut pas validation intégrale. Une suite de tests réussie n'implique pas que le jeu est jouable.

## Base publiée avant CIVILIS
| Version | Lot | État | Preuve |
|---|---|---|---|
| 0.0.40 | IMPERIUM | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/206b63c3aeb7626a24938c31bb832c0b41cafe89), [rapport](IMPERIUM.md) |
| 0.0.41 | TEMPUS | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/93d59e4053c224164ca1d2d2dba4af88c5d496e7), [rapport](TEMPUS.md) |
| 0.0.42 | RESONANCE | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/55c38fcffcdd80a65813cde2188225e43adfe6cb), [rapport](RESONANCE.md) |
| 0.0.43 | OCULUS | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/a70b4c110be24200c7cc018293efcad0114f9840), [rapport](OCULUS.md) |
| 0.0.44 | DOMINIUM | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/52c52aae03956cbf4b7fb068a7e516ebe309719c), [rapport](DOMINIUM.md) |
| 0.0.45 | MEMORIA | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/23ed383f1a04cc2c249fa8bb6a780e108e105c1b), [rapport](MEMORIA.md) |
| 0.0.46 | OPTIMISATIO | Publié partiel | [commit](https://github.com/PsiGuardian/ARKHE/commit/e8c1e1a678c35f32b108a6c4f3268336807d16ac), [rapport](OPTIMISATIO.md) |
| 0.0.47 | STABILITAS | Publié ; recette utilisateur ouverte | [commit](https://github.com/PsiGuardian/ARKHE/commit/e6e193bad502886888c71344b85043b66768f3d6), [rapport](STABILITAS.md), [intégration](https://github.com/PsiGuardian/COUPLING/commit/56a2a6db4f9fbfdb773b35c734837d34dfa7d198) |

Dernier bilan rapporté STABILITAS : 161 tests ARKHÉ, 1199 exécutions toutes suites dont 126 redondantes, 480 fichiers runtime vérifiés, DOM Chromium quatre formats. Les performances GPU, le rendu du pelage et la fluidité sur la machine utilisateur restent à confirmer. Ce document ne réexécute pas les tests.

## Travaux prioritaires
- [ ] Confirmer STABILITAS en partie réelle : sélecteurs stables pendant les ticks, navigation et actions non interrompues, locomotion sans à-coups, mammouth brun, humains tous en 3D.
- [ ] IDENTITAS 0.0.48 : auditer sexe/identité native ZETA, profils MORPHOS et projection COUPLING ; distinguer visuellement les sexes sans générer un registre concurrent ; vérifier tous les angles, âges supportés, sauvegarde et FR/EN.
- [ ] FLUIDITAS 0.0.49 : recette continue à ×1 puis vitesses supérieures, mesure des images longues et des temps de tick, maintien de focus, interactions, qualité basse/auto, vrai WebGL et matériel modeste.
- [ ] Préparer en parallèle les dépendances natives de MANUS, TERRA, AQUA, MIXTURA et STRUCTURA ; vérifier les ports plutôt que les présumer.
- [ ] Vérifier la vraie persistance IndexedDB, le tactile sur appareil physique et les limites WebGL encore ouvertes des précédents lots.
- [ ] Conserver les reliquats AETAS et ARKHE#1 auprès de leurs propriétaires.

## Jalons futurs
Les lots sans preuve restent planifiés. Une publication partielle ne vaut pas recette. Les dépendances de chaque lot doivent être auditées avant développement. IDENTITAS a une première livraison client ; les profils morphologiques différenciés et la recette CIV-002 restent ouverts. FLUIDITAS est le prochain lot client indépendant.

### Cycle I — VITA LUDICA
| Version cible | Lot | État | Preuves / blocages |
|---|---|---|---|
| 0.0.48 | IDENTITAS | Publié partiel ; anatomie en attente | [Rapport](IDENTITAS.md), [MORPHOS#2](https://github.com/PsiGuardian/MORPHOS/issues/2) |
| 0.0.49 | FLUIDITAS | Développement partiel, non distribué | [FLUIDITAS A](FLUIDITAS-A.md) · [CONTINUITAS B](FLUIDITAS-B.md) · [MOTILITAS C](FLUIDITAS-C.md) · [CONVERGENTIA D](FLUIDITAS-D.md) : instrumentation, focus, reprise, projection et transitions ; recette WebGL et pins ouverts |
| 0.0.50 | PORTALIS | Développement partiel, non distribué | [LIMEN A](PORTALIS-A.md) · [REDITUS B](PORTALIS-B.md) : accueil, création/reprise, retour vérifié, préférences et guide ; recette intégrée ouverte ([COUPLING#5](https://github.com/PsiGuardian/COUPLING/issues/5)) |
| 0.0.51 | CUSTOS | Développement partiel, non distribué | [TUTELA A](CUSTOS-A.md) · [POTESTAS B](CUSTOS-B.md) · [VIGILANTIA C](CUSTOS-C.md) : favoris, devis, reçus ciblés et chronique observée ; recette intégrée ouverte |
| 0.0.52 | AESTHETICA | À faire | À documenter |
| 0.0.53 | AMBIENTIA | À faire | À documenter |
| 0.0.54 | COSMOS | À faire | À documenter |
| 0.0.55 | TACTILIS | À faire | À documenter |

### Cycle II — ARTIFEX
| Version cible | Lot | État | Preuves / blocages |
|---|---|---|---|
| 0.0.56 | MANUS | À faire | À documenter |
| 0.0.57 | TERRA | À faire | À documenter |
| 0.0.58 | AQUA | À faire | À documenter |
| 0.0.59 | MIXTURA | À faire | À documenter |
| 0.0.60 | STRUCTURA | À faire | À documenter |
| 0.0.61 | INSTRUMENTUM | À faire | À documenter |
| 0.0.62 | IGNIS | À faire | À documenter |
| 0.0.63 | TEXTILIS | À faire | À documenter |
| 0.0.64 | HABITAT | À faire | À documenter |

### Cycle III — MAGISTER
| Version cible | Lot | État | Preuves / blocages |
|---|---|---|---|
| 0.0.65 | DEMONSTRATIO | À faire | À documenter |
| 0.0.66 | IMITATIO | À faire | À documenter |
| 0.0.67 | EXPERIMENTUM | À faire | À documenter |
| 0.0.68 | TRADITIO | À faire | À documenter |
| 0.0.69 | INVENTIO | À faire | À documenter |
| 0.0.70 | LOGOGRAPHIA | À faire | À documenter |
| 0.0.71 | CHRONICA | À faire | À documenter |

### Cycle IV — CIVILIS
| Version cible | Lot | État | Preuves / blocages |
|---|---|---|---|
| 0.0.72 | AGRICULTURA | À faire | À documenter |
| 0.0.73 | OECONOMIA | À faire | À documenter |
| 0.0.74 | COMMERCIA | À faire | À documenter |
| 0.0.75 | SOCIETAS | À faire | À documenter |
| 0.0.76 | URBANIA | À faire | À documenter |
| 0.0.77 | INSTITUTIO | À faire | À documenter |
| 0.0.78 | CULTURA | À faire | À documenter |
| 0.0.79 | DIPLOMATIA | À faire | À documenter |

### Cycle V — OCCULTATIO
| Version cible | Lot | État | Preuves / blocages |
|---|---|---|---|
| 0.0.80 | INFLUENTIA | À faire | À documenter |
| 0.0.81 | DIVERGENTIA | À faire | À documenter |
| 0.0.82 | CONSCIENTIA | À faire | À documenter |
| 0.0.83 | OCCULTATIO | À faire | À documenter |
| 0.0.84 | CONFLICTUS | À faire | À documenter |
| 0.0.85 | DEFENSIO | À faire | À documenter |
| 0.0.86 | FATALITAS | À faire | À documenter |
| 0.0.87 | AETERNUM | À faire | À documenter |
| 0.0.88 | CONSOLIDATIO | À faire | À documenter |

### Alpha et horizons
| Version | Lot | État |
|---|---|---|
| 0.1.0 | CIVILIS | Planifié ; recette stratégique à démontrer |
| 0.2.0 | ANTIQUITAS | Horizon |
| 0.3.0 | IMPERIA | Horizon |
| 0.4.0 | SCIENTIA | Horizon |
| 0.5.0 | INDUSTRIA | Horizon |
| 0.6.0 | ELECTRA | Horizon |
| 0.7.0 | INFORMATICA | Horizon |
| 0.8.0 | QUANTUM | Horizon |
| 0.9.0 | REVELATIO | Horizon |
| 1.0.0 | END IS FATALITY | Horizon |

## Recette de référence : naissance de la maçonnerie
Tous les critères restent ouverts pour la recette CIVILIS complète, même lorsqu'un mécanisme isolé existe déjà. Ne pas cocher une étape sans preuve de son exécution dans le scénario de bout en bout.

| ID | Critère observable | Statut |
|---|---|---|
| CIV-001 | Démarrer dans un monde préhistorique vivant | À recetter |
| CIV-002 | Reconnaître visuellement les différents individus et les sexes | À recetter |
| CIV-003 | Observer sans interruption des commandes ni à-coups gênants | À recetter |
| CIV-004 | Incarner temporairement un humain par la liaison native | À recetter |
| CIV-005 | Ramasser et déplacer des pierres réellement enregistrées | À recetter |
| CIV-006 | Creuser et récupérer de la terre avec conservation | À recetter |
| CIV-007 | Collecter et transporter de l'eau physiquement | À recetter |
| CIV-008 | Mélanger les matières selon les propriétés natives | À recetter |
| CIV-009 | Construire une structure stable confirmée par HYDROS | À recetter |
| CIV-010 | Libérer l'individu et reprendre l'observation | À recetter |
| CIV-011 | Observer un autre individu reproduire la construction | À recetter |
| CIV-012 | Observer une amélioration autonome non scriptée | À recetter |
| CIV-013 | Observer la transmission à un descendant sans connaissance innée imposée | À recetter |
| CIV-014 | Sauvegarder et restaurer la continuité de cette évolution | À recetter |

Cas négatifs : matière insuffisante, portée invalide, assemblage instable, témoin absent ou non convaincu, essai échoué, absence de transmission, rupture de liaison, reçu incertain, restauration refusée. Documenter les essais qui ne produisent pas une découverte ; aucun résultat positif ne doit être fabriqué pour cocher le registre. Tester plusieurs graines et conserver les résultats, y compris nuls. La recette de l'alpha comprend aussi la dimension stratégique, la menace autonome, les conditions de partie et les reliquats d'interaction.

## Actualisation à chaque livraison
Pour tout lot, compléter : date, version réelle et cible, état, commits ARKHÉ et intégration (si runtime), versions/pins natifs, ports utilisés et propriétaire, critères exécutés, résultats mesurés, défauts connus, preuves et tickets, prochain travail. Les jalons décalés restent visibles et motivés. Aucune promotion de statut par simple publication documentaire. Le [référentiel d'architecture](CIVILIS-ARCHITECTURE.md) constitue une condition d'acceptation.

### Historique
- 2026-12-02 — R1 : vision, catalogue d'expérimentations, timeline et responsabilités publiés à la demande du responsable. Aucun changement de code ni de version runtime ; aucun nouveau test exécuté pour cette publication documentaire. Base 0.0.47. Priorité IDENTITAS.

- 2026-12-02 — IDENTITAS 0.0.48 : audit des pins et têtes natives, identité/repères client, 4 nouveaux tests ciblés réussis. Profils anatomiques différenciés : MORPHOS#2. Recette intégrale et CIV-002 ouvertes ; aucune nouvelle campagne intégrée complète. Voir [rapport](IDENTITAS.md).

- 2026-12-02 — Synchronisation de la composition de référence : ZETA 1.19.0 PERCEPTIO et COUPLING 0.3.0 CONTRACTUS ; ARKHÉ reste 0.0.48. Seules les métadonnées générées du client changent ; aucun port matériel ou perceptif n'est activé, aucun critère CIVILIS supplémentaire n'est déclaré validé. La preuve de compatibilité du nouveau workspace relève de COUPLING.

- 2026-12-02 — Synchronisation de la composition de référence : ZETA 1.20.0 ASSOCIATIO et COUPLING 0.4.0 TEMPORIS ; ARKHÉ reste 0.0.48. Métadonnées générées du client seulement ; les nouveaux parcours opt-in ne sont pas activés par le jeu, aucun critère de recette CIVILIS supplémentaire n'est déclaré validé. Vérification du workspace par COUPLING.

- 2026-12-02 — Synchronisation de la composition de référence : ZETA 1.21.0 EXPERIMENTUM et COUPLING 0.5.0 TRANSACTIO ; ARKHÉ reste 0.0.48. Métadonnées générées seulement. Aucun nouveau parcours expérimental ni journal physique durable n'est activé dans le jeu ; aucun nouveau critère CIVILIS déclaré validé.

- 2026-12-02 — Synchronisation de la composition de référence : ZETA 1.22.0 PRAEVISIO et COUPLING 0.6.0 CAUSALITAS ; ARKHÉ reste 0.0.48. Métadonnées générées seulement. Aucun nouveau parcours prédictif ni graphe privé n'est activé dans le jeu ; aucun nouveau critère CIVILIS déclaré validé.

## INTEGRATIO — candidat MORPHOS
Publication client partielle : mode explicite `?morphos=1`, flux REPRESENTATION v1, rendu humain procédural exclusivement 3D, NATURA v2 sur les modèles historiques. [Rapport](INTEGRATIO.md). Ne pas cocher CIV-002, CIV-003 ou CIV-009 sans recette interactive complète. Versions officielles inchangées ; dépendances et manifeste synchronisés dans COUPLING séparément.
## INFINITAS — référentiel transversal R1
Publication documentaire du [cahier des charges](INFINITAS.md) et du [registre des 110 exigences](INFINITAS-REGISTRE.md) : photographie des têtes natives, capacité existante/candidate, action COUPLING et travail client, critère d'acceptation. Aucune version runtime, pin, validation CIVILIS ou test nouveau revendiqué. Conserver les reliquats existants.

## Préparation LUDUS — 3 décembre 2026
[Plan de développement client](INFINITAS-ARKHE-DEVELOPPEMENT.md) publié : FLUIDITAS 0.0.49 puis 0.0.50–55 pour G0, préparation des interfaces G2/G3 en parallèle. Aucune promotion de lot ni recette, version 0.0.48 et pins inchangés. Conserver les reliquats IDENTITAS/INTEGRATIO et PERTURBATIO candidat non monté.
