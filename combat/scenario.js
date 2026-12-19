// ===== PROJET X — scénarios du jeu (branchés par le hub) =====
// Le hub ouvre combat.html#<id> dans un cadre ; à la fin, on lui renvoie le résultat.
const SCEN={
 // 12/12 · CONTRAT 2 (corpo) : la terrasse Kuroda, à découvert. Rondes, caméras, tourelles endormies tant que l'alarme ne sonne pas.
 terrasse:{base:"cimes",nom:"Le dossier de la terrasse",contrat:1,secu:2,obj:"escape",clock:10,clockNm:"RENFORTS",renfortL:"kK",
  cerbTxt:"RENFORTS : LES AGENTS DE KURODA DÉBARQUENT SUR LA TERRASSE",itemNm:"le dossier",itemFl:"DOSSIER EN POCHE",
  regle:"Une terrasse à découvert : pas de murs pour se cacher, il faut lire les rondes et les caméras. Les tourelles dorment tant que l'alarme ne sonne pas. Le terminal de sécurité coupe tout.",
  objTxt:"1. Prends le dossier sur la table (★, à gauche de la fontaine). 2. Redescends à la SORTIE, en bas.",
  place:{"1":[8,23],"$":[[7,9]]},cams:[],
  ov:{a:{nm:"Vigile Kuroda",hp:22,arm:2,pm:6,tir:7,def:9,mel:8,corps:5,vue:14,gun:"pist",mw:"matraque"},k:{nm:"Agent de Kuroda",hp:30,arm:3,sh:1,pm:6,tir:9,def:10,mel:10,corps:6,vue:15,gun:"fa",mw:"couteau",beh:"agr"},K:{nm:"Chef d'équipe Kuroda",hp:40,arm:3,sh:2,pm:5,tir:10,def:11,mel:10,corps:7,vue:15,gun:"fa",mw:"couteau",beh:"prud"}},
  couches:[
   {v:"A",nom:"Les tourelles du toit",g:[[3,12],[14,17]],rondes:[[[3,12],[14,12]],[[14,17],[3,17]]],
    cams:[{x:2.2,z:1.2,a:.8,fov:80,r:9},{x:15.8,z:1.2,a:2.34,fov:80,r:9}],
    obs:[{id:"s1",t:"secu",nm:"Terminal de sécurité",x:14,z:4},
         {id:"t1",t:"tourelle",nm:"Tourelle nord",x:11,z:4,box:[3,3]},
         {id:"t2",t:"tourelle",nm:"Tourelle sud",x:6,z:18,box:[15,20]},
         {id:"d1",t:"terminal",nm:"Terminal de Kuroda",x:15,z:13,bonus:250}]},
   {v:"B",nom:"Les yeux de Kuroda",g:[[3,14],[14,8]],rondes:[[[3,14],[14,14]],[[14,8],[3,8]]],
    cams:[{x:2.2,z:1.2,a:.8,fov:80,r:9},{x:15.8,z:1.2,a:2.34,fov:80,r:9},{x:15.8,z:11.5,a:3.14,fov:60,r:9}],
    obs:[{id:"s1",t:"secu",nm:"Terminal de sécurité",x:14,z:4},
         {id:"c1",t:"cams",nm:"Boîtier des caméras",x:2,z:20},
         {id:"t1",t:"tourelle",nm:"Tourelle nord",x:11,z:4,box:[3,3]},
         {id:"d1",t:"terminal",nm:"Terminal de Kuroda",x:3,z:6,bonus:250}]}],
  winT:"LE DOSSIER EST À TOI",winS:"Contrat rempli",marek:{}},
 // 12/12 · CONTRAT 3 (militaire) : le labo des drones. Des portes, des salles annexes pour contourner, et de vrais commandos en renfort.
 labo:{base:"bunker",nom:"Le labo des drones",contrat:1,secu:3,obj:"escape",exitStart:1,clock:10,clockNm:"RENFORTS",renfortL:"kk",
  cerbTxt:"RENFORTS : DEUX COMMANDOS DE CERBÈRE DESCENDENT PAR LES ACCÈS NORD",itemNm:"le prototype",itemFl:"PROTOTYPE EN MAIN",
  regle:"Sécurité militaire : sans console pro, il faudra forcer. Le labo a trois entrées : la grande porte du couloir, et une par chaque salle d'à côté. Le terminal de sécurité, dans la salle des serveurs, ouvre la grande porte.",
  objTxt:"1. Prends le prototype dans le labo (★, en haut au milieu). 2. Reviens à la SORTIE, en bas, où tu es entré.",
  place:{"1":[8,21],"$":[[7,3]]},cams:[],
  ov:{a:{nm:"Agent de sécurité",hp:26,arm:3,pm:6,tir:8,def:9,mel:9,corps:6,vue:14,gun:"pist",mw:"matraque"}},
  couches:[
   {v:"A",nom:"Tout est verrouillé",g:[[8,18],[12,13],[7,5]],rondes:[[[8,18],[8,9]],[[12,13],[16,13]],[[7,5],[11,5]]],
    cams:[{x:10.8,z:8.15,a:2.1,fov:50,r:9},{x:6.15,z:6.85,a:-.75,fov:60,r:7}],
    obs:[{id:"p1",t:"porte",nm:"Grande porte du labo",cells:[[8,7],[9,7]]},
         {id:"p2",t:"porte",nm:"Porte du dortoir",cells:[[2,7],[3,7]],secu:2},
         {id:"p3",t:"porte",nm:"Porte de l'aile est",cells:[[13,7],[14,7]],secu:2},
         {id:"s1",t:"secu",nm:"Terminal de sécurité",x:16,z:8,porte:"p1"},
         {id:"t1",t:"tourelle",nm:"Tourelle de l'aile est",x:15,z:4,box:[16,6]},
         {id:"t2",t:"tourelle",nm:"Tourelle du couloir",x:9,z:11,box:[1,12]},
         {id:"d1",t:"terminal",nm:"Terminal du labo",x:9,z:4,bonus:400}]},
   {v:"B",nom:"Les dortoirs ouverts",g:[[8,18],[2,9],[7,5]],rondes:[[[8,18],[8,9]],[[2,9],[4,12]],[[7,5],[11,5]]],ouvert:[[2,7],[3,7]],
    cams:[{x:10.8,z:8.15,a:2.1,fov:50,r:9},{x:1.2,z:8.2,a:.6,fov:70,r:8},{x:4.85,z:1.2,a:2.3,fov:60,r:6}],
    obs:[{id:"p1",t:"porte",nm:"Grande porte du labo",cells:[[8,7],[9,7]]},
         {id:"p3",t:"porte",nm:"Porte de l'aile est",cells:[[13,7],[14,7]]},
         {id:"s1",t:"secu",nm:"Terminal de sécurité",x:16,z:8,porte:"p1"},
         {id:"c1",t:"cams",nm:"Boîtier des caméras",x:1,z:16},
         {id:"t1",t:"tourelle",nm:"Tourelle du dortoir",x:3,z:3,box:[16,6]},
         {id:"d1",t:"terminal",nm:"Terminal du labo",x:9,z:4,bonus:400}]}],
  winT:"LE PROTOTYPE EST À TOI",winS:"Contrat rempli",marek:{}},
 // 12/12 · CONTRAT D'ESSAI (Persotest) : une couche d'obstacles posée sur la planque du lieutenant, 3 variantes tirées au hasard (#essai&v=A|B|C pour en forcer une)
 essai:{base:"interieur",nom:"Le coffre du lieutenant",contrat:1,secu:1,obj:"escape",exitStart:1,clock:10,clockNm:"RENFORTS",renfortL:"kK",
  cerbTxt:"RENFORTS : LES GROS BRAS DU LIEUTENANT DÉBOULENT PAR LE COULOIR NORD",
  itemNm:"le contenu du coffre",itemFl:"COFFRE VIDÉ",
  regle:"Trois façons de passer chaque obstacle : forcer (ça fait du bruit), pirater (la plongée) ou contourner. Les gardes font leur ronde : ils voient dans le cône orange devant eux, et s'ils te voient, ils donnent l'alarme. Un tir silencieux n'alerte que les gardes tout proches. Les tourelles dorment tant que l'alarme ne sonne pas. Les renforts arrivent au bout de 10 tours, plus tôt avec l'alarme.",
  objTxt:"1. Vide le coffre de la salle forte (★, derrière la porte blindée, au nord). 2. Reviens à la SORTIE, en bas, où tu es entré.",
  place:{"1":[8,22],"$":[[9,2]]},cams:[],
  ov:{a:{nm:"Garde du lieutenant",hp:18,arm:1,pm:6,tir:6,def:8,mel:8,corps:5,vue:13,gun:"pist",mw:"batte"},k:{nm:"Gros bras du lieutenant",hp:24,arm:2,sh:0,pm:6,tir:8,def:9,mel:10,corps:6,vue:15,gun:"pompe",mw:"batte",beh:"agr"},K:{nm:"Bras droit du lieutenant",hp:34,arm:3,sh:1,pm:5,tir:9,def:10,mel:10,corps:7,vue:15,gun:"fa",mw:"couteau",beh:"prud"}},
  couches:[
   {v:"A",nom:"Tout est fermé",g:[[4,13],[12,6]],rondes:[[[4,13],[13,13]],[[12,6],[3,6]]],
    cams:[{x:16.6,z:8.3,a:2.7,fov:60,r:8}],
    obs:[{id:"p1",t:"porte",nm:"Porte blindée",cells:[[8,5],[9,5]],secu:2},
         {id:"p2",t:"porte",nm:"Porte de la salle informatique",cells:[[13,5]]},
         {id:"s1",t:"secu",nm:"Terminal de sécurité",x:16,z:1,porte:"p1"},
         {id:"t1",t:"tourelle",nm:"Tourelle du salon",x:9,z:10,box:[1,10]},
         {id:"d1",t:"terminal",nm:"Ordinateur du lieutenant",x:1,z:3,bonus:150}]},
   {v:"B",nom:"Des yeux partout",g:[[14,13],[10,6]],rondes:[[[14,13],[3,13]],[[10,6],[14,6]]],
    cams:[{x:9.85,z:17.1,a:1.62,fov:40,r:4},{x:16.6,z:8.3,a:2.7,fov:60,r:8},{x:1.4,z:8.3,a:.45,fov:60,r:8},{x:16.6,z:6.15,a:3.14,fov:36,r:11}],
    obs:[{id:"p1",t:"porte",nm:"Porte blindée",cells:[[8,5],[9,5]]},
         {id:"s1",t:"secu",nm:"Terminal de sécurité",x:16,z:1,porte:"p1"},
         {id:"c1",t:"cams",nm:"Boîtier des caméras",x:1,z:20},
         {id:"d1",t:"terminal",nm:"Ordinateur du lieutenant",x:16,z:19,bonus:150}]},
   {v:"C",nom:"Les tourelles",g:[[4,13]],rondes:[[[4,13],[13,13]]],
    cams:[],
    obs:[{id:"p1",t:"porte",nm:"Porte blindée",cells:[[8,5],[9,5]],secu:2},
         {id:"p2",t:"porte",nm:"Porte de la salle informatique",cells:[[13,5]]},
         {id:"s1",t:"secu",nm:"Terminal de sécurité",x:16,z:1,porte:"p1"},
         {id:"t1",t:"tourelle",nm:"Tourelle du salon",x:9,z:9,box:[1,15]},
         {id:"t2",t:"tourelle",nm:"Tourelle du couloir",x:12,z:6,box:[5,6]},
         {id:"d1",t:"terminal",nm:"Ordinateur du lieutenant",x:1,z:18,bonus:150}]}],
  winT:"LE COFFRE EST VIDÉ",winS:"Contrat rempli",marek:{}},
 m01c01:{base:"fonds",nom:"Marché de nuit · L'attaque",
  regle:"Pénombre : seules les cases éclairées sont visibles de loin. Un civil traverse le marché.",
  objTxt:"Neutralise les deux agresseurs, ou rejoins la sortie au nord (zone verte).",
  // grille du marché, vidée de ses occupants d'origine
  place:{"1":[8,23],"g":[[3,12],[14,12]],"C":[[3,7],[5,12],[9,17],[13,11],[10,19]]},
  // agresseurs briefés par un pro : ils patrouillent, cherchent les couverts et les angles
  ov:{g:{beh:"prud",patrol:1},C:{pm:6}},
  exit:[6,1,10,1],alerte:1,
  renfort:{tour:3,type:"g",x:8,z:3,txt:"L'ALARME DU KIOSQUE A SONNÉ : UN TROISIÈME HOMME ARRIVE DU NORD"},
  marek:{arm:2,sh:0}},
 m02c02:{base:"milieu",nom:"Galerie du Milieu · Hana",obj:"extract",
  regle:"Des civils partout. Si un coup de feu part, ils paniquent et l'alarme de la galerie se déclenche.",
  objTxt:"Emmène Hana jusqu'à la porte de service (zone verte, à l'ouest). Elle suit Marek.",
  place:{"1":[8,21],"a":[[13,17],[4,6]],"C":[[2,2],[7,3],[15,4],[15,15],[4,18],[12,22],[3,12],[11,8],[6,13],[13,19]]},
  vip:{x:9,z:21,nm:"Hana Sol",hp:20,pm:5},
  exit:[1,15,1,17],sortieMarek:0,
  winT:"HANA EST SORTIE",winS:"Hana a franchi la porte de service avec Marek.",loseT:"HANA EST TOMBÉE",loseS:"Hana n'a pas survécu à la galerie.",
  renfort:{si:"alarme",type:"a",x:8,z:24,txt:"L'ALARME DE LA GALERIE A SONNÉ : UN AUTRE TUEUR ARRIVE PAR L'ENTRÉE"},
  ov:{a:{beh:"prud",patrol:1,nm:"Tueur à gages"},C:{pm:6}},
  marek:{arm:2,sh:0}},
 m03c03:{base:"racines",nom:"Métro noyé · La rame",obj:"escape",
  regle:"L'eau ralentit : peu profonde = 2 de mouvement, profonde = 3. On traverse la rame par ses portes.",
  objTxt:"La puce est DANS la rame, au centre : touche une porte de la rame pour y entrer. Prends la puce ($), puis ressors par le sud (zone verte).",
  itemNm:"la puce de transfert",itemFl:"PUCE RÉCUPÉRÉE",winT:"PUCE RÉCUPÉRÉE",winS:"Marek est ressorti de la station avec la puce de transfert.",
  place:{"1":[8,22],"g":[[6,9],[12,8],[3,14],[14,15]],"$":[[8,11]]},moins:{opt:"paye",k:"g",n:2},
  exitCells:[[7,23],[8,23],[9,23]],
  extra:{pompe:{type:"g",nm:"Récupérateur",x:2,z:3,txt:"LE BRUIT DE LA POMPE A ATTIRÉ UN RÉCUPÉRATEUR"},alarme:{type:"g",nm:"Homme de Kobb",x:15,z:3,txt:"L'ALERTE EST DONNÉE : UN HOMME DE KOBB DE PLUS DESCEND SUR LE QUAI"}},
  ov:{g:{beh:"prud"}},bruit:40,
  marek:{arm:2,sh:0}},
 m04c04a:{base:"interieur",nom:"Le repaire · Kobb",obj:"chef",
  regle:"Les pièces communiquent par des portes. Kobb ne lâchera pas ses plaques sans se battre.",
  objTxt:"Mets Kobb hors de combat. Ses hommes de main gardent le repaire.",
  place:{"1":[8,21],"L":[[12,10]],"g":[[4,13],[8,13],[15,13],[3,8],[14,3]]},cams:[],
  winT:"KOBB EST À TERRE",winS:"Le lieutenant ne paiera plus personne.",
  ov:{g:{beh:"agr",patrol:1}},alerte:1,marek:{arm:2,sh:0}},
 m05c05:{base:"ruines",nom:"Porte 17 · La sentinelle",obj:"escape",itemNm:"la plaque du relais",itemFl:"PLAQUE RÉCUPÉRÉE",winT:"PLAQUE RÉCUPÉRÉE",winS:"Les horaires de Porte 17 sont dans la poche de Marek.",
  regle:"Deux tourelles sentinelles balaient le secteur et tirent sur tout ce qui entre dans leur cône rouge. Les couverts s'effritent sous les balles. Les deux trappes sont reliées par le vieux conduit de maintenance. Pièges cachés sur les axes directs.",
  objTxt:"Récupère la plaque du relais ($), puis ressors par où tu es entré (SORTIE). Les tourelles balaient leur zone (cône rouge) : ne reste pas dedans, une caisse ou un mur te cache.",
  place:{"1":[8,21],"V":[[8,2],[3,11]],"$":[[14,3]]},place1b:[15,20],exitStart:1,
  tc:{"8,2":{a0:25,a1:155,fov:60,step:32},"3,11":{a0:-75,a1:75,fov:60,step:32}},
  coupe:{V:{vue:7,tir:6}},marek:{arm:2,sh:0}},
 m06c06a:{base:"corpo2",nom:"Tour corpo · Le vigile",obj:"kill",winT:"LE VIGILE EST À TERRE",winS:"Personne n'a encore donné l'alerte à l'étage.",cams:[],
  regle:"Les employés ne sont pas armés : ils fuient au premier coup de feu. Les cloisons vitrées laissent passer la vue et les tirs.",
  objTxt:"Neutralise le vigile avant qu'il ne donne l'alerte.",
  place:{"1":[11,22],"a":[[11,12]],"C":[[3,10],[8,14],[15,9],[17,13]]},ov:{a:{beh:"prud",patrol:1},C:{pm:5,nm:"Employé"}},marek:{arm:2,sh:0}},
 m06c06b:{base:"corpo2",nom:"Tour corpo · La mallette",obj:"escape",itemNm:"la mallette",itemFl:"MALLETTE EN MAIN",winT:"MAREK EST SORTI",winS:"La mallette et le contrat original sont avec lui.",cams:[],
  regle:"Trois mercenaires de Hest, comme des commandos : un seul te traque, les deux autres gardent l'escalier de service. Quand le chasseur tombe, le suivant quitte son poste et vient te chercher.",
  objTxt:"La mallette est sur le bureau, juste à côté ($). Prends-la, puis redescends par l'escalier de service au sud (SORTIE). Deux mercenaires gardent l'escalier.",
  place:{"1":[15,6],"$":[[17,5]],"m":[[10,23],[11,23],[12,23]]},post:[[10,23],[12,23]],exitCells:[[8,25],[9,25],[10,25]],
  chasse:"LE CHASSEUR EST TOMBÉ : UN AUTRE MERCENAIRE QUITTE SON POSTE ET VIENT TE CHERCHER",
  ov:{m:{beh:"agr",hp:30,arm:2,sh:0,tir:6}},alerte:1,marek:{arm:2,sh:0}},
 y01c01:{base:"fonds",nom:"Passage de service · Yuki",perso:"yuki",
  regle:"Deux voyous payés à la tâche. Yuki n'est pas une soldate : la fuite est une victoire. Ils lâchent prise s'ils sont blessés.",
  objTxt:"Échappe-toi par la sortie au nord (zone verte), ou fais fuir les deux voyous.",
  place:{"1":[8,23],"l":[[5,15],[11,14]]},exit:[6,1,10,1],winT:"YUKI S'EST ÉCHAPPÉE",
  extra:{drone:{type:"Y",nm:"Drone de surveillance",x:8,z:8,txt:"LA BORNE EXTÉRIEURE A SIGNALÉ YUKI : UN DRONE ARRIVE"}},
  ov:{l:{beh:"agr"}},marek:{}},
 y02c02:{base:"interieur",nom:"Réserve de la clinique · Yuki",perso:"yuki",obj:"escape",itemNm:"les dossiers médicaux",itemFl:"PREUVES COPIÉES",winT:"YUKI EST SORTIE AVEC LES PREUVES",cams:[],
  regle:"Un vigile corpo et un drone de surveillance. Ne pas nuire au personnel médical. Yuki peut pirater le drone à distance une fois (talent).",
  objTxt:"Copie les dossiers sur la civière ($), puis sors par la réserve au nord-est (zone verte).",
  place:{"1":[8,22],"$":[[8,10]],"a":[[4,12]],"Y":[[12,9]]},exitCells:[[15,1],[16,1],[16,2]],
  ov:{a:{beh:"prud",patrol:1}},marek:{}},
 a01c01:{base:"forge",nom:"L'atelier · Les recouvreurs",perso:"alex",obj:"kill",alerte:1,cams:[],
  regle:"Quatre recouvreurs armés, venus saisir la presse. Tes mercenaires encaissent les coups : si Alexandre tombe, c'est perdu.",
  objTxt:"Chasse les recouvreurs de l'atelier. Garde Alexandre à couvert, laisse tes mercenaires aller au contact.",
  place:{"1":[8,22],"2":[10,22],"3":[9,21],"g":[[4,8],[3,18],[9,10],[15,13]]},ov:{g:{nm:"Recouvreur de Nérac"}},
  winT:"L'ATELIER EST TENU",winS:"Les recouvreurs repartent sans la presse."},
 a02c02:{base:"fonds",nom:"Le piquet · Les casseurs",perso:"alex",obj:"kill",alerte:1,cams:[],
  regle:"Des casseurs payés pour faire dégénérer la grève. L'un d'eux charge au couteau. Si Alexandre tombe, c'est perdu.",
  objTxt:"Repousse les casseurs avant qu'ils n'atteignent le piquet des ouvriers.",
  place:{"1":[7,23],"2":[9,23],"3":[8,24],"g":[[8,8],[12,12],[4,11]],"d":[[13,3]]},ov:{g:{nm:"Casseur"},d:{nm:"Casseur au couteau"}},
  winT:"LE PIQUET TIENT",winS:"Les casseurs se dispersent dans les ruelles."},
 a03c03:{base:"cimes",nom:"La terrasse de Livia · Le dossier",perso:"alex",obj:"escape",cams:[],itemNm:"le dossier truqué",itemFl:"DOSSIER EN MAIN",
  regle:"Les vigiles de Livia patrouillent. S'ils te voient, l'alarme fait monter un renfort. Si Alexandre tombe, c'est perdu.",
  objTxt:"Récupère le dossier truqué sur la table ($), puis redescends par l'ascenseur (zone verte).",
  place:{"1":[8,23],"2":[10,24],"3":[7,24],"a":[[3,12],[13,12],[11,8],[5,4]],"$":[[7,9]]},
  renfort:{si:"alarme",type:"a",x:9,z:1,txt:"L'ALARME DE LA TERRASSE A SONNÉ : UN VIGILE DE PLUS"},
  ov:{a:{nm:"Vigile de Livia",patrol:1,vue:8}},winT:"LE DOSSIER EST À TOI",winS:"La preuve de la manœuvre de Livia est dans ta poche."},
 a04c04:{base:"terres",nom:"Le convoi · Les pillards",perso:"alex",obj:"kill",alerte:1,cams:[],
  regle:"Le convoi de matières est coincé dans le cimetière de carcasses. Pillards, et un tireur sur la carcasse au nord-est. Sol vert : radiations. Si Alexandre tombe, c'est perdu.",
  objTxt:"Débarrasse la route des pillards pour que le convoi passe.",
  place:{"1":[7,21],"2":[9,21],"3":[8,22],"b":[[2,3],[10,6],[11,10],[4,13]],"s":[[13,3]]},
  winT:"LA ROUTE EST LIBRE",winS:"Le convoi repart vers l'atelier."},
 a05c05:{base:"toit",nom:"Les antennes · Les saboteurs",perso:"alex",obj:"chef",alerte:1,cams:[],
  regle:"Les saboteurs qui ont coupé le réseau sont encore sur le toit. Leur chef garde le relais à l'est. Si Alexandre tombe, c'est perdu.",
  objTxt:"Mets le chef des saboteurs hors de combat.",
  place:{"1":[7,18],"2":[10,18],"3":[8,17],"L":[[15,8]],"g":[[3,15],[9,11],[12,13],[6,4]]},ov:{L:{nm:"Chef des saboteurs"},g:{nm:"Saboteur"}},
  winT:"LE RELAIS EST REPRIS",winS:"Le chef des saboteurs ne coupera plus rien."},
 a02p:{base:"immeuble",nom:"Le chantier des logements · Les voleurs de cuivre",perso:"alex",obj:"kill",alerte:1,cams:[],
  regle:"Des voleurs dépouillent le chantier des logements : câbles, tuyaux, tout ce qui se revend. Sans ce matériel, pas de rénovation. Si Alexandre tombe, c'est perdu.",
  objTxt:"Chasse les voleurs de cuivre des étages. Monte par la cage d'escalier au centre.",
  place:{"1":[11,37],"2":[12,37],"3":[13,37],"g":[[5,27],[17,27],[5,19],[16,20]]},ov:{g:{nm:"Voleur de cuivre",hp:18,tir:5}},
  winT:"LE CHANTIER EST SAUVÉ",winS:"Les câbles et les tuyaux restent aux logements."},
 a03p:{base:"quartier",nom:"Le dépôt · Le générateur",perso:"alex",obj:"kill",alerte:1,cams:[],
  regle:"Livia a fait saisir le vieux générateur du quartier et l'a mis sous la garde de ses vigiles, dans un dépôt du nord. Si Alexandre tombe, c'est perdu.",
  objTxt:"Neutralise les vigiles de Livia et reprends le générateur du quartier.",
  place:{"1":[18,53],"2":[19,54],"3":[20,53],"a":[[12,42],[20,44],[24,42]]},ov:{a:{nm:"Vigile de Livia",hp:20,tir:6,vue:12}},
  winT:"LE GÉNÉRATEUR EST À VOUS",winS:"Il ronronne déjà sur un plateau, en route vers l'atelier."},
 a06c06:{base:"forge",nom:"L'assemblée · Les hommes d'Octave",perso:"alex",obj:"kill",alerte:1,cams:[],
  regle:"Les mercenaires d'Octave veulent empêcher l'assemblée. Ce sont des pros. Un renfort arrive au tour 3. Si Alexandre tombe, c'est perdu.",
  objTxt:"Tiens l'atelier jusqu'au bout : neutralise les mercenaires d'Octave.",
  place:{"1":[8,22],"2":[10,22],"3":[9,21],"m":[[4,8],[9,10],[15,13]]},ov:{m:{nm:"Mercenaire d'Octave",hp:30,tir:7,sh:0}},
  renfort:{tour:3,type:"m",x:16,z:1,txt:"UN MERCENAIRE DE PLUS ENTRE PAR LE QUAI NORD"},
  winT:"L'ASSEMBLÉE AURA LIEU",winS:"Les hommes d'Octave ne reviendront pas."},
 y03c03:{base:"corpo3",nom:"Atelier automatisé · Le coffre des contrats",perso:"yuki",obj:"escape",cams:[],itemNm:"le coffre de contrats",itemFl:"CONTRATS COPIÉS",
  regle:"Deux drones de combat et une tourelle sur l'axe central. Le boîtier (B) à l'est commande la tourelle : touche-le pour la couper. Les bras robotisés frappent ce qui passe à côté. Yuki n'a pas besoin de tuer quoi que ce soit.",
  objTxt:"Copie le coffre de contrats à l'est ($), puis sors par le sas nord (SORTIE). Coupe la tourelle au boîtier si tu peux.",
  place:{"1":[4,24],"y":[[12,10],[3,10]],"T":[[10,4]],"B":[[17,5]],"$":[[17,10]]},exitCells:[[1,1],[2,1],[3,1]],ov:{y:{vue:8,patrol:1}},
  winT:"YUKI EST SORTIE AVEC LES CONTRATS",winS:"Six contrats. Une seule machine.",marek:{}},
 y04c04:{base:"milieu",nom:"Passerelle du Milieu · Nora",perso:"yuki",obj:"extract",cams:[],
  regle:"Deux mercenaires viennent exécuter le contrat. Nora suit Yuki. Les vitrines sont des couverts bas. Pas besoin de tuer : il faut sortir.",
  objTxt:"Emmène Nora jusqu'à la sortie nord (zone verte). Elle suit Yuki.",
  place:{"1":[3,12],"m":[[7,25],[9,25]]},vip:{x:2,z:12,nm:"Nora Ilan",hp:28,pm:5},exit:[6,6,10,6],sortieMarek:0,ov:{m:{vue:10,tir:7,patrol:1}},
  winT:"NORA EST SORTIE",winS:"Nora a franchi la passerelle avec Yuki.",loseT:"NORA EST TOMBÉE",loseS:"Le contrat a été exécuté.",marek:{}},
 y05c06:{base:"bunker",nom:"Laboratoire des drones · La console nord",perso:"yuki",obj:"escape",cams:[],itemNm:"la console de contrôle",itemFl:"CONSOLE ISOLÉE",
  regle:"Un drone de combat et une tourelle. Le boîtier (B) à l'est coupe la tourelle. Les défenses restent actives tant que la console nord n'est pas isolée.",
  objTxt:"Isole la console nord ($), puis sors par la porte nord-ouest (SORTIE). Pas besoin de détruire les machines.",
  place:{"1":[8,21],"y":[[14,10]],"T":[[15,4]],"$":[[9,5]]},exitCells:[[2,1],[3,1]],ov:{y:{vue:10}},
  extra:{h12:{type:"Y",nm:"Drone de surveillance",x:3,z:11,txt:"LE TEST RATÉ A RÉVEILLÉ UN DRONE DE SURVEILLANCE"}},
  winT:"LA CONSOLE EST ISOLÉE",winS:"Le laboratoire n'a plus d'yeux.",marek:{}},
 y07c09:{base:"nexus1",nom:"Section IX · Le hall de sécurité",perso:"yuki",obj:"escape",cams:[],itemNm:"la console de défense",itemFl:"DÉFENSES COUPÉES",
  regle:"Le bâtiment entier se défend : une tourelle, des drones. Coupe la console de défense au centre pour ouvrir le sas nord.",
  objTxt:"Coupe la console de défense au centre ($), puis passe le sas nord (SORTIE).",
  place:{"1":[11,34],"T":[[25,23]],"y":[[14,26],[23,4]],"$":[[14,12]]},exitCells:[[10,1],[11,1],[12,1]],
  extra:{fort:{type:"y",nm:"Drone de combat",x:4,z:4,txt:"LES RELAIS SONT INTACTS : UN DRONE DE PLUS DÉCOLLE"}},
  winT:"LE HALL EST PASSÉ",winS:"Le sas nord s'ouvre sur la chambre d'intégrité.",marek:{}},
 y07c10:{base:"nexus4",nom:"Section IX · La chambre d'intégrité",perso:"yuki",obj:"escape",cams:[],itemNm:"les trois consoles",itemFl:"CONSOLES ISOLÉES",
  regle:"Une tourelle et un drone gardent le cœur. La console de la chambre éteint caméras, portes et drones d'un coup.",
  objTxt:"Atteins la console de la chambre ($), puis rejoins le poste nord-ouest (SORTIE).",
  place:{"1":[13,30],"T":[[10,10]],"y":[[14,23],[22,5]],"$":[[14,11]]},
  winT:"LE NOYAU EST À NU",winS:"Plus rien ne protège NÉANT.",marek:{}},
 av_peage:{base:"fonds",nom:"Faut bien gagner sa croûte · Le péage",perso:"avatar",obj:"kill",alerte:1,cams:[],
  regle:"Trois racketteurs tiennent la rue du marché. Ils veulent ta part. Fais-leur passer l'envie.",
  objTxt:"Mets les trois racketteurs hors de combat. Après, on fouille les poches.",
  place:{"1":[7,23],"g":[[8,8],[13,12],[6,3]]},ov:{g:{nm:"Racketteur",hp:14,tir:4}},winT:"LA RUE EST À TOI",winS:"Les racketteurs n'ont plus envie de rien.",marek:{}},
 av_colis:{base:"racines",nom:"Faut bien gagner sa croûte · Le colis",perso:"avatar",obj:"escape",cams:[],itemNm:"le colis",itemFl:"COLIS RÉCUPÉRÉ",
  regle:"Un colis oublié dans un local du métro. Deux pillards rôdent sur le quai. Récupère-le et ressors par où tu es entré.",
  objTxt:"Récupère le colis ($) au fond du métro, puis ressors par où tu es entré (SORTIE).",
  place:{"1":[8,22],"g":[[5,7],[13,8]],"$":[[5,2]]},exitStart:1,ov:{g:{nm:"Pillard du métro",patrol:1,hp:14,tir:4}},winT:"COLIS LIVRÉ",winS:"Le vieux Ozi tiendra parole.",marek:{}},
 av_dette:{base:"milieu",nom:"Faut bien gagner sa croûte · La dette de Gus",perso:"avatar",obj:"chef",alerte:1,cams:[],
  regle:"Gus le Mou doit de l'argent à tout le monde, et il a payé deux gros bras avec. C'est lui qu'il faut faire tomber.",
  objTxt:"Mets Gus le Mou hors de combat. Ses gros bras décrocheront.",
  place:{"1":[7,24],"L":[[9,13]],"g":[[3,4],[13,17]]},ov:{L:{nm:"Gus le Mou",hp:28,arm:1,sh:0,tir:6,gun:"pist"},g:{nm:"Gros bras de Gus",hp:16,tir:4}},winT:"GUS PAIERA",winS:"Gus vide ses poches en pleurnichant.",marek:{}},
 av_chat:{base:"immeuble",nom:"Faut bien gagner sa croûte · Le chat de Mme Ploum",perso:"avatar",obj:"escape",cams:[],itemNm:"la cage du chat",itemFl:"MINOU RÉCUPÉRÉ",
  regle:"Des squatteurs ont pris l'étage, et le chat de Mme Ploum avec. Ils ne sont pas méchants, juste armés.",
  objTxt:"Récupère la cage du chat ($) dans un appartement du nord, puis ressors par où tu es entré.",
  place:{"1":[11,37],"g":[[20,3],[12,6],[16,19]],"$":[[18,6]]},exitStart:1,ov:{g:{nm:"Squatteur",hp:14,tir:4,patrol:1}},winT:"MINOU EST SAUVÉ",winS:"Mme Ploum pleure de joie. Le chat, lui, s'en fiche.",marek:{}},
 av_toit:{base:"toit",nom:"Faut bien gagner sa croûte · Nettoyage de printemps",perso:"avatar",obj:"kill",alerte:1,cams:[],
  regle:"Le proprio veut récupérer son toit. Trois squatteurs y ont monté un campement, et ils ne partiront pas en disant merci.",
  objTxt:"Vire les trois squatteurs du toit.",
  place:{"1":[7,18],"g":[[9,11],[3,15],[12,13]]},ov:{g:{nm:"Squatteur du toit",hp:14,tir:4}},winT:"LE TOIT EST LIBRE",winS:"Le proprio paie. En liquide, sans poser de questions.",marek:{}},
 av_pieces:{base:"ruines",nom:"Faut bien gagner sa croûte · Les pièces détachées",perso:"avatar",obj:"escape",cams:[],itemNm:"la caisse de pièces",itemFl:"CAISSE RÉCUPÉRÉE",
  regle:"Un garagiste veut une caisse de pièces enterrée dans les ruines. Des pillards rôdent, et le sol est piégé par endroits.",
  objTxt:"Récupère la caisse de pièces au nord-ouest ($), puis ressors par où tu es entré. Gare aux pièges.",
  place:{"1":[8,21],"g":[[14,4],[15,10],[5,10]],"$":[[4,4]]},exitStart:1,ov:{g:{nm:"Pillard des ruines",hp:18,tir:5,patrol:1}},winT:"LA CAISSE EST À TOI",winS:"Le garagiste compte les pièces une par une, puis paie.",marek:{}},
 av_livreur:{base:"quartier",nom:"Faut bien gagner sa croûte · Le livreur qui ne livre plus",perso:"avatar",obj:"extract",cams:[],alerte:1,
  regle:"Un livreur s'est fait coincer dans le quartier par un gang qui veut sa cargaison. Il te suit. S'il tombe, pas de paie.",
  objTxt:"Escorte le livreur jusqu'à la grande rue, à l'ouest (zone verte).",
  place:{"1":[18,53],"g":[[22,41],[34,44],[8,44]]},vip:{x:19,z:54,nm:"Le livreur",hp:24,pm:5},exit:[0,36,2,38],ov:{g:{nm:"Pilleur de livreurs",hp:16,tir:4}},
  winT:"LIVRAISON SAUVÉE",winS:"Le livreur te refile un pourboire et une pizza froide.",loseT:"LE LIVREUR EST TOMBÉ",loseS:"La cargaison est perdue.",marek:{}},
 av_coiffeur:{base:"interieur",nom:"Faut bien gagner sa croûte · La revanche du coiffeur",perso:"avatar",obj:"chef",alerte:1,cams:[],
  regle:"Le Balafré a cassé la vitrine du coiffeur du coin. Le coiffeur veut qu'il comprenne. Il traîne dans son repaire avec deux potes.",
  objTxt:"Mets le Balafré hors de combat.",
  place:{"1":[8,22],"L":[[12,10]],"g":[[4,13],[8,13]]},ov:{L:{nm:"Le Balafré",hp:30,arm:1,sh:0,tir:6,gun:"pist"},g:{nm:"Pote du Balafré",hp:16,tir:5}},
  winT:"LE BALAFRÉ A COMPRIS",winS:"Il paiera la vitrine. Et la coupe.",marek:{}},
 av_racket:{base:"fonds",nom:"Faut bien gagner sa croûte · Le grand racket",perso:"avatar",obj:"chef",alerte:1,cams:[],
  regle:"Le chef des racketteurs a appris que tu avais tabassé ses gars. Il vient lui-même, avec du renfort.",
  objTxt:"Mets le chef des racketteurs hors de combat.",
  place:{"1":[7,23],"L":[[14,2]],"g":[[12,3],[8,8],[13,12]]},ov:{L:{nm:"Le chef du péage",hp:34,arm:1,sh:1,tir:6,gun:"pist"},g:{nm:"Racketteur",hp:18,tir:5}},
  winT:"LE PÉAGE EST FINI",winS:"Le marché respire. Et il sait qui remercier.",marek:{}},
 av_collier:{base:"cimes",nom:"Faut bien gagner sa croûte · Le collier de Madame",perso:"avatar",obj:"escape",cams:[],itemNm:"le collier",itemFl:"COLLIER EN POCHE",
  regle:"Une dame des Fonds s'est fait voler son collier par un riche des Cimes. Il le garde sur sa terrasse, avec des vigiles. Pas obligé de se battre.",
  objTxt:"Récupère le collier sur la table ($), puis redescends par l'ascenseur (zone verte).",
  place:{"1":[8,23],"a":[[3,12],[13,12],[7,5]],"$":[[7,9]]},ov:{a:{nm:"Vigile des Cimes",patrol:1,vue:8}},
  renfort:{si:"alarme",type:"a",x:9,z:1,txt:"L'ALARME DE LA TERRASSE A SONNÉ"},winT:"LE COLLIER EST RENDU",winS:"La dame pleure. Toi, tu comptes.",marek:{}},
 cl_taxi1:{base:"milieu",nom:"Le taxi d'Acheron · 1 · La chute",perso:"avatar",obj:"extract",alerte:1,cams:[],
  regle:"Une fille est tombée du ciel sur ton taxi, et la police de niveau la veut. Elle te suit. Si elle tombe, c'est fini.",
  objTxt:"Sors Nova de la galerie par l'ouest (zone verte).",
  place:{"1":[7,24],"a":[[3,4],[13,17],[9,13]]},vip:{x:8,z:24,nm:"Nova",hp:26,pm:6},exit:[1,15,1,17],ov:{a:{nm:"Policier de niveau",hp:20,tir:5}},
  winT:"NOVA EST SORTIE",winS:"Elle te regarde comme si tu étais la chose la plus étrange du monde.",loseT:"NOVA EST TOMBÉE",loseS:"La police l'emmène.",marek:{}},
 cl_taxi2:{base:"fonds",nom:"Le taxi d'Acheron · 2 · Le gardien",perso:"avatar",obj:"escape",cams:[],alerte:1,itemNm:"la première pierre",itemFl:"UNE PIERRE GRAVÉE",
  regle:"La chapelle du vieux gardien est attaquée par des hommes en noir. Ils cherchent quelque chose sur l'autel.",
  objTxt:"Récupère l'objet sur l'autel ($), puis ressors par où tu es entré.",
  place:{"1":[7,23],"m":[[12,3],[8,8],[13,12]],"$":[[14,2]]},exitStart:1,ov:{m:{nm:"Homme en noir",hp:22,tir:5,sh:0}},winT:"LA PIERRE EST À TOI",winS:"Une pierre gravée, tiède comme un être vivant.",marek:{}},
 cl_taxi3:{base:"kowloon",nom:"Le taxi d'Acheron · 3 · La diva",perso:"avatar",obj:"escape",cams:[],alerte:1,itemNm:"l'écrin de la diva",itemFl:"L'ÉCRIN EST À TOI",
  regle:"Le concert de la diva tourne à la fusillade. Ses mercenaires-tueurs veulent l'écrin qu'elle portait sur scène.",
  objTxt:"Récupère l'écrin sur la scène ($), puis ressors par où tu es entré.",
  place:{"1":[8,21],"m":[[14,6],[5,3],[13,11]],"$":[[9,6]]},exitStart:1,ov:{m:{nm:"Mercenaire masqué",hp:26,tir:6,sh:1}},winT:"L'ÉCRIN EST SAUVÉ",winS:"Dedans, trois pierres. Avec la tienne, ça fait quatre.",marek:{}},
 cl_taxi4:{base:"ruines",nom:"Le taxi d'Acheron · 4 · Le temple",perso:"avatar",obj:"chef",alerte:1,cams:[],
  regle:"Dans le vieux temple des Ruines, Nova place les quatre pierres. Le chef des mercenaires est venu les reprendre. Tiens-le à distance.",
  objTxt:"Mets le chef des mercenaires hors de combat avant qu'il atteigne les pierres.",
  place:{"1":[8,21],"L":[[4,4]],"m":[[14,4],[15,10],[5,10]]},ov:{L:{nm:"Le chef des mercenaires",hp:40,arm:2,sh:1,tir:7,gun:"fa"},m:{nm:"Mercenaire masqué",hp:24,tir:6,sh:0}},
  winT:"LA LUMIÈRE",winS:"Les pierres s'ouvrent. Une lumière blanche monte jusqu'aux nuages.",marek:{}},
 av_epave:{base:"epave",nom:"L'épave du Cimetière · La vieille Mule",perso:"avatar",obj:"kill",cams:[],
  place:{"1":[8,22],"T":[[8,2]],"S":[[12,3]],"y":[[10,8],[15,14]]},
  winT:"LA MULE EST À TOI",winS:"L'ordinateur fou se tait. Dans le hangar, la vieille Mule attend son nouveau propriétaire.",marek:{}},
 k01:{base:"kowloon",nom:"La station des courses · Les casseurs",perso:"kenji",obj:"kill",alerte:1,cams:[],
  regle:"La station des courses grouille de monde. Des casseurs payés par un parieur veulent abîmer la Buse avant la qualification. Toucher un civil coûte de la réputation. Si Kenji tombe, c'est perdu.",
  objTxt:"Mets les casseurs hors d'état de nuire avant qu'ils n'atteignent le hangar.",
  place:{"1":[8,21],"2":[9,21],"g":[[5,3],[9,6],[5,11],[13,11]],"C":[[8,12],[15,16],[3,17]]},ov:{g:{nm:"Casseur",hp:18,tir:5}},
  winT:"LES CASSEURS DÉTALENT",winS:"La Buse n'a pas une rayure. Le parieur, lui, vient de perdre de l'argent."},
 k02:{base:"epave",nom:"Le parc fermé · Les saboteurs",perso:"kenji",obj:"kill",alerte:1,cams:[],
  regle:"La nuit, dans le parc fermé installé au fond d'une épave. Le vieil ordinateur de bord claque encore les portes. Des saboteurs trafiquent les vaisseaux avant la finale. Si Kenji tombe, c'est perdu.",
  objTxt:"Chasse les saboteurs du parc fermé avant qu'ils n'atteignent la Buse.",
  place:{"1":[7,22],"2":[8,22],"l":[[12,3],[16,8],[10,8],[3,13]]},ov:{l:{nm:"Saboteur",hp:17,tir:5}},
  winT:"LE PARC EST PROPRE",winS:"Les saboteurs s'enfuient par un sas de service. La Buse partira entière."},
 mt02:{base:"fonds",nom:"L'aire d'arrêt · Les pilleurs",perso:"mateo",obj:"kill",alerte:1,cams:[],
  regle:"La nuit, sous un pont. Trois pilleurs veulent la cargaison « médicale » de La Veuve. Mateo est seul. S'il tombe, c'est perdu.",
  objTxt:"Repousse les pilleurs avant qu'ils ne forcent la caisse.",
  place:{"1":[8,22],"g":[[3,12],[14,12],[5,15]]},ov:{g:{nm:"Pilleur",hp:16,tir:5,beh:"agr"}},
  winT:"LES PILLEURS DÉTALENT",winS:"Un des pilleurs a laissé son fusil à pompe dans la boue. Mateo le ramasse."},
 mt03:{base:"fonds",nom:"Le relais · Les hommes de Dessa",perso:"mateo",alerte:1,cams:[],
  regle:"Les hommes de Dessa veulent Orlane, tout de suite. Derrière eux, des familles font la queue au guichet. Mateo peut se battre, ou filer par la sortie au nord.",
  objTxt:"Mets les hommes de Dessa hors de combat, ou rejoins la sortie au nord (zone verte).",
  place:{"1":[8,22],"g":[[3,12],[14,12],[11,14]],"C":[[5,7],[10,6]]},ov:{g:{nm:"Homme de Dessa",hp:20,tir:6,beh:"prud",patrol:1},C:{pm:6}},
  exit:[6,1,10,1],extra:{chaud:{type:"g",nm:"Homme de Dessa",x:8,z:3,txt:"TA PLAQUE EST CONNUE : UN QUATRIÈME HOMME ARRIVE DU NORD"}},
  winT:"LE RELAIS EST DERRIÈRE TOI",winS:"Mateo remonte dans La Veuve. Orlane a vu les méthodes de Dessa de près."},
 mt05:{base:"interieur",nom:"Le relais · Les créanciers d'Edran",perso:"mateo",obj:"kill",alerte:1,cams:[],
  regle:"Quatre créanciers sont venus récupérer Edran, et ils ne font pas de différence entre lui et ceux qui l'abritent. Si Mateo tombe, c'est perdu.",
  objTxt:"Mets les créanciers hors de combat. Edran se cache dans la réserve.",
  place:{"1":[8,21],"2":[9,21],"g":[[4,13],[8,13],[15,13],[3,8]]},ov:{g:{nm:"Créancier",hp:20,tir:6,beh:"agr",patrol:1}},
  winT:"LES CRÉANCIERS SONT À TERRE",winS:"Edran sort de la réserve, blanc comme un linge. Un des créanciers avait un pistolet lourd. Mateo le garde."},
 k05:{base:"vaisseau",nom:"Le Mistral · L'abordage",perso:"kenji",obj:"kill",alerte:1,cams:[],
  regle:"Les hommes d'Édith ont forcé un sas du Mistral. Les six passagers sont à l'arrière. Un hublot blindé peut céder sous les tirs. Si Kenji tombe, c'est perdu.",
  objTxt:"Repousse les hommes d'Édith avant qu'ils n'atteignent la cabine des passagers.",
  place:{"1":[7,22],"2":[8,22],"3":[9,22],"m":[[7,3],[9,11],[12,9],[12,18]]},ov:{m:{nm:"Homme d'Édith",hp:22,tir:6}},
  winT:"LE MISTRAL EST À VOUS",winS:"Le dernier homme d'Édith repart par le sas. Jun le referme à coups de clé."},
 k06:{base:"lune",nom:"La plateforme médicale · Le comité d'accueil",perso:"kenji",obj:"kill",alerte:1,cams:[],
  regle:"Sur la plateforme du complexe médical, l'équipe au sol d'Édith attend Kenji. Faible gravité : on bouge plus loin. Si Kenji tombe, c'est perdu.",
  objTxt:"Neutralise l'équipe d'Édith : les secours ne peuvent pas approcher tant qu'ils sont là.",
  place:{"1":[8,21],"2":[9,21],"3":[8,22],"m":[[13,8],[3,12],[4,3]],"M":[[9,6]],"y":[[14,4]]},ov:{m:{nm:"Homme d'Édith",hp:22,tir:6},M:{nm:"Chef d'équipe d'Édith"}},
  winT:"LA PLATEFORME EST LIBRE",winS:"Les secours courent vers le Mistral. Derrière eux, quelqu'un avec une attelle au bras."},
 cl_hall1:{base:"nexus1",nom:"Le hall · 1 · La fusillade",perso:"avatar",obj:"kill",alerte:1,cams:[],fragile:1,
  regle:"Tu entres dans le hall, un sac à la main. Le hall est plein de vigiles. Les colonnes de marbre s'effritent sous les balles.",
  objTxt:"Nettoie le hall de sécurité.",
  place:{"1":[11,34],"a":[[6,3],[22,4],[23,10],[14,11]],"m":[[12,16]]},ov:{a:{nm:"Vigile du hall",hp:20,tir:5},m:{nm:"Chef de la sécurité",hp:30,tir:6,sh:1}},
  winT:"LE HALL EST VIDE",winS:"Il ne reste que des éclats de marbre qui retombent.",marek:{}},
 cl_hall2:{base:"corpo2",nom:"Le hall · 2 · La cabine",perso:"avatar",obj:"escape",cams:[],alerte:1,itemNm:"le combiné",itemFl:"TU AS DÉCROCHÉ",
  regle:"Un vieux téléphone sonne au bout de l'étage. C'est ta sortie. Les agents en costume noir arrivent : ils sont rapides, et il en vient toujours d'autres.",
  objTxt:"Décroche le téléphone qui sonne ($), puis file par l'escalier (SORTIE).",
  place:{"1":[11,24],"e":[[18,4],[17,12]],"$":[[3,4]]},exitStart:1,ov:{e:{nm:"Agent en costume noir",hp:32,tir:8,sh:1,pm:7}},
  renfort:{tour:3,type:"e",x:18,z:22,txt:"UN AUTRE AGENT SORT DE NULLE PART"},winT:"LIGNE COUPÉE",winS:"Le combiné pend au bout de son fil. Toi, tu n'es plus là.",marek:{}},
 cl_mars1:{base:"corpo2",nom:"Souviens-toi de Mars · 1 · L'agence",perso:"avatar",obj:"kill",alerte:1,cams:[],
  regle:"L'implant de souvenir a déraillé. Les vigiles de l'agence veulent te faire taire avant que tu te rappelles quoi que ce soit.",
  objTxt:"Sors vivant de l'agence : neutralise ses vigiles.",
  place:{"1":[11,24],"a":[[10,3],[3,10],[11,10]]},ov:{a:{nm:"Vigile de l'agence",hp:20,tir:5}},winT:"TU T'EN SOUVIENS",winS:"Mars. Tu as déjà été sur Mars.",marek:{}},
 cl_mars2:{base:"mars",nom:"Souviens-toi de Mars · 2 · Le dôme",perso:"avatar",obj:"escape",cams:[],alerte:1,itemNm:"ton vrai dossier",itemFl:"TON VRAI DOSSIER",
  regle:"Sur Mars, dans un dôme minier. La milice de la compagnie te connaît. Ton vrai dossier est caché dans la raffinerie.",
  objTxt:"Récupère ton vrai dossier ($), puis ressors par où tu es entré.",
  place:{"1":[8,21],"m":[[5,4],[12,6],[3,12]],"$":[[15,11]]},exitStart:1,ov:{m:{nm:"Milicien de la compagnie",hp:26,tir:6,sh:1}},winT:"TU SAIS QUI TU ES",winS:"Ou alors, c'est ce que l'implant veut te faire croire.",marek:{}},
 cl_mars3:{base:"mars",nom:"Souviens-toi de Mars · 3 · Le réacteur",perso:"avatar",obj:"chef",alerte:1,cams:[],
  regle:"Le directeur de la colonie coupe l'air aux quartiers pauvres. Le réacteur peut tout changer. Lui d'abord.",
  objTxt:"Mets le directeur de la colonie hors de combat.",
  place:{"1":[8,21],"L":[[13,7]],"m":[[6,5],[15,6]]},ov:{L:{nm:"Le directeur de la colonie",hp:38,arm:2,sh:1,tir:7,gun:"pl"},m:{nm:"Milicien de la compagnie",hp:26,tir:6,sh:1}},
  winT:"L'AIR POUR TOUS",winS:"Le ciel de Mars devient bleu. Ou alors tu dors encore.",marek:{}},
 m04c04b:{base:"interieur",nom:"Le repaire · Elias",obj:"chef",
  regle:"Un duel. Elias connaît les mêmes gestes que toi : couvre-toi, et ne lui laisse pas d'angle.",
  objTxt:"Mets Elias hors de combat. Personne d'autre ne viendra.",
  place:{"1":[8,16],"J":[[12,10]]},cams:[],
  winT:"ELIAS EST À TERRE",winS:"Elias ne peut plus se battre.",
  alerte:1,ros:{J:{nm:"Elias Serrano",hp:58,arm:3,sh:0,pm:7,tir:8,def:10,mel:10,corps:7,vue:15,gun:"fa",mw:"couteau",beh:"prud",boss:1}},mobile:2.2,
  marek:{arm:2,sh:0}}
};
// options venues de l'histoire (#m02c02&dur=1 : un vigile de plus dès le départ)
const OPT=Object.fromEntries((location.hash.split("&").slice(1)).map(k=>k.split("=")));
(function(){
 const id=(location.hash||"").slice(1).split("&")[0],S=SCEN[id];if(!S)return;
 if(OPT.dur&&S.place.a)S.place.a.push([3,4]);
 if(OPT.sans)for(const c of OPT.sans)delete S.place[c];
 if(OPT.conduit&&S.place1b)S.place["1"]=S.place1b;
 if(OPT.arm)S.marek=Object.assign({},S.marek,{arm:+OPT.arm});
 const parentMsg=d=>{try{parent.postMessage(Object.assign({type:"combat-fin",id},d),"*")}catch(e){}};
 // Marek : valeurs du dossier
 if(S.perso==='yuki')TEAM[0]=Object.assign({},TEAM[1]);
 // l'avatar du joueur : ses stats arrivent dans l'adresse (&av=…), quel que soit le scénario
 if(OPT.av){try{TEAM[0]=Object.assign({col:"#2a2a2a"},JSON.parse(decodeURIComponent(OPT.av)))}catch(e){}}
 // Alexandre et ses mercenaires (&merc=dorn,sacha)
 const MERC={dorn:{nm:"DORN",hp:42,arm:2,sh:0,pm:6,tir:9,esq:3,rf:6,corps:7,mel:11,sf:7,vue:15,gun:"pompe",mw:"batte",col:"#4a2c1c"},
  sacha:{nm:"SACHA",hp:32,arm:1,sh:1,pm:7,tir:11,esq:5,rf:7,corps:5,mel:6,sf:7,vue:17,gun:"fa",mw:"couteau",col:"#1c4a2c"},
  hask:{nm:"HASK",hp:46,arm:3,sh:2,pm:6,tir:12,esq:4,rf:7,corps:7,mel:10,sf:8,vue:16,gun:"fah",mw:"couteau",col:"#2c2c4a"},
  vol:{nm:"OUVRIER",hp:28,arm:1,sh:0,pm:6,tir:8,esq:3,rf:5,corps:7,mel:10,sf:7,vue:14,gun:"pompea",mw:"batte",col:"#5a4a2a"},
  proprio:{nm:"LE PROPRIO",hp:30,arm:2,sh:0,pm:5,tir:7,esq:2,rf:4,corps:7,mel:9,sf:6,vue:14,gun:"pompea",mw:"batte",col:"#4a3a2a"},
  jun:{nm:"JUN",hp:24,arm:1,sh:0,pm:7,tir:8,esq:5,rf:7,corps:4,mel:6,sf:7,vue:15,gun:"pist",mw:"couteau",col:"#2a4a5a"},
  raoul:{nm:"RAOUL",hp:36,arm:2,sh:0,pm:5,tir:7,esq:2,rf:4,corps:8,mel:10,sf:6,vue:13,gun:"pompea",mw:"batte",col:"#5a3a2a"},
  basile:{nm:"BASILE",hp:34,arm:2,sh:0,pm:5,tir:7,esq:2,rf:4,corps:7,mel:9,sf:7,vue:14,gun:"pompea",mw:"batte",col:"#4a3a2a"},
  vol2:{nm:"OUVRIÈRE",hp:24,arm:1,sh:0,pm:7,tir:9,esq:5,rf:6,corps:5,mel:7,sf:7,vue:15,gun:"pist",mw:"couteau",col:"#4a3a5a"}};
 const MS=(S.perso==='alex'||S.perso==='kenji'||S.perso==='mateo')?String(OPT.merc||"").split(",").filter(k=>MERC[k]).slice(0,2):[];
 if(S.perso==='kenji'){TEAM[0]={nm:"KENJI",hp:35,arm:1,sh:0,pm:7,tir:9,esq:6,rf:8,corps:5,mel:5,sf:7,vue:16,gun:"pist",mw:"couteau",col:"#1c2a3a"};MS.forEach((k,i)=>TEAM[i+1]=Object.assign({},MERC[k]))}
 if(S.perso==='mateo'){TEAM[0]={nm:"MATEO",hp:38,arm:1,sh:0,pm:6,tir:8,esq:4,rf:6,corps:6,mel:7,sf:6,vue:15,gun:"pist",mw:"couteau",col:"#3a2a1c"};MS.forEach((k,i)=>TEAM[i+1]=Object.assign({},MERC[k]))}
 if(S.perso==='alex'){TEAM[0]={nm:"ALEXANDRE",hp:30,arm:1,sh:0,pm:6,tir:8,esq:4,rf:4,corps:4,mel:4,sf:7,vue:16,gun:"pist",mw:"aucune",col:"#3a3a1c"};MS.forEach((k,i)=>TEAM[i+1]=Object.assign({},MERC[k]))}
 // 12/12 · Persotest (&pt=1) : c'est toujours l'avatar de test qui joue, quel que soit le scénario
 if(OPT.pt&&OPT.av){try{TEAM[0]=Object.assign({col:"#2a2a2a"},JSON.parse(decodeURIComponent(OPT.av)))}catch(e){}}
 // 12/12 · la console du plongeur (&console=basique|standard|pro|militaire|experimentale|aucune) : sans console, pas de piratage (Yuki garde la sienne)
 if(OPT.console!==undefined){const c=decodeURIComponent(OPT.console);if(c&&c!=="aucune"&&CONS_PL[c]){TEAM[0].hack=1;TEAM[0].cons=c}else{delete TEAM[0].hack;delete TEAM[0].cons}}
 Object.assign(TEAM[0],S.marek||{});
 for(const k in S.ros||{})ROSTER[k]=Object.assign({},S.ros[k]);
 for(const k in S.ov||{})Object.assign(ROSTER[k],S.ov[k]);
 if(OPT.coupe)for(const k in S.coupe||{})Object.assign(ROSTER[k],S.coupe[k]);
 // carte : on part de la carte de base et on remplace ses occupants
 const B=MAPS.find(m=>m.id===S.base),R=B.g.split("\n").map(r=>r.split(""));
 for(let z=0;z<R.length;z++)for(let x=0;x<R[z].length;x++){const c=R[z][x];if(/[1-3]/.test(c)||ROSTER[c])R[z][x]="."}
 R[S.place["1"][1]][S.place["1"][0]]="1";
 MS.forEach((k,i)=>{const P=S.place[String(i+2)];if(P)R[P[1]][P[0]]=String(i+2)});
 for(const k in S.place)if(!/^[1-3]$/.test(k)){let L=S.place[k];if(S.moins&&OPT[S.moins.opt]&&S.moins.k===k)L=L.slice(0,Math.max(0,L.length-S.moins.n));for(const[x,z]of L)R[z][x]=k;}
 if(S.exitStart){const[sx,sz]=S.place["1"];S.exitCells=[[sx,sz]];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(".,".includes(R[sz+b][sx+a]))S.exitCells.push([sx+a,sz+b])}
 if(S.exit)for(let z=S.exit[1];z<=S.exit[3];z++)for(let x=S.exit[0];x<=S.exit[2];x++)R[z][x]="E";
 for(const[x,z]of S.exitCells||[])if(R[z][x]!=="1")R[z][x]="E";
 if(OPT.pompe)for(const r of R)for(let x=0;x<r.length;x++)if(r[x]==="W")r[x]="~";
 // 12/12 · la couche d'obstacles du contrat : on tire une variante et on la pose sur la carte
 let COUCHE=null;if(S.couches){const vs=S.couches,w=String(OPT.v||"").toUpperCase();COUCHE=JSON.parse(JSON.stringify(vs.find(c=>c.v===w)||vs[Math.floor(Math.random()*vs.length)]));
  for(const o of COUCHE.obs){if(o.t==="porte")for(const[x,z]of o.cells)R[z][x]="D";else if(o.t==="terminal")R[o.z][o.x]="P";else if(o.t==="tourelle"){R[o.z][o.x]="T";R[o.box[1]][o.box[0]]="B"}else R[o.z][o.x]="B"}
  for(const[x,z]of COUCHE.g||[])R[z][x]="a";for(const[x,z]of COUCHE.ouvert||[])R[z][x]="O";
  // la borne est le seul modèle commun à toutes les cartes (les modèles du bunker cassent la 3D ailleurs)
  const occ0=(x,z)=>(B.ob||[]).some(o=>{const d=KITD[o.k]||{},w=o.w||d.w||1,h=o.h||d.h||1;return x>=o.x&&x<o.x+w&&z>=o.z&&z<o.z+h});COUCHE._ob=[];
  for(const o of COUCHE.obs){const add=(k,x,z)=>{if(!occ0(x,z))COUCHE._ob.push({k,x,z,w:1,h:1})};if(o.t==="terminal")add("borne",o.x,o.z);else if(o.t==="tourelle")add("borne",o.box[0],o.box[1]);else if(o.t!=="porte")add("borne",o.x,o.z)}}
 const sortie=!!(S.exitCells||S.exit||S.exitStart||S.obj==="escape"||S.obj==="extract");
 const M=Object.assign({},B,{id,nom:S.nom,ob:(B.ob||[]).map(o=>sortie&&/^monter_/.test(o.act||"")?Object.assign({},o,{act:null}):o),regle:S.regle||B.regle,objTxt:S.objTxt||B.objTxt,obj:S.obj||"kill",clock:0,itemNm:S.itemNm,itemFl:S.itemFl,dark:OPT.noir?1:B.dark,cams:S.cams||B.cams,post:S.post||B.post,exit:S.exit,vip:S.vip,winT:S.winT,winS:S.winS,loseT:S.loseT,loseS:S.loseS,g:R.map(r=>r.join("")).join("\n")});
 if(COUCHE){M.ob=(M.ob||[]).concat(COUCHE._ob||[]);Object.assign(M,{turSleep:1,renfortL:S.renfortL,couche:COUCHE,cams:COUCHE.cams||M.cams,nom:S.nom+" · variante "+COUCHE.v,contrat:1,secu:S.secu||0,clock:S.clock||0,clockNm:S.clockNm,cerbTxt:S.cerbTxt||M.cerbTxt,borneAll:0,borneDoor:null,ia:0})}
 MAPS.push(M);
 // 12/12 · une tourelle piratée dans un contrat tire pour toi 3 tours, puis la sécurité reprend la main : elle s'éteint
 if(COUCHE){const ntc=newTurn;newTurn=function(){ntc();if(!G||G.over||G.m.id!==id)return;for(const t of G.U)if(t.tur&&t.allyT&&G.TN>=t.allyT&&!t.dead){t.allyT=0;t.ally=0;t.fac="e";t.off=1;fl(t,"LA SÉCURITÉ REPREND LA MAIN · ÉTEINTE","#aab4c8");G.camV++}}}
 // 12/12 · les rondes du contrat : chaque garde fait l'aller-retour entre ses points, et voit dans un cône devant lui
 if(COUCHE&&COUCHE.rondes){const st0=start;start=function(i){st0(i);if(!G||G.m.id!==id)return;
  for(const R of COUCHE.rondes){const e=G.U.find(u=>u.fac==="e"&&!u.tur&&!u.ronde&&Math.floor(u.x)===R[0][0]&&Math.floor(u.z)===R[0][1]);if(e){e.ronde=R;e.ri=1;e.pas=3;e.fov=90;e.vr=6;e.patrol=0;e.dirA=Math.atan2(R[1][1]-R[0][1],R[1][0]-R[0][0])}}G.camV++}}
 // renfort au tour indiqué, seulement si un agresseur a donné l'alerte
 const nt=newTurn;newTurn=function(){nt();if(!G||G.over||!S.renfort||G.renf)return;
  const ok=S.renfort.si==="alarme"?!!G.alarm:G.TN>=S.renfort.tour;
  if(ok){G.renf=1;if(S.renfort.si==="alarme"||G.U.some(u=>u.fac==="e"&&alive(u)&&u.al)){const r=S.renfort,u=mkUnit(Object.assign({type:r.type},ROSTER[r.type]),r.x,r.z);u.al=1;u.vs=1;G.fx.push({t:"banner",txt:r.txt});updVis(true);try{ui()}catch(e){}}}};
 if(S.chasse){const nc=newTurn;newTurn=function(){nc();if(!G||G.over||G.m.id!==id)return;const E=G.U.filter(u=>u.fac==="e"&&!u.dead);
  if(E.length&&!E.some(u=>u.beh!=="post")){const n=E[0];n.beh="agr";n.al=1;const p=G.P3.find(q=>!q.dead);if(p)n.lk={x:p.x,z:p.z};G.fx.push({t:"banner",txt:S.chasse});try{ui()}catch(e){}}}}
 const th=turnHint;turnHint=function(){return G&&G.m.id===id?"Tour "+G.TN+". "+S.objTxt:th()};
 // ennemis supplémentaires décidés par l'histoire (pompe, alarme…), dès le premier tour
 const ex=[];for(const k in S.extra||{})if(OPT[k])ex.push(S.extra[k]);
 if(ex.length){const st=start;start=function(i){st(i);if(G.m.id!==id||G.exDone)return;G.exDone=1;ex.forEach((r,j)=>{const u=mkUnit(Object.assign({type:r.type},ROSTER[r.type],{nm:r.nm||ROSTER[r.type].nm}),r.x,r.z);u.al=1;setTimeout(()=>G.fx.push({t:"banner",txt:r.txt}),1500+j*2800)});updVis(true);try{ui()}catch(e){}}}
 // les civils restent calmes jusqu'au premier coup de feu, puis fuient
 const sb=startBurst;startBurst=function(u,t){if(G&&!G.tir&&G.m.id===id){G.tir=1;if(G.U.some(c=>c.fac==="c"&&alive(c)))G.fx.push({t:"banner",txt:"PREMIER COUP DE FEU : LES PASSANTS S'ENFUIENT"})}return sb(u,t)};
 // après le premier coup de feu, les civils courent vers le bord le plus proche et quittent la carte
 const cs=civilStep;civilStep=function(c){if(G.m.id===id&&!G.tir)return;if(G.m.id!==id)return cs(c);
  const r=reach(c,99);let best=null,bd=1e9;for(const k in r.D){const x=k%G.W,z=Math.floor(k/G.W);if(!(x<=1||z<=1||x>=G.W-2||z>=G.H-2))continue;if(r.D[k]<bd){bd=r.D[k];best={x,z}}}
  if(!best)return cs(c);const pth=pathTo(r,best.x,best.z);if(!pth)return cs(c);const n=Math.max(1,Math.floor(c.pmax||c.pm||6));c.path=pth.slice(0,n);if(pth.length<=n)c.leave=1};
 const nt2=newTurn;newTurn=function(){if(G&&G.m.id===id)for(const u of G.U)if(u.leave&&!u.dead&&!u.off){u.off=1;u.path=[];u.x=u.z=-50}nt2()};
 // ennemis prévenus dès le début quand l'histoire le veut (ils tirent à vue)
 const st2=start;start=function(i){st2(i);if(G.m.id!==id)return;if(S.exitStart){const[sx,sz]=S.place["1"];G.T[sz][sx]="E";if(typeof V!=="undefined"&&V&&V.exitM)V.exitM(sx,sz)}if(S.alerte)for(const u of G.U)if(u.fac==="e")u.al=1};
 // une escorte ne bloque jamais : si Marek est coincé contre elle, ils échangent leurs places
 setInterval(()=>{if(!G||G.over||G.m.id!==id||!G.vip||G.vip.dead||busy())return;const p=G.P3[0];if(!p||!alive(p))return;
  if(Math.hypot(p.x-G.vip.x,p.z-G.vip.z)<1.6&&Object.keys(reach(p).D).length<=1){const vx=G.vip.x,vz=G.vip.z;G.vip.x=p.x;G.vip.z=p.z;p.x=vx;p.z=vz;G.fx.push({t:"float",x:p.x,z:p.z-.3,txt:"ÉCHANGE DE PLACE",col:"#7affc8"});updVis(true)}},500);
 // sorties bien visibles : cadre jaune pulsant + « SORTIE », dessinés par-dessus le décor
 if(typeof R2D!=="undefined"){const lb=R2D.prototype.labels;R2D.prototype.labels=function(g){lb.call(this,g);if(!G||!G.T||G.m.id!==id)return;const t=performance.now()/1000,s=this.cam.s;let n=0,cx=0,cy=0;
  for(let z=0;z<G.H;z++)for(let x=0;x<G.W;x++){if(G.T[z][x]!=="E")continue;const[sx,sy]=this.w2s(x,z);g.globalAlpha=.55+.35*Math.sin(t*4);g.strokeStyle="#ffd23c";g.lineWidth=3;g.strokeRect(sx+2,sy+2,s-4,s-4);g.fillStyle="rgba(255,210,60,.18)";g.fillRect(sx,sy,s,s);g.globalAlpha=1;n++;cx+=sx+s/2;cy+=sy}if(n){cx/=n;cy/=n;g.font="bold "+Math.max(10,Math.round(s*.34))+"px sans-serif";g.textAlign="center";g.fillStyle="#000c";const w=g.measureText("SORTIE").width+12;g.fillRect(cx-w/2,cy-s*.42-6,w,s*.42+2);g.fillStyle="#ffd23c";g.fillText("SORTIE",cx,cy-8)}}}
 // soins achetés à la boutique : chaque type a son effet ; consommés seulement si le combat est gagné
 const KV={sandwich:["Sandwich",5],cantine:["Repas de cantine",8],soins:["Kit de premiers soins",8],medkit:["Medkit de rue",15],medpro:["Medkit pro",30]};
 const K0={};String(OPT.kits||"").split(",").forEach(p=>{const[k,n]=p.split(":");if(KV[k]&&+n>0)K0[k]=+n});
 if(Object.keys(K0).length){const b=document.createElement("button"),pn=document.createElement("div");
  b.style.cssText="position:fixed;right:8px;top:118px;z-index:60;padding:8px 12px;background:#14100c;border:1px solid #e0a24a;color:#e0a24a;font:700 12px system-ui;letter-spacing:.1em";
  pn.style.cssText="position:fixed;right:8px;top:156px;z-index:61;display:none;flex-direction:column;gap:4px;background:#14100cf0;border:1px solid #e0a24a;padding:6px";
  const lab=()=>{const n=Object.keys(K0).reduce((a,k)=>a+(K0[k]-((G&&G.used&&G.used[k])||0)),0);b.textContent="SOINS ×"+n;
   pn.innerHTML=Object.keys(K0).filter(k=>K0[k]-((G.used||{})[k]||0)>0).map(k=>`<button data-k="${k}" style="padding:8px 10px;background:#1c1712;border:1px solid #3a2f22;color:#e9e0cf;font:600 12px system-ui;text-align:left">${KV[k][0]} ×${K0[k]-((G.used||{})[k]||0)} <span style="color:#7affc8">+${KV[k][1]} PV</span></button>`).join("")||'<span style="color:#9a8f80;font:12px system-ui;padding:6px">Plus rien</span>';
   pn.querySelectorAll("button").forEach(x=>x.onclick=()=>{const p=(G.sel&&G.sel.fac==='p'&&!G.sel.vip)?G.sel:G.P3[0],k=x.dataset.k;if(!p||!alive(p)||G.over||busy()||p.hp>=p.max)return;p.hp=Math.min(p.max,p.hp+KV[k][1]);G.used=G.used||{};G.used[k]=(G.used[k]||0)+1;G.fx.push({t:"float",x:p.x,z:p.z-.3,txt:"+"+KV[k][1]+" PV",col:"#7affc8"});pn.style.display="none";lab();try{ui()}catch(e){}})};
  b.onclick=()=>{lab();pn.style.display=pn.style.display==="none"?"flex":"none"};document.body.appendChild(b);document.body.appendChild(pn);window.__labKits=lab;setTimeout(lab,300)}
 // choix de l'arme : celles que le personnage possède vraiment
 const AR=String(OPT.armes||"").split(",").filter(k=>GUN[k]);
 if(AR.length>1){const w=document.createElement("button");w.style.cssText="position:fixed;left:8px;top:118px;z-index:60;padding:8px 12px;background:#14100c;border:1px solid #9fd8ff;color:#9fd8ff;font:700 12px system-ui;letter-spacing:.06em";
  const wl=()=>{const p=G&&G.P3&&G.P3[0];w.textContent="ARME : "+(p?GUN[p.gun].n:"")+" ⇄"};w.id="armeBtn";w.onclick=()=>{const p=G.P3[0];if(!p||G.over||busy())return;p.gun=AR[(AR.indexOf(p.gun)+1)%AR.length];wl();try{ui()}catch(e){}};document.body.appendChild(w);setInterval(wl,800)}
 // nouvelle partie (réessayer) : on repart avec tout son matériel
 const st3=start;start=function(i){st3(i);if(G.m.id!==id)return;G.used={};if(AR.length)G.P3[0].gun=AR[0];if(window.__labKits)window.__labKits();
  if(OPT.arm)setTimeout(()=>G.fx.push({t:"banner",txt:"ARMURE "+OPT.arm+" : LE CASQUE EST COMPTÉ"}),900)};

 // ===== IA « chasseurs » : une fois alertés, ils traquent, se couvrent et prennent à revers =====
 const CH=S.chasse!==0;
 const huntMove=e=>{const P=foes(e);if(!P.length)return 0;
  const vis=P.filter(p=>seen(e,p));if(vis.length){e.lk={x:vis[0].x,z:vis[0].z};for(const o of G.U)if(o!==e&&o.fac===e.fac&&alive(o)&&!o.tur&&!o.al&&dst(o,e)<14){o.al=1;o.lk=e.lk}}
  const tg=P.slice().sort((a,b)=>dst(e,a)-dst(e,b))[0],w=e.gun?GUN[e.gun]:null;
  const cw=e.boss?1.8:e.beh==="lache"?1.4:1,R=w?w.r:1.4,ideal=w?Math.min(R*.65,w.pel?3:7):1;
  const r=reach(e),al=G.U.filter(o=>o!==e&&o.fac===e.fac&&alive(o)&&!o.tur),dests=al.map(o=>o.dest||{x:o.x,z:o.z});
  const ang0=al.filter(o=>o.dest).map(o=>Math.atan2(o.dest.z-tg.z,o.dest.x-tg.x));
  let best=null,bs=-1e9,cs=-1e9;
  for(const k in r.D){const x=k%G.W,z=Math.floor(k/G.W);if(occ(x,z,e))continue;const cx=x+.5,cz=z+.5,d=Math.hypot(tg.x-cx,tg.z-cz);let s=0;
   if(!w){s=-d+(d<1.6?8:0)}
   else{const L=losInfo(cx,cz,tg.x,tg.z);
    if(L&&d<=R){const tc=coverAt(tg.x,tg.z,{x:cx,z:cz});s+=3+hitP(coneFor(e,tg),d)*w.dmg*w.b*(tc?.5:1)*.6-(L.lean?.4:0);if(tc)s-=1.1}else s-=2;
    s-=.22*Math.abs(d-ideal);
    if(coverAt(cx,cz,tg))s+=1.3*cw;
    s-=.12*cw*exposure(cx,cz,P,e);
    const a=Math.atan2(cz-tg.z,cx-tg.x);for(const b of ang0){let da=Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));if(da<.6)s-=.8}}
   if(dests.some(q=>Math.hypot(q.x-cx,q.z-cz)<2))s-=1.4;
   if(x===r.sx&&z===r.sz)s-=S.mobile||.6;
   s+=rnd()*.3;if(x===r.sx&&z===r.sz)cs=s;if(s>bs){bs=s;best={x,z}}}
  if(best&&bs>cs+.2){const p=pathTo(r,best.x,best.z);if(p&&p.length){e.path=p;e.dest={x:best.x+.5,z:best.z+.5}}}
  return 1};
 // tourelles à cône : elles balaient, et ne tirent que sur ce qui est DANS le cône et à découvert (caisses et murs cachent)
 const TC=S.tc||null;
 const turSees=(t,p)=>{if(!t.ca&&t.ca!==0)return 0;const dx=p.x-t.x,dz=p.z-t.z,d=Math.hypot(dx,dz);if(d>t.vue)return 0;let da=Math.atan2(dz,dx)-t.ca;da=Math.atan2(Math.sin(da),Math.cos(da));if(Math.abs(da)>t.fov/2)return 0;if(segBlock(t.x,t.z,p.x,p.z))return 0;
  const n=Math.ceil(d*4),tx=Math.floor(t.x),tz=Math.floor(t.z),px=Math.floor(p.x),pz=Math.floor(p.z);for(let i=1;i<n;i++){const ix=Math.floor(t.x+dx*i/n),iz=Math.floor(t.z+dz*i/n);if((ix===tx&&iz===tz)||(ix===px&&iz===pz)||Math.hypot(ix+.5-t.x,iz+.5-t.z)<1.6)continue;if(COVER.has(tile(ix,iz)))return 0}return 1};
 const turFire=t=>{const p=G.P3.find(q=>alive(q)&&turSees(t,q));if(!p)return 0;t.ca=Math.atan2(p.z-t.z,p.x-t.x);t.al=1;fl(t,"CIBLE ACQUISE","#ff4f3a");startBurst(t,p);return 1};
 if(TC){const st4=start;start=function(i){st4(i);if(G.m.id!==id)return;for(const t of G.U)if(t.tur){const c=TC[Math.floor(t.x)+","+Math.floor(t.z)];if(!c)continue;t.a0=c.a0*Math.PI/180;t.a1=c.a1*Math.PI/180;t.ca=t.a0;t.dir=1;t.fov=(c.fov||60)*Math.PI/180;t.step=(c.step||35)*Math.PI/180}}
  // en plein déplacement : traverser le cône, c'est se faire allumer
  setInterval(()=>{if(!G||G.over||G.m.id!==id||G.phase!=="p")return;for(const t of G.U)if(t.tur&&alive(t)&&t.ca!==undefined&&t.fired!==G.TN&&!t.burst){const p=G.P3.find(q=>alive(q)&&turSees(t,q));if(p){t.fired=G.TN;p.path=[];turFire(t)}}},120);
  // dessin du cône : cases rouges translucides
  if(typeof R2D!=="undefined"){const lb2=R2D.prototype.labels;let cache={k:"",c:[]};R2D.prototype.labels=function(g){lb2.call(this,g);if(!G||!G.T||G.m.id!==id)return;const s=this.cam.s,key=G.U.filter(t=>t.tur).map(t=>t.dead?"x":(t.ca||0).toFixed(2)).join()+G.camV;
   if(key!==cache.k){const c=[];for(const t of G.U){if(!t.tur||!alive(t)||t.ca===undefined)continue;for(let z=0;z<G.H;z++)for(let x=0;x<G.W;x++){if(OPAQUE.has(tile(x,z)))continue;if(turSees(t,{x:x+.5,z:z+.5}))c.push([x,z])}}cache={k:key,c}}
   const pu=.16+.06*Math.sin(performance.now()/300);g.fillStyle="rgba(255,60,40,"+pu+")";for(const[x,z]of cache.c){const[sx,sy]=this.w2s(x,z);g.fillRect(sx,sy,s,s)}}}}
 const es=enemyStep;enemyStep=function(e){if(!G||G.m.id!==id)return es(e);
  if(e.tur&&TC&&e.ca!==undefined){e.stage=9;if(!alive(e))return;if(!turFire(e)){let n=e.ca+e.dir*e.step;if(n>e.a1){n=e.a1;e.dir=-1}if(n<e.a0){n=e.a0;e.dir=1}e.ca=n;e.face=Math.atan2(Math.cos(n),Math.sin(n))}return}
  if(CH&&e.stage===0&&e.al&&!e.tur&&!e.caged&&e.fac==="e"&&e.beh!=="civil"&&e.beh!=="vip"&&e.beh!=="post"){e.stage=1;e.pm=e.pmax;huntMove(e);return}
  return es(e)};
 // un coup de feu s'entend dans tout le secteur
 if(S.bruit){const as=alertShot;alertShot=function(u){as(u);if(!G||G.m.id!==id||u.fac!=="p")return;for(const o of G.U)if(o.fac==="e"&&alive(o)&&!o.al&&!o.tur&&dst(o,u)<=S.bruit)wake(o,u)}}
 // objet à récupérer ($) : une vraie mallette posée, avec un halo qui pulse
 if(typeof R2D!=="undefined"&&!R2D.prototype._mallette){R2D.prototype._mallette=1;const lb3=R2D.prototype.labels;
  R2D.prototype.labels=function(g){lb3.call(this,g);if(!G||!G.T)return;const s=this.cam.s,T=performance.now()/1000;
   for(let z=0;z<G.H;z++)for(let x=0;x<G.W;x++){if(G.T[z][x]!=="$")continue;const[X,Y]=this.w2s(x,z),cx=X+s/2,cy=Y+s/2;
    g.save();const p=.5+.5*Math.sin(T*3);const rg=g.createRadialGradient(cx,cy,s*.1,cx,cy,s*.85);rg.addColorStop(0,"rgba(255,205,110,"+(.35+.25*p)+")");rg.addColorStop(1,"rgba(255,205,110,0)");g.fillStyle=rg;g.fillRect(X-s*.4,Y-s*.4,s*1.8,s*1.8);
    const w=s*.72,h=s*.5,bx=cx-w/2,by=cy-h/2+s*.06,r=s*.07;
    g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.ellipse(cx+s*.04,by+h+s*.04,w*.52,s*.08,0,0,7);g.fill();
    g.strokeStyle="#2a1a10";g.lineWidth=Math.max(2,s*.07);g.beginPath();g.moveTo(cx-w*.18,by+s*.02);g.quadraticCurveTo(cx-w*.18,by-s*.16,cx,by-s*.16);g.quadraticCurveTo(cx+w*.18,by-s*.16,cx+w*.18,by+s*.02);g.stroke();
    const lg=g.createLinearGradient(0,by,0,by+h);lg.addColorStop(0,"#8a5a32");lg.addColorStop(1,"#4e2f18");g.fillStyle=lg;g.beginPath();g.roundRect?g.roundRect(bx,by,w,h,r):g.rect(bx,by,w,h);g.fill();
    g.strokeStyle="#2a1a10";g.lineWidth=Math.max(1,s*.03);g.stroke();
    g.strokeStyle="rgba(255,230,190,.35)";g.beginPath();g.moveTo(bx+r,by+h*.3);g.lineTo(bx+w-r,by+h*.3);g.stroke();
    g.fillStyle="#e8c27a";for(const k of[-.28,.28]){g.fillRect(cx+w*k-s*.04,by+h*.22,s*.08,s*.09)}
    g.fillStyle="rgba(255,255,255,.18)";g.fillRect(bx+r,by+s*.03,w-2*r,s*.04);
    g.restore()}}}
 // fin de combat : un seul bouton pour revenir à l'histoire
 CB.over=(win,t,s)=>{if(win&&S.winT){t=S.winT;s=S.winS||s}$("ot").textContent=t;$("ot").style.color=win?"#9fd8a8":"#e0596a";$("os").textContent=s;
  $("rm").style.display="none";$("rs").textContent=win?"CONTINUER":"RÉESSAYER";
  $("rs").onclick=()=>{if(win){const p=G.P3[0];parentMsg({win:1,bilan:coucheBilan(true),variante:G.m.couche&&G.m.couche.v,bonus:G.bonus||0,used:G.used||{},pv:Math.max(0,p.hp),tours:G.TN,sortie:G.sortie?1:0,civil:G.U.some(u=>u.fac==="c"&&u.dead)?0:1,alarme:G.alarm?1:0,tir:G.tir?1:0})}else{$("ov").style.display="none";start(CUR)}};
  const ab=document.getElementById("ab")||document.createElement("button");ab.id="ab";ab.style.cssText="flex:none;padding:8px 22px;border-color:#9ab;color:#9ab";ab.textContent="ABANDONNER";ab.style.display=win?"none":"";$("rs").style.display=(!win&&S.contrat&&!OPT.pt)?"none":"";ab.textContent=(!win&&S.contrat&&!OPT.pt)?"TU T'EN SORS COMME TU PEUX":"ABANDONNER";ab.onclick=()=>parentMsg({win:0,bilan:coucheBilan(false),variante:G.m.couche&&G.m.couche.v,pv:0,tours:G.TN});$("rs").parentNode.appendChild(ab);
  setTimeout(()=>$("ov").style.display="flex",900);try{sfx(win?"ok":"alarm")}catch(e){}};
 // sortie : Marek dans la zone verte = combat gagné
 setInterval(()=>{if(!G||G.over||!G.m.exit||G.m.id!==id||S.sortieMarek===0)return;const p=G.P3[0];if(p&&alive(p)&&!busy()&&inExit(Math.floor(p.x),Math.floor(p.z))){G.sortie=1;finish(true,"SORTIE ATTEINTE","Marek s'est arraché au marché en "+G.TN+" tours.")}},300);
 // interface réduite : pas de menu de cartes, une seule unité
 EG="def";
 for(const k of["menu","enn","vue"])$(k).style.display="none";
 document.querySelectorAll('.ub').forEach((b,i)=>{if(i>MS.length)b.style.display="none"});
 // Alexandre à terre = combat perdu, même si ses mercenaires tiennent encore
 if(S.perso==='alex')setInterval(()=>{if(!G||G.over||G.m.id!==id)return;const a=G.P3[0];if(a&&(a.down||a.dead)&&!busy())finish(false,"ALEXANDRE EST À TERRE","Sans patron, les mercenaires décrochent.")},400);
 if(S.perso==='kenji')setInterval(()=>{if(!G||G.over||G.m.id!==id)return;const a=G.P3[0];if(a&&(a.down||a.dead)&&!busy())finish(false,"KENJI EST À TERRE","Sans le pilote, plus personne ne tient la ligne.")},400);
 $("mn").style.display="none";
 start(MAPS.length-1);
})();
