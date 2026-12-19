/* =====================================================================
   COMBAT SPATIAL — le moteur (règles pures, sans affichage)
   Tour par tour, les deux camps choisissent en même temps, puis tout se
   résout dans l'ordre : saut → distance → missiles en vol → tirs → feux
   et brèches → réparations → champ de force. Dégâts fixes, chances affichées.
   Distances : 0 contact · 1 courte · 2 moyenne · 3 longue · 4 hors de vue.
   On ne sème plus l'ennemi en reculant : pour fuir, il faut que le moteur
   de saut soit chargé (5 tours au minimum). L'ennemi, lui, peut s'enfuir.
   Le bouclier est un vrai champ de force : une réserve de points qui
   absorbe les coups (les missiles s'y écrasent, les ions le rongent),
   laisse passer nos tirs, et se recharge avec l'énergie.
   ===================================================================== */
const DIST = ['Contact', 'Courte', 'Moyenne', 'Longue', 'Hors de vue'];
const DIST_MOD = [15, 8, 0, -12, -40];
// ce que donne chaque module en combat (dégâts fixes ; e = énergie pour tirer)
const ARMES_DEF = {
  canonL:  {n:'Canon léger', tirs:1, portee:2, e:1, feu:.12, breche:0},
  canonH:  {n:'Canon lourd', tirs:1, portee:3, e:2, feu:.3, breche:.25},
  tourelle:{n:'Tourelle', tirs:2, portee:2, e:1, feu:.04, breche:0, pd:1},
  ions:    {n:'Canon à ions', tirs:1, portee:2, e:2, feu:0, breche:0, ions:1},
  missiles:{n:'Lance-missiles', tirs:1, portee:3, e:1, feu:.45, breche:.3, missile:1},
  decoupe: {n:'Découpeur plasma', tirs:1, portee:1, e:1, feu:.35, breche:.4},
  drones:  {n:'Drones', tirs:2, portee:2, e:0, feu:0, breche:0}};
const SYS_N = {pilotage:'Pilotage', moteurs:'Moteurs', boucliers:'Générateur du champ', armes:'Armes'};
const SAUT_MAX = 5;            // tours de charge du moteur de saut avant de pouvoir fuir
const CHAMP_PAR_CHARGE = 5;    // points de champ de force par charge de bouclier (bf + br)
const champCoup = w => w.missile ? 1.5 : w.ions ? 2 : 1; // ce qu'un coup coûte au champ (missile : il s'y écrase ; ions : ils le rongent)

// un combattant prêt pour le combat (o = description ; voir combattantJoueur() et ENNEMIS)
function preparer(o) {
  const c = Object.assign({coque:o.coqueMax, arm:0, man:2, vit:3, nrj:3, det:3, disc:3, pre:0, bf:0, br:0, equipe:2, missilesStock:0, leurres:0, mines:0, frein:0,
    iem:0, grappin:0, camouflage:0, brouilleur:0, fuite:0, pref:2}, o);
  c.armes = (o.armes || []).map((a, i) => Object.assign({}, ARMES_DEF[a.k] || {}, a, {id:i, ok:1, ion:0}));
  c.sys = {pilotage:{pv:2, max:2, ion:0}, moteurs:{pv:2, max:2, ion:0}};
  if (c.bf + c.br > 0) c.sys.boucliers = {pv:2, max:2, ion:0};
  c.champMax = o.champ != null ? o.champ : CHAMP_PAR_CHARGE * ((c.bf || 0) + (c.br || 0)); c.champ = c.champMax; c.regen = o.regen || Math.max(2, Math.round(c.champMax * .15)); c.sansBouclier = 0;
  if (c.champMax && !c.sys.boucliers) c.sys.boucliers = {pv:2, max:2, ion:0};
  c.salles = (o.salles || [{k:'avant', n:'Avant', sys:'pilotage', w:1}, {k:'milieu', n:'Milieu', sys:'boucliers', w:1.2}, {k:'arriere', n:'Arrière', sys:'moteurs', w:1}])
    .map(s => Object.assign({feu:0, breche:0, repare:0}, s));
  c.harpon = 0; c.esquiveBonus = 0; c.vivant = 1;
  return c;
}
const sysOk = (c, k) => !c.sys[k] || (c.sys[k].pv > 0 && !c.sys[k].ion);
const armeOk = a => a.ok && !a.ion;
const pcent = x => Math.max(5, Math.min(95, Math.round(x)));
// chance de toucher (affichée au joueur)
function chance(att, def, d, ordresDef) {
  const man = sysOk(def, 'pilotage') ? def.man : 0, esq = sysOk(def, 'moteurs') ? (ordresDef && ordresDef.e ? ordresDef.e.moteurs * 8 : 0) : 0;
  return pcent(72 + att.pre + DIST_MOD[Math.min(d, 4)] - man * 4 - esq - def.esquiveBonus - (def.brouilleur ? 10 : 0));
}
// répartition d'énergie par défaut : armes, puis boucliers, puis moteurs
function energieAuto(c, preferMoteurs) {
  let n = c.nrj; const e = {armes:{}, boucliers:0, moteurs:0};
  if (preferMoteurs && sysOk(c, 'moteurs')) { e.moteurs = Math.min(2, n); n -= e.moteurs; }
  c.armes.forEach(a => { if (a.e && armeOk(a) && n >= a.e && !(a.missile && c.missilesStock <= 0)) { e.armes[a.id] = 1; n -= a.e; } });
  if (c.sys.boucliers && n > 0) { e.boucliers = Math.min(2, n); n -= e.boucliers; }
  if (n > 0 && sysOk(c, 'moteurs')) e.moteurs += n;
  return e;
}
// l'ennemi décide (et on l'affiche au joueur, comme une intention)
function decisionIA(E, J, d, rng) {
  const veutFuir = E.fuite && E.coque < E.coqueMax * E.fuite && !E.harpon;
  let mv = 0; if (veutFuir) mv = 1; else if (d > E.pref) mv = -1; else if (d < E.pref) mv = 1;
  const e = energieAuto(E, veutFuir);
  // cible : les armes du joueur en priorité, les moteurs s'il fuyait au tour d'avant
  const armesJ = J.armes.filter(a => a.ok);
  let cible = armesJ.length ? 'arme:' + armesJ[Math.floor(rng() * armesJ.length)].id : 'sys:pilotage';
  if (J.derniereFuite && J.sys.moteurs.pv > 0) cible = 'sys:moteurs';
  const o = {mv, e, cible, missile:E.armes.some(a => a.missile && e.armes[a.id]) && E.missilesStock > 0};
  if (E.grappin && d <= 1 && !J.harpon) o.grappin = 1;
  if (E.aborde && d === 0 && E.coque > E.coqueMax * .35) o.aborder = 1;
  return o;
}
// la cible choisie → la pièce touchée
function salleTouchee(def, cible, rng) {
  const S = def.salles;
  const auHasard = () => { const tot = S.reduce((a, s) => a + s.w, 0); let r = rng() * tot; for (const s of S) { r -= s.w; if (r <= 0) return s; } return S[0]; };
  if (!cible) return {salle:auHasard()};
  const [t, v] = cible.split(':');
  if (t === 'arme') { const a = def.armes[+v]; return {salle:S.find(s => s.k === a.salle) || auHasard(), arme:a}; }
  if (t === 'sys') return {salle:S.find(s => s.sys === v) || auHasard(), sys:v};
  if (t === 'zone') { const s = S.find(s => s.k === v) || auHasard(); return {salle:s, sys:rng() < .65 ? s.sys : null}; }
  return {salle:auHasard()};
}
function endommager(c, k, n) { const s = c.sys[k]; if (!s) return 0; const avant = s.pv; s.pv = Math.max(0, s.pv - n); if (k === 'boucliers' && s.pv === 0) c.champ = 0; return avant > 0 && s.pv === 0; }

// le moteur de saut peut-il partir ?
const sautPret = C => C.saut >= SAUT_MAX && !C.J.harpon && sysOk(C.J, 'moteurs');
// un coup qui touche : le champ de force l'absorbe d'abord ; s'il cède, le reste passe
function encaisser(att, def, w, cible, rng, missile, e) {
  if (def.champ > 0 && !def.sansBouclier) { const k = champCoup(w), cout = Math.round(w.dmg * k);
    if (def.champ >= cout) { def.champ -= cout; return Object.assign(e, {res:'bouclier', abs:cout, champ:def.champ}); }
    const passe = Math.max(1, Math.round((cout - def.champ) / k)); e.abs = def.champ; def.champ = 0; e.perce = 1; return frapper(att, def, w, cible, rng, missile, e, passe); }
  return frapper(att, def, w, cible, rng, missile, e);
}
// UN TOUR. oJ, oE = ordres {mv, e:{armes:{id:1}, boucliers, moteurs}, cibles:{idArme:'sys:armes'|'zone:avant'|...}, missile, grappin, aborder, frein, iem, saut}
function tour(C, oJ, oE, rng) {
  const J = C.J, E = C.E, ev = []; C.n++; if (C.saut == null) C.saut = 0;
  const qui = x => x === J ? 'J' : 'E', autre = x => x === J ? E : J, ordres = x => x === J ? oJ : oE;
  // le saut d'urgence : le moteur est chargé, on disparaît avant leurs tirs
  if (oJ.saut && sautPret(C)) { ev.push({t:'saut', qui:'J'}); C.fin = 'fuite'; return ev; }
  // 0. préparatifs
  [J, E].forEach(c => { c.esquiveBonus = 0; const o = ordres(c); if (o.frein && c.frein > 0) { c.frein--; c.esquiveBonus = 30; ev.push({t:'info', qui:qui(c), txt:'Frein d’urgence !'}); } });
  if (oJ.iem && J.iem && C.d <= 1) { E.sansBouclier = 1; E.champ = 0; ev.push({t:'iem', qui:'J'}); }
  // 1. la distance
  const vitE = c => sysOk(c, 'moteurs') && !c.harpon ? c.vit + (ordres(c).e.moteurs || 0) : 0;
  let a = oJ.mv || 0, b = oE.mv || 0; const vJ = vitE(J), vE = vitE(E), d0 = C.d;
  if (J.harpon) a = 0; if (E.harpon) b = 0; if (vJ === 0) a = 0; if (vE === 0) b = 0;
  if (oJ.frein) b = 0; if (oE.frein) a = 0;
  let dd = 0; if (a === b) dd = a; else if (a === 0) dd = b; else if (b === 0) dd = a; else dd = vJ > vE ? a : vE > vJ ? b : 1; // à vitesse égale, celui qui s'éloigne gagne du terrain
  // reculer ne fait pas disparaître : on plafonne à « longue ». Seul l'ennemi qui fuit peut sortir de vue.
  const eFuit = b > 0 && E.fuite && E.coque < E.coqueMax * E.fuite;
  C.d = Math.max(0, Math.min(eFuit ? 4 : 3, C.d + dd)); J.derniereFuite = oJ.mv > 0;
  if (C.d !== d0) ev.push({t:'dist', de:d0, a:C.d});
  // mines larguées quand on s'éloigne et que l'autre suit
  [J, E].forEach(c => { const o = ordres(c), x = autre(c); if (o.mv > 0 && c.mines > 0 && ordres(x).mv <= 0 && C.d < 4) { c.mines--; const dg = Math.max(1, 8 - x.arm); x.coque -= dg; ev.push({t:'mine', qui:qui(c), dmg:dg}); } });
  if (C.d >= 4) { ev.push({t:'fuite', qui:'E'}); C.fin = 'ennemiFuit'; return ev; }
  // grappin / abordage
  [J, E].forEach(c => { const o = ordres(c), x = autre(c); if (o.grappin && c.grappin && C.d <= 1 && !x.harpon) { x.harpon = 3; ev.push({t:'grappin', qui:qui(c)}); } });
  if (oJ.aborder && C.d === 0 && (E.coque < E.coqueMax * .5 || !sysOk(E, 'moteurs') || E.harpon)) { ev.push({t:'abordage', qui:'J'}); C.fin = 'abordage'; return ev; }
  if (oE.aborder && C.d === 0 && d0 === 0) { ev.push({t:'abordage', qui:'E'}); C.abordageEnnemi = 1; }
  // 2. les missiles partis au tour d'avant arrivent
  const vol = C.missiles; C.missiles = [];
  vol.forEach(m => { const def = m.qui === 'J' ? E : J, att = m.qui === 'J' ? J : E;
    if (def.leurres > 0) { def.leurres--; ev.push({t:'missile', qui:m.qui, res:'leurre'}); return; }
    const pd = def.armes.filter(x => x.pd && armeOk(x)).length; let abattu = 0; for (let i = 0; i < pd && !abattu; i++) if (rng() < .5) abattu = 1;
    if (abattu) { ev.push({t:'missile', qui:m.qui, res:'abattu'}); return; }
    if (rng() * 100 >= Math.min(95, chance(att, def, Math.min(C.d, 2), ordres(def)) + 20)) { ev.push({t:'missile', qui:m.qui, res:'rate'}); return; }
    ev.push(encaisser(att, def, m.arme, m.cible, rng, 1, {t:'missile', qui:m.qui, res:'touche'})); });
  // 3. les tirs
  // les armes en état de tirer sont relevées AVANT les tirs : tout part en même temps
  const pretes = new Set(); [J, E].forEach(att => att.armes.forEach(w => { if (armeOk(w)) pretes.add(w); }));
  [J, E].forEach(att => { const o = ordres(att), def = autre(att); if (att === E && C.n === 1 && C.surprise === 'J') return; if (att === J && C.n === 1 && C.surprise === 'E') return;
    att.armes.forEach(w => {
      const alim = w.e === 0 || (o.e.armes && o.e.armes[w.id]); if (!alim || !pretes.has(w) || C.d > w.portee) return;
      const cible = (o.cibles && o.cibles[w.id]) || o.cible;
      if (w.missile) { if (att.missilesStock > 0 && o.missile !== false) { att.missilesStock--; C.missiles.push({qui:qui(att), arme:w, cible}); ev.push({t:'lance', qui:qui(att), arme:w.id}); } return; }
      for (let i = 0; i < w.tirs; i++) {
        const ch = chance(att, def, C.d, ordres(def));
        if (rng() * 100 >= ch) { ev.push({t:'tir', qui:qui(att), arme:w.id, res:'rate', ch}); continue; }
        ev.push(encaisser(att, def, w, cible, rng, 0, {t:'tir', qui:qui(att), arme:w.id, res:'touche', ch})); } }); });
  // 4. feux et brèches
  [J, E].forEach(c => c.salles.forEach(s => {
    if (s.feu) { const dg = s.feu; c.coque -= dg; ev.push({t:'brule', qui:qui(c), salle:s.k, dmg:dg}); if (s.feu === 2 && s.sys && rng() < .5 && endommager(c, s.sys, 1)) ev.push({t:'panne', qui:qui(c), sys:s.sys}); if (s.feu < 2 && rng() < .2) s.feu++; }
    if (s.breche) { c.coque -= 1; ev.push({t:'fuiteAir', qui:qui(c), salle:s.k}); } }));
  // 5. les réparations (l'équipage du joueur est réparti dans repartir() ; l'ennemi répare tout seul)
  reparer(J, oJ.equipe || repartir(J), ev, 'J'); reparer(E, repartir(E), ev, 'E');
  // 6. boucliers et fin des effets
  [J, E].forEach(c => { const o = ordres(c);
    Object.values(c.sys).forEach(s => { if (s.ion) s.ion--; }); c.armes.forEach(w => { if (w.ion) w.ion--; });
    if (c.harpon) c.harpon--; c.sansBouclier = 0;
    if (c.sys.boucliers && sysOk(c, 'boucliers') && o.e.boucliers && c.champ < c.champMax) { const av = c.champ; c.champ = Math.min(c.champMax, c.champ + c.regen * o.e.boucliers); ev.push({t:'champ', qui:qui(c), de:av, a:c.champ}); } });
  // le moteur de saut se charge tant que les moteurs et le pilotage tiennent
  // (moitié moins vite si les moteurs ou le pilotage sont abîmés : la charge ralentit, elle ne s'arrête jamais)
  if (C.saut < SAUT_MAX) { const av = C.saut; C.saut = Math.min(SAUT_MAX, C.saut + (sysOk(J, 'moteurs') && sysOk(J, 'pilotage') ? 1 : .5)); if (C.saut >= SAUT_MAX && av < SAUT_MAX) ev.push({t:'sautPret'}); }
  if (E.coque <= 0) { E.coque = 0; ev.push({t:'detruit', qui:'E'}); C.fin = 'victoire'; }
  if (J.coque <= 0) { J.coque = 0; ev.push({t:'detruit', qui:'J'}); C.fin = C.fin === 'victoire' ? 'victoire' : 'defaite'; }
  if (C.abordageEnnemi && !C.fin) C.fin = 'abordageEnnemi';
  return ev;
}
// un coup au but : dégâts sur la coque, et parfois feu, brèche, panne
function frapper(att, def, w, cible, rng, missile, e, passe) {
  const L = salleTouchee(def, cible, rng), s = L.salle, dg = Math.max(1, (passe || w.dmg) - def.arm);
  def.coque -= dg; Object.assign(e, {dmg:dg, salle:s.k});
  if (L.arme) { if (w.ions) { L.arme.ion = 2; e.panne = 'arme:' + L.arme.id; } else if (rng() < .35 + (missile ? .3 : 0) || w.dmg >= 10) { if (L.arme.ok) { L.arme.ok = 0; e.panne = 'arme:' + L.arme.id; } } }
  const sys = L.sys || (L.arme ? null : s.sys);
  if (sys && def.sys[sys]) { if (w.ions) { def.sys[sys].ion = 2; e.panne = 'sys:' + sys; } else if (endommager(def, sys, w.dmg >= 10 || missile ? 2 : 1)) e.panne = 'sys:' + sys; }
  if (rng() < (w.feu || 0)) { s.feu = Math.min(2, s.feu + 1); e.feu = 1; }
  if (rng() < (w.breche || 0) && !s.breche) { s.breche = 1; e.breche = 1; }
  return e;
}
// qui répare quoi : d'abord le feu, puis les brèches, puis les systèmes et les armes
function travaux(c) {
  const L = [];
  c.salles.forEach(s => { if (s.feu) L.push({k:'feu:' + s.k, p:3, salle:s.k}); });
  c.salles.forEach(s => { if (s.breche) L.push({k:'breche:' + s.k, p:2, salle:s.k}); });
  Object.entries(c.sys).forEach(([k, s]) => { if (s.pv < s.max) L.push({k:'sys:' + k, p:k === 'moteurs' || k === 'pilotage' ? 1.5 : 1, salle:(c.salles.find(x => x.sys === k) || c.salles[0]).k}); });
  c.armes.forEach(a => { if (!a.ok) L.push({k:'arme:' + a.id, p:1.2, salle:a.salle || c.salles[0].k}); });
  return L.sort((a, b) => b.p - a.p);
}
function repartir(c) { const T = travaux(c), eq = c.equipeListe || Array.from({length:c.equipe}, (_, i) => ({id:'e' + i, meca:0})), r = {};
  eq.forEach((p, i) => { if (T.length) r[p.id] = T[i % T.length].k; }); return r; }
function reparer(c, affect, ev, q) {
  const eq = c.equipeListe || Array.from({length:c.equipe}, (_, i) => ({id:'e' + i, meca:0})), force = {};
  eq.forEach(p => { const k = affect[p.id]; if (k) force[k] = (force[k] || 0) + (p.meca ? 2 : 1); });
  Object.entries(force).forEach(([k, f]) => { const [t, v] = k.split(':');
    if (t === 'feu') { const s = c.salles.find(x => x.k === v); if (s && s.feu) { s.feu = Math.max(0, s.feu - f); if (!s.feu) ev.push({t:'repare', qui:q, quoi:'feu', salle:v}); } }
    if (t === 'breche') { const s = c.salles.find(x => x.k === v); if (s && s.breche) { s.repare += f; if (s.repare >= 2) { s.breche = 0; s.repare = 0; ev.push({t:'repare', qui:q, quoi:'breche', salle:v}); } } }
    if (t === 'sys') { const s = c.sys[v]; if (s && s.pv < s.max) { s.pv = Math.min(s.max, s.pv + f); if (s.pv === s.max) ev.push({t:'repare', qui:q, quoi:'sys', sys:v}); } }
    if (t === 'arme') { const a = c.armes[+v]; if (a && !a.ok) { a.ok = 1; ev.push({t:'repare', qui:q, quoi:'arme', arme:a.id}); } } });
}
// démarrer un combat : la détection décide qui voit l'autre en premier
function nouveauCombat(J, E) {
  const C = {J:preparer(J), E:preparer(E), d:3, n:0, missiles:[], fin:null, saut:0};
  const ecart = C.J.det - C.E.disc;
  if (C.J.camouflage || ecart >= 2) C.surprise = 'J'; else if (C.E.disc - C.J.det >= 3) { C.surprise = 'E'; C.d = 2; }
  return C;
}
// des pillards montent à bord : l'équipage les repousse (ou pas). Sans le hub, on le résout ici.
function defenseAbordage(J, rng) { const eq = (J.equipeListe || []).filter(p => p.id !== 'toi'), ch = Math.min(.9, .25 + .15 * eq.length + (eq.some(p => p.id === 'tarek') ? .1 : 0)); return {ok:rng() < ch, ch:Math.round(ch * 100)}; }
if (typeof module !== 'undefined') module.exports = {DIST, ARMES_DEF, SAUT_MAX, preparer, chance, energieAuto, decisionIA, tour, nouveauCombat, defenseAbordage, travaux, repartir, sysOk, armeOk, sautPret};
