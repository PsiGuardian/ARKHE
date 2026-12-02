# **PROJET ARCHE — Cahier des charges fondateur**

*Version de conception 0.1.0 — Nouveau jeu indépendant de SYR.ACUSE*

Nous allons exploiter l'expérience acquise avec SYR.ACUSE pour construire un jeu beaucoup plus dynamique, tout en anticipant les difficultés techniques que nous avons rencontrées au cours de son développement.

Le principe fondateur sera différent des jeux de défense traditionnels :

**Le joueur ne possède aucune arme conventionnelle. Son unique arme est l'esprit de ses adversaires.**

L'Arche est un ordinateur quantique d'origine inconnue, antérieur aux civilisations humaines. Protégée par plusieurs Gardiens, elle traverse les âges tandis que l'humanité évolue, développe de nouvelles technologies et tente progressivement de s'emparer de sa puissance.

Le contrôle mental subsonique constituera une technologie fictive propre à cet univers.

# **I. Analyse des difficultés rencontrées sur SYR.ACUSE**

J'ai repris l'historique de notre développement, les spécifications de progression, les audits de traduction ainsi que la documentation relative à la compilation Android et à la synchronisation serveur.

L'objectif n'est pas de reprendre le code de SYR.ACUSE tel quel, mais d'en conserver les enseignements.

| Difficulté rencontrée                        | Disposition pour le nouveau jeu                                     |
| -------------------------------------------- | ------------------------------------------------------------------- |
| Chevauchement des interfaces en paysage      | Interface adaptative dès la première version                        |
| Textes difficiles à lire sur smartphone      | Tailles minimales et zones tactiles définies dès la conception      |
| Traductions incomplètes                      | Internationalisation native et audit automatique                    |
| Multiplication des fichiers CSS              | Architecture CSS modulaire et variables centralisées                |
| Images difficilement interchangeables        | Registre unique des ressources graphiques                           |
| Animations qui se chevauchent                | Gestionnaire central des animations et événements                   |
| Tutoriels pouvant bloquer le jeu             | Tutoriels indépendants du moteur de jeu                             |
| Désynchronisation des sauvegardes            | Système de sauvegarde versionné et transactionnel                   |
| Duplication potentielle des récompenses      | Identifiants uniques et opérations idempotentes                     |
| Conflits entre progression locale et serveur | Politique de réconciliation définie à l'avance                      |
| Retour accidentel à d'anciennes versions     | Git, version de référence et manifeste de livraison                 |
| Boutons ne répondant plus                    | Tests automatisés des interactions                                  |
| APK inutilement volumineux                   | Séparation stricte des ressources et des livraisons                 |
| Difficultés OAuth, CORS et authentification  | Environnements DEV et PROD isolés dès l'origine                     |
| Monitoring ajouté tardivement                | Supervision intégrée à l'architecture                               |
| Vulnérabilités potentielles des routes PHP   | Contrôle d'accès centralisé et fichiers privés hors racine publique |

L'audit de traduction de SYR.ACUSE 1.2.46 illustre notamment les difficultés créées par l'ajout tardif de certaines chaînes de caractères.&#x20;

SYRACUSE_Audit_Traductions_1.2.46.txt

&#x20;La documentation de compilation Android montre également la nécessité de séparer les ressources embarquées des archives et des anciens APK.&#x20;

README_Syracuse_APK.md



Nous avions déjà commencé à formaliser certains de ces principes dans les spécifications V2 de SYR.ACUSE, notamment la séparation entre les règles, les libellés, les thèmes graphiques et la progression.&#x20;

SyrAcuse_V2_Codex_Progression_Specification_v0.5.md



Cette fois, ces principes devront être présents **avant même la création de la première arène**.

# **II. Identité du nouveau jeu**

## **1. Propositions de nom**

| Nom                                  | Signification                                   |
| ------------------------------------ | ----------------------------------------------- |
| **ARKHÉ — L'Origine**                | Le principe premier, à l'origine de toute chose |
| **ARKHEON**                          | Une technologie ayant traversé les âges         |
| **NOESIS — Les Gardiens de l'Arche** | L'intelligence comme instrument de pouvoir      |
| **ARK — Before Humanity**            | Une existence antérieure à l'humanité           |
| **L'Arche — La Guerre des Esprits**  | Une guerre où la pensée remplace les armes      |
| **PSY.ARCH**                         | L'association du psychisme et de l'Arche        |

Je retiendrais provisoirement **ARKHÉ — L'Origine**, sans rendre ce nom définitif à ce stade.

## **2. Principe fondamental**

Le joueur incarne la conscience de l'Arche ou agit à travers ses Gardiens.

Chaque ennemi représente simultanément une menace, une ressource et une arme potentielle.

Il sera possible de remporter une bataille sans tuer aucun adversaire, simplement en désorganisant les assaillants, en les détournant de leur objectif ou en provoquant leur fuite.

L'humanité évoluera au fil des victoires du joueur. Elle cherchera à comprendre les phénomènes dont elle est victime, à s'en protéger et, finalement, à reproduire la technologie de l'Arche.

