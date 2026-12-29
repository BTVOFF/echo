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
  { id: "route4", nom: "Route 4", x: 24, y: 15.5, img: "vues/v_dg4.png", texte: "La Digue et sa vieille locomotive, puis les Tourbières, où la brume est si épaisse qu'on y tourne en rond.", lien: "digue" },
  { id: "marais", nom: "Marais-Cendre", x: 27.5, y: 14.5, img: "vues/v_mc1.png", texte: "Une ville sur pilotis, au pied d'un volcan. Chaque lanterne y porte un nom, et des gens ont commencé à oublier leurs morts.", lien: "marais" },
  { id: "cheminee", nom: "Cheminée du Mont Cendre", x: 29.6, y: 11.5, img: "vues/v_ch3.png", texte: "Le cratère du volcan. Il est fermé au public, et bien gardé. Il en sort de la lumière.", lien: "cheminee" },
  { id: "route5", nom: "Route 5", x: 23.6, y: 11.6, img: "vues/v_cp1.png", texte: "La Voie Ferrée et sa gare oubliée, puis le Champ des Pylônes : un Pokémon est retenu au pied de chaque pylône.", lien: "voie" },
  { id: "lumen", nom: "Cité Lumen", x: 19, y: 10, img: "vues/v_lu2.png", texte: "La grande ville du Consortium. La lumière n'y baisse jamais, et plus personne n'y dort. Volta y tient l'arène de type Électrik.", lien: "lumen" },
  { id: "falaises", nom: "Route des Falaises", x: 25.4, y: 8.5, img: "vues/v_cv4.png", texte: "La Haute Corniche, puis le Cap des Vents : de la bruyère, trois moulins, et des troupeaux entiers qui fuient vers le sud.", lien: "falaises" },
  { id: "stade", nom: "Le Vieux-Stade", x: 28.5, y: 5.5, img: "vues/v_st2.png", texte: "L'ancien stade de la Ligue. Des familles s'y sont installées, et la pelouse est tondue tous les matins. Kenzo y tient l'arène de type Combat.", lien: "stade" },
  { id: "route6", nom: "Route 6", x: 24.5, y: 3.6, img: "vues/v_pb4.png", texte: "Le Col des Sapins, puis le Plateau Blanc : la neige, un lac gelé, et une grotte dans le glacier.", lien: "col" },
  { id: "givre", nom: "Givrecime", x: 18.5, y: 4.5, img: "vues/v_gi1.png", texte: "Une ville de neige sous un glacier qui avance de douze centimètres par an. Nell y tient l'arène de type Glace.", lien: "givre" },
  { id: "route7", nom: "Route 7", x: 15.2, y: 4.8, img: "vues/v_al3.png", texte: "La Crête et ses rafales, puis les Alpages Suspendus : de l'herbe et des fleurs, en plein mois de décembre.", lien: "crete" },
  { id: "haut", nom: "Haut-Écho", x: 11.5, y: 5.5, img: "vues/v_he1.png", texte: "Le dernier village avant le sommet. On y parle tout bas. Corentin y tient la huitième arène, de type Dragon.", lien: "haut" },
  { id: "mont", nom: "Mont Écho", x: 7, y: 9, img: "vues/v_or1.png", texte: "La montagne où Aurèle a disparu. Des gouffres de brume, des orgues de pierre, un lac noir, et le Pilier tout en haut.", lien: "oreille" },
  { id: "victoire", nom: "Voie Victoire", x: 8.4, y: 3.5, img: "vues/v_vo8.png", texte: "Huit portes, huit badges, huit épreuves. Personne n'y est passé depuis vingt ans.", lien: "victoire" },
  { id: "ligue", nom: "Cité de la Ligue", x: 4.5, y: 3, img: "vues/v_ci1.png", texte: "La ville du Grand Tournoi, sur son cap : quatre stades, un Colisée, et la Tour des Quatre. Celui qui gagne devient Champion de Valdoré.", lien: "cite" }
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
  ],
  digue: [
    ["relais", "Le Relais de la Digue", "De la soupe, du feu et des lits. L'hôtesse soigne ton équipe gratuitement, aussi souvent que tu veux.", "i_marais_relais"],
    ["gaspard", "La maison de l'éclusier", "Gaspard dort très bien. Il ne sait pas pourquoi une femme lui apporte de la soupe tous les soirs.", "i_marais_gaspard"]
  ],
  tourbieres: [
    ["passeuse", "Chez Bruyère, la passeuse", "Elle connaît les Tourbières par cœur, et elle râle par principe. C'est elle qui a la CS Anti-Brume.", "i_marais_passeuse"]
  ],
  marais: [
    ["centre", "Le Centre Pokémon", "Il soigne ton équipe gratuitement. La porte ne ferme pas, et il y a toujours une lanterne à la fenêtre.", "i_marais_centre"],
    ["boutique", "La Boutique", "Des Sombre Balls, des Rapide Balls, des Hyper Potions et trois CT.", "i_marais_boutique"],
    ["arene", "L'arène d'Ysée", "Le Conte, quatrième arène de Valdoré. Sa porte n'a pas de serrure : elle attend la fin d'une histoire.", "../vues/a_ysee"],
    ["gare", "La gare", "Tous les trains sont annulés. « Tous », c'est Mirabelle, une locomotive en panne sur la Digue.", "i_marais_gare"],
    ["objets", "Le Bureau des Objets Oubliés", "Monsieur Personne garde les objets que les gens ne savent plus qu'ils ont perdus.", "i_marais_objets"],
    ["auberge", "L'auberge de la Grenouille Muette", "350 Pokédollars la nuit : ton équipe est soignée. La première fois, Mahalia t'offre une Roche Humide.", "i_marais_auberge"],
    ["clinique", "La Maison de Repos", "On y entre triste, on en sort content. Personne ne te dit comment. Elle n'ouvre qu'en cours d'histoire.", "i_marais_clinique"],
    ["herboriste", "L'herboristerie de Sidonie", "Des herbes amères qui soignent bien. Sidonie t'offre trois Poudres Soin.", "i_marais_herboriste"],
    ["lanternier", "L'atelier d'Oriel", "Il fabrique les lanternes de la ville. Il ne sait plus qui le lui a appris.", "i_marais_lanternier"],
    ["armand", "Chez Armand", "Un sac de facteur est accroché à l'entrée. Armand ne sait pas à qui il est.", "i_marais_armand"],
    ["rosemonde", "Chez Rosemonde", "Elle fait toujours trop de soupe, et il y a un petit lit dans la chambre du haut.", "i_marais_rosemonde"],
    ["irma", "La maison à deux portes", "Une ligne de peinture la coupe en deux, jusque sur la table. Basilide y range les affaires de ses tantes.", "i_marais_irma"],
    ["veillee", "La Veillée", "Quand quelqu'un meurt, on vient ici, on dit « raconte », et on reste jusqu'à ce que la lanterne prenne.", "i_marais_veillee"],
    ["conteuse", "Chez Ysée", "La conteuse de Marais-Cendre, et sa Championne. Son apprentie Sorrel apprend à se taire.", "i_marais_conteuse"],
    ["anguilles", "Aux Anguilles", "Anguille fraîche, anguille d'hier, anguille philosophe. Goûte, et tu repars avec une Boue Noire.", "i_marais_anguilles"],
    ["lubin", "Chez Lubin", "Un petit garçon qui attend son meilleur ami. C'est une bougie.", "i_marais_lubin"],
    ["edmee", "Chez Edmée, la tisserande", "Elle défait des lanternes sans savoir pourquoi. Reviens après le cratère : elle te donne un Bandeau.", "i_marais_edmee"],
    ["ecole", "L'école", "Maîtresse Ariane pose trois questions sur la ville. Sans faute, tu gagnes une Vive Griffe.", "i_marais_ecole"],
    ["tourbiers", "La maison des tourbiers", "Une cheffe, une équipe et une soupe servie avec une drôle de louche en cuivre.", "i_marais_tourbiers"],
    ["prosper", "Chez le vieux Prosper", "Soixante ans de tourbe. Il garde un caillou qui le regarde : c'est une Pierre Lune.", "i_marais_prosper"],
    ["gustave", "Chez Gustave, le géologue", "Le volcan dort depuis mille ans, et le sol est chaud. Gustave, lui, ne dort plus. Reviens après le cratère : il te donne une Pierre Dure.", "i_marais_gustave"]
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
  corail: { cadre: [2, 6, 124, 72], lieux: [[4, 39, "Vers les Salines"], [23, 47, "La chaise de Marine"], [62, 44, "L'arbre de corail"], [72, 48, "Le kiosque à musique"], [84, 61, "Le piquet de grève"], [51, 53, "Le ponton de Perig"], [113, 39, "Vers la Digue"]],
    tresors: { super_bonbon: "Super Bonbon", hyper_ball: "2 Hyper Balls", perle: "Perle", huile: "Huile Max", ct: "CT48 Chant Canon", rappel: "Rappel", pepite: "Pépite" } },
  arene3: { cadre: [11, 3, 32, 82], lieux: [[26, 80, "L'entrée"], [27, 72, "Le sas"], [27, 48, "Les vases communicants"], [27, 26, "La rigole"], [27, 11, "Marine"]],
    tresors: { ether: "Huile", perle: "Perle", ct: "CT18 Danse Pluie" } },
  digue: { cadre: [0, 4, 128, 70], lieux: [[2, 39, "Vers Port-Corail"], [50, 43, "Le pont de l'écluse"], [81, 36, "Pia, devant le Relais"], [80, 13, "La halte de Théodule et Mirabelle"], [66, 45, "Petit Colin"], [104, 18, "Un agent de Lumen et ses caisses"], [125, 35, "Vers les Tourbières"]],
    tresors: { hyper_ball: "2 Hyper Balls", ct: "CT42 Façade", max_repousse: "Repousse Max", perle: "Grande Perle", super_bonbon: "Super Bonbon", hyper_potion: "Hyper Potion", rappel: "Rappel", total_soin: "2 Total Soin", pierre_nuit: "Pierre Nuit" } },
  tourbieres: { cadre: [0, 8, 128, 72], lieux: [[2, 45, "Vers la Digue"], [30, 60, "La cloche du sud"], [12, 20, "La cloche du nord-ouest"], [30, 23, "La cloche du nord"], [40, 45, "Le mur de brume"], [53, 26, "Le cercle des Conteuses"], [75, 54, "Le feu de camp"], [59, 62, "La petite tombe"], [98, 28, "Un agent de Lumen"], [125, 41, "Vers Marais-Cendre"]],
    tresors: { hyper_ball: "3 Hyper Balls", ct: "CT85 Dévorêve", super_bonbon: "Super Bonbon", hyper_potion: "2 Hyper Potions", rappel: "Rappel", max_repousse: "Repousse Max", pierre_glace: "Pierre Glace", total_soin: "2 Total Soin", cendre: "Rune Sort" } },
  marais: { cadre: [4, 12, 124, 84], lieux: [[5, 51, "Vers les Tourbières"], [65, 49, "L'Arbre aux Lanternes"], [24, 28, "Le quai de Mirabelle"], [87, 23, "Le jardin de la Maison de Repos"], [110, 24, "Vers la Cheminée du Mont Cendre"], [60, 90, "Le Jardin des Lanternes"], [121, 88, "Vers Cité Lumen (fermé)"]],
    tresors: { ct: "CT61 Feu Follet", hyper_ball: "3 Hyper Balls", super_bonbon: "Super Bonbon", hyper_potion: "2 Hyper Potions", total_soin: "2 Total Soin", poussiere: "Poussière Étoile", max_repousse: "Repousse Max", perle: "Grande Perle" } },
  cheminee: { cadre: [4, 6, 70, 72], lieux: [[38, 75, "L'entrée"], [28, 57, "Premier agent"], [24, 45, "Deuxième agent"], [49, 45, "Troisième agent"], [57, 41, "Quatrième agent"], [58, 38, "Une caisse de soins"], [38, 20, "Le cœur du cratère"]],
    tresors: { ct: "CT59 Centrifugifle", pierre_feu: "Pierre Feu", hyper_potion: "2 Hyper Potions", super_bonbon: "Super Bonbon", rappel: "2 Rappels", poussiere: "Morceau d’Étoile" } },
  arene4: { cadre: [10, 3, 38, 83], lieux: [[28, 82, "L'entrée"], [28, 74, "Chapitre un : les questions"], [28, 48, "Chapitre deux : les lampes"], [31, 22, "Chapitre trois : la plume"], [28, 12, "Ysée"]],
    tresors: { ct: "CT92 Distorsion", total_soin: "2 Total Soin", super_bonbon: "Super Bonbon" } }
};
