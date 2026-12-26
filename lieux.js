// Les lieux de Valdoré : textes et images partagés par l'accueil et le wiki.
// Les numéros des cartes viennent des plans du jeu (JEU.plans, écrit par donnees_site.rb).

// La carte de la région : x et y en cases (32 × 21), comme dans le jeu
const REGION = [
  { id: "bourg", nom: "Bourg-Brume", x: 3.5, y: 16.5, img: "vues/v_port.png", texte: "Un port de pêche dans la brume, au pied des falaises. C'est ici que tu vis, à côté du phare dont la lampe brûle depuis vingt ans.", lien: "bourg" },
  { id: "route1", nom: "Route 1", x: 6.5, y: 15.5, img: "vues/v_r1b.png", texte: "Le Sentier des Brumes, puis les Vergers : des ponts, une ferme, un moulin, et un relais de Lumen là où il n'y avait rien hier.", lien: "route1" },
  { id: "saule", nom: "Ville-Saule", x: 10, y: 14.5, img: "vues/v_lac.png", texte: "La grande ville des saules et des jardins, avec son lac, sa tour, son musée et son dojo. Lise y tient la première arène.", lien: "saule" },
  { id: "route2", nom: "Route 2", x: 13.1, y: 14.9, img: "vues/v_r2b.png", texte: "Le Val des Cascades, puis la Forêt de la Saule, rouge et dorée. Lumen y a construit un barrage, et la rivière n'est plus tout à fait une rivière.", lien: "route2" },
  { id: "grottes", nom: "Grottes de Silex", x: 15.9, y: 15.7, img: "vues/v_g2.png", texte: "Une vieille mine fermée depuis sept ans. Des rails, des cristaux tièdes, et de la lumière là où il ne devrait plus y en avoir.", lien: "grottes" },
  { id: "silex", nom: "Hameau de Silex", x: 17.8, y: 15.4, img: "vues/jour_forge.png", texte: "Un village de mineurs au fond d'un cirque de pierre. On y mange à la même table, et Bastien y défend l'arène de type Roche.", lien: "silex" },
  { id: "route3", nom: "Route 3", x: 19.9, y: 17.2, img: "vues/v_cor2.png", texte: "La Corniche, puis les Salines : un sémaphore, une épave, un clocher sous la mer et des bassins de sel roses, blancs et bleus.", lien: "route3" },
  { id: "corail", nom: "Port-Corail", x: 22, y: 17.5, img: "vues/v_cplage.png", texte: "La grande ville du bord de mer : sa plage, ses docks, son théâtre. Depuis l'hiver, des gens s'y lèvent la nuit et marchent dans l'eau.", lien: "corail" },
  { id: "marais", nom: "Marais-Cendre", x: 27.5, y: 14.5, prevu: 1, texte: "Un village sur pilotis, au pied d'un volcan éteint. C'est la prochaine étape, après Port-Corail." },
  { id: "stade", nom: "Arène de Valdoré", x: 28.5, y: 5.5, prevu: 1, texte: "Le vieux stade de l'ancienne Ligue, à l'abandon." },
  { id: "lumen", nom: "Cité Lumen", x: 19, y: 10, prevu: 1, img: "cine/lumen.png", texte: "La grande ville moderne, au bord du Lac de la Saule. Tout y brille, et tout y appartient au Consortium." },
  { id: "givre", nom: "Givrecime", x: 18.5, y: 4.5, prevu: 1, texte: "Un village de haute montagne, sous le glacier." },
  { id: "haut", nom: "Haut-Écho", x: 11.5, y: 5.5, prevu: 1, texte: "Le dernier village avant le sommet." },
  { id: "mont", nom: "Mont Écho", x: 7, y: 9, prevu: 1, img: "cine/ascension.png", texte: "La montagne où Aurèle a disparu. Depuis, elle parle." },
  { id: "ligue", nom: "Cité de la Ligue", x: 4.5, y: 3, prevu: 1, texte: "La ville du Grand Tournoi, sur son cap. Celui qui le gagne devient Champion de Valdoré." }
];

