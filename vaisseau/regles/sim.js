// Simulations d'équilibrage : des milliers de combats joués par une IA simple côté joueur.
const M = require('./combat_moteur.js'), {ENNEMIS, RENCONTRES} = require('./combat_donnees.js');
const W = {canonL:6, canonH:12, tourelle:4, ions:4, missiles:9, drones:3};
function joueur(o) { // o : {coque, arm, man, vit, nrj, det, disc, bf, br, mods:[[k,mk]], equipe:[...], pre}
  const armes = [], x = {missilesStock:0, leurres:0, mines:0, frein:0, grappin:0, iem:0};
  o.mods.forEach(([k, mk]) => { const b = v => v + (mk > 1 ? Math.max(1, Math.round(v * .25)) * (mk - 1) : 0);
    if (k === 'missiles') { armes.push({k, dmg:9, salle:'soute'}); x.missilesStock += b(3); }
    else if (W[k]) armes.push({k, dmg:b(k === 'tourelle' ? 4 : W[k]), salle:'soute'});
    if (k === 'leurres') x.leurres = 1; if (k === 'grappin') x.grappin = 1; if (k === 'iem') x.iem = 1; if (k === 'frein') x.frein = 1; if (k === 'mines') x.mines = 5; });
  return Object.assign({coqueMax:o.coque, arm:o.arm, man:o.man, vit:o.vit, nrj:o.nrj, det:o.det, disc:o.disc, bf:o.bf || 0, br:o.br || 0, pre:o.pre || 0, armes,
    salles:[{k:'pilote', sys:'pilotage', w:1}, {k:'soute', sys:null, w:2.2}, {k:'commun', sys:null, w:1}, {k:'moteur', sys:'moteurs', w:1}],
    equipeListe:o.equipe}, x);
}
function iaJoueur(C, rng) { const J = C.J, E = C.E, d = C.d;
  const portee = Math.max(...J.armes.filter(a => !a.missile).map(a => a.portee), 1);
  const bas = J.coque < J.coqueMax * .25, mv = bas && !J.harpon ? 1 : d > portee ? -1 : 0;
  const cible = E.armes.find(a => a.ok) ? 'arme:' + E.armes.find(a => a.ok).id : 'sys:pilotage';
  return {mv, e:M.energieAuto(J, mv > 0), cible, missile:true, grappin:1, aborder:0, saut:bas && M.sautPret(C)};
}
function combat(Jo, ren, rng) {
  let J = null, res = null, tours = 0;
  for (const id of RENCONTRES[ren].liste) {
    const C = M.nouveauCombat(Jo, ENNEMIS[id]); if (J) { C.J = J; C.J.harpon = 0; } J = C.J;
    while (!C.fin && C.n < 60) { const oE = M.decisionIA(C.E, C.J, C.d, rng); M.tour(C, iaJoueur(C, rng), oE, rng); }
    if (C.fin === 'abordageEnnemi') C.fin = M.defenseAbordage(C.J, rng).ok ? 'victoire' : 'defaite';
    tours += C.n; res = C.fin || 'nul';
    if (res !== 'victoire' && res !== 'ennemiFuit') break;
  }
  return {res, tours, coque:J.coque / J.coqueMax};
}
const NAV = {
  mule_debut:{coque:40, arm:3, man:2, vit:3, nrj:3, det:3, disc:3, mods:[['canonL', 1]], equipe:[{id:'toi'}, {id:'brook', meca:1}, {id:'ilse'}]},
  mule_milieu:{coque:40, arm:5, man:2, vit:3, nrj:3, det:3, disc:3, mods:[['canonL', 1], ['tourelle', 1], ['missiles', 1]], equipe:[{id:'toi'}, {id:'brook', meca:1}, {id:'tarek'}], pre:10},
  mule_bouclier:{coque:40, arm:5, man:2, vit:3, nrj:4, det:3, disc:3, bf:2, br:2, mods:[['canonL', 1], ['tourelle', 1], ['missiles', 1]], equipe:[{id:'toi'}, {id:'brook', meca:1}, {id:'tarek'}], pre:10},
  mule_forte:{coque:40, arm:5, man:2, vit:3, nrj:4, det:6, disc:3, mods:[['canonL', 2], ['tourelle', 2], ['missiles', 1]], equipe:[{id:'toi'}, {id:'brook', meca:1}, {id:'tarek'}, {id:'ilse'}], pre:10},
  faucon:{coque:25, arm:2, man:8, vit:8, nrj:4, det:4, disc:4, mods:[['canonL', 1], ['canonL', 1], ['missiles', 1]], equipe:[{id:'toi'}]},
  charognard:{coque:60, arm:4, man:1, vit:2, nrj:4, det:3, disc:2, mods:[['canonL', 1], ['canonH', 1], ['grappin', 1]], equipe:[{id:'toi'}, {id:'brook', meca:1}, {id:'tarek'}, {id:'ilse'}], pre:10}};
const N = +process.argv[2] || 2000;
const table = {}; for (const [nv, o] of Object.entries(NAV)) { table[nv] = {};
  for (const ren of Object.keys(RENCONTRES)) { let v = 0, t = 0, f = 0, c = 0; for (let i = 0; i < N; i++) { const r = combat(joueur(o), ren, Math.random); if (r.res === 'victoire' || r.res === 'ennemiFuit') { v++; c += r.coque; } if (r.res === 'fuite') f++; t += r.tours; }
    table[nv][ren] = Math.round(v / N * 100) + '% (' + Math.round(t / N) + 't' + (v ? ', reste ' + Math.round(c / v * 100) + '%' : '') + ')'; } }
console.table(table);
if (process.argv[3]) { const [nv, ren] = process.argv[3].split(','); const c = {}; for (let i = 0; i < 500; i++) { const r = combat(joueur(NAV[nv]), ren, Math.random); c[r.res] = (c[r.res] || 0) + 1; } console.log(c); }
