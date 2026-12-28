'use strict';
/* Aperture: lezioni, allenamento a ripetizione, partite contro Stockfish, partite storiche. */
const $ = s => document.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v; else if (k === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f);
    else if (k === 'text') e.textContent = v; else e.setAttribute(k, v);
  }
  for (const k of kids) if (k != null) e.append(k);
  return e;
};
const clean = s => s.replace(/[!?]+$/, '');
const norm = s => clean(s).replace(/[+#]/g, '');
const parse = s => s.replace(/\d+\.(\.\.)?/g, ' ').trim().split(/\s+/).filter(Boolean);
const PN = EN() ? { p: 'a pawn', n: 'the knight', b: 'the bishop', r: 'the rook', q: 'the queen', k: 'the king' } : { p: 'un pedone', n: 'il cavallo', b: "l'alfiere", r: 'la torre', q: 'la donna', k: 'il re' };
const WB = c => c === 'w' ? T('Bianco', 'White') : T('Nero', 'Black');
const moveNo = (ply, san) => `${Math.ceil(ply / 2)}${ply % 2 ? '.' : '...'} ${clean(san)}`;

/* ---------- dati ---------- */
const isBad = s => /\?$/.test(s) && !/!\?$|\?!$/.test(s);
const ALL = [
  ...LESSONS.map(l => ({ ...l, lines: [{ n: T('Linea principale', 'Main line'), moves: l.main }, ...l.vars.map(v => ({ n: v.n, moves: l.main.slice(0, v.at).concat(v.moves), at: v.at }))] })),
  ...BASIC.map(b => ({ ...b, basic: true, lines: [{ n: T('Linea principale', 'Main line'), moves: parse(b.m).map(s => [s, '']) }] }))
];
// gruppi (groups.js): ln.g = gruppo della linea, L.groups = [{ n, li: [numeri delle linee] }]; dentro un gruppo prima le varianti, poi trappole ed errori
const kindOf = ln => /trappola|matto|\btrap\b|\bmate\b/i.test(ln.n) || /#$/.test(ln.moves[ln.moves.length - 1][0]) ? 'tt' : /errore|mistake/i.test(ln.n) || ln.moves.slice(ln.at || 0).some(m => isBad(m[0])) ? 'te' : '';
const KINDS = ['', 'tt', 'te'], kindTag = k => k ? el('span', { class: 'tag ' + k, text: k === 'tt' ? T('trappola', 'trap') : T('errore', 'mistake') }) : '';
for (const L of ALL) {
  const defs = GROUPS[L.id] || [[T('Linee', 'Lines'), 'Lines', '']];
  L.groups = defs.map(d => ({ n: EN() ? d[1] : d[0], li: [] }));
  L.lines.forEach((ln, i) => {
    const mv = ln.moves.map(m => norm(m[0])).join(' ') + ' '; let len = -1;
    ln.g = 0; ln.k = kindOf(ln);
    defs.forEach((d, g) => d.slice(2).forEach(p => { if (p.length > len && mv.startsWith(p && p + ' ')) { len = p.length; ln.g = g; } }));
    L.groups[ln.g].li.push(i);
  });
  for (const G of L.groups) G.li.sort((a, b) => KINDS.indexOf(L.lines[a].k) - KINDS.indexOf(L.lines[b].k) || a - b);
}
// nel gruppo l'etichetta dice già «trappola» o «errore»: si toglie dal nome
const shortName = ln => ln.k ? ln.n.replace(/^(Trappola|Errore tipico|Errore da principianti|Trap|Typical mistake|Beginner's mistake): /, '') : ln.n;
// dentro il gruppo «Avanzata: 3.e5» la linea «Avanzata: 3...c5» si chiama solo «3...c5»
const groupName = (L, ln) => { const h = L.groups[ln.g].n.split(':')[0] + ': ', n = shortName(ln), x = n.startsWith(h) ? n.slice(h.length) : n; return x[0].toUpperCase() === x[0] || /^[a-h]x?[a-h]?[1-8]/.test(x) ? x : x[0].toUpperCase() + x.slice(1); };
const byId = id => ALL.find(l => l.id === id);
// colore della categoria (c0..c3), lo stesso della striscia nella lista
const CATS = [...new Set(ALL.filter(l => !l.basic).map(l => l.cat))];
const catCls = L => 'c' + (Math.max(0, CATS.indexOf(L.cat)) % 4);
// i tasti della schermata prendono il colore dell'apertura scelta
const accent = c => { document.documentElement.className = c ? 'k' + c.slice(1) : ''; };
// una linea si allena con un colore solo se quel colore non vi gioca mosse sbagliate (? o ??)
const linesFor = (L, side, g = null) => L.lines.map((ln, i) => ({ ...ln, i })).filter(ln => (g == null || ln.g === g) && !ln.moves.some((m, k) => (k % 2 === 0) === (side === 'w') && isBad(m[0])));

/* ---------- salvataggio ---------- */
let DB;
try { DB = JSON.parse(localStorage.getItem('aperture.v1')) || {}; } catch (e) { DB = {}; }
DB.prog = DB.prog || {};
// le lezioni divise in due hanno altre linee: i vecchi progressi non corrispondono più
if (DB.v !== 2) { delete DB.prog.lettone; delete DB.prog.quattrocavalli; DB.v = 2; }
DB.set = DB.set || { level: '1200', color: 'w' };
const BOARDS = [['verde', 'Verde', 'Green'], ['legno', 'Legno', 'Wood'], ['blu', 'Blu', 'Blue'], ['viola', 'Viola', 'Purple'], ['corallo', 'Corallo', 'Coral'], ['menta', 'Menta', 'Mint'], ['oceano', 'Oceano', 'Ocean'], ['notte', 'Notte', 'Night']];
const PIECESETS = [['cburnett', 'Classico', 'Classic'], ['merida', 'Merida', 'Merida'], ['chessnut', 'Chessnut', 'Chessnut'], ['fantasy', 'Fantasy', 'Fantasy'], ['celtic', 'Celtic', 'Celtic'], ['spatial', 'Spatial', 'Spatial'], ['mpchess', 'MPChess', 'MPChess'], ['rhosgfx', 'Pixel', 'Pixel']];
const applyTheme = () => { document.body.className = `ps-${DB.set.pieces || 'cburnett'} bt-${DB.set.board || 'verde'}`; };
applyTheme();
const persist = () => { try { localStorage.setItem('aperture.v1', JSON.stringify(DB)); Backup.touch(); } catch (e) {} };
const stat = (id, side, i) => (((DB.prog[id] = DB.prog[id] || {})[side] = DB.prog[id][side] || {})[i] = DB.prog[id][side][i] || { s: 0, e: 0, n: 0 });
const mastery = (L, side, g = null) => { const ls = linesFor(L, side, g); if (!ls.length) return null; return ls.filter(ln => ((DB.prog[L.id] || {})[side] || {})[ln.i]?.s >= 2).length / ls.length; };

/* ---------- Stockfish ---------- */
const SF = (() => {
  let w = null, handler = null, chain = Promise.resolve();
  const ready = fetch('stockfish.js').then(r => r.text()).then(src => new Promise((res, rej) => {
    w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    const t = setTimeout(() => rej(new Error('timeout')), 30000);
    w.onmessage = e => { const l = String(e.data); if (l === 'uciok') { clearTimeout(t); w.postMessage('setoption name Hash value 16'); /* senza Contempt: altrimenti chi muove riceve punti in più e ogni mossa sembra peggiore */ w.postMessage('setoption name Contempt value 0'); res(true); } else if (handler) handler(l); };
    w.onerror = err => { clearTimeout(t); rej(err); };
    w.postMessage('uci');
  })).catch(() => false);
  function run(fen, ms, skill = 20) {
    const job = chain.then(() => ready).then(ok => ok ? new Promise(res => {
      let score = 0, pv = []; const ds = []; // ds[d] = punteggio alla profondità d
      const to = setTimeout(() => { handler = null; w.postMessage('stop'); res(null); }, ms + 10000);
      handler = l => {
        if (l.startsWith('info ') && l.includes(' pv ') && (!l.includes(' multipv ') || l.includes(' multipv 1 '))) {
          const m = l.match(/ score (cp|mate) (-?\d+)/);
          if (m) score = m[1] === 'cp' ? +m[2] : Math.sign(+m[2] || -1) * (10000 - Math.abs(+m[2]) * 10);
          const dp = l.match(/ depth (\d+)/); if (m && dp && !/(lower|upper)bound/.test(l)) ds[+dp[1]] = score;
          pv = l.split(' pv ')[1].trim().split(/\s+/);
        } else if (l.startsWith('bestmove')) {
          clearTimeout(to); handler = null; const b = l.split(/\s+/)[1];
          res(b && b !== '(none)' ? { best: b, score, pv, ds } : null);
        }
      };
      w.postMessage('setoption name Skill Level value ' + skill);
      w.postMessage('position fen ' + fen); w.postMessage('go movetime ' + ms);
    }) : null);
    chain = job.catch(() => {}); return job;
  }
  return { ready, run };
})();
const uciMove = (fen, u) => { const c = new Chess(fen); return c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); };
const pvSan = (fen, pv, n) => { const c = new Chess(fen), out = []; for (const u of pv.slice(0, n)) { const m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' }); if (!m) break; out.push(m.san); } return out; };

/* ---------- scacchiera ---------- */
function Board(onTap) {
  const node = el('div', { class: 'board' });
  let st = {};
  node.addEventListener('click', e => { const b = e.target.closest('.sq'); if (b && onTap) onTap(b.dataset.sq); });
  function draw(game, o = {}) {
    st = o; const flip = !!o.flip, hist = game.history({ verbose: true }), lm = o.last === undefined ? hist[hist.length - 1] : o.last;
    const tg = o.sel ? game.moves({ square: o.sel, verbose: true }).map(m => m.to) : [];
    let h = '';
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const rank = flip ? r + 1 : 8 - r, file = 'abcdefgh'[flip ? 7 - f : f], sq = file + rank, p = game.get(sq);
      const cls = ['sq', (f + r) % 2 ? 'd' : '', lm && (lm.from === sq || lm.to === sq) ? 'last' : '', o.sel === sq ? 'sel' : '',
        (o.hint || []).includes(sq) ? 'hint' : '', (o.wrong || []).includes(sq) ? 'wrong' : '',
        p && p.type === 'k' && p.color === game.turn() && game.in_check() ? 'chk' : ''].join(' ');
      let inner = p ? `<span class="pc ${p.color}${p.type}"></span>` : '';
      if (tg.includes(sq)) inner += p ? '<span class="ring"></span>' : '<span class="dot"></span>';
      if (f === 7) inner += `<span class="co r">${rank}</span>`;
      if (r === 7) inner += `<span class="co f">${file}</span>`;
      h += `<button class="${cls}" data-sq="${sq}" aria-label="${sq}">${inner}</button>`;
    }
    node.innerHTML = h;
  }
  return { node, draw, shake() { node.classList.remove('shake'); void node.offsetWidth; node.classList.add('shake'); } };
}
// selezione con tocco: restituisce una funzione tap(sq) che chiama onMove(from,to) quando la mossa è legale
function tapper(getGame, mySide, redraw, onMove) {
  let sel = null;
  return {
    get sel() { return sel; }, clear() { sel = null; },
    tap(sq) {
      const g = getGame(); if (!g || g.turn() !== mySide() || g.game_over()) return;
      if (sel) { const mv = g.moves({ square: sel, verbose: true }).find(m => m.to === sq); if (mv) { const f = sel; sel = null; onMove(f, sq); return; } }
      const p = g.get(sq); sel = p && p.color === g.turn() && sel !== sq ? sq : null; redraw();
    }
  };
}
function coachBox() {
  const v = el('div', { class: 'v' }), t = el('p', { class: 't' }), o = el('p', { class: 'o' }), box = el('div', { class: 'coach' }, v, t, o);
  return { box, set(vv, tt = '', k = '', oo = '') { box.className = 'coach ' + (k ? 'k-' + k : ''); v.textContent = vv; t.textContent = tt; t.hidden = !tt; o.textContent = oo; o.hidden = !oo; } };
}

/* ---------- navigazione ---------- */
const stack = [];
let cleanup = null;
function go(screen, ...args) { stack.push([screen, args]); show(); }
function show() {
  if (cleanup) { cleanup(); cleanup = null; }
  const [screen, args] = stack[stack.length - 1];
  $('#main').textContent = ''; $('#main').scrollTop = 0; accent(null);
  $('#back').hidden = stack.length < 2; $('#gear').hidden = screen !== Home;
  cleanup = screen(...args) || null;
}
window.appBack = () => { const d = $('dialog'); if (d) { d.remove(); return true; } if (stack.length < 2) return false; stack.pop(); show(); return true; };
$('#back').onclick = () => window.appBack();
$('#back').setAttribute('aria-label', T('Indietro', 'Back'));
$('#gear').onclick = () => go(Settings);
const title = t => { $('#title').textContent = t; };

const linesTxt = n => T(`${n} line${n > 1 ? 'e' : 'a'}`, `${n} line${n > 1 ? 's' : ''}`);
const pctTxt = (mw, mb) => (mw ? ` · ${WB('w')} ${Math.round(mw * 100)}%` : '') + (mb ? ` · ${WB('b')} ${Math.round(mb * 100)}%` : '');
// scheda di una lezione negli elenchi, con la padronanza
function lessonCard(L) {
  const mw = mastery(L, 'w'), mb = mastery(L, 'b'), pct = Math.round(Math.max(mw || 0, mb || 0) * 100);
  const nm = el('b', { text: L.n }); if (L.g) nm.append(el('span', { class: 'tag', text: T('gambetto', 'gambit') }));
  const ng = L.groups.length, info = (ng > 1 ? T(`${ng} varianti · `, `${ng} variations · `) : '') + linesTxt(L.lines.length) + pctTxt(mw, mb);
  return el('button', { class: 'card lsn ' + catCls(L), on: { click: () => go(Index, L.id) } }, nm, el('small', { text: info }), el('div', { class: 'bar' }, el('i', { style: `width:${pct}%` })));
}
// tutte le lezioni che cominciano con questa mossa del Bianco
const startWith = san => ALL.filter(l => !l.basic && norm(l.lines[0].moves[0][0]) === san);
function FirstMove(san) {
  title(T(`Aperture con 1.${san}`, `Openings with 1.${san}`));
  let cat = '';
  for (const L of CATS.flatMap(c => startWith(san).filter(l => l.cat === c))) {
    if (L.cat !== cat) { cat = L.cat; $('#main').append(el('p', { class: 'cat ' + catCls(L), text: cat })); }
    $('#main').append(lessonCard(L));
  }
}

/* ---------- home ---------- */
let homeTab = 'aperture', homeQ = '';
function Home() {
  title('Chess Openings');
  const tabs = el('div', { class: 'tabs' });
  const body = el('div');
  for (const [k, n] of [['aperture', T('Aperture', 'Openings')], ['gioca', T('Gioca', 'Play')], ['storiche', T('Partite', 'Games')], ['valuta', T('Valuta una partita', 'Review a game')]]) tabs.append(el('button', { class: homeTab === k ? 'on' : '', text: n, on: { click: () => { homeTab = k; show(); } } }));
  $('#main').append(tabs, body);
  if (homeTab === 'aperture') {
    const q = el('input', { type: 'search', class: 'search', placeholder: T('Cerca aperture, varianti, trappole, mosse…', 'Search openings, lines, traps, moves…'), 'aria-label': T('Cerca', 'Search') });
    const list = el('div'), res = el('div');
    q.value = homeQ;
    q.addEventListener('input', () => { homeQ = q.value; search(); });
    body.append(q, res, list);
    // ricerca: nome della lezione, nome della variante o mosse (senza accenti, maiuscole, !? +#)
    const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    function search() {
      res.textContent = '';
      const words = fold(homeQ).split(/\s+/).filter(Boolean);
      list.hidden = words.length > 0;
      if (!words.length) return;
      const hits = [];
      for (const L of ALL) L.lines.forEach((ln, i) => {
        const hay = fold(L.n + ' ' + ln.n + ' ' + L.groups[ln.g].n + ' ' + L.cat) + ' ' + ln.moves.map(m => norm(m[0]).toLowerCase()).join(' ');
        if (words.every(w => hay.includes(w.replace(/[!?+#]/g, '')))) hits.push([L, ln, i]);
      });
      res.append(el('p', { class: 'mute', text: hits.length ? T(`${hits.length} risultat${hits.length > 1 ? 'i' : 'o'}`, `${hits.length} result${hits.length > 1 ? 's' : ''}`) : T('Nessun risultato', 'No results') }));
      for (const [L, ln, i] of hits.slice(0, 300)) {
        const nm = el('b', { text: shortName(ln) }, kindTag(ln.k));
        res.append(el('button', { class: 'card lsn ' + catCls(L), on: { click: () => go(Lesson, L.id, i) } }, nm, el('small', { text: L.n + (L.groups.length > 1 ? ' · ' + L.groups[ln.g].n : '') })));
      }
    }
    search();
    let cat = '';
    list.append(el('p', { class: 'mute', text: T("Apri una lezione per vedere il perché di ogni mossa, poi allenati finché la linea non ti viene da sola.", 'Open a lesson to see the why behind every move, then practise until the line comes naturally.') }));
    const cats = CATS;
    const ordered = [...cats.flatMap(c => ALL.filter(l => !l.basic && l.cat === c)), ...ALL.filter(l => l.basic)];
    for (const L of ordered) {
      const cc = 'c' + (Math.max(0, cats.indexOf(L.cat)) % 4);
      if (L.cat !== cat && !L.basic) { cat = L.cat; list.append(el('p', { class: 'cat ' + cc, text: cat })); }
      if (L.basic && cat !== '#basic') { cat = '#basic'; list.append(el('p', { class: 'cat', text: T('Linee base (senza commento mossa per mossa)', 'Basic lines (no move-by-move comments)') })); }
      list.append(lessonCard(L));
    }
  } else if (homeTab === 'gioca') {
    const col = el('select', {}, el('option', { value: 'w', text: T('Col Bianco', 'As White') }), el('option', { value: 'b', text: T('Col Nero', 'As Black') }));
    const lev = el('select', {}, ...['800', '1200', '1600', '2000'].map(v => el('option', { value: v, text: T('Avversario ~', 'Opponent ~') + v })));
    col.value = DB.set.color; lev.value = DB.set.level;
    body.append(el('div', { class: 'card' },
      el('p', { class: 'big', text: T('Partita contro Stockfish', 'Game against Stockfish') }),
      el('p', { class: 'mute', text: T("Ogni tua mossa viene giudicata dal motore: vedi subito se è buona, cosa era meglio e perché. L'app ti dice anche in che apertura sei.", 'The engine judges every move you make: you see at once whether it is good, what was better and why. The app also tells you which opening you are in.') }),
      el('div', { class: 'row eq' }, col, lev),
      el('div', { class: 'row', style: 'margin-top:10px' }, el('button', { class: 'pri', text: T('Inizia', 'Start'), style: 'flex:1', on: { click: () => { DB.set.color = col.value; DB.set.level = lev.value; persist(); go(Play, { color: col.value }); } } }))));
  } else if (homeTab === 'valuta') reviewTab(body);
  else {
    GAMES.forEach((G, i) => body.append(el('button', { class: 'card lsn c' + (i % 4), on: { click: () => go(Historic, G.id) } }, el('b', { text: G.t }), el('small', { text: `${G.p} · ${G.y}` }))));
  }
}

/* ---------- indice di una lezione: linee divise per variante ---------- */
const openG = {}; // gruppi aperti, per lezione
const trainRow = (L, g) => {
  const b = (side, cls) => { const x = el('button', { class: cls, text: side === 'w' ? T('Allena col Bianco', 'Train as White') : T('Allena col Nero', 'Train as Black'), on: { click: () => go(Drill, L.id, side, null, g) } }); x.disabled = !linesFor(L, side, g).length; return x; };
  return el('div', { class: 'row eq', style: 'margin-top:8px' }, b('w', 'pri'), b('b', 'pri'));
};
function Index(id) {
  const L = byId(id), open = openG[id] = openG[id] || new Set(); title(L.n); accent(catCls(L));
  if (L.groups.length === 1) open.add(0);
  const main = $('#main'), learned = i => ['w', 'b'].some(s => ((DB.prog[id] || {})[s] || {})[i]?.s >= 2);
  main.append(el('p', { class: 'mute', text: L.intro }));
  L.groups.forEach((G, g) => {
    if (!G.li.length) return;
    const mw = mastery(L, 'w', g), mb = mastery(L, 'b', g), one = G.li.length === 1, count = k => G.li.filter(i => L.lines[i].k === k).length, nt = count('tt'), ne = count('te');
    const info = linesTxt(G.li.length) + (nt ? T(` · ${nt} trappol${nt > 1 ? 'e' : 'a'}`, ` · ${nt} trap${nt > 1 ? 's' : ''}`) : '') + (ne ? T(` · ${ne} error${ne > 1 ? 'i' : 'e'}`, ` · ${ne} mistake${ne > 1 ? 's' : ''}`) : '') + pctTxt(mw, mb);
    const body = el('div', { class: 'gbody' }), arrow = el('span', { class: 'garr', text: one ? '›' : '▾' });
    const head = el('button', { class: 'ghead', on: { click: () => { if (one) return go(Lesson, id, G.li[0]); open.has(g) ? open.delete(g) : open.add(g); set(); } } },
      el('span', {}, el('b', { text: G.n }), el('small', { text: info })), arrow);
    const card = el('div', { class: 'card grp ' + catCls(L) }, head, mw || mb ? el('div', { class: 'bar' }, el('i', { style: `width:${Math.round(Math.max(mw || 0, mb || 0) * 100)}%` })) : '', body);
    function set() { const on = !one && open.has(g); body.hidden = !on; card.classList.toggle('open', on); if (!one) head.setAttribute('aria-expanded', on); }
    if (!one) body.append(...G.li.map(i => el('button', { class: 'gline', on: { click: () => go(Lesson, id, i) } }, el('span', { text: groupName(L, L.lines[i]) }), kindTag(L.lines[i].k), learned(i) ? el('span', { class: 'gok', text: '✓', 'aria-label': T('imparata', 'learned') }) : '')), trainRow(L, g));
    set(); main.append(card);
  });
  if (L.groups.length > 1) main.append(el('p', { class: 'mute', style: 'margin:16px 2px 0', text: T('Tutta la lezione, a rotazione', 'The whole lesson, in rotation') }), trainRow(L, null));
  const game = L.game && GAMES.find(g => g.id === L.game);
  if (game) main.append(el('button', { class: 'card lsn', style: 'margin-top:16px', on: { click: () => go(Historic, game.id) } }, el('b', { text: T('Partita storica: ', 'Historic game: ') + game.t }), el('small', { text: `${game.p} · ${game.y}` })));
}

/* ---------- lezione ---------- */
function Lesson(id, start = 0) {
  const L = byId(id); title(L.n); accent(catCls(L));
  let li = start, ply = Math.min(L.lines[start].at || 0, L.lines[start].moves.length), flip = false, ex = null, tok = 0;
  // ex = esplorazione fuori linea: { game, base, best }
  const lineGame = () => { const c = new Chess(); for (const m of L.lines[li].moves.slice(0, ply)) c.move(clean(m[0])); return c; };
  const cur = () => ex ? ex.game : lineGame();
  const tp = tapper(cur, () => cur().turn(), () => draw(), onMove);
  const board = Board(sq => tp.tap(sq)), coach = coachBox(), chips = el('div', { class: 'chips' });
  const prev = el('button', { text: '◀', 'aria-label': T('Mossa precedente', 'Previous move'), on: { click: back1 } });
  const next = el('button', { class: 'pri', text: '▶', 'aria-label': T('Mossa successiva', 'Next move'), on: { click: fwd1 } });
  const first = el('button', { text: '⏮', 'aria-label': T('Inizio', 'Start'), on: { click: () => { leave(); ply = 0; draw(); } } });
  const flipB = el('button', { text: '⇅', 'aria-label': T('Gira', 'Flip'), on: { click: () => { flip = !flip; draw(); } } });
  const retB = el('button', { class: 'pri', text: T('↩ Torna alla linea', '↩ Back to the line'), style: 'width:100%;margin-top:10px', on: { click: () => { leave(); draw(); } } });
  const groupB = el('button', { class: 'gsel', on: { click: () => { openG[id] = (openG[id] || new Set()).add(L.lines[li].g); const p = stack[stack.length - 2]; if (p && p[0] === Index && p[1][0] === id) window.appBack(); else { stack[stack.length - 1][1] = [id, li]; go(Index, id); } } } });
  // le linguette mostrano solo le linee della stessa variante; il tasto sopra apre l'elenco di tutte
  const setChips = () => {
    const G = L.groups[L.lines[li].g]; let on = null;
    groupB.textContent = '☰ ' + G.n; groupB.hidden = L.groups.length < 2; chips.hidden = G.li.length < 2;
    chips.replaceChildren(...G.li.map(i => { const b = el('button', { class: i === li ? 'on' : '', on: { click: () => { leave(); li = i; ply = Math.min(L.lines[i].at || 0, L.lines[i].moves.length); setChips(); draw(); } } }, groupName(L, L.lines[i]), kindTag(L.lines[i].k)); if (i === li) on = b; return b; }));
    if (on) requestAnimationFrame(() => { chips.scrollLeft = on.offsetLeft - chips.offsetLeft - 12; });
    setTrain();
  };
  // si allena la linea scelta, poi le altre dello stesso gruppo. Tornando indietro si ritrova la stessa linea
  const train = side => { stack[stack.length - 1][1] = [id, li]; go(Drill, id, side, li, L.lines[li].g); };
  const trainW = el('button', { class: 'pri', text: T('Allenati col Bianco', 'Practise as White'), on: { click: () => train('w') } });
  const trainB = el('button', { class: 'pri', text: T('Allenati col Nero', 'Practise as Black'), on: { click: () => train('b') } });
  const trainNote = el('p', { class: 'mute', style: 'margin-top:8px' });
  // chi nella linea sbaglia apposta (trappole, errori tipici) non la può allenare: si allena chi punisce
  function setTrain() {
    const ok = s => linesFor(L, s).some(x => x.i === li), w = ok('w'), b = ok('b');
    trainW.disabled = !w; trainB.disabled = !b; trainNote.hidden = w && b;
    if (w !== b) trainNote.textContent = T(`In questa linea sbaglia il ${WB(w ? 'b' : 'w')}: allenati col ${WB(w ? 'w' : 'b')} per punirlo.`, `In this line ${WB(w ? 'b' : 'w')} goes wrong: practise as ${WB(w ? 'w' : 'b')} to punish it.`);
  }
  $('#main').append(board.node, el('div', { class: 'nav' }, first, prev, next, flipB), retB, groupB, chips, coach.box, el('div', { class: 'row eq', style: 'margin-top:12px' }, trainW, trainB), trainNote);
  function leave() { ex = null; tok++; tp.clear(); }
  function back1() {
    if (ex) { tok++; ex.game.undo(); tp.clear(); if (!ex.game.history().length) ex = null; else coach.set(T('Mossa annullata', 'Move taken back'), T('Muovi un pezzo di nuovo, oppure ▶ per la mossa del motore.', 'Move a piece again, or ▶ for the engine move.'), '', T('Esplorazione fuori dalla linea', 'Exploring outside the line')); draw(); return; }
    if (ply > 0) { ply--; tp.clear(); draw(); }
  }
  async function fwd1() {
    if (!ex) { if (ply < L.lines[li].moves.length) { ply++; tp.clear(); draw(); } return; }
    if (ex.game.game_over() || ex.busy) return;
    const fen = ex.game.fen(); let u = ex.best && ex.best.fen === fen ? ex.best.uci : null;
    if (!u) { ex.busy = true; coach.set(T('Il motore cerca la mossa…', 'The engine is looking for a move…'), ''); const r = await SF.run(fen, 2000); if (ex) ex.busy = false; if (!ex || ex.game.fen() !== fen) return; u = r && r.best; }
    if (!u) return coach.set(T('Motore non disponibile', 'Engine not available'), '');
    const m = ex.game.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' });
    tp.clear(); draw(); judge(fen, m, true);
  }
  function onMove(from, to) {
    const fenB = cur().fen(), m0 = new Chess(fenB).move({ from, to, promotion: 'q' });
    if (!m0) return;
    if (!ex) {
      const ln = L.lines[li], nx = ln.moves[ply];
      if (nx && norm(nx[0]) === norm(m0.san)) { ply++; tp.clear(); draw(); return; }
      // è un'altra linea di questa lezione?
      const pre = ln.moves.slice(0, ply).map(x => norm(x[0]));
      const alt = L.lines.findIndex(o => o.moves.length > ply && pre.every((v, k) => norm(o.moves[k][0]) === v) && norm(o.moves[ply][0]) === norm(m0.san));
      if (alt >= 0) { li = alt; ply++; setChips(); tp.clear(); draw(); return; }
      ex = { game: new Chess(fenB), base: ply, best: null };
    }
    const m = ex.game.move({ from, to, promotion: 'q' });
    tp.clear(); draw(); judge(fenB, m, false);
  }
  async function judge(fenB, m, engine) {
    const my = ++tok, g = ex.game, fenA = g.fen(), n = ex.base + g.history().length, head = moveNo(n, m.san);
    if (g.in_checkmate()) return coach.set(head + T(' · Scacco matto!', ' · Checkmate!'), T(`Vince il ${WB(m.color)}.`, `${WB(m.color)} wins.`), 'best', T('Premi ◀ per tornare indietro o ↩ per la linea.', 'Press ◀ to go back or ↩ for the line.'));
    if (g.game_over()) return coach.set(head + T(' · Patta', ' · Draw'), '', '', T('↩ per tornare alla linea.', '↩ to go back to the line.'));
    coach.set(head, engine ? T('Mossa del motore. Valuto il seguito…', 'Engine move. Looking at what follows…') : T('Il motore valuta la mossa…', 'The engine is judging the move…'), '', T('Esplorazione fuori dalla linea', 'Exploring outside the line'));
    const b = engine ? null : await SF.run(fenB, 1200);
    const af = await SF.run(fenA, 2000);
    if (my !== tok || !ex) return;
    if (!af || (!engine && !b)) return coach.set(head, T('Motore non disponibile.', 'Engine not available.'));
    ex.best = af.pv[0] ? { fen: fenA, uci: af.pv[0] } : null;
    const txt = [];
    let v = [T('Mossa del motore', 'Engine move'), 'best'];
    if (!engine) {
      const isBest = b.best.slice(0, 4) === m.from + m.to, loss = cl(b.score) - cl(-af.score);
      v = verdict(loss, isBest);
      if (!isBest && loss > 50) {
        const bm = uciMove(fenB, b.best);
        txt.push(betterTxt(b, bm));
      }
      if (af.pv[0] && loss > 120) txt.push(punishTxt(fenA, af, m.color));
      else if (af.pv[0]) txt.push(T('Seguito probabile: ', 'Likely continuation: ') + pvSan(fenA, af.pv, 4).join(' ') + '.');
    } else if (af.pv[0]) txt.push(T('Seguito probabile: ', 'Likely continuation: ') + pvSan(fenA, af.pv, 4).join(' ') + '.');
    const ev = evTxt(g.turn() === 'w' ? af.score : -af.score);
    coach.set(head + ' · ' + v[0], txt.join(' '), v[1], T(`Valutazione ${ev}. ▶ fa giocare il motore, ↩ torna alla linea.`, `Evaluation ${ev}. ▶ lets the engine play, ↩ goes back to the line.`));
  }
  function draw() {
    retB.hidden = !ex;
    if (ex) { board.draw(ex.game, { flip, sel: tp.sel }); prev.disabled = false; next.disabled = ex.game.game_over(); return; }
    const ln = L.lines[li], c = lineGame();
    board.draw(c, { flip, sel: tp.sel });
    if (ply === 0) coach.set(ln.n, li === 0 ? L.intro : T('Questa linea parte dalla mossa ', 'This line starts at move ') + Math.ceil(((ln.at || 0) + 1) / 2) + T('. Premi ▶.', '. Press ▶.'), '', (L.basic ? T('Linea senza commenti. ', 'Line without comments. ') : '') + T('Puoi anche muovere tu i pezzi, di entrambi i colori: il motore ti dice cosa succede.', 'You can also move the pieces yourself, for both sides: the engine tells you what happens.'));
    else {
      const m = ln.moves[ply - 1], dev = ln.at != null && ply === ln.at + 1;
      const k = isBad(m[0]) ? 'bad' : /!$/.test(m[0]) ? 'best' : '';
      coach.set(moveNo(ply, m[0]) + (dev ? T('  (qui la linea devia)', '  (the line branches here)') : ''), m[1] || '', k, ply === ln.moves.length ? T('Fine della linea. Puoi continuare muovendo tu i pezzi.', 'End of the line. You can carry on by moving the pieces yourself.') : '');
    }
    prev.disabled = ply === 0; next.disabled = ply >= ln.moves.length;
  }
  setChips(); draw();
  return () => { tok++; };
}

/* ---------- allenamento ---------- */
// giudizio del motore su una mossa già giocata in g (fenB = posizione prima)
async function assess(fenB, g, m, pre) {
  const b = pre && pre.fen === fenB ? pre : await SF.run(fenB, 1200);
  const fenA = g.fen();
  if (g.in_checkmate()) return { v: [T('Scacco matto!', 'Checkmate!'), 'best'], txt: [], ev: '', af: { score: -10000, pv: [] }, fenA };
  const af = g.game_over() ? { score: 0, pv: [] } : await SF.run(fenA, 2000);
  if (!b || !af) return null;
  const isBest = b.best.slice(0, 4) === m.from + m.to, loss = cl(b.score) - cl(-af.score), v = verdict(loss, isBest), txt = [];
  if (!isBest && loss > 50) txt.push(betterTxt(b, uciMove(fenB, b.best)));
  if (af.pv[0] && loss > 120) txt.push(punishTxt(fenA, af, m.color));
  else if (af.pv[0]) txt.push(T('Seguito probabile: ', 'Likely continuation: ') + pvSan(fenA, af.pv, 4).join(' ') + '.');
  const ev = evTxt(g.turn() === 'w' ? af.score : -af.score);
  return { v, txt, ev, af, loss, fenA };
}
function betterTxt(b, bm) {
  if (b.score >= 9000) return T(`C'era lo scacco matto: ${bm.san}.`, `There was a mate: ${bm.san}.`);
  if (bm.captured) return T(`Meglio ${bm.san}, che prendeva ${PN[bm.captured]} in ${bm.to}.`, `${bm.san} was better, winning ${PN[bm.captured]} on ${bm.to}.`);
  return T(`Meglio ${bm.san}.`, `${bm.san} was better.`);
}
function punishTxt(fenA, af, moverColor) {
  const rm = uciMove(fenA, af.pv[0]), seq = pvSan(fenA, af.pv, 5).join(' '), other = moverColor === 'w' ? 'b' : 'w';
  if (af.score >= 9000) return T(`La punizione: il ${WB(other)} dà matto con ${seq}.`, `The punishment: ${WB(other)} mates with ${seq}.`);
  return T('La punizione: ', 'The punishment: ') + seq + (rm && rm.captured ? T(` (${rm.san} prende ${PN[rm.captured]} in ${rm.to})`, ` (${rm.san} takes ${PN[rm.captured]} on ${rm.to})`) : '') + '.';
}
/* ---------- perché è la mossa migliore (regole sulla posizione + seguito del motore) ---------- */
const VAL = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const MY = EN() ? { p: 'your pawn', n: 'your knight', b: 'your bishop', r: 'your rook', q: 'your queen', k: 'your king' } : { p: 'il tuo pedone', n: 'il tuo cavallo', b: 'il tuo alfiere', r: 'la tua torre', q: 'la tua donna', k: 'il tuo re' };
const mkGame = fen => { const g = new Chess(); return g.load(fen) ? g : null; };
const matDiff = (g, c) => { let s = 0; for (const f of 'abcdefgh') for (let r = 1; r <= 8; r++) { const p = g.get(f + r); if (p) s += (p.color === c ? 1 : -1) * VAL[p.type]; } return s; };
// catture vantaggiose che "by" potrebbe fare se toccasse a lui
function threats(fen, by) {
  let g = mkGame(fen); if (!g) return [];
  if (g.turn() !== by) { const f = fen.split(' '); f[1] = by; f[3] = '-'; g = mkGame(f.join(' ')); if (!g) return []; }
  const out = [];
  for (const m of g.moves({ verbose: true })) {
    if (!m.captured || m.captured === 'k') continue;
    g.move(m); const rec = g.moves({ verbose: true }).some(x => x.to === m.to); g.undo();
    const gain = VAL[m.captured] - (rec ? VAL[m.piece] : 0);
    if (gain >= 1) out.push({ from: m.from, to: m.to, piece: m.piece, captured: m.captured, gain });
  }
  return out;
}
// neutral: parla di chi muove senza "tuo" (partite da valutare)
function whyTxt(fen, uci, a, neutral) {
  const MINE = neutral ? PN : MY;
  const g = mkGame(fen); if (!g) return '';
  const side = g.turn(), opp = side === 'w' ? 'b' : 'w', inCheck = g.in_check();
  const bm = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }); if (!bm) return '';
  const fenA = g.fen(), r = [];
  if (g.in_checkmate()) return T('È scacco matto.', 'It is checkmate.');
  if (a && a.score >= 9000) { const n = Math.round((10000 - a.score) / 10); r.push(T(`Porta allo scacco matto in ${n} mosse.`, `It leads to checkmate in ${n} moves.`)); }
  if (inCheck) r.push(T('Para lo scacco nel modo migliore.', 'It is the best way out of check.'));
  if (bm.flags.includes('k') || bm.flags.includes('q')) r.push(T("Mette il re al sicuro con l'arrocco e porta la torre verso il centro.", 'It gets the king safe by castling and brings the rook towards the centre.'));
  if (bm.flags.includes('p')) r.push(T('Promuove il pedone.', 'It promotes the pawn.'));
  // pezzi miei attaccati prima e salvati dopo
  if (!inCheck) {
    const before = threats(fen, opp).sort((x, y) => VAL[y.captured] - VAL[x.captured]);
    const after = threats(fenA, opp);
    const saved = before.find(t => t.to === bm.from ? !after.some(u => u.to === bm.to) : !after.some(u => u.to === t.to));
    if (saved) r.push(saved.to === bm.from ? T(`Sposta ${MINE[saved.captured]} da ${saved.to}, che era attaccato.`, `It moves ${MINE[saved.captured]} away from ${saved.to}, where it was under attack.`) : T(`Difende ${MINE[saved.captured]} in ${saved.to}, che era attaccato.`, `It defends ${MINE[saved.captured]} on ${saved.to}, which was under attack.`));
  }
  // nuove minacce create
  {
    const old = threats(fen, side).map(t => t.to);
    const nw = threats(fenA, side).filter(t => !old.includes(t.to)).sort((x, y) => VAL[y.captured] - VAL[x.captured]);
    const fork = nw.filter(t => t.from === bm.to);
    if (g.in_check() && fork.length && !(a && a.score >= 9000)) r.push(T(`Scacco doppio: dà scacco e attacca anche ${PN[fork[0].captured]} in ${fork[0].to}.`, `Double attack: it gives check and also attacks ${PN[fork[0].captured]} on ${fork[0].to}.`));
    else if (g.in_check()) { if (!(a && a.score >= 9000)) r.push(T("Dà scacco e toglie l'iniziativa all'avversario.", 'It gives check and takes the initiative away from the opponent.')); }
    else if (fork.length >= 2) r.push(T(`Attacco doppio: minaccia ${PN[fork[0].captured]} in ${fork[0].to} e ${PN[fork[1].captured]} in ${fork[1].to}.`, `Double attack: it threatens ${PN[fork[0].captured]} on ${fork[0].to} and ${PN[fork[1].captured]} on ${fork[1].to}.`));
    else if (nw.length) r.push(T(`Minaccia di prendere ${PN[nw[0].captured]} in ${nw[0].to}.`, `It threatens to take ${PN[nw[0].captured]} on ${nw[0].to}.`));
  }
  // materiale alla fine del seguito
  const pv = (a && a.pv && a.pv[0] === uci) ? a.pv : [uci];
  const h = mkGame(fen), d0 = matDiff(h, side); let k = 0;
  for (const u of pv.slice(0, 6)) { if (!h.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || 'q' })) break; k++; }
  // si conta il seguito fino a una risposta dell'avversario, salvo che l'ultima mossa sia una presa che non si può riprendere
  if (k > 1 && k % 2 === 1) {
    const last = h.history({ verbose: true })[k - 1];
    const safe = last.captured && !h.moves({ verbose: true }).some(x => x.to === last.to);
    if (!safe) { h.undo(); k--; }
  }
  const net = matDiff(h, side) - d0;
  if (bm.captured && net <= 0 && net > -1) r.push(T(`Prende ${PN[bm.captured]}: dopo il seguito il materiale resta pari, è un cambio.`, `It takes ${PN[bm.captured]}: after the follow-up material stays level, it is a trade.`));
  else if (net >= 1) r.push(neutral ? T(`Alla fine del seguito guadagna materiale: +${net} (pedone = 1).`, `At the end of the line it wins material: +${net} (pawn = 1).`) : T(`Alla fine del seguito vinci materiale: +${net} (pedone = 1).`, `At the end of the line you win material: +${net} (pawn = 1).`));
  else if (net <= -1 && k >= 4) r.push(T(`Sacrifica ${-net === 1 ? 'un pedone' : -net + ' punti di materiale'} per l'iniziativa: il motore la preferisce lo stesso.`, `It gives up ${-net === 1 ? 'a pawn' : -net + ' points of material'} for the initiative: the engine still prefers it.`));
  // principi d'apertura
  const mv = +fen.split(' ')[5];
  if (mv <= 12 && r.length < 2) {
    const home = side === 'w' ? '1' : '8';
    if ('nb'.includes(bm.piece) && bm.from[1] === home) r.push(T('Sviluppa un pezzo: in apertura conta portare fuori cavalli e alfieri.', 'It develops a piece: in the opening, getting knights and bishops out matters.'));
    if (bm.piece === 'p' && ['d4', 'e4', 'd5', 'e5', 'c4', 'c5', 'f4', 'f5'].includes(bm.to)) r.push(T('Prende spazio al centro.', 'It gains space in the centre.'));
  }
  if (!r.length) r.push(T('Non c’è una tattica immediata: secondo il motore è il miglior modo di migliorare la posizione.', 'There is no immediate tactic: according to the engine it is the best way to improve the position.'));
  if (pv[1]) { const rep = new Chess(fenA).move({ from: pv[1].slice(0, 2), to: pv[1].slice(2, 4), promotion: pv[1][4] || 'q' }); if (rep) r.push(T(`Risposta attesa: ${rep.san}.`, `Expected reply: ${rep.san}.`)); }
  return r.join(' ');
}
function evTxt(w) { return Math.abs(w) >= 9000 ? (w > 0 ? T('il Bianco dà matto', 'White mates') : T('il Nero dà matto', 'Black mates')) : (w > 0 ? '+' : '') + (w / 100).toFixed(1); }

// only = indice della variante scelta nella lezione (null = tutte le linee, prima le meno imparate)
// only = linea da cui partire; g = variante da allenare (null = tutta la lezione)
function Drill(id, side, only = null, g = null) {
  const L = byId(id), lines = linesFor(L, side, g), opp = side === 'w' ? 'b' : 'w', oppN = WB(opp), focus = only == null ? null : lines.find(x => x.i === only);
  accent(catCls(L));
  title(WB(side) + ' · ' + L.n);
  let ln, root, ply, game, mistakes, wrongNow, timer = null, done = false, mine = null;
  // mode: 'line' = linea del libro; 'alt' = muovi tu l'avversario; 'free' = fuori dal libro, giudica il motore
  let mode = 'line', explored = false, snap = null, busy = false, tok = 0, fb = null, fbP = null, hint = [];
  const board = Board(sq => tp.tap(sq)), coach = coachBox(), head = el('p', { class: 'mute' }), after = el('div', { class: 'row eq', style: 'margin-top:12px' });
  const tp = tapper(() => !done && !busy && game, () => mode === 'alt' ? opp : side, () => draw(), userMove);
  const altB = el('button', { text: T('↶ Cambia mossa del ' + oppN, '↶ Change ' + oppN + "'s move"), on: { click: changeOpp } });
  const showB = el('button', { text: T('Mostra la mossa giusta', 'Show the right move'), on: { click: showRight } });
  const retB = el('button', { class: 'pri', text: T('↩ Torna alla linea', '↩ Back to the line'), style: 'width:100%;margin-top:8px', on: { click: restore } });
  $('#main').append(head, board.node, el('div', { class: 'row eq', style: 'margin-top:10px' }, altB, showB), retB, coach.box, after);
  const pick = () => { const sorted = lines.map(x => ({ x, s: stat(id, side, x.i) })).sort((a, b) => a.s.s - b.s.s || a.s.n - b.s.n || a.x.i - b.x.i); return sorted[0].x; };
  function startLine(x) {
    tok++; clearTimeout(timer);
    ln = root = x || pick(); ply = 0; mistakes = 0; wrongNow = null; done = false; mine = null; game = new Chess(); tp.clear(); after.textContent = '';
    mode = 'line'; explored = false; snap = null; busy = false; fb = null; hint = [];
    const m = mastery(L, side, g);
    head.textContent = `${ln.n} · ${g != null && L.groups.length > 1 ? T('padronanza della variante', 'variation mastery') : T('padronanza', 'mastery')} ${Math.round((m || 0) * 100)}%`;
    coach.set(side === 'w' ? T('Tocca a te', 'Your move') : T('Aspetta la mossa del Bianco', "Wait for White's move"), side === 'w' ? T('Gioca la prima mossa della linea.', 'Play the first move of the line.') : '', '', T(`Con ↶ puoi cambiare una mossa del ${oppN} e vedere qual è la risposta giusta.`, `With ↶ you can change one of ${oppN}'s moves and see the right answer.`));
    draw(); step();
  }
  function draw(o = {}) {
    board.draw(game, { flip: side === 'b', sel: tp.sel, hint: wrongNow ? [wrongNow.from, wrongNow.to] : hint, ...o });
    altB.disabled = busy || !game.history({ verbose: true }).some(x => x.color === opp);
    showB.disabled = busy || done || mode === 'alt' || game.turn() !== side || game.game_over();
    retB.hidden = !snap;
  }
  function step() {
    if (ply >= ln.moves.length) return finish();
    if (game.turn() !== side) timer = setTimeout(() => {
      const m = ln.moves[ply]; game.move(clean(m[0])); ply++;
      draw();
      if (ply >= ln.moves.length) return finish();
      const opTxt = `${T('Avversario', 'Opponent')}: ${moveNo(ply, m[0])}${m[1] ? ' — ' + m[1] : ''}`;
      if (mine) coach.set(mine[0], mine[1], 'good', opTxt + T(' Ora tocca a te.', ' Your move.')); else coach.set(T('Tocca a te', 'Your move'), '', '', opTxt);
    }, 600);
  }
  function userMove(from, to) {
    if (mode === 'alt') return oppMove(from, to);
    if (mode === 'free') return freeMove(from, to);
    const exp = ln.moves[ply], c = new Chess(game.fen()), m = c.move({ from, to, promotion: 'q' });
    if (!m) return;
    if (norm(m.san) === norm(exp[0])) {
      game.move(m.san); ply++; wrongNow = null; after.textContent = ''; draw();
      mine = [T('Giusto: ', 'Correct: ') + moveNo(ply, exp[0]), exp[1] || ''];
      coach.set(mine[0], mine[1], 'good');
      step();
    } else {
      if (!explored) mistakes++;
      const em = new Chess(game.fen()).move(clean(exp[0]));
      wrongNow = em; board.shake(); draw({ wrong: [from, to] });
      coach.set(T(`${m.san} non è la mossa della linea`, `${m.san} is not the move of the line`), T(`Qui si gioca ${clean(exp[0])} (evidenziata). `, `The move here is ${clean(exp[0])} (highlighted). `) + (exp[1] || ''), 'warn', T('Giocala, oppure guarda cosa succede con la tua mossa.', 'Play it, or see what happens after your move.'));
      after.textContent = ''; after.style.display = '';
      after.append(el('button', { text: T(`Vedi cosa succede dopo ${m.san}`, `See what happens after ${m.san}`), on: { click: () => { takeSnap(); after.textContent = ''; wrongNow = null; mode = 'free'; freeMove(from, to); } } }));
    }
  }
  function takeSnap() { if (!snap) snap = { ln, moves: game.history(), ply, mistakes, done }; explored = true; }
  function restore() {
    const s = snap; if (!s) return;
    tok++; clearTimeout(timer); snap = null; busy = false; fb = null; hint = []; wrongNow = null; mine = null; tp.clear(); after.textContent = '';
    ln = s.ln; game = new Chess(); s.moves.forEach(x => game.move(x)); ply = s.ply; mistakes = s.mistakes; mode = 'line'; done = false; explored = s.done;
    draw(); coach.set(T('Di nuovo sulla linea', 'Back on the line'), '', '', game.turn() === side ? T('Tocca a te.', 'Your move.') : '');
    step();
  }
  function changeOpp() {
    if (busy) return;
    const h = game.history({ verbose: true }); if (!h.some(x => x.color === opp)) return;
    clearTimeout(timer); tok++;
    takeSnap();
    while (game.history({ verbose: true }).slice(-1)[0].color !== opp) game.undo();
    game.undo();
    ply = game.history().length; mode = 'alt'; done = false; wrongNow = null; hint = []; fb = null; mine = null; tp.clear(); after.textContent = '';
    draw();
    coach.set(T(`Gioca tu una mossa del ${oppN}`, `Play a move for ${oppN}`), T('Muovi il pezzo come ti sembrava naturale: poi trovi la risposta giusta.', 'Move the piece the way that felt natural: then find the right answer.'), '', T('Le mosse in esplorazione non contano per i progressi.', 'Exploration moves do not count towards your progress.'));
  }
  // trova una linea del libro che continua dopo queste mosse: prima in questa lezione, poi nelle altre
  function findLine(h) {
    for (const src of [L, ...ALL.filter(x => x !== L)]) for (const o of src.lines)
      if (o.moves.length > h.length && h.every((v, k) => norm(o.moves[k][0]) === norm(v)) && !o.moves.some((mm, k) => (k % 2 === 0) === (side === 'w') && isBad(mm[0]))) return { src, o };
    return null;
  }
  async function oppMove(from, to) {
    const fenB = game.fen(), m = game.move({ from, to, promotion: 'q' }); if (!m) return;
    tp.clear(); ply = game.history().length;
    const f = findLine(game.history());
    if (f) {
      ln = f.o; mode = 'line'; draw();
      const c = ln.moves[ply - 1];
      coach.set(`${moveNo(ply, m.san)} · ${T('è teoria', 'book move')}`, c[1] || '', isBad(c[0]) ? 'bad' : '', T(`Linea «${f.src === L ? ln.n : f.src.n + ': ' + ln.n}». Ora trova la risposta giusta.`, `Line “${f.src === L ? ln.n : f.src.n + ': ' + ln.n}”. Now find the right answer.`));
      return;
    }
    mode = 'free'; busy = true; draw();
    coach.set(`${moveNo(ply, m.san)} · ${T('fuori dal libro', 'out of book')}`, T('Il motore valuta la mossa…', 'The engine is judging the move…'));
    const my = tok, r = await assess(fenB, game, m);
    if (my !== tok) return;
    busy = false;
    if (!r) { draw(); return coach.set(T('Motore non disponibile', 'Engine not available'), ''); }
    fb = r.af.pv[0] ? { fen: r.fenA, best: r.af.pv[0], score: r.af.score, pv: r.af.pv } : null;
    draw();
    const can = r.loss > 120;
    coach.set(`${moveNo(ply, m.san)} · ${r.v[0]} ${T('del', 'by')} ${oppN}`, can ? T('Questa mossa si può punire: trova come!', 'This move can be punished: find how!') : T('Mossa giocabile. Qual è la risposta migliore?', 'A playable move. What is the best answer?'), r.v[1], T(`Valutazione ${r.ev}. Gioca la tua risposta o tocca «Mostra la mossa giusta».`, `Evaluation ${r.ev}. Play your answer or tap “Show the right move”.`));
  }
  async function freeMove(from, to) {
    const fenB = game.fen(), pre = fb && fb.fen === fenB ? fb : await (fbP || Promise.resolve(null)).then(x => x && x.fen === fenB ? x : null);
    const m = game.move({ from, to, promotion: 'q' }); if (!m) return;
    hint = []; tp.clear();
    const n = game.history().length, f = findLine(game.history());
    if (f) {
      ln = f.o; ply = n; mode = 'line'; mine = [`${moveNo(n, m.san)} · ${T('è teoria', 'book move')}`, ln.moves[n - 1][1] || ''];
      draw(); coach.set(mine[0], mine[1], 'good', T(`Linea «${f.src === L ? ln.n : f.src.n + ': ' + ln.n}».`, `Line “${f.src === L ? ln.n : f.src.n + ': ' + ln.n}”.`));
      return step();
    }
    busy = true; draw();
    coach.set(moveNo(n, m.san), T('Il motore valuta la mossa…', 'The engine is judging the move…'));
    const my = tok, r = await assess(fenB, game, m, pre);
    if (my !== tok) return;
    if (!r) { busy = false; draw(); return coach.set(T('Motore non disponibile', 'Engine not available'), ''); }
    coach.set(`${moveNo(n, m.san)} · ${r.v[0]}`, r.txt.join(' '), r.v[1], `${T('Valutazione', 'Evaluation')} ${r.ev}.`);
    if (game.game_over() || !r.af.pv[0]) { busy = false; draw(); return; }
    timer = setTimeout(() => {
      if (my !== tok) return;
      const om = game.move({ from: r.af.pv[0].slice(0, 2), to: r.af.pv[0].slice(2, 4), promotion: r.af.pv[0][4] || 'q' });
      busy = false; draw();
      const o = coach.box.querySelector('.o'); o.textContent = T(`Valutazione ${r.ev}. Il motore risponde: ${moveNo(game.history().length, om.san)}. Tocca a te.`, `Evaluation ${r.ev}. The engine replies: ${moveNo(game.history().length, om.san)}. Your move.`); o.hidden = false;
      const fen = game.fen(); fb = null;
      fbP = game.game_over() ? null : SF.run(fen, 2000).then(x => { const v = x && { ...x, fen }; if (v && game.fen() === fen) fb = v; return v; });
    }, 1200);
  }
  async function showRight() {
    if (busy || done || game.turn() !== side) return;
    if (mode === 'line') {
      const exp = ln.moves[ply]; wrongNow = new Chess(game.fen()).move(clean(exp[0]));
      if (!explored) mistakes++;
      draw(); return coach.set(T('La mossa giusta: ', 'The right move: ') + clean(exp[0]), exp[1] || '', 'warn', T('Giocala tu (evidenziata).', 'Play it yourself (highlighted).'));
    }
    const fen = game.fen();
    let a = fb && fb.fen === fen ? fb : null;
    if (!a) { busy = true; draw(); coach.set(T('Il motore cerca la mossa…', 'The engine is looking for a move…'), ''); const my = tok, x = await (fbP || SF.run(fen, 2000)); if (my !== tok) return; busy = false; a = x && { ...x, fen }; if (a && game.fen() !== fen) return; }
    if (!a) { draw(); return coach.set(T('Motore non disponibile', 'Engine not available'), ''); }
    fb = a; const bm = uciMove(fen, a.best || a.pv[0]); hint = [bm.from, bm.to]; draw();
    coach.set(T('La risposta giusta: ', 'The right answer: ') + bm.san, T('Perché: ', 'Why: ') + whyTxt(fen, a.best || a.pv[0], a) + T(' Seguito: ', ' Continuation: ') + pvSan(fen, a.pv, 5).join(' ') + '.', 'best', T("Giocala tu (evidenziata), oppure un'altra mossa per vedere il giudizio.", 'Play it yourself (highlighted), or another move to see the verdict.'));
  }
  function finish() {
    done = true;
    let note = '';
    if (!explored) { const s = stat(id, side, ln.i); s.n++; if (mistakes === 0) s.s++; else { s.s = 0; s.e += mistakes; } persist(); }
    else note = T(' (esplorazione: non conta per i progressi)', ' (exploration: does not count towards progress)');
    const m = mastery(L, side, g), s = explored ? null : stat(id, side, ln.i);
    coach.set(mistakes && !explored ? T(`Linea completata con ${mistakes} error${mistakes > 1 ? 'i' : 'e'}`, `Line completed with ${mistakes} mistake${mistakes > 1 ? 's' : ''}`) : T('Linea completata', 'Line completed') + (explored ? '' : T(' senza errori', ' without mistakes')), explored ? T('Fine della linea.', 'End of the line.') : mistakes ? T('La ripeterai presto: le linee sbagliate tornano prima.', 'You will repeat it soon: lines you get wrong come back sooner.') : (s.s >= 2 ? T('Questa linea è imparata.', 'This line is learned.') : T('Ancora una volta senza errori e la consideri imparata.', 'Once more without mistakes and it counts as learned.')), mistakes && !explored ? 'warn' : 'good', T(`Padronanza dell'apertura col ${WB(side)}: `, `Opening mastery as ${WB(side)}: `) + Math.round((m || 0) * 100) + '%' + note);
    after.textContent = '';
    after.style.display = 'block';
    // sulla variante scelta il tasto principale la ripete; root = linea di partenza, anche dopo un'esplorazione
    const onFocus = focus && root === focus;
    const nextB = el('button', { class: onFocus ? '' : 'pri', text: onFocus ? T('Altre linee', 'Other lines') : T('Prossima linea', 'Next line'), on: { click: () => startLine() } });
    const repB = el('button', { class: onFocus ? 'pri' : '', text: onFocus ? T('Ripeti la variante', 'Repeat this line') : T('Ripeti', 'Repeat'), on: { click: () => startLine(root) } });
    after.append(el('div', { class: 'row eq' }, ...(onFocus ? [repB, nextB] : [nextB, repB])));
    const pg = el('div', { class: 'row eq', style: 'margin-top:8px;width:100%' }, el('button', { text: T('Continua contro Stockfish', 'Continue against Stockfish'), on: { click: () => go(Play, { color: side, moves: game.history() }) } }));
    after.append(pg);
    draw();
  }
  startLine(focus);
  return () => { clearTimeout(timer); tok++; };
}

/* ---------- riconoscimento apertura ---------- */
function detect(moves) {
  if (moves.length < 2) return null;
  let best = null; const names = new Set(), cats = new Set();
  for (const L of ALL) for (const ln of L.lines) {
    if (ln.moves.some(m => isBad(m[0]))) continue;
    let k = 0; while (k < moves.length && k < ln.moves.length && norm(moves[k]) === norm(ln.moves[k][0])) k++;
    if (k === moves.length) { names.add(L.n); cats.add(L.cat); if (!best || k > best.k) best = { L, ln, k, inBook: k < ln.moves.length }; }
    else if (k === ln.moves.length && (!best || k > best.k) && !names.size) best = { L, ln, k, inBook: false, past: true };
  }
  if (!best) return null;
  best.name = names.size > 1 ? (cats.size === 1 ? [...cats][0] : '#opening') : best.L.n;
  // fra più linee compatibili l'avversario sceglie a caso
  if (best.inBook) { const opts = []; for (const L of ALL) for (const ln of L.lines) { if (ln.moves.some(m => isBad(m[0]))) continue; let k = 0; while (k < moves.length && k < ln.moves.length && norm(moves[k]) === norm(ln.moves[k][0])) k++; if (k === moves.length && ln.moves.length > k) opts.push(ln); } best.ln = opts[Math.floor(Math.random() * opts.length)] || best.ln; }
  return best;
}

/* ---------- partita contro Stockfish ---------- */
const SKILL = { 800: 0, 1200: 3, 1600: 7, 2000: 11 };
function verdict(loss, isBest) { if (isBest || loss <= 10) return [T('Mossa migliore', 'Best move'), 'best']; if (loss <= 50) return [T('Buona mossa', 'Good move'), 'good']; if (loss <= 120) return [T('Imprecisione', 'Inaccuracy'), 'warn']; if (loss <= 280) return [T('Errore', 'Mistake'), 'bad']; return [T('Errore grave', 'Blunder'), 'bad']; }
const cl = x => Math.max(-1500, Math.min(1500, x));
function Play(opts) {
  const side = opts.color || 'w', level = DB.set.level;
  title(T('Contro Stockfish ~', 'Vs Stockfish ~') + level);
  let game = new Chess(), busy = false, A = null, AP = null, over = false, alive = true;
  for (const m of opts.moves || []) game.move(m);
  const board = Board(sq => tp.tap(sq)), coach = coachBox(), stL = el('span'), evL = el('span', { text: T('Motore in caricamento…', 'Loading engine…') }), movesP = el('p', { class: 'moves' });
  const tp = tapper(() => !busy && !over && game, () => side, () => draw(), userMove);
  let hint = [];
  const hintB = el('button', { text: T('Suggerimento', 'Hint'), on: { click: doHint } });
  const undoB = el('button', { text: T('Annulla', 'Undo'), on: { click: doUndo } });
  const flipB = el('button', { text: '⇅', 'aria-label': T('Gira', 'Flip'), on: { click: () => { flip = !flip; draw(); } } });
  let flip = side === 'b';
  $('#main').append(board.node, el('div', { class: 'st' }, stL, evL), el('div', { class: 'row eq', style: 'margin-top:10px' }, hintB, undoB, flipB), coach.box, movesP);
  coach.set(T('Tocca a te', 'Your move'), opts.moves?.length ? T('Continua dalla posizione della linea.', 'Carry on from the position of the line.') : T('Tocca un pezzo, poi la casa dove vuoi muoverlo.', 'Tap a piece, then the square you want to move it to.'));
  function draw() {
    board.draw(game, { flip, sel: tp.sel, hint });
    let t = ''; game.history().forEach((m, i) => t += (i % 2 ? '' : (i / 2 + 1) + '. ') + m + ' '); movesP.textContent = t;
    const d = detect(game.history());
    stL.textContent = game.in_checkmate() ? (game.turn() === side ? T('Matto: hai perso', 'Checkmate: you lost') : T('Matto: hai vinto!', 'Checkmate: you won!')) : game.in_draw() || game.in_stalemate() ? T('Patta', 'Draw') : busy ? T('Stockfish pensa…', 'Stockfish is thinking…') : d ? (d.name === '#opening' ? T('Apertura', 'Opening') : d.name) : (game.turn() === side ? T('Tocca a te', 'Your move') : '');
  }
  function showEval(score, turn) { if (score == null) return; const w = turn === 'w' ? score : -score; evL.textContent = Math.abs(w) >= 9000 ? (w > 0 ? T('Il Bianco dà matto', 'White mates') : T('Il Nero dà matto', 'Black mates')) : (w > 0 ? '+' : '') + (w / 100).toFixed(1); }
  function analyze() {
    if (game.game_over() || game.turn() !== side) return;
    const fen = game.fen();
    AP = SF.run(fen, 900).then(r => { if (!r) { evL.textContent = T('Motore non disponibile', 'Engine not available'); return null; } const a = { fen, ...r, san: uciMove(fen, r.best)?.san }; if (alive && game.fen() === fen) { A = a; showEval(r.score, game.turn()); } return a; });
    return AP;
  }
  async function userMove(from, to) {
    const fenB = game.fen(), before = A && A.fen === fenB ? A : null, m = game.move({ from, to, promotion: 'q' });
    if (!m) return;
    hint = []; busy = true; draw();
    const ply = game.history().length, d = detect(game.history());
    coach.set(moveNo(ply, m.san), T('Valuto la mossa…', 'Judging the move…'));
    let b = before || await (AP || Promise.resolve(null)).then(x => x && x.fen === fenB ? x : null) || await SF.run(fenB, 900);
    let v = [T('Mossa giocata', 'Move played'), ''], txt = [];
    if (d && d.k === ply && d.ln.moves[ply - 1]?.[1]) { v = [T('Teoria', 'Theory') + (d.name !== '#opening' ? ': ' + d.name : ''), 'good']; txt.push(d.ln.moves[ply - 1][1]); }
    if (game.in_checkmate()) v = [T('Scacco matto!', 'Checkmate!'), 'best'];
    else if (b) {
      const af = game.game_over() ? { score: 0, pv: [] } : await SF.run(game.fen(), 900);
      if (af) {
        const isBest = b.best.slice(0, 4) === m.from + m.to, loss = cl(b.score) - cl(-af.score);
        if (!(d && d.k === ply && loss <= 50)) v = verdict(loss, isBest);
        if (!isBest && loss > 50) {
          const bm = uciMove(fenB, b.best);
          txt.push(betterTxt(b, bm));
          if (af.pv[0]) {
            const rm = uciMove(game.fen(), af.pv[0]);
            if (-af.score <= -9000) txt.push(T(`Ora l'avversario ha uno scacco matto (${pvSan(game.fen(), af.pv, 3).join(' ')}).`, `Now your opponent has a mate (${pvSan(game.fen(), af.pv, 3).join(' ')}).`));
            else if (rm && rm.captured) txt.push(T(`Ora l'avversario può prendere ${PN[rm.captured]} in ${rm.to} con ${rm.san}.`, `Now your opponent can take ${PN[rm.captured]} on ${rm.to} with ${rm.san}.`));
          }
          txt.push(T('Seguito previsto: ', 'Expected continuation: ') + pvSan(fenB, b.pv, 4).join(' ') + '.');
        }
        showEval(af.score, game.turn());
      }
    }
    if (!alive) return;
    coach.set(moveNo(ply, m.san) + ' · ' + v[0], txt.join(' '), v[1]);
    busy = false; draw();
    if (game.game_over()) return end();
    opp();
  }
  async function opp() {
    busy = true; draw();
    const d = detect(game.history()), n = game.history().length;
    let san = null;
    if (d && d.inBook && Math.random() < .85) san = clean(d.ln.moves[n][0]);
    if (!san) { const r = await SF.run(game.fen(), +level >= 2000 ? 700 : 400, SKILL[level] ?? 3); if (r) san = uciMove(game.fen(), r.best)?.san; }
    if (!san) { const lg = game.moves(); san = lg[Math.floor(Math.random() * lg.length)]; }
    if (!alive) return;
    game.move(san); busy = false; draw();
    const box = coach.box.querySelector('.o'); box.textContent = T('Avversario: ', 'Opponent: ') + moveNo(game.history().length, san) + (d && d.inBook ? T(' (teoria)', ' (theory)') : ''); box.hidden = false;
    if (game.game_over()) return end();
    analyze();
  }
  function end() { over = true; draw(); coach.set(stL.textContent, T('Puoi annullare per riprovare o tornare indietro per una nuova partita.', 'You can undo to try again or go back for a new game.'), game.in_checkmate() && game.turn() !== side ? 'best' : ''); }
  async function doHint() {
    if (busy || over || game.turn() !== side) return;
    const fen = game.fen(); let a = A && A.fen === fen ? A : await (AP || Promise.resolve(null)); if (!a || a.fen !== fen) a = await analyze();
    if (!a) return coach.set(T('Suggerimento', 'Hint'), T('Motore non disponibile.', 'Engine not available.'));
    const m = uciMove(fen, a.best); hint = [m.from, m.to]; draw();
    coach.set(T('Suggerimento: ', 'Hint: ') + m.san, T('Perché: ', 'Why: ') + whyTxt(fen, a.best, a), 'best', T('Seguito del motore: ', 'Engine line: ') + pvSan(fen, a.pv, 4).join(' ') + '.');
  }
  function doUndo() {
    if (busy) return; const h = game.history(); if (!h.length) return;
    game.undo(); if (game.turn() !== side && game.history().length) game.undo();
    over = false; hint = []; tp.clear(); draw(); coach.set(T('Mossa annullata', 'Move taken back'), T('Tocca di nuovo a te.', 'Your move again.'));
    if (game.turn() !== side) opp(); else analyze();
  }
  draw();
  if (game.turn() !== side) opp(); else analyze();
  return () => { alive = false; };
}

/* ---------- partite storiche ---------- */
function Historic(id) {
  const G = GAMES.find(g => g.id === id), line = parse(G.m); title(G.t); accent('c' + (GAMES.indexOf(G) % 4));
  let ply = 0;
  const board = Board(null), coach = coachBox();
  const prev = el('button', { text: '◀', on: { click: () => { if (ply > 0) { ply--; draw(); } } } });
  const next = el('button', { class: 'pri', text: '▶', on: { click: () => { if (ply < line.length) { ply++; draw(); } } } });
  const jump = el('button', { text: '⏭', 'aria-label': T('Prossima nota', 'Next note'), on: { click: () => { const ks = Object.keys(G.notes).map(Number).filter(k => k > ply); ply = ks.length ? Math.min(...ks) : line.length; draw(); } } });
  const first = el('button', { text: '⏮', on: { click: () => { ply = 0; draw(); } } });
  $('#main').append(el('p', { class: 'mute', text: `${G.p} · ${G.y}` }), board.node, el('div', { class: 'nav' }, first, prev, next, jump), coach.box);
  function draw() {
    const c = new Chess(); line.slice(0, ply).forEach(m => c.move(m)); board.draw(c, {});
    if (!ply) coach.set(G.t, G.note);
    else coach.set(moveNo(ply, line[ply - 1]), G.notes[ply] || '', G.notes[ply] ? 'best' : '', T(`Mossa ${Math.ceil(ply / 2)} di ${Math.ceil(line.length / 2)}`, `Move ${Math.ceil(ply / 2)} of ${Math.ceil(line.length / 2)}`));
    prev.disabled = !ply; next.disabled = ply >= line.length;
  }
  draw();
}

/* ---------- lingua e impostazioni ---------- */
function langButtons() {
  return el('div', { class: 'row eq' },
    el('button', { class: LANG === 'it' ? 'pri' : '', text: '🇮🇹 Italiano', on: { click: () => setLang('it') } }),
    el('button', { class: LANG === 'en' ? 'pri' : '', text: '🇬🇧 English', on: { click: () => setLang('en') } }));
}
function LangPick() {
  title('Chess Openings');
  $('#main').append(el('div', { class: 'card' }, el('p', { class: 'big', text: 'Scegli la lingua · Choose your language' }),
    el('p', { class: 'mute', text: 'Potrai cambiarla dopo dalle impostazioni (⚙). · You can change it later in the settings (⚙).' }), langButtons()));
}
function Settings() {
  title(T('Impostazioni', 'Settings'));
  const bd = DB.set.board || 'verde', ps = DB.set.pieces || 'cburnett';
  // anteprima 2x2: colori della scacchiera b, pezzi del set p
  const mini = (b, p) => el('div', { class: `mini pv bt-${b} ps-${p}` }, ...[['', 'wn'], ['d', 'bq'], ['d', 'bk'], ['', 'wp']].map(([c, k]) => el('div', { class: 'sq ' + c }, el('span', { class: 'pc ' + k }))));
  const pick = (key, val) => { DB.set[key] = val; persist(); applyTheme(); show(); };
  $('#main').append(
    el('div', { class: 'card' }, el('p', { class: 'big', text: T('Lingua', 'Language') }), langButtons()),
    Backup.on ? el('div', { class: 'card grp' }, setRow('backup', 'Backup', T("Esporta e ripristina i dati dell'app", 'Export and restore app data'), () => go(BackupScreen))) : '',
    el('div', { class: 'card' }, el('p', { class: 'big', text: T('Scacchiera', 'Board') }),
      el('div', { class: 'opts' }, ...BOARDS.map(([id, it, en]) => el('button', { class: 'opt' + (id === bd ? ' on' : ''), on: { click: () => pick('board', id) } }, mini(id, ps), el('span', { text: T(it, en) }))))),
    el('div', { class: 'card' }, el('p', { class: 'big', text: T('Pezzi', 'Pieces') }),
      el('div', { class: 'opts' }, ...PIECESETS.map(([id, it, en]) => el('button', { class: 'opt' + (id === ps ? ' on' : ''), on: { click: () => pick('pieces', id) } }, mini(bd, id), el('span', { text: T(it, en) }))))));
}

Backup.sync();
go(LANG ? Home : LangPick);
openShared();