// Les bâtiments : [clé du plan, nom, texte, image de l'intérieur]
const BATIMENTS = {
  bourg: [
    ["maison_heros", "Ta maison", "Ta chambre, ta télé et ton lit. Dors un peu : ton équipe se réveille en pleine forme.", "i_bourg_maison_heros"],
    ["labo", "Le laboratoire", "La Professeure Tanneur y étudie les échos. Elle te confie ton premier Pokémon et ton Pokédex.", "i_bourg_labo"],
    ["maison_odile", "Chez Grand-mère Odile", "Une ancienne Championne, son trophée terni et Pelote, son Miaouss. Elle a des chaussures pour toi.", "i_bourg_maison_odile"],
    ["maison_vasseur", "Chez les Vasseur", "La maison de Noa. Sur le meuble, une photo : Aurèle, onze ans, le jour du départ.", "i_bourg_maison_vasseur"],
    ["centre_soins", "Le Centre Pokémon", "Il soigne ton équipe gratuitement. C'est la seule chose que Lumen n'a pas rachetée ici.", "i_bourg_centre_soins"],
    ["boutique", "La Boutique", "Poké Balls et soins. Tout porte le logo de Lumen, même le robot de caisse.", "i_bourg_boutique"],
    ["phare", "Le phare", "Hélène y tient un journal. Jour après jour, il dit la même chose : « La lampe brûle. »", "i_bourg_phare"],
    ["chapelle", "La Chapelle des Absents", "Pour ceux que la mer n'a pas rendus. Un des six lieux des légendes.", "i_l_chapelle"],
    ["auberge", "L'Auberge du dernier bateau", "Une nuit soigne l'équipe. Nour, une voyageuse, échange une Pierre Soleil contre deux légendes.", "i_l_auberge"],
    ["chantier", "Le chantier naval", "Goulven a fini son bateau. Il ne lui manque qu'un nom, et une bonne raison de partir.", "i_l_chantier"],
    ["maison_conteuse", "Chez Mamm Enora", "La conteuse du bourg. Elle connaît toutes les histoires, sauf la fin d'une berceuse.", "i_l_maison_conteuse"],
    ["maison_capitaine", "Chez le capitaine Kermadec", "Retraité. Ne pas déranger, sauf pour parler bateaux.", "i_l_maison_capitaine"],
    ["maison_filets", "La maison des filets", "Ronan échange deux Poké Balls contre une Filet Ball. La ramendeuse achète les Perles 1 200 Pokédollars.", "i_l_maison_filets"],
    ["maison_orange", "Chez Madame Kerbrat", "Couture et retouches. Elle cherche trois vieux boutons : c'est la quête « Bleu de Ligue ».", "i_bourg_maison_orange"],
    ["maison_pecheur_1", "Chez Gwen", "Une couronne d'algues à la porte, pour la chance. Gwen attend des nouvelles d'un bateau.", "i_bourg_maison_pecheur_1"],
    ["maison_pecheur_2", "Le Cabinet des Curiosités", "Quarante ans de trouvailles rejetées par la mer, et une pierre noire descendue de la montagne.", "i_bourg_maison_pecheur_2"],
    ["maison_pecheur_3", "Chez les Morvan", "Lou a dessiné le monsieur qui chante en haut de la montagne. Sa mère dit que c'est le vent.", "i_bourg_maison_pecheur_3"],
    ["cabane", "La cabane de Yann", "Des filets, des leurres et une vieille photo de la criée, quand il restait trente bateaux.", "i_bourg_cabane"],
    ["criee", "La criée", "Trente casiers, cinq noms. Le vieux Job y vient tous les matins pour que l'endroit n'oublie pas à quoi il sert.", "i_bourg_criee"]
  ],
  saule: [
    ["arene", "L'arène de Lise", "Le Jardin des Quatre Sources, première arène de Valdoré.", "../vues/a_lise"],
    ["centre", "Le Centre Pokémon", "Il soigne ton équipe gratuitement.", "i_saule_centre"],
    ["boutique", "La Boutique", "Des Super Potions, des graines et trois CT.", "i_saule_boutique"],
    ["halle", "La halle aux graines", "Trois marchands, un seul toit : des Balls, des baies et des objets rares.", "i_l_halle"],
    ["serre", "La serre de Clémence", "La mère de Noa y fait pousser ce qui veut bien pousser.", "i_saule_serre"],
    ["maison_fleury", "Chez les Fleury", "De l'huile de tournesol et un vieux bouton : deux quêtes passent par ici.", "i_saule_maison_fleury"],
    ["maison_timeo", "Chez les Renard", "La maison de Timéo. La boîte aux lettres déborde de factures.", "i_saule_maison_timeo"],
    ["bureau_lumen", "Le bureau foncier de Lumen", "Deux guichets, un formulaire 11-B. Prends un ticket, et de la patience.", "i_saule_bureau_lumen"],
    ["tour", "La Tour des Murmures", "On y laisse ce qu'on n'arrive pas à dire. Un des six lieux des légendes.", "i_l_tour_haut"],
    ["ecole", "L'école", "Cinq questions sur les types. Sans faute, tu gagnes la Ceinture Pro.", "i_l_ecole"],
    ["musee", "Le Musée de la Mémoire", "Entrée libre. La conservatrice Irma pense qu'un de ses objets est faux.", "i_l_musee"],
    ["pension", "La pension de Mamie Prune", "Elle garde deux Pokémon, et parfois un Œuf t'attend au retour.", "i_l_pension"],
    ["salon_the", "Le salon de thé", "Camélia soigne ton équipe et lit l'avenir dans les feuilles.", "i_l_salon_the"],
    ["dojo", "Le dojo", "Bats Sven et Milène, et Maître Goran ouvrira peut-être un œil. Son équipe va jusqu'au niveau 23 ; il donne le Bandeau Muscle.", "i_l_dojo"],
    ["maison_juge", "Chez le Juge Théobald", "Il change le surnom de tes Pokémon.", "i_l_maison_juge"],
    ["maison_jumelles", "Chez Zoé et Zélie", "Deux jumelles, trois énigmes et un Super Bonbon.", "i_l_maison_jumelles"],
    ["maison_collection", "Chez Eusèbe", "Un collectionneur qui échange une pierre d'évolution contre une autre.", "i_l_maison_collection"],
    ["maison_peintre", "L'atelier de Violaine", "Trois toiles sans modèle. Montre-lui le bon Pokémon : elle paie chaque pose.", "i_l_maison_peintre"],
    ["brocante", "La brocante d'Hippolyte", "Tout ici a servi à quelqu'un. Une boîte à musique s'arrête une note trop tôt.", "i_l_brocante"]
  ],
  silex: [
    ["arene", "L'arène de Bastien", "La Vieille Carrière, deuxième arène de Valdoré.", "../vues/a_bastien"],
    ["centre", "Le Centre Pokémon", "Il soigne ton équipe gratuitement.", "i_silex_centre"],
    ["boutique", "La Boutique", "Des Super Balls, des Rappels et trois CT.", "i_silex_boutique"],
    ["cantine", "La cantine", "Rosa sert tout le monde, et chacun paie ce qu'il peut.", "i_silex_cantine"],
    ["bastien", "Chez Bastien", "Le Champion habite là. Il propose toujours à boire avant de se battre.", "i_silex_bastien"],
    ["veuve", "Chez Madame Aubry", "La maison de la petite Nine et de sa mère. Il manque quelqu'un à table.", "i_silex_veuve"],
    ["atelier", "L'atelier d'Odette", "La mécanicienne se souvient très bien de la pompe de la mine.", "i_silex_atelier"],
    ["ancien", "Chez le vieil Anatole", "Soixante ans sous terre. La montagne répète ce qu'on lui dit, avec beaucoup de retard.", "i_silex_ancien"],
    ["bains", "Les Bains de la Braise", "Ils soignent ton équipe et la rapprochent de toi, pour 250 Pokédollars.", "i_l_bains"],
    ["forge", "La forge", "Ulrich vend des Balls spéciales. Montre un Pokémon Feu à Tess : elle te donne cinq Masse Ball.", "i_l_forge"],
    ["maison_brulee", "La maison brûlée", "Mathilde y vit encore. Elle a quelque chose à te confier.", "i_l_maison_brulee"],
    ["dortoir", "Le dortoir", "Le mineur Gus marche en dormant. Réveille-le dehors, puis va voir Léon.", "i_l_dortoir"],
    ["geologue", "Chez Wilfried", "Trente ans qu'il enseigne que la roche ne répond pas. Fais-le douter.", "i_l_geologue"],
    ["seuil", "Le Seuil des Géants", "Une porte que personne n'a construite. Un des six lieux des légendes.", "i_l_seuil"]
  ],
  vergers: [
    ["ferme", "La ferme des vergers", "Pépé Barnabé, Mémé Lucienne et un apprenti qui a peur de la pâte à tarte.", "i_corail_ferme"],
    ["moulin", "Le moulin à vent", "Firmin, le meunier, a trouvé quelque chose de coincé dans la meule. C'est une Pierre Dure.", "i_corail_moulin"]
  ],
  cascades: [
    ["moulin_eau", "Le moulin à eau", "Agathe, la menuisière, retaille les dents de la roue. Elle donne une Graine Miracle.", "i_corail_moulin_eau"]
  ],
  route3: [
    ["semaphore", "Le sémaphore", "Ronan y tient la veille, pendant que Théophraste prend l'air sur le même banc depuis quarante ans. Il donne les Lunettes Sages.", "i_corail_semaphore"]
  ],
  salines: [
    ["saunier", "La maison des sauniers", "Nanon parle à son beau-frère Jakez. Il ne répond plus : il écoute la mer.", "i_corail_saunier"]
  ],
  corail: [
    ["villa_peintre", "La villa d'Isidro", "Il peint la mer depuis vingt ans. Trouve le bon titre pour sa grande toile, et il t'offre de l'Eau Mystique.", "i_corail_villa_peintre"],
    ["clarisse", "Chez Mademoiselle Clarisse", "Elle poste des lettres dans la mer depuis quarante ans. La mer répond parfois.", "i_corail_clarisse"],
    ["hotel", "L'Hôtel des Embruns", "400 Pokédollars la nuit : ton équipe est soignée. À ta deuxième nuit, Ophélie t'offre un Encens Vague.", "i_corail_hotel"],
    ["villa_rose", "La villa rose", "Une pianiste a perdu une note. Si tu connais la berceuse, aide-la à finir son morceau : elle donne le Grelot Zen.", "i_corail_villa_rose"],
    ["maison_dune", "La maison de la dune", "Une famille où tout le monde fait semblant. Reviens après la nuit de garde : la mère te donne les Restes.", "i_corail_maison_dune"],
    ["glacier", "Chez Nino, le glacier", "Une glace par jour pour toute l'équipe, à 300 Pokédollars. La première fois, il ajoute deux Glaces Volutes.", "i_corail_glacier"],
    ["surf", "La boutique de surf", "Pas une vague depuis janvier. Place un Pokémon Eau en tête d'équipe : le patron t'offre l'Encens Mer.", "i_corail_surf"],
    ["centre", "Le Centre Pokémon", "Il soigne ton équipe gratuitement, même la nuit. Surtout la nuit.", "i_corail_centre"],
    ["boutique", "La Boutique", "Des Hyper Balls, des Hyper Potions, des Total Soin et trois CT.", "i_corail_boutique"],
    ["aquarium", "L'aquarium", "Corail, la biologiste, pose trois questions. Les réponses sont sur les étiquettes des bassins.", "i_corail_aquarium"],
    ["theatre", "Le théâtre de la Coquille", "Célestin Dorval prépare le premier Gala de la ville, pour la septième année de suite.", "i_corail_theatre"],
    ["arene", "L'arène de Marine", "Les Écluses, troisième arène de Valdoré. Elle est fermée depuis janvier.", "../vues/a_marine"],
    ["matthias", "La baraque de Matthias", "Un ferrailleur bourru, un bateau en morceaux et une vieille dette.", "i_corail_matthias"],
    ["passeur", "La maison du passeur", "Perig fait la traversée jusqu'à l'îlot du clocher. Il ne parle que du temps qu'il fait.", "i_corail_passeur"],
    ["secours", "Le poste de secours", "Keo, l'adjoint de Marine, fait du thé et tient le compte des repêchés. Il donne des Total Soin et des Hyper Potions.", "i_corail_secours"],
    ["capitainerie", "La capitainerie", "Le bureau du directeur Vauquelin et de son tampon « REFUSÉ ».", "i_corail_capitainerie"],
    ["hangar", "Le hangar n° 4", "Entrée interdite. Quelque chose y bourdonne tout bas, et ce n'est pas une machine à café.", "i_corail_hangar"],
    ["dockers", "La maison des dockers", "On y joue aux cartes en attendant la fin de la grève. Dans le café, la cuillère tient debout.", "i_corail_dockers"],
    ["basile", "Chez Basile", "Le frère d'Ewen, le pêcheur de Bourg-Brume. Une nuit, il a marché dans l'eau. Il en est revenu.", "i_corail_basile"]
  ]
};