# **III. L'évolution à travers les âges**

[犬の家畜化は“ペット”からじゃない｜狩猟が生んだ最初の相棒とは | コッペパンはな の気まぐれ日記](https://images.openai.com/static-rsc-4/tdSGv5g2OR5QeR61B7sVBX4EbsaJES66Zfisa8OTMgDUDljGQoLbtgPrFHazVv2RBTSHNzleN5ALFb4g__FKCv6dMPtONrGDB1Ka5Soc8n9K4Ra1DmD7dzyIR-UNkwxSTjTWz7WsPHdxVszUmWkDs1-WMafrhTJRxwUn-zIEogA?purpose=inline)

**Chapitre I — Les Premiers Hommes**

Paléolithique

Chasseurs-cueilleurs, clans primitifs, armes de pierre et premières tentatives d'intrusion.

[Rabbit Holes — Immersive Panoramic Wonders | NerdSip](https://images.openai.com/static-rsc-4/dqxyDzZuhPo29blhvLeloKP1VcTeFKsR22p6N4RZV9D2aHJs1Thu4VI6h8GUZJo1ErgKqctuqjBnfJYfEd-xFZzuSGDRRVp-nvfP0koWaw1IoUuyZAJMOGy2Hn7ds6trjx1MhP8XYyrm7KDSxKNrpNWvdJo8LOWYGfmINpXwgDg?purpose=inline)

**Chapitre II — L'Éveil des peuples**

Néolithique

Apparition de villages, de chefs spirituels et des premières attaques organisées.

[Predictive History — Subject Timelines](https://images.openai.com/static-rsc-4/o33yoKC3SmoppKjUglln2xj0kbrwhnqxr6c9NztV_9y6pasJE-Z9Cpq6GNvcBaTSgerKbw3RcCPH1KMvdTVeTFxz1Kyl5NIs6EWKaXUZyyp-Fb4buNGkIAfc7yc516R8O3TpOl1ED75460diS7UySf20m8Fq1Os5yG8t0f2Y4Z0?purpose=inline)

**Chapitre III — Les Dieux de pierre**

Premières civilisations

L'Arche devient un objet de culte. Des souverains cherchent à acquérir ses pouvoirs.

[Roman Empire Vs Germanic Tribes | Battle of Teutoburg forest 9 AD | Historical Cinematic Battle](https://images.openai.com/static-rsc-4/jy1dmPMwK2IHaaKPxd2tv_c1nw4vzg1qKM96RNYQFCpcbGFztma7zLdee0N8xK3sC01XejuIFD9yWz0_ovoFFuG_5boX6S3uuDDv_SCtiA-7SQgkU-3XrAErIyasMzYa-vMK5ouLy2e1DlzrSO6LRGJZ9GNWZDjsQHP1MsO9QOI?purpose=inline)

**Chapitre IV — L'Âge des Empires**

Antiquité

Légions, formations militaires et premières doctrines de résistance au contrôle mental.

[A high-intensity medieval siege illustration featu | theking666 on BudgetPixel](https://images.openai.com/static-rsc-4/oIZ9EDMWksfaZbT5jNqpnN9e3VmDK7Dxe66tY_jyaHL1LTj6cQzr7hyWIoQ8rRUohoOtH4sTAxq2Af0fQqtd7SjCI-smfv85bFepan11KTaT9xQOFDfqS1u4siG6JO2VXhESSAdC4m4RI3iNFzS7l_B_6W-1c8ZRW0EtuIMntgk?purpose=inline)

**Chapitre V — L'Hérésie**

Moyen Âge

L'Arche est considérée comme une puissance surnaturelle. Des ordres militaires entreprennent sa destruction.

[L'invenzione del primo altimetro di Leonardo da Vinci | HistoryPop](https://images.openai.com/static-rsc-4/nPvg4OCcIdCOi9kzugC1fdkw5aOMeceCzqHmZg_zMWntjU9b7cuSSR-rILIufRbXodUTJDRqIh3RNoHjNR_uKCEm3u2a_CwUIwC8nc-8GR_rNpB0ahFbwH_ky_l4MdKJ_482XBkrkg1MnzU-xm4YeyLyTs0u69PNgGU5MQUklTU?purpose=inline)

**Chapitre VI — La Raison**

Renaissance

Les hommes commencent à étudier les manifestations de l'Arche plutôt qu'à les diviniser.

[Steampunk Artillery by Vestesta on DeviantArt](https://images.openai.com/static-rsc-4/r7Yws7XfNsO6TvjSf9zc6T3T1M-ToF1r1MfliMrOKeJ-kjCJjij8kXouQxlIPgdZ4mh4DyBaqmi-SYJxjOZYWIXcVdtxdltyU7MouL1FZ6ZC7ALBd1opX3f4i3TXhJ1p_Jw7fPj3l4vKgx3Ce67-im6E0aKzrSX3M4lRhPy_UQo?purpose=inline)

**Chapitre VII — La Révolution des machines**

Ère industrielle

Des équipements mécaniques et des protections expérimentales apparaissent.

[Electrifying Minds: The Fusion of Warfare & Control](https://images.openai.com/static-rsc-4/uYrEm184PZXBK8-C9e7wqXXxHL5Hn5Q-A-gVK3vf8HIHzYFoP2t0Vg9x6iE9IDcQdjr9S0kT21eilZIVquC6r3dCwrtZ1672UPguXafekJASMhtAQm9sqlzIWUZ0XfzuZGEVlkRqnNGKBHAIJ9qfcd6_hOsG49FysWuqXPzg_PU?purpose=inline)

**Chapitre VIII — La Guerre invisible**

Époque contemporaine

L'Arche est identifiée comme une technologie. L'humanité tente de neutraliser ses émissions fictives.

[700 agents d'intelligence artificielle créent une religion - uniquement dans ce MMORPG de science-fiction - NotebookCheck.biz News](https://images.openai.com/static-rsc-4/Rp1L0n1s2Sq-hVeVmHqRvLtWDq_0rWkaJ_ov9HIDQIFDxSToexQXuP7ZzboYdDXyaFW-KWLOX0H95fBAoWsM94nsB69V7YxrfV2O9vbkVaCrWoijLLyn-lxGnp9joOvi3VHXIEnRH-XYYBEntRuSUVM2C47w0ASknhXfG83cyD4?purpose=inline)

**Chapitre IX — L'Humanité augmentée**

Futur

Des esprits artificiels, des implants et des consciences hybrides compliquent le contrôle mental.

[Google’s Quantum Leap: Introducing Willow, the 105-Qubit Quantum Processor Redefining Computational Boundaries | by Dnewstoryteller | Medium](https://images.openai.com/static-rsc-4/WRraF_B21vbFFSNW88WQMi9YHkaNewpnHGkmp7VrcH086G7BDTRhVdnZf_s0Qq4BfK1ORiGqRjgwEUg6reNUIiEazcWItTFq_GPjKgKXf0eMxcrUSvCDVKrbWmVpH7o636cPgjHazbZMydzVtfJyn53K301xLZQ1h4a16oFrq8Q?purpose=inline)

**Chapitre X — La Confluence**

Époque inconnue

L'humanité découvre progressivement l'origine de l'Arche. Les rôles entre créateurs et créations pourraient s'inverser.

Les environnements, les adversaires, les comportements et les technologies évolueront, mais l'Arche demeurera le point central de toute l'aventure.

# **IV. Les mécaniques de contrôle mental**

Chaque adversaire possédera sa propre intelligence artificielle, son caractère, ses capacités physiques et sa résistance psychique.

Le contrôle mental ne devra surtout pas se limiter à retourner un ennemi contre ses alliés.

## **1. Catalogue initial des pouvoirs**

| Pouvoir               | Effet                                                      |
| --------------------- | ---------------------------------------------------------- |
| Retournement          | Attaque ses propres alliés                                 |
| Soumission            | Abandonne son arme                                         |
| Inversion             | Marche dans la direction opposée                           |
| Paralysie             | Reste immobile                                             |
| Métamorphose mentale  | Se croit être une poule                                    |
| Coordination inversée | Se déplace sur une main et un pied                         |
| Amnésie               | Oublie la raison de sa présence                            |
| Somnambulisme         | Déambule sans objectif                                     |
| Hallucination         | Poursuit un adversaire imaginaire                          |
| Fraternisation        | Prend un Gardien pour son chef                             |
| Mimétisme             | Reproduit les gestes de son voisin                         |
| Adoration             | S'agenouille devant un objet quelconque                    |
| Gravité imaginaire    | Se croit incapable de se relever                           |
| Immobilisme           | Se prend pour une statue                                   |
| Danse compulsive      | Se met à danser au milieu du combat                        |
| Régression            | Se comporte comme un nourrisson                            |
| Désorientation        | Tourne indéfiniment sur lui-même                           |
| Fausse victoire       | Célèbre une bataille qu'il croit terminée                  |
| Autorité fictive      | Donne des ordres absurdes à ses compagnons                 |
| Pacifisme             | Tente de convaincre ses alliés de renoncer au combat       |
| Déni                  | Ignore totalement l'existence de l'Arche                   |
| Dédoublement          | Se dispute avec un interlocuteur imaginaire                |
| Panique               | Prend la fuite                                             |
| Trahison différée     | Rejoint ses alliés avant de se retourner contre eux        |
| Contagion             | Transmet temporairement un comportement à d'autres ennemis |

## **2. Combinaison des pouvoirs**

La véritable richesse du jeu viendra des interactions entre les comportements.

| Premier pouvoir  | Second pouvoir       | Résultat possible                                                |
| ---------------- | -------------------- | ---------------------------------------------------------------- |
| Autorité fictive | Métamorphose mentale | Un chef ordonne à ses guerriers de se comporter comme des poules |
| Adoration        | Contagion            | Plusieurs ennemis se mettent à vénérer une pierre                |
| Mimétisme        | Danse compulsive     | Toute une formation commence à danser                            |
| Panique          | Autorité fictive     | Un commandant ordonne une retraite générale                      |
| Amnésie          | Fraternisation       | Un assaillant oublie son camp et rejoint les défenseurs          |
| Hallucination    | Retournement         | Plusieurs ennemis combattent une menace inexistante              |

Certains comportements pourraient également produire des réactions imprévues chez les adversaires non contrôlés.

Un guerrier qui voit son chef courir à quatre pattes peut perdre confiance. Un soldat qui voit tous ses compagnons fuir peut décider de les suivre sans que le joueur ait directement utilisé un pouvoir sur lui.

**Nous pourrions ainsi gagner une bataille en ne contrôlant qu'un seul individu stratégiquement choisi.**

## **3. Simulation des attributs des adversaires**

[Fcp Character-takkar Ncsa - Far Cry Primal Art, HD Png Download , Transparent Png Image - PNGitem](https://images.openai.com/static-rsc-4/WZoR5DfpU3spwUXXrvBwoCHic_eqAX2Cld7Uf-AQpRFAz7ZZ45WqLCoCKhbZgb_EQrfSgVQ4PkLLr6c_lodXcZSRl_bUi2iE4ZN_5o68FmCyhgq6cHcPN-crH5cFOd_pIf-B_s0s6HdNkp4K0Sq2kfEOCg9m8wXKvTt08XQgPHo?purpose=inline)

## **Chef de clan**

Exemple de fiche d'adversaire

Autorité élevée

Résistance psychique

65/100

Intelligence

55/100

Force physique

85/100

Influence sociale

90/100

Instabilité mentale

20/100

La manipulation de cet individu demande davantage d'énergie, mais peut désorganiser l'ensemble de son clan.

Chaque ennemi disposera également d'une mémoire événementielle limitée, afin de pouvoir réagir à ce qu'il vient de subir ou d'observer.

# **V. Les Gardiens de l'Arche**

Dans la continuité symbolique de SYR.ACUSE, nous pourrions conserver des Gardiens désignés par des lettres grecques, mais leur attribuer des fonctions entièrement nouvelles.

[dynamic lighting,  jungle ruins, guarding the darkness and dust, glowing amber eyes, dynamic pose, looking at viewer,  drath, ancient black onyx magitech bastet powersuit | yifan-online web service yifan](https://images.openai.com/static-rsc-4/JH0MY-4TJbSiPr3WbnAoHwLjauCTIQ6igp5MilX7NUr-Qnmftx9Zpk5Rim2tHIYqaYgYtU6akM1oRRN_7zirXitecFrTTEVd__7dMms3TNCH1Ll-O0RHPpysT4tXCNt2OTzCUCF4u5kODBu8tTNYNfeZoPwetyVQkb5RJqefTSQ?purpose=inline)

## **Ω — Le Souverain**

Maître de la volonté. Il peut imposer des ordres complexes et retourner les chefs ennemis.

Spécialité : domination

[Manghuhula the Seer Power Armor (4) by aljosterone on DeviantArt](https://images.openai.com/static-rsc-4/Pf4ZliTYB3iYTVydMDfGkd8rUde6sG2XmUb03DInqKbalBi8AgoID4yXbx2r1DbzISB-pQ05TB2UQSbIr88y2I20MGWJpuZMmrnl7-L1TXiWfnMDpsAHtJizlL3AnY7GAMqZCV4VHQ2PzU9TjrgD3Um_Z9ty0OCYPRTxgdcCt8E?purpose=inline)

## **Ψ — Le Fragmentateur**

Altère la perception, la mémoire et la coordination.

Spécialité : désorganisation

[Silas Character in Eryndor | World Anvil](https://images.openai.com/static-rsc-4/KIkyzNzwCNf4QfPgpTzcgr9LGP_qHXjZdIMa7bY43O5YV3BllW1G2F4a2yvUOI7ohyVl1XdqjVabvOoTT0-Rpxx9wKqjUcCYUzVZ9hIhsSUZhSSp18Dr_vfd3N1ccHIk4rsbFxdNb_HgYnB7UPjkKgNrp7EG2IQh-mLHU_N-Ni8?purpose=inline)

## **Χ — L'Imprévisible**

Provoque les comportements les plus absurdes et les interactions inattendues.

Spécialité : chaos comportemental

[Low-Angle Back View of Armored Figure in Grand Hall - ChatbotsPlace](https://images.openai.com/static-rsc-4/-QE3J7t0KQJwNu9aL_5ptiFWQz7ecKmHIIazZxmE6JC1zQ00IIGQvaGkcmbFHKsXDtpnoOfLZNcHsQTrr-Jd-xgmaFMKUAJ1ju0D1j2VT1UO79Lp78tZ_ixV2qhcCXKkbxBYiFahSX4SJW3-b56C2_29oeajI_SW_KFHO3yFpwQ?purpose=inline)

## **Φ — Le Synchronisateur**

Relie temporairement plusieurs esprits afin de leur transmettre une même instruction.

Spécialité : contrôle collectif

[Pin by Marvin Roe on Masks and Armor | Fantasy art warrior, Afrofuturism art, Armor concept](https://images.openai.com/static-rsc-4/E7GpOY1g3vu2mPiFuWpXPxRlBx8GnDyrZxAX4x84Q5yb5K4dbcqba6eHya7IgPugswzn0_JYz8DIeU-zvgp4ydoC5Hje3--ryYGoC9c5qyz-eMDCDH60zPX1RAyiHD2FRJ4N7fMWoCGJZIoT1cV1stL92278OIoTNTC4yTBZNk0?purpose=inline)

## **Λ — Le Miroir**

Modifie la perception de soi et les relations entre les individus.

Spécialité : identité et interactions sociales

["character design, concept art, god of..." | Gallery | Stablecog](https://images.openai.com/static-rsc-4/gCSUr673w2LMoiAmmx_KPzhB-s9xLQiqaoXtEcE3a6aYYdX6k_nsh7kvYcifJpEiwLheaibjwf92eBQG8IhUFhiS4-_XjKRAR5FGnYrwkqJzkQJUan8_8SQqK7OVrf4BYqwrMmrHBzIKsSgJLsPV8mi8ryswqHyHo341bTWbBQo?purpose=inline)

## **Θ — Le Silencieux**

Interrompt les intentions, suspend les actions et efface temporairement les objectifs.

Spécialité : neutralisation

Les Gardiens ne combattront jamais directement. Tous leurs pouvoirs devront respecter la règle fondamentale du jeu : agir exclusivement sur les esprits.

# **VI. Interface de combat**

Contrairement à SYR.ACUSE, les personnages devront pouvoir évoluer librement dans l'arène, avec des déplacements, des collisions, des interactions et des animations simultanées.

Schéma fonctionnel de l'arène en paysage — non définitif.

Le joueur pourra sélectionner directement un ennemi, consulter ses caractéristiques, choisir un pouvoir, le maintenir sous contrôle, lui donner une instruction ou libérer son esprit.

Les informations importantes devront apparaître sans quitter l'arène.

### **Ressources pendant un assaut**

- **Intégrité de l'Arche** : condition de survie.
- **Énergie quantique** : ressource nécessaire à l'utilisation des pouvoirs.
- **Bande passante psychique** : capacité maximale de contrôle simultané.
- **Cohérence** : stabilité des manipulations en cours.
- **Adaptation ennemie** : résistance collective développée au cours de l'assaut.

# **VII. Première simulation du système de contrôle**

Voici une proposition interactive permettant d'expérimenter le principe de bande passante psychique avant de concevoir le moteur complet.

### **Prototype — Console de l'Arche**

Arche IArche IIArche III

Bande passante disponible

# **60 / 60**

Contrôles actifs

# **0**

**Se prendre pour une poule**

Un adversaire

5 BP

**Retournement**

Un combattant

15 BP

**Domination du chef**

Un chef de clan

35 BP

**Contagion mentale**

Un groupe

25 BP

**Contrôle collectif**

Une formation

45 BP

Libérer tous les esprits

Les valeurs sont provisoires. L'objectif est que le joueur arbitre entre une multitude de petites perturbations et la manipulation coûteuse d'un individu influent.

# **VIII. Intelligence artificielle des ennemis**

C'est probablement le chantier le plus important du nouveau jeu.

Il faudra séparer les intentions naturelles de l'ennemi des instructions imposées par l'Arche.

Cette séparation permettra d'ajouter des centaines de pouvoirs sans devoir réécrire l'intelligence artificielle de chaque personnage.

Je propose également une **mémoire évolutive collective**. À chaque époque, les humains conserveront certaines connaissances acquises lors des précédentes rencontres avec l'Arche.

La difficulté ne progressera donc pas uniquement par l'augmentation des points de vie ou du nombre d'ennemis. Elle progressera également par leur capacité à s'organiser et à s'adapter.

# **IX. Architecture technique**

Nous conserverons les langages utilisés pour SYR.ACUSE, mais introduirons un véritable moteur de jeu modulaire.

| Technologie           | Fonction                                                 |
| --------------------- | -------------------------------------------------------- |
| HTML5                 | Structure des interfaces                                 |
| CSS3                  | Thèmes, menus, interfaces adaptatives                    |
| JavaScript ES Modules | Moteur, intelligence artificielle et interactions        |
| Canvas 2D             | Rendu de l'arène, personnages et effets                  |
| WebGL                 | Évolution éventuelle du moteur de rendu                  |
| Web Audio API         | Ambiances, musique et effets sonores                     |
| PHP                   | API serveur                                              |
| MariaDB / InnoDB      | Comptes, progression et sauvegardes                      |
| IndexedDB             | Sauvegardes locales et file d'attente de synchronisation |
| JSON                  | Catalogue de pouvoirs, ennemis, traductions et chapitres |
| Tauri / Rust          | Transformation ultérieure en application native          |
| Git                   | Gestion des versions                                     |
| Playwright            | Tests automatisés des interfaces                         |

Nous partirons sur une représentation **2D ou 2,5D avec profondeur simulée**, plus adaptée à une première version web fonctionnant également sur des smartphones modestes.

## **1. Organisation des fichiers**

```
ARKHE/
├── web/
│   ├── index.html
│   ├── VERSION
│   ├── manifest.webmanifest
│   ├── css/
│   │   ├── tokens.css
│   │   ├── layout.css
│   │   ├── responsive.css
│   │   ├── components/
│   │   └── themes/
│   ├── js/
│   │   ├── core/
│   │   ├── engine/
│   │   ├── entities/
│   │   ├── ai/
│   │   ├── powers/
│   │   ├── guardians/
│   │   ├── combat/
│   │   ├── animations/
│   │   ├── audio/
│   │   ├── progression/
│   │   ├── storage/
│   │   ├── network/
│   │   └── ui/
│   ├── data/
│   │   ├── powers.json
│   │   ├── guardians.json
│   │   ├── enemies.json
│   │   ├── eras.json
│   │   └── waves.json
│   ├── locales/
│   └── assets/
│       ├── manifest.json
│       ├── backgrounds/
│       ├── characters/
│       ├── sprites/
│       ├── guardians/
│       ├── effects/
│       ├── audio/
│       └── icons/
├── server/
│   ├── public/
│   │   └── api.php
│   ├── src/
│   ├── config/
│   ├── migrations/
│   └── storage/
├── android/
│   └── src-tauri/
├── tests/
├── tools/
├── docs/
├── releases/
├── CHANGELOG.md
├── UPDATE_RULES.md
└── README.md
```

Il n'existera qu'une seule source de référence pour le frontend. Le processus de compilation Android utilisera cette source, sans maintenir une seconde copie éditable du jeu.

## **2. Séparation du moteur**

| Module              | Responsabilité                          |
| ------------------- | --------------------------------------- |
| GameLoop            | Cadencement de la simulation            |
| EntityManager       | Création et suppression des personnages |
| AIEngine            | Décisions naturelles des adversaires    |
| MindControlEngine   | Gestion des instructions psychiques     |
| BehaviorSystem      | Exécution des comportements             |
| WaveManager         | Composition et déclenchement des vagues |
| AnimationManager    | Coordination des animations             |
| Renderer            | Affichage graphique                     |
| InputManager        | Souris, clavier et tactile              |
| AudioManager        | Gestion sonore                          |
| SaveManager         | Sauvegarde et restauration              |
| NetworkManager      | Communication avec le serveur           |
| UIManager           | Navigation, fenêtres et menus           |
| LocalizationManager | Gestion des langues                     |
| AssetManager        | Chargement des ressources               |

Le moteur de simulation sera indépendant du rendu graphique. Nous pourrons ainsi simuler des milliers de batailles automatiquement, sans charger les images, afin de vérifier les comportements et l'équilibrage du jeu.

# **X. Architecture graphique**

L'une des difficultés majeures de SYR.ACUSE a été l'accumulation de ressources visuelles, de dimensions et de variantes.

Nous définirons dès le départ les formats de référence.

| Ressource               | Format proposé             |
| ----------------------- | -------------------------- |
| Fond paysage            | 2340 × 1080 px             |
| Fond portrait           | 1080 × 2107 px             |
| Personnage maître       | 1024 × 1024 px transparent |
| Sprite standard         | 256 × 256 px               |
| Sprite haute définition | 512 × 512 px               |
| Icône de pouvoir        | 256 × 256 px               |
| Icône d'application     | 1024 × 1024 px             |
| Illustration narrative  | 1920 × 1080 px             |
| Format de diffusion     | WebP, PNG si nécessaire    |

Les fonds resteront indépendants de l'interface et les personnages seront indépendants des fonds.

## **Animation des personnages**

[StoneAge: Idle Adventure](https://images.openai.com/static-rsc-4/2uLuengEiwnZ4huVu5uknQvCpbyol3zNvlaNQz9jk7q0w66ifsoAuP2IfSo3IP6S6BqEzCgJF4wjHEVvMLKVNV-dRs7XApxO1g_Qhy6EtWaPUygbpP9lhVM52p18X-Q6Ti-zTt2pN37hCnY6tenPdcDSS521A1R-si196lJJu7M?purpose=inline)

Repos

[La animación digital: explora las últimas tendencias y técnicas | ESDESIGN](https://images.openai.com/static-rsc-4/cVCM5EGUHRNiV8WvpdrlywtvPyh-qYC8UWqaiWx34a3VROM68dGQF1PfrydqiPM2cFNW9aLKjl-duN9leZa9blfuRfrEOrINh-iCzPf-NDQJRxFcviqu4s_fbL8KcHpERbKFM5CCH_FoC5v4uVz9XN_9GroUCkNMoZ8ajufF1kk?purpose=inline)

Course

[Sanatsal, Animasyon, Galeri](https://images.openai.com/static-rsc-4/q2XkPW3IGpiEMaYkCgL9tObu8Jxiv34ytQIfU1VmtnCb_3kBIsCL3FfJVXAVqXdQM337uigzTb16MhZeJ7gx8sQXgOwK3jAq3hTB8zdgDtaOUQKVANgE5rM76fcDKsxW185R63wTsHPoW1jryc4_rp4QTzgX0HBYbRFVUioHN14?purpose=inline)

Poule

[Neanderthal ballet](https://images.openai.com/static-rsc-4/dWQLFjcZs-2ab1G06fBsetOF2crQkjiMNN70BmY_VS5PvEzd9amAONVL93lpIOpDmrFZEAejgNldKLe5BPzKi1vewQDKcu5FeKzxk1iH7YGZHwk3M9vPw6F3wC2f5-MjTLUHVyFqyC4eNCPvPWpdGL-reGnOkS7ZNF2VhH012W-TMHuvZpgoOvnqfrEHvgt2?purpose=inline)

Danse

Ces illustrations sont des références de poses, pas encore des sprites exploitables.

Chaque comportement devra être associé à une animation compatible avec le squelette du personnage. À terme, une animation de danse pourra être réutilisée par un Homo sapiens, un légionnaire, un chevalier ou un soldat du futur.

Cela nous évitera de générer individuellement des milliers d'images pour chaque combinaison possible.

# **XI. Progression et récompenses**

Je propose six axes de progression indépendants.

| Progression               | Avantage                      |
| ------------------------- | ----------------------------- |
| Niveau de l'Arche         | Capacité énergétique          |
| Niveau des Gardiens       | Maîtrise des pouvoirs         |
| Bibliothèque mentale      | Nouveaux comportements        |
| Synchronisation           | Nombre d'esprits contrôlables |
| Connaissance humaine      | Analyse des adversaires       |
| Progression chronologique | Déverrouillage des époques    |

Un joueur pourra se spécialiser dans la domination, la manipulation collective ou l'absurdité.

## **Récompenses secrètes**

| Accomplissement       | Condition                                        |
| --------------------- | ------------------------------------------------ |
| Le Poulailler         | Transformer une vague entière en poules          |
| Le Grand Bal          | Faire danser tous les ennemis présents           |
| Le Faux Messie        | Faire adorer une pierre par un clan entier       |
| La Guerre sans guerre | Remporter une bataille sans aucune perte humaine |
| Le Dernier Idiot      | Faire fuir tous les adversaires sauf un          |
| Le Chef des chefs     | Contrôler simultanément tous les commandants     |
| L'Illusion parfaite   | Gagner sans que les ennemis atteignent l'Arche   |
| L'Invisible           | Gagner en ne manipulant qu'un seul individu      |

Ces accomplissements devront être définis dans un catalogue de données plutôt que codés directement dans les fenêtres de récompenses.

# **XII. Serveur et sécurité**

Nous ne reproduirons pas le développement tardif de l'infrastructure serveur.

Même si les premières versions seront jouables hors connexion, nous définirons dès le départ les contrats de communication entre le jeu et le serveur.

**Navigateur / Android**

HTML · CSS · JS · Canvas

**IndexedDB**

Mode hors ligne

**API HTTPS**

Authentification

**PHP**

Règles et permissions

**MariaDB**

Stockage transactionnel

Les résultats d'une partie hors ligne ne devront pas être présentés comme des résultats homologués par le serveur. Le moteur déterministe permettra éventuellement de vérifier les parties classées à partir de leur état initial et du journal des commandes.

Nous intégrerons également la protection des routes, les requêtes SQL préparées, les transactions atomiques, la limitation du nombre de requêtes, la récupération après coupure réseau, l'isolation des comptes et la supervision privée des ressources serveur.

L'authentification Google, la coopération et les achats pourront être introduits ultérieurement sans modifier le fonctionnement interne du moteur.

# **XIII. Règles de développement obligatoires**

Nous rédigerons un fichier `UPDATE_RULES.md`, applicable à chacune de nos livraisons.

### **Contrôle avant livraison**

0/15

Vérifier la version réelle des sources avant toute modification.

Ne jamais repartir d'une ancienne version sans autorisation.

Ne jamais écraser une fonctionnalité sans rapport avec la modification.

Incrémenter la version et renseigner le CHANGELOG.

Ne placer aucun texte d'interface en dur hors du système de traduction.

Vérifier toutes les langues prises en charge.

Tester systématiquement le portrait et le paysage.

Tester les interactions tactiles et à la souris.

Auditer les nouvelles ressources graphiques.

Tester les sauvegardes et la reprise après interruption.

Tester les accès serveur et l'isolation des comptes.

Ne jamais placer de secrets ou de bases privées dans les fichiers publics.

Ne jamais embarquer les archives ou anciens APK dans le frontend.

Livrer les fichiers finaux aux chemins correspondants, sans script de patch.

Distinguer les tests réellement exécutés des validations restant à effectuer.

&#x20;Copier la checklist

# **XIV. Objectifs de performance**

Il faudra anticiper un problème qui était moins important dans SYR.ACUSE : l'affichage simultané de nombreux personnages animés.

| Indicateur                           | Objectif initial                           |
| ------------------------------------ | ------------------------------------------ |
| Fluidité nominale                    | 60 FPS                                     |
| Mode économie                        | 30 FPS                                     |
| Simulation logique                   | 30 mises à jour par seconde                |
| Première capacité d'arène            | 100 ennemis simultanés                     |
| Objectif à terme                     | 500 ennemis simultanés sur matériel adapté |
| Chargement des ressources            | Progressif par chapitre                    |
| Appels réseau pendant le combat solo | Aucun appel indispensable                  |
| Sauvegarde                           | Entre les vagues et aux points de contrôle |
| Reprise de partie                    | Restaurer l'état cohérent le plus récent   |

Ces chiffres constituent des objectifs de conception et non des performances déjà mesurées.

Nous utiliserons notamment des atlas de sprites, le recyclage des entités, l'indexation spatiale et une fréquence de calcul indépendante de la fréquence d'affichage.

# **XV. Feuille de route**

1

Version 0.0.1

**Fondations**

Arborescence, règles de développement, moteur, versionnage, langues et ressources.

2

Version 0.0.2

**Première arène**

Arche, terrain, déplacements, collisions et apparition des ennemis.

3

Version 0.0.3

**Contrôle mental**

Sélection des individus et premiers comportements imposés.

4

Version 0.0.4

**Intelligence collective**

Réactions entre ennemis, influence des chefs et combinaisons de pouvoirs.

5

Version 0.0.5

**Les Gardiens**

Pouvoirs spécialisés, énergie et bande passante psychique.

6

Version 0.0.6

**Vagues d'assaut**

Difficulté, victoire, défaite, récompenses et reprise.

7

Version 0.0.7

**Identité visuelle**

Personnages définitifs, animations, décors et univers sonore.

8

Version 0.0.8

**Infrastructure serveur**

MariaDB, authentification, synchronisation et monitoring.

9

Version 0.0.9

**Validation multiplateforme**

Tests de performance, compatibilité mobile, langues et sauvegardes.

10

Version 0.1.0

**Première Alpha**

Chapitre des Premiers Hommes entièrement jouable.

11

Version 0.2.0

**Évolution des civilisations**

Introduction des époques suivantes et adaptation collective.

12

Version 0.3.0

**Application Android**

Compilation Tauri, tests physiques et préparation à la distribution.

# **XVI. Pistes d'innovation à long terme**

| Système                | Concept                                                           |
| ---------------------- | ----------------------------------------------------------------- |
| Laboratoire mental     | Tester librement des comportements sur des personnages            |
| Mode bac à sable       | Composer ses propres vagues d'assaillants                         |
| Gardiens coopératifs   | Plusieurs joueurs contrôlent des Gardiens différents              |
| Éditeur comportemental | Combiner des instructions pour inventer de nouveaux pouvoirs      |
| Évolution culturelle   | Les civilisations développent des réactions spécifiques à l'Arche |
| Effet papillon         | Certaines décisions modifient les civilisations futures           |
| Archives quantiques    | Consulter les événements marquants des batailles                  |
| Replays                | Rejouer et partager les batailles les plus absurdes               |
| Fins alternatives      | Modifier le destin de l'humanité par ses choix                    |
| Origine secrète        | Découvrir progressivement les véritables créateurs de l'Arche     |

Nous pourrions même envisager que deux joueurs ayant commencé à la même époque découvrent des civilisations futures différentes, en fonction de la manière dont ils ont défendu l'Arche.

# **XVII. Périmètre de la toute première version**

[Die Reise des Höhlenmenschen ins fremde Paradies](https://images.openai.com/static-rsc-4/f4KDwKsE7CyPJ00oKmqabAtLKGBmcqOWndi7enVuU3rsA3su-i6A5-wo3gekD6OdB9TFyD8TtVSFAVEOQt4XZYMfe5-5SYpRT8CUj4KbJtnwXvrD6HwwjoqWLYlzWlLWuVzdTiJXXzgLD3MzpvEdNgn-SryxiOBu-9HTaV75GVY?purpose=inline)

[whudat.de](https://www.whudat.de/die-reise-des-hoehlenmenschen-ins-fremde-paradies-wie-wir-uns-in-kuenstlichem-glueck-verlieren/?utm_source=chatgpt.com)

# **ARKHÉ — 0.0.1**

Les fondations

# **1**

Arche

# **1**

Gardien

# **1**

Environnement préhistorique

# **3**

Premiers comportements

**Premiers pouvoirs fonctionnels**

- Retourner un ennemi contre ses alliés.
- Lui faire croire qu'il est une poule.
- Lui faire perdre sa coordination et adopter une démarche absurde.

L'objectif sera de construire un prototype technique minimal mais extensible, avant d'investir dans la production massive d'illustrations et d'animations.

**Limites de l'analyse :** j'ai retrouvé les spécifications, les audits et plusieurs documents techniques de SYR.ACUSE, mais pas les dernières archives complètes de son code source. Il s'agit donc d'un retour d'expérience documenté, et non d'un nouvel audit exhaustif du code de la version 1.2.152. Le nom ARKHÉ, le moteur Canvas 2D, les six Gardiens, les paramètres d'équilibrage et le découpage des chapitres sont également des propositions à valider.

La priorité sera de construire un moteur capable d'accueillir nos futures idées, plutôt qu'un jeu dont chaque nouvelle idée nécessiterait de reconstruire le moteur. C'est l'enseignement principal que je retiens du développement de SYR.ACUSE.