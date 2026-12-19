/* Les ennemis du combat spatial (fiche V2 « Les ennemis ») et les rencontres.
   L = longueur à l'écran ; moteurs et zones en pixels de leur vue de dessus (top_*.png). */
const ENNEMIS = {
  rapace:{n:'Rapace', fac:'Pirates', img:'top_rapace', L:7, coqueMax:20, arm:1, man:6, vit:8, nrj:2, det:4, disc:5, pref:2, fuite:.3, equipe:1,
    armes:[{k:'canonL', dmg:5, salle:'avant'}], butin:{ferraille:3, cr:[500, 900], carb:1, modules:['canonL', 'propulseur']}, desc:'Un chasseur bricolé à partir de carcasses de Faucon. Rapide, fragile.'},
  mule_pirate:{n:'Mule pirate', fac:'Pillards', img:'top_mule_pirate', L:11, coqueMax:46, arm:4, man:2, vit:3, nrj:3, det:3, disc:2, pref:0, fuite:.2, equipe:3, aborde:1,
    armes:[{k:'canonL', dmg:6, salle:'avant'}, {k:'tourelle', dmg:3, salle:'milieu'}], butin:{ferraille:8, cr:[1200, 2200], carb:2, cargo:1, modules:['canonL', 'tourelle', 'blindage']}, desc:'Plus de blindage, un canon de récupération, et des pillards prêts à l’abordage.'},
  charognard_pirate:{n:'Charognard pirate', fac:'Pillards', img:'top_charognard_pirate', L:15, coqueMax:46, arm:3, man:1, vit:3, nrj:4, det:3, disc:2, pref:1, fuite:.15, equipe:3, grappin:1,
    armes:[{k:'canonL', dmg:7, salle:'avant'}, {k:'decoupe', dmg:8, salle:'avant'}, {k:'tourelle', dmg:3, salle:'milieu'}], butin:{ferraille:14, cr:[2000, 3500], carb:2, cargo:1, modules:['grappin', 'decoupe', 'canonL', 'blindage']}, desc:'Ses grappins harponnent les proies. Une fois accroché, plus moyen de fuir.'},
  lance:{n:'Lance', fac:'Kronos-Vance', img:'top_lance', L:8, coqueMax:26, arm:2, man:7, vit:8, nrj:4, det:6, disc:4, bf:2, br:1, champ:30, regen:3, pref:2, fuite:0, equipe:2, missilesStock:2,
    armes:[{k:'canonL', dmg:6, salle:'avant'}, {k:'canonL', dmg:6, salle:'avant'}, {k:'missiles', dmg:9, salle:'milieu'}], butin:{ferraille:5, cr:[1500, 2500], carb:1, modules:['canonL', 'missiles', 'detection', 'bouclier']}, desc:'Le chasseur militaire de série de Kronos-Vance. Mieux armé qu’un Faucon.'},
  guepe:{n:'Guêpe', fac:'Kronos-Vance', img:'top_guepe', L:5, coqueMax:11, arm:0, man:8, vit:9, nrj:1, det:5, disc:6, pref:1, fuite:0, equipe:0,
    armes:[{k:'canonL', dmg:4, salle:'avant'}], butin:{ferraille:1, cr:[200, 400], modules:['detection']}, desc:'Un petit drone de combat sans pilote. Il arrive en essaim.'},
  corbeau:{n:'Corbeau', fac:'Cerbère', img:'top_corbeau', L:12, coqueMax:48, arm:3, man:3, vit:4, nrj:4, det:6, disc:3, bf:1, br:1, champ:14, regen:3, pref:2, fuite:0, equipe:3,
    armes:[{k:'canonH', dmg:12, salle:'avant'}, {k:'tourelle', dmg:4, salle:'milieu'}], butin:{ferraille:9, cr:[2500, 4000], carb:2, modules:['canonH', 'tourelle', 'bouclier']}, desc:'Le vaisseau d’assaut de Cerbère. Il patrouille aux abords des stations.'}};
// les rencontres : une suite d'ennemis (le suivant arrive quand le précédent tombe)
const RENCONTRES = {
  rapace:{n:'Un Rapace', liste:['rapace'], diff:'facile'},
  meute:{n:'Une meute de Rapaces', liste:['rapace', 'rapace'], diff:'moyen'},
  mule_pirate:{n:'Une Mule pirate', liste:['mule_pirate'], diff:'moyen'},
  essaim:{n:'Un essaim de Guêpes', liste:['guepe', 'guepe', 'guepe'], diff:'moyen'},
  charognard_pirate:{n:'Un Charognard pirate', liste:['charognard_pirate'], diff:'difficile'},
  lance:{n:'Une Lance de Kronos-Vance', liste:['lance'], diff:'difficile'},
  corbeau:{n:'Un Corbeau de Cerbère', liste:['corbeau'], diff:'très difficile'}};
if (typeof module !== 'undefined') module.exports = {ENNEMIS, RENCONTRES};