// Les cartes du wiki : cadre en cases (x, y, largeur, hauteur) et autres repères
const CARTES = {
  bourg: { cadre: [8, 8, 84, 62] }, saule: { cadre: [4, 4, 92, 80] }, silex: { cadre: [5, 4, 70, 74] },
  route1: { cadre: [0, 8, 84, 46], lieux: [[37, 34, "La randonneuse, qui soigne ton équipe"], [52, 28, "Le relais de Lumen et son agent"], [28, 12, "Le Cercle des Rainettes"], [82, 19, "Vers les Vergers"]],
    tresors: { potion: "Potion", poke_balls: "2 Poké Balls", antidote: "Antidote", ct_echo: "CT49 Écho, derrière les petits arbres", ct_roche: "CT39 Tomberoche, derrière les rochers", bonbon: "Super Bonbon, derrière les petits arbres" } },
  route2: { cadre: [0, 5, 98, 52], lieux: [[2, 29, "Vers le Val des Cascades"], [40, 29, "Le pont-barrage"], [55, 26, "L'herboriste, qui soigne ton équipe"], [36, 40, "Le garde et le Poissirène échoué"], [36, 15, "L'Arbre aux Noms"], [84, 26, "L'entrée des Grottes de Silex"]],
    tresors: { super_potion: "Super Potion", super_ball: "2 Super Balls", ct: "CT27 Retour", huile: "Huile", rappel: "Rappel, derrière un rocher", pierre: "Pierre Plante" } },
  grottes: { cadre: [0, 0, 84, 66], lieux: [[5, 59, "Vers la Route 2"], [9, 25, "Premier générateur"], [54.5, 51, "Second générateur"], [47, 31, "La grille électrique"], [59, 19, "La galerie murée"], [60, 8, "La Salle des Orgues"], [77, 50, "Vers le Hameau de Silex"]],
    tresors: { fer: "Fer", perle: "Perle", soin: "Guérison", ct: "CT78 Piétisol", etoile: "Morceau d'Étoile, derrière la galerie murée", corde: "Corde Sortie" } },
  arene1: { cadre: [22, 66, 21, 52], lieux: [[32, 113, "L'entrée"], [33, 104, "Les vannes du labyrinthe"], [32, 94, "Le parterre des saisons"], [32, 82, "Les neuf lys"], [32, 71, "Lise"]] },
  arene2: { cadre: [67, 2, 40, 98], lieux: [[86, 93, "L'entrée"], [86, 68, "Les wagonnets"], [86, 46, "Les gongs"], [86, 30, "La balance"], [86, 13, "Bastien"]] },
  vergers: { cadre: [0, 6, 106, 52], lieux: [[2, 29, "Vers le Sentier des Brumes"], [63, 33, "Doucette, l'apicultrice, et ses ruches"], [56, 26, "La fermière Hortense, qui soigne ton équipe"], [103, 21, "Vers Ville-Saule"]],
    tresors: { baie: "3 Baie Oran", potion: "Potion", filet: "2 Filet Ball", ct: "CT45 Attraction", super_potion: "Super Potion", encens: "Encens Fleur", miel: "Miel" } },
  cascades: { cadre: [0, 0, 112, 66], lieux: [[2, 29, "Vers Ville-Saule"], [88, 21, "Le campement et sa conteuse"], [58, 21, "Le poète"], [109, 31, "Vers la Forêt de la Saule"]],
    tresors: { super_potion: "Super Potion", filet: "2 Filet Ball", ether: "Huile", poudre: "Poudre Claire", ct: "CT40 Aéropique", pierre_eau: "Pierre Eau", super_ball: "3 Super Balls", huile: "Huile", repousse: "Super Repousse" } },
  route3: { cadre: [0, 4, 124, 50], lieux: [[2, 24, "Vers le Hameau de Silex"], [25, 33, "Le banc de Théophraste"], [54, 37, "L'épave"], [35, 46, "L'îlot du clocher"], [108, 19, "Le rocher à pousser avec Force"], [121, 31, "Vers les Salines"]],
    tresors: { hyper_potion: "Hyper Potion", super_ball: "3 Super Balls", ct: "CT62 Acrobatie, derrière les petits arbres", rappel: "Rappel", perle: "Perle", eau_mystique: "Pierrallégée", super_repousse: "Super Repousse", elixir: "Élixir" } },
  salines: { cadre: [0, 8, 118, 58], lieux: [[2, 39, "Vers la Corniche"], [62, 46, "L'agent foncier de Lumen"], [87, 41, "Le ponton"], [115, 39, "Vers Port-Corail"]],
    tresors: { sel: "Morceau d’Étoile", hyper_potion: "Hyper Potion", max_repousse: "Repousse Max", ct: "CT46 Larcin", perle: "Grande Perle", super_bonbon: "Super Bonbon", hyper_ball: "2 Hyper Balls", poudre: "Encens Vague", rappel: "Rappel" } },
  corail: { cadre: [2, 6, 124, 72], lieux: [[4, 39, "Vers les Salines"], [23, 47, "La chaise de Marine"], [62, 44, "L'arbre de corail"], [72, 48, "Le kiosque à musique"], [84, 61, "Le piquet de grève"], [51, 53, "Le ponton de Perig"], [113, 39, "Vers les tourbières (fermé)"]],
    tresors: { super_bonbon: "Super Bonbon", hyper_ball: "2 Hyper Balls", perle: "Perle", huile: "Huile Max", ct: "CT48 Chant Canon", rappel: "Rappel", pepite: "Pépite" } },
  arene3: { cadre: [11, 3, 32, 82], lieux: [[26, 80, "L'entrée"], [27, 72, "Le sas"], [27, 48, "Les vases communicants"], [27, 26, "La rigole"], [27, 11, "Marine"]],
    tresors: { ether: "Huile", perle: "Perle", ct: "CT18 Danse Pluie" } }
};
