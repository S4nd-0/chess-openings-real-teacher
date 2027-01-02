'use strict';
/* Valuta una partita: si muovono Bianco e Nero (o si incolla un PGN), Stockfish giudica ogni mossa,
   il libro dà il nome dell'apertura e dice quale mossa serviva per restare nella linea. */

/* ---------- libro: nomi (book.js) + lezioni, indicizzati per posizione ---------- */
const Book = (() => {
  const key = fen => fen.split(' ', 2).join(' ');
  let pos = null, les = null, job = null;
  async function build() {
    pos = new Map();
    for (const r of BOOK_POS.split('\n')) { const [k, n, i] = r.split('|'); pos.set(k, { n: +n, name: i === undefined ? null : BOOK_NAMES[+i] }); }
    const m = new Map();
    const node = k => m.get(k) || m.set(k, { ids: new Set(), next: new Map(), lines: [] }).get(k);
    for (const L of LESSONS) {
      const fens = [];
      // li = numero della linea nella lezione (0 = principale), come in ALL
      const walk = (fen, moves, w, li) => {
        const c = new Chess(fen);
        for (const [s, txt] of moves) {
          if (w > 1) fens.push(c.fen());
          const nd = node(key(c.fen())); nd.ids.add(L.id);
          const san = norm(s), mv = c.move(clean(s)); if (!mv) break;
          node(key(c.fen())).lines.push({ id: L.id, li });
          const x = nd.next.get(san) || nd.next.set(san, { san: mv.san, piece: mv.piece, from: mv.from, to: mv.to, castle: /[kq]/.test(mv.flags), txt: '', bad: false, ids: new Map() }).get(san);
          x.ids.set(L.id, (x.ids.get(L.id) || 0) + w);
          if (isBad(s)) { if (!x.bad) x.txt = txt || ''; x.bad = true; } else if (!x.txt) x.txt = txt || '';
        }
        node(key(c.fen())).ids.add(L.id);
      };
      walk(new Chess().fen(), L.main, 5, 0);
      L.vars.forEach((v, i) => walk(fens[v.at] || walkEnd(L), v.moves, 1, i + 1));
      await new Promise(r => setTimeout(r)); // non blocca lo schermo
    }
    les = m;
  }
  const walkEnd = L => { const c = new Chess(); L.main.forEach(m => c.move(clean(m[0]))); return c.fen(); };
  return { key, load: () => job || (job = build()), get ready() { return !!les; }, pos: k => pos && pos.get(k), les: k => les && les.get(k) };
})();
const bookName = nm => nm ? (EN() ? nm[1] : nm[2] || nm[1]) : '';

// lezione che tratta un'apertura, dal suo nome inglese nell'elenco (vale la prima che corrisponde)
const LESSON_OF = [['evans', /^Italian Game: Evans/], ['duecavalli', /^Italian Game: Two Knights/], ['italiana', /^Italian Game/], ['scozzese', /^Scotch/], ['spagnola', /^Ruy Lopez/], ['gre', /^King's Gambit/],
  ['siciliana', /^Sicilian/], ['francese', /^French/], ['carokann', /^Caro-Kann/], ['scandinava', /^Scandinavian/], ['petrov', /^Petrov/], ['philidor', /^Philidor/], ['londra', /London System/], ['gdonna', /^(Queen's Gambit|Slav Defense|Semi-Slav|Tarrasch Defense)/],
  ['indianare', /^King's Indian Defense/], ['budapest', /Budapest/], ['viennese', /^Vienna/], ['danese', /^Danish/], ['pirc', /^Pirc/], ['nimzo', /^Nimzo-Indian/], ['grunfeld', /^(Neo-)?Grünfeld/], ['olandese', /^Dutch/], ['benko', /^Benko/],
  ['inglese', /^English Opening/], ['englund', /^Englund/], ['lettone', /^Latvian/], ['elefante', /^Elephant/], ['quattrocavalli', /^(Four Knights|Three Knights)/], ['ponziani', /^Ponziani/], ['alekhine', /^Alekhine/], ['bdg', /^Blackmar-Diemer/]];
const lessonOf = en => (LESSON_OF.find(([, re]) => re.test(en)) || [])[0];
// linea della lezione che segue la partita più a lungo: { id, li, k: semimosse in comune }
function lineIn(keys, id) {
  const has = (k, li) => (Book.les(k)?.lines || []).some(x => x.id === id && x.li === li), n = li => keys.filter(k => has(k, li)).length;
  for (let k = keys.length - 1; k > 0; k--) {
    // stessa posizione in più linee: quella con più mosse in comune con la partita
    const l = (Book.les(keys[k])?.lines || []).filter(x => x.id === id).sort((a, b) => n(b.li) - n(a.li) || a.li - b.li)[0];
    if (l) return { ...l, k };
  }
  return id ? { id, li: 0, k: 0 } : null;
}
// dove portano i nomi di apertura, difesa e variante; null = nell'app non c'è una lezione adatta
function openingLinks(keys, o) {
  const at = nm => { const id = nm && lessonOf(nm); return id ? lineIn(keys, id) : null; };
  const named = lessonOf(o.last[1]), lastK = keys.reduce((a, k, i) => Book.pos(k)?.name ? i : a, 0);
  let line = named ? lineIn(keys, named) : null;
  // la partita può seguire più a lungo un'altra lezione, per esempio dopo una trasposizione
  for (let k = keys.length - 1; k >= Math.max(lastK, (line ? line.k : 0) + 1, 1); k--) {
    const ids = Book.les(keys[k])?.ids; if (!ids || !ids.size) continue;
    if (ids.size === 1) line = lineIn(keys, [...ids][0]);
    break;
  }
  return { open: at(o.openEn), def: at(o.defEn), line };
}

// nome dell'apertura (Bianco) e della difesa (Nero) dai nomi incontrati nelle posizioni della partita
function openingOf(keys) {
  const seen = keys.map(k => Book.pos(k)?.name).filter(Boolean);
  if (!seen.length) return null;
  const last = seen[seen.length - 1], DEF = /Defen[sc]e|Countergambit|Counterattack/;
  const isDef = f => DEF.test(f) || /^(Benko|Latvian|Elephant|Englund|Slav Indian|Queen's Indian)/.test(f);
  const fam = nm => nm[1].split(':')[0], loc = nm => bookName(nm).split(':')[0];
  const strip = s => s.replace(/ (Accepted|Declined|accettat[oa]|rifiutat[oa])$/, '');
  const open = [...seen].reverse().find(nm => !isDef(fam(nm)));
  let def = '', defEn = '';
  if (isDef(fam(last)) || /(Accepted|Declined)$/.test(fam(last))) { def = loc(last); defEn = last[1]; }
  else for (const nm of [...seen].reverse()) {
    if (fam(nm) !== fam(last)) break;
    const en = (nm[1].split(': ')[1] || '').split(', '), it = (bookName(nm).split(': ')[1] || '').split(', '), i = en.findIndex(s => DEF.test(s));
    if (i >= 0) { def = it[i]; defEn = nm[1]; break; }
  }
  let op = open ? strip(loc(open)) : '';
  const f1 = open && { "King's Pawn Game": '1.e4', "Queen's Pawn Game": '1.d4' }[fam(open)]; if (f1) op += ` (${f1})`;
  // nomi che l'elenco mette sotto la famiglia dell'altro colore
  let openEn = open ? fam(open) : '';
  if (/London System/.test(last[1])) { op = T('Sistema Londra', 'London System'); openEn = last[1]; }
  if (/Budapest/.test(last[1])) { def = T('Gambetto Budapest', 'Budapest Gambit'); defEn = last[1]; }
  return { eco: last[0], full: bookName(last), last, open: op, def, openEn, defEn };
}

/* ---------- archivio ---------- */
const Games = (() => {
  let list; try { list = JSON.parse(localStorage.getItem('valuta.v1')) || []; } catch (e) { list = []; }
  const save = () => { try { localStorage.setItem('valuta.v1', JSON.stringify(list)); Backup.touch(); return true; } catch (e) { return false; } };
  return {
    list: () => list, get: id => list.find(g => g.id === id), save,
    put(g) { if (!list.includes(g)) list.unshift(g); return save(); },
    del(id) { list = list.filter(g => g.id !== id); save(); }
  };
})();
const newGame = o => ({ id: Date.now().toString(36), date: Date.now(), moves: [], ev: [], ...o });

/* ---------- PGN ---------- */
function readPgn(src) {
  const H = {};
  let s = src.replace(/ /g, ' ').replace(/\[\s*(\w+)\s+"([^"]*)"\s*\]/g, (_, k, v) => { H[k] = v; return ' '; });
  if (H.FEN) return { err: T('Questa partita parte da una posizione speciale: posso valutare solo quelle dalla posizione iniziale.', 'This game starts from a custom position: only games from the initial position can be reviewed.') };
  s = s.replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
  for (let p; p !== s;) { p = s; s = s.replace(/\([^()]*\)/g, ' '); }
  const toks = s.replace(/\$\d+/g, ' ').replace(/(^|\s)\d+\s*\.+/g, ' ').split(/\s+/).filter(t => t && !/^(1-0|0-1|1\/2-1\/2|½-½|\*|e\.p\.|\.+)$/.test(t));
  const c = new Chess(), moves = [];
  for (const t of toks) {
    const san = t.replace(/[!?]+$/, '').replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O');
    const m = c.move(san) || c.move(san, { sloppy: true }), n = moves.length;
    if (!m) return { err: T(`Non riesco a leggere la mossa ${Math.floor(n / 2) + 1}${n % 2 ? '...' : '.'} «${t.slice(0, 20)}». Controlla di aver copiato il PGN intero.`, `I cannot read move ${Math.floor(n / 2) + 1}${n % 2 ? '...' : '.'} “${t.slice(0, 20)}”. Check that you copied the whole PGN.`) };
    moves.push(m.san);
  }
  if (!moves.length) return { err: T('Qui non ci sono mosse. Incolla il testo PGN della partita.', 'There are no moves here. Paste the PGN text of the game.') };
  const nm = x => x && !/^\?*$/.test(x) ? x : '';
  return { moves, white: nm(H.White), black: nm(H.Black), res: nm(H.Result) === '*' ? '' : nm(H.Result) };
}
function PastePgn(txt = '', msg = '') {
  title(T('Incolla PGN', 'Paste PGN'));
  const ta = el('textarea', { class: 'search pgn', rows: 9, spellcheck: 'false', autocapitalize: 'off', placeholder: '1. e4 e5 2. Nf3 Nc6 3. Bc4 …', 'aria-label': 'PGN' });
  ta.value = txt;
  const err = el('p', { class: 'mute err', text: msg });
  const ok = el('button', { class: 'pri', style: 'width:100%', text: T('Valuta la partita', 'Review the game'), on: { click: () => {
    const r = readPgn(ta.value); if (r.err) { err.textContent = r.err; return; }
    const g = newGame(r); Games.put(g); stack.pop(); go(Review, g.id);
  } } });
  $('#main').append(el('p', { class: 'mute', text: T('Copia il PGN della partita, tieni premuto nel riquadro e scegli «Incolla». Oppure, da chess.com o lichess, condividi il PGN e scegli Chess Openings.', 'Copy the PGN of the game, press and hold in the box and choose “Paste”. Or share the PGN from chess.com or lichess and choose Chess Openings.') }), ta, err, ok);
}

/* ---------- PGN condiviso da un'altra app (chess.com, lichess...) ---------- */
function openShared() {
  if (!LANG || !window.AndroidApp) return; // al primo avvio si sceglie prima la lingua: il testo resta in attesa
  const txt = AndroidApp.takeShared(); if (txt == null) return;
  const d = $('dialog'); if (d) d.remove();
  stack.length = 1; homeTab = 'valuta';
  if ((txt.match(/\[\s*Event\s+"/g) || []).length > 1) return go(PastePgn, '', T('Il file contiene più partite: condividine una alla volta.', 'The file contains several games: share one at a time.'));
  const r = readPgn(txt);
  if (r.err) {
    if (!txt.trim()) return go(PastePgn, '', T('Non riesco a leggere il testo condiviso. Copia il PGN e incollalo qui.', 'I cannot read the shared text. Copy the PGN and paste it here.'));
    // «Share Game» manda solo un link: senza internet le mosse non si possono scaricare
    if (/https?:\/\//.test(txt) && !/\[\s*\w+\s+"/.test(txt)) return go(PastePgn, '', T("È arrivato solo il link della partita e l'app non usa internet. Su chess.com scegli «Export PGN» invece di «Share Game».", 'Only the link to the game arrived, and this app does not use the internet. On chess.com choose “Export PGN” instead of “Share Game”.'));
    return go(PastePgn, txt, r.err);
  }
  // già salvata: si riapre quella
  const same = Games.list().find(g => !g.fix && g.moves.join(' ') === r.moves.join(' ') && (g.white || '') === r.white && (g.black || '') === r.black);
  const g = same || newGame(r); if (!same) Games.put(g);
  go(Review, g.id);
}
window.onShared = openShared;

// come mandare una partita all'app; nomi dei menu dalla guida di chess.com e dal codice dell'app lichess
function ShareHelp() {
  title(T('Condividi una partita', 'Share a game'));
  const card = (name, ...steps) => el('div', { class: 'card' }, el('p', { class: 'big', text: name }), el('ol', { class: 'steps' }, ...steps.map(s => el('li', { text: s }))));
  const last = T('Nell\'elenco delle app scegli Chess Openings.', 'In the list of apps choose Chess Openings.');
  $('#main').append(
    el('p', { class: 'mute', text: T('Manda qui una partita finita senza copiare niente: si apre già caricata e Stockfish la valuta da solo.', 'Send a finished game here without copying anything: it opens already loaded and Stockfish reviews it by itself.') }),
    card('chess.com',
      T('Apri la partita finita.', 'Open the finished game.'),
      T('Tocca «Altro» (More), in basso a sinistra.', 'Tap “More”, at the bottom left.'),
      T('Scegli «Export PGN». Non «Share Game»: manda solo il link.', 'Choose “Export PGN”. Not “Share Game”: it only sends the link.'), last),
    card('lichess',
      T("Nell'elenco delle tue partite tieni premuta la partita.", 'In the list of your games, press and hold the game.'),
      T('Scegli «PGN: Scarica PGN senza annotazioni». Non «Condividi URL della partita»: manda solo il link.', 'Choose “PGN: Download raw”. Not “Share game URL”: it only sends the link.'), last),
    el('div', { class: 'card' }, el('p', { class: 'big', text: T('Non vedi Chess Openings?', "Can't see Chess Openings?") }),
      el('p', { style: 'margin:6px 0 10px', text: T("Scorri l'elenco delle app fino in fondo. Se non c'è, scegli «Copia» e incolla il PGN qui.", 'Scroll to the end of the list of apps. If it is not there, choose “Copy” and paste the PGN here.') }),
      el('button', { style: 'width:100%', text: T('Incolla PGN', 'Paste PGN'), on: { click: () => go(PastePgn) } })),
    el('p', { class: 'mute', text: T("I nomi dei menu possono cambiare con la lingua e la versione dell'app.", 'Menu names may change with the language and version of the app.') }));
}

/* ---------- scheda nella home ---------- */
const gameTitle = g => g.white || g.black ? `${g.white || '?'} – ${g.black || '?'}` : T('Partita del ', 'Game of ') + new Date(g.date).toLocaleDateString(EN() ? 'en-GB' : 'it-IT');
function reviewTab(body) {
  body.append(el('div', { class: 'card' },
    el('p', { class: 'big', text: T('Valuta una partita', 'Review a game') }),
    el('p', { class: 'mute', text: T("Rigioca una tua partita muovendo sia il Bianco sia il Nero: Stockfish giudica ogni mossa, l'app riconosce apertura e difesa e ti dice dove sei uscito dalla teoria.", 'Replay one of your games moving both White and Black: Stockfish judges every move, the app recognises opening and defence and tells you where you left theory.') }),
    el('div', { class: 'row eq' }, el('button', { class: 'pri', text: T('Nuova partita', 'New game'), on: { click: () => go(Review, null) } }), el('button', { text: T('Incolla PGN', 'Paste PGN'), on: { click: () => go(PastePgn) } })),
    el('button', { style: 'width:100%;margin-top:8px', text: T('Scopri come condividere una partita da chess.com o lichess', 'How to share a game from chess.com or lichess'), on: { click: () => go(ShareHelp) } })));
  const list = Games.list();
  if (list.length) body.append(el('p', { class: 'cat', text: T('Le tue partite', 'Your games') }));
  list.forEach((g, i) => {
    const s = g.sum, info = [g.fix ? T(`corretta dalla mossa ${Math.floor(g.fixAt / 2) + 1}`, `corrected from move ${Math.floor(g.fixAt / 2) + 1}`) : '', s && s.name ? (EN() ? s.name[1] : s.name[2] || s.name[1]) : '', (n => n === 1 ? T('1 mossa', '1 move') : T(`${n} mosse`, `${n} moves`))(Math.ceil(g.moves.length / 2)), g.res || '',
      s ? (s.done ? T(`errori: Bianco ${s.w}, Nero ${s.b}`, `mistakes: White ${s.w}, Black ${s.b}`) : T('analisi da finire', 'analysis not finished')) : ''].filter(Boolean).join(' · ');
    const del = el('button', { class: 'del', text: '✕', 'aria-label': T('Elimina', 'Delete'), on: { click: () => { if (del.dataset.ask) { Games.del(g.id); show(); } else { del.dataset.ask = 1; del.textContent = T('Elimina?', 'Delete?'); setTimeout(() => { delete del.dataset.ask; del.textContent = '✕'; }, 3000); } } } });
    body.append(el('div', { class: 'grow' }, el('button', { class: 'card lsn c' + (i % 4), on: { click: () => go(Review, g.id) } }, el('b', { text: gameTitle(g) }), el('small', { text: info })), del));
  });
}

/* ---------- partita da valutare ---------- */
function Review(id, at = 0, top = 0) {
  let G = (id && Games.get(id)) || newGame();
  // una partita arrivata da un PGN non si modifica mai: le mosse diverse sono prove e «Correggi da qui» le salva in una copia (fix = id dell'originale)
  const locked = () => 'white' in G && !G.fix;
  title(G.moves.length ? gameTitle(G) : T('Valuta una partita', 'Review a game'));
  // P[k] = posizione dopo k semimosse: { fen, key, m: mossa giocata, end, e: { b: migliore, s: punteggio di chi muove, pv, q: qualità, d: punteggi per profondità } }
  const mkPos = (fen, m) => {
    const c = new Chess(fen), p = { fen, key: Book.key(fen), m, end: c.game_over() };
    if (p.end) p.e = { b: '', s: c.in_checkmate() ? -10000 : 0, pv: [], q: 2 };
    p.mate = p.end && c.in_checkmate(); return p;
  };
  let P = [mkPos(new Chess().fen(), null)];
  const push = (list, mv) => { const c = new Chess(list[list.length - 1].fen), m = c.move(mv); if (m) list.push(mkPos(c.fen(), m)); return m; };
  G.moves.forEach(s => push(P, s));
  (G.ev || []).forEach((e, k) => { if (e && P[k] && !P[k].e) P[k].e = { b: e[0], s: e[1], pv: e[2].split(' ').filter(Boolean), q: e[3], d: e[4] || [] }; });
  let ply = Math.min(at, P.length - 1), flip = !!G.flip, orig = null, peek = false, okPos = null, alive = true, running = false, dead = false, full = false, g = null, promo = null;
  // orig = partita vera, tenuta da parte mentre si prova una mossa diversa

  const tp = tapper(() => !peek && g, () => g.turn(), () => draw(), onMove);
  const board = Board(sq => { if (peek) { peek = false; return draw(); } tp.tap(sq); }), coach = coachBox();
  const stL = el('span'), evL = el('span');
  const btn = (text, f, o = {}) => el('button', { text, on: { click: f }, ...o });
  const nav = (k => () => { peek = false; promo = null; tp.clear(); ply = Math.max(0, Math.min(P.length - 1, k())); draw(); work(); });
  const firstB = btn('⏮', nav(() => 0), { 'aria-label': T('Inizio', 'Start') }), prevB = btn('◀', nav(() => ply - 1), { 'aria-label': T('Mossa precedente', 'Previous move') });
  const nextB = btn('▶', nav(() => ply + 1), { class: 'pri', 'aria-label': T('Mossa successiva', 'Next move') }), lastB = btn('⏭', nav(() => P.length - 1), { 'aria-label': T('Ultima mossa', 'Last move') });
  const flipB = btn('⇅', () => { flip = !flip; G.flip = flip; draw(); save(); }, { 'aria-label': T('Gira', 'Flip') });
  const undoB = btn(T('Annulla mossa', 'Undo move'), undo), rightB = btn(T('Mossa giusta', 'Right move'), () => { peek = !peek; tp.clear(); draw(); work(); });
  const sumB = btn(T('Riepilogo', 'Summary'), () => sum.scrollIntoView({ behavior: 'smooth' }));
  const promoR = el('div', { class: 'row eq', style: 'margin-top:10px' });
  const brR = el('div', { class: 'row eq', style: 'margin-top:10px' }, btn(T('↩ Torna alla partita', '↩ Back to the game'), restore, { class: 'pri' }), btn(T('Correggi da qui', 'Correct from here'), correct));
  const srcB = btn(T('↩ Partita originale', '↩ Original game'), () => { stack.pop(); go(Review, G.fix, G.fixAt); }, { style: 'width:100%;margin-top:10px' });
  const opn = el('div', { class: 'card opn' }), moves = el('div', { class: 'mvs' }), sum = el('div', { class: 'card' });
  const target = el('select', { 'aria-label': T('Apertura che volevi giocare', 'Opening you wanted to play'), on: { change: () => { G.target = target.value || undefined; draw(); save(); } } }, el('option', { value: '', text: T('Riconosci da sola', 'Recognise automatically') }));
  for (const c of CATS) { const og = el('optgroup', { label: c }); ALL.filter(l => !l.basic && l.cat === c).forEach(l => og.append(el('option', { value: l.id, text: l.n }))); target.append(og); }
  target.value = G.target || '';
  const names = el('div');
  opn.append(names, el('p', { class: 'mute', style: 'margin:10px 0 4px', text: T('Volevo giocare:', 'I wanted to play:') }), target);
  target.style.width = '100%';
  // mentre il dito è giù non si ridisegna: rifare i bottoni farebbe perdere il tocco
  let down = false, late = false;
  const root = el('div', { on: { pointerdown: () => { down = true; }, pointerup: up, pointercancel: up } });
  function up() { setTimeout(() => { down = false; if (late && alive) { late = false; draw(true); } }, 60); }
  $('#main').append(root);
  root.append(board.node, el('div', { class: 'st' }, stL, evL), el('div', { class: 'nav' }, firstB, prevB, nextB, lastB, flipB), promoR, brR, srcB, coach.box,
    el('div', { class: 'row eq acts' }, undoB, rightB, sumB), moves, opn, sum);

  /* mosse */
  function onMove(from, to) {
    const pc = g.get(from);
    if (pc && pc.type === 'p' && /[18]$/.test(to)) { promo = { from, to }; return draw(); }
    play({ from, to });
  }
  function play(mv) {
    promo = null; tp.clear();
    const m = new Chess(P[ply].fen).move(mv); if (!m) return draw();
    if (ply < P.length - 1) {
      if (P[ply + 1].m.san === m.san) { ply++; draw(); return work(); }
      if (!orig) orig = { P, ply };
      P = P.slice(0, ply + 1);
    } else if (locked() && !orig) { orig = { P, ply }; P = P.slice(); }
    push(P, mv); ply++; draw(); save(); work();
  }
  function undo() {
    if (ply !== P.length - 1 || !ply || (locked() && !orig)) return;
    promo = null; peek = false; tp.clear(); P = P.slice(0, -1); ply--;
    if (orig && ply <= orig.ply) return restore();
    draw(); save();
  }
  function restore() { if (!orig) return; P = orig.P; ply = orig.ply; orig = null; peek = false; promo = null; tp.clear(); draw(); work(); }
  function correct() {
    const mine = P;
    if (locked()) {
      let at = 0; while (at + 1 < mine.length && orig.P[at + 1] && mine[at + 1].m.san === orig.P[at + 1].m.san) at++; // ultima posizione in comune
      P = orig.P; orig = null; save(); // l'originale resta com'è, con le sue analisi
      P = mine; G = newGame({ white: G.white, black: G.black, flip, target: G.target, fix: G.id, fixAt: at });
      if (Backup.A) Backup.A.toast(T("Correzione salvata a parte: la partita originale resta nell'elenco.", 'Correction saved separately: the original game stays in the list.'));
    }
    orig = null; draw(); save();
  }
  function save() {
    if (orig) return;
    if (P.length < 2) { if (Games.get(G.id)) Games.del(G.id); return; }
    G.moves = P.slice(1).map(p => p.m.san);
    G.ev = P.map(p => p.e && !p.end ? [p.e.b, p.e.s, p.e.pv.slice(0, 6).join(' '), p.e.q, p.e.d] : 0);
    const n = { w: 0, b: 0 }; let done = true;
    for (let k = 1; k < P.length; k++) { const j = judge(k); if (!j || j.wait) done = false; else if (j.loss > 120) n[P[k].m.color]++; }
    const o = Book.ready && openingOf(P.map(p => p.key));
    G.sum = { name: o ? o.last : G.sum && G.sum.name, w: n.w, b: n.b, done };
    full = !Games.put(G);
  }

  /* motore: prima la mossa sullo schermo, poi le altre, poi ricontrolla con più tempo quelle giudicate male */
  function nextJob() {
    const need = k => k >= 0 && k < P.length && !P[k].e;
    for (const k of [ply - 1, ply]) if (need(k)) return { p: P[k], ms: 700, q: 1 };
    // un giudizio negativo si mostra solo dopo averlo ricontrollato: prima quello sullo schermo
    const again = i => { const j = i > 0 && judge(i); return j && j.wait ? [P[i - 1], P[i]].find(p => p.e.q < 2) : null; };
    const cur = again(ply); if (cur) return { p: cur, ms: 1800, q: 2 };
    // «Mossa migliore» aperta su una mossa già buona: fra mosse quasi uguali serve un'analisi più lunga
    if (peek && ply && P[ply - 1].e.q < 2) return { p: P[ply - 1], ms: 1800, q: 2 };
    const k = P.findIndex(p => !p.e); if (k >= 0) return { p: P[k], ms: 700, q: 1 };
    for (let i = 1; i < P.length; i++) { const p = again(i); if (p) return { p, ms: 1800, q: 2 }; }
    return null;
  }
  async function work() {
    if (running || dead) return; running = true;
    for (let j; alive && (j = nextJob());) {
      const r = await SF.run(j.p.fen, j.ms);
      if (!alive) return;
      if (!r) { dead = true; break; }
      j.p.e = { b: r.best, s: r.score, pv: r.pv, q: j.q, d: Array.from(r.ds, x => x ?? 0) };
      save(); draw(true);
    }
    running = false; if (alive) draw(true);
  }
  // sopra i 6 punti di vantaggio le differenze contano sempre meno: la partita è già decisa
  const soft = x => 600 * Math.tanh(cl(x) / 600);
  function judge(k) {
    const a = P[k - 1].e, b = P[k].e, m = P[k].m; if (!a || !b) return null;
    const best = P[k].mate || a.b === m.from + m.to + (m.flags.includes('p') ? m.promotion : '');
    // con poco tempo il punteggio oscilla fra profondità pari e dispari: si confrontano d (prima) e d-1 (dopo), cioè la stessa analisi
    let sa = a.s, sb = b.s;
    if (a.d && b.d && a.d.length && b.d.length) { const d = Math.min(a.d.length - 1, b.d.length); if (d > 5) { sa = a.d[d]; sb = b.d[d - 1]; } }
    let loss = best ? 0 : Math.max(0, Math.round(soft(sa) - soft(-sb)));
    // le mosse buone delle lezioni sono già state verificate a profondità 18
    const l = lesMove(k); const sure = a.q > 1 && b.q > 1; if (l && !l.bad && (loss <= 120 || !sure)) loss = Math.min(loss, 50);
    return { best, loss, wait: loss > 50 && !sure && !dead, v: verdict(loss, best), c: loss <= 10 ? 0 : loss <= 50 ? 1 : loss <= 120 ? 2 : loss <= 280 ? 3 : 4 };
  }

  const sureJudge = k => { const j = judge(k); return j && !j.wait ? j : null; };

  /* apertura */
  const inSet = p => { const l = Book.les(p.key); return G.target ? !!l && l.ids.has(G.target) : !!l || !!Book.pos(p.key); };
  const lastIn = () => { for (let k = Math.min(P.length - 1, 40); k > 0; k--) if (inSet(P[k])) return k; return 0; };
  const lesMove = k => Book.les(P[k - 1].key)?.next.get(norm(P[k].m.san));
  // mosse di libro alternative a quella giocata: prima dalle lezioni, poi dall'elenco dei nomi
  function bookMoves(k) {
    const p = P[k - 1], played = norm(P[k].m.san), nd = Book.les(p.key), out = [];
    if (nd) for (const [san, x] of nd.next) {
      if (san === played || x.bad || (G.target && !x.ids.has(G.target))) continue;
      const ids = G.target ? [G.target] : [...x.ids.keys()].sort((a, b) => x.ids.get(b) - x.ids.get(a));
      out.push({ ...x, w: G.target ? x.ids.get(G.target) : [...x.ids.values()].reduce((a, b) => a + b, 0), names: ids.map(i => byId(i).n) });
    }
    if (!out.length && !G.target) for (const m of new Chess(p.fen).moves({ verbose: true })) {
      const c = new Chess(p.fen); c.move(m); const b = Book.pos(Book.key(c.fen()));
      if (b && norm(m.san) !== played) out.push({ san: m.san, piece: m.piece, from: m.from, to: m.to, castle: /[kq]/.test(m.flags), txt: '', w: b.n, names: b.name ? [bookName(b.name)] : [] });
    }
    return out.sort((a, b) => b.w - a.w).slice(0, G.target ? 2 : 3);
  }
  const quote = n => { const s = n.replace(/ \([^)]*\)/, ''); return EN() ? `“${s}”` : `«${s}»`; };
  const doMove = x => x.castle ? T('arroccare', 'to castle') : T(`muovere ${PN[x.piece]} in ${x.to}`, `to move ${PN[x.piece]} to ${x.to}`);
  function openingNote(k, j) {
    if (!Book.ready || k > lastIn() + 1 || !inSet(P[k - 1])) return null;
    const mine = lesMove(k), bad = !!mine && mine.bad, exit = k === lastIn() + 1;
    if (!exit && !bad && !(j && j.loss > 120)) return null;
    const alt = bookMoves(k); if (!alt.length) return null;
    const who = WB(P[k].m.color), mv = moveNo(k, P[k].m.san), out = [];
    if (exit) out.push((G.target ? T(`Con ${mv} il ${who} esce da ${quote(byId(G.target).n)}.`, `With ${mv} ${who} leaves ${quote(byId(G.target).n)}.`) : T(`Con ${mv} il ${who} esce dalla teoria.`, `With ${mv} ${who} leaves theory.`)) + (j && j.loss <= 50 ? T(' La mossa è comunque giocabile.', ' The move is still playable.') : ''));
    let prev = '';
    alt.forEach((x, i) => {
      const nm = x.names.slice(0, 2).map(n => quote(n)).join(x.names.length > 2 ? ', ' : T(' e ', ' and ')) + (x.names.length > 2 ? T(' e altre', ' and others') : '');
      if (nm && nm === prev) { out[out.length - 1] += T(` Oppure ${moveNo(k, x.san)}.`, ` Or ${moveNo(k, x.san)}.`); return; }
      prev = nm;
      out.push((nm ? T(`Per ${nm} bisognava ${doMove(x)}: `, `For ${nm} you had ${doMove(x)}: `) : T(`Di teoria bisognava ${doMove(x)}: `, `Theory was ${doMove(x)}: `)) + moveNo(k, x.san) + '.' + (i === 0 && x.txt ? ' ' + x.txt : ''));
    });
    return { txt: out.join('\n'), move: alt[0] };
  }

  /* schermo */
  function draw(bg) {
    if (bg && down) { late = true; return; }
    if (bg && promo) return;
    const p = P[ply], n = P.length - 1, j = ply ? sureJudge(ply) : null, note = ply ? openingNote(ply, j) : null;
    // better: la mossa è buona, ma il motore ne ha una migliore
    const better = !!j && !note && !j.best && j.loss > 10 && j.loss <= 50;
    const best = j && (j.loss > 50 || better) ? uciMove(P[ply - 1].fen, P[ply - 1].e.b) : note ? note.move : null;
    if (!best) { if (peek && j) okPos = p; peek = false; } // ricontrollata con più tempo: era già la migliore
    if (peek) { g = null; board.draw(new Chess(P[ply - 1].fen), { flip, last: P[ply - 1].m, hint: [best.from, best.to] }); }
    else { g = new Chess(p.fen); board.draw(g, { flip, last: p.m, sel: tp.sel }); }
    const o = Book.ready ? openingOf(P.slice(0, ply + 1).map(x => x.key)) : null;
    stL.textContent = o ? o.full : ''; evL.textContent = p.mate ? '#' : p.e ? evTxt(p.fen.split(' ')[1] === 'w' ? p.e.s : -p.e.s) : dead ? '' : '…';
    firstB.disabled = prevB.disabled = !ply; nextB.disabled = lastB.disabled = ply >= n;
    undoB.disabled = !ply || ply < n || (locked() && !orig); rightB.disabled = !best; rightB.textContent = peek ? T('Chiudi', 'Close') : better ? T('Mossa migliore', 'Best move') : T('Mossa giusta', 'Right move'); sumB.disabled = !n;
    brR.hidden = !orig; brR.style.display = orig ? '' : 'none';
    srcB.style.display = !orig && G.fix && Games.get(G.fix) ? '' : 'none';
    promoR.textContent = ''; promoR.style.display = promo ? '' : 'none';
    if (promo) for (const [t, it, en] of [['q', 'Donna', 'Queen'], ['r', 'Torre', 'Rook'], ['b', 'Alfiere', 'Bishop'], ['n', 'Cavallo', 'Knight']]) promoR.append(btn(T(it, en), () => play({ ...promo, promotion: t })));
    drawCoach(j, note, best, better); drawMoves(); drawOpening(); drawSum();
  }
  function drawCoach(j, note, best, better) {
    if (promo) return coach.set(T('Promozione: scegli il pezzo', 'Promotion: choose the piece'));
    if (!ply) return coach.set(P.length > 1 ? T('Partita caricata', 'Game loaded') : T('Muovi il Bianco', 'Move White'), P.length > 1 ? T('Premi ▶ per rivederla mossa per mossa, oppure Riepilogo.', 'Press ▶ to go through it move by move, or Summary.') : T('Poi il Nero, e così via: rigioca la partita come è andata. Con ⇅ giri la scacchiera.', 'Then Black, and so on: replay the game as it went. ⇅ flips the board.'));
    const p = P[ply], a = P[ply - 1], m = p.m, head = moveNo(ply, m.san);
    if (peek && better) return coach.set(T('Per Stockfish la migliore era ', 'Stockfish prefers ') + moveNo(ply, best.san), T(`${moveNo(ply, m.san)} va bene: la differenza è di circa ${(j.loss / 100).toFixed(1)} pedoni. `, `${moveNo(ply, m.san)} is fine: the difference is about ${(j.loss / 100).toFixed(1)} pawns. `) + whyTxt(a.fen, a.e.b, { score: a.e.s, pv: a.e.pv }, true), 'best', T('Tocca la scacchiera per tornare alla partita.', 'Tap the board to go back to the game.'));
    if (peek) return coach.set(T('Qui serviva ', 'The move here was ') + moveNo(ply, best.san), j && j.loss > 50 ? whyTxt(a.fen, a.e.b, { score: a.e.s, pv: a.e.pv }, true) : note.txt, 'best', T('Tocca la scacchiera per tornare alla partita.', 'Tap the board to go back to the game.'));
    if (!j) return coach.set(head, note ? note.txt : '', '', dead ? T('Motore non disponibile.', 'Engine not available.') : T('Il motore valuta la mossa…', 'The engine is judging the move…'));
    const mine = lesMove(ply), txt = []; let [v, k] = j.v;
    const theory = j.loss <= 50 && !(mine && mine.bad) && (mine || Book.pos(p.key));
    if (p.mate) v = T('Scacco matto!', 'Checkmate!'); else if (theory) { v = T('Teoria', 'Theory'); k = 'good'; }
    if (mine && mine.txt && (theory || mine.bad)) txt.push(mine.txt);
    if (j.loss > 50) {
      txt.push(betterTxt({ score: a.e.s }, best) + ' ' + whyTxt(a.fen, a.e.b, { score: a.e.s, pv: a.e.pv }, true));
      if (j.loss > 120 && p.e.pv[0]) txt.push(punishTxt(p.fen, { score: p.e.s, pv: p.e.pv }, m.color));
    } else if (!txt.length && j.best && !p.mate) txt.push(whyTxt(a.fen, a.e.b, { score: a.e.s, pv: a.e.pv }, true));
    if (note) txt.push(note.txt);
    if (okPos === p && !best) txt.push(T('Ricontrollata con più tempo: nessuna mossa è migliore di questa.', 'Checked again with more time: no move is better than this one.'));
    const cont = j.loss <= 120 && p.e.pv[0] ? T('Seguito probabile: ', 'Likely continuation: ') + pvSan(p.fen, p.e.pv, 4).join(' ') + '.' : '';
    coach.set(head + ' · ' + v, txt.join('\n'), k, (orig ? T('Prova fuori dalla partita. ', 'Trying a move outside the game. ') : '') + cont);
  }
  const KIND = ['best', 'good', 'warn', 'bad', 'bad'];
  function drawMoves() {
    moves.textContent = '';
    for (let k = 1; k < P.length; k++) {
      if (k % 2) moves.append(el('span', { class: 'no', text: (k + 1) / 2 + '.' }));
      const j = sureJudge(k), b = el('button', { class: 'mv' + (j ? ' m-' + KIND[j.c] : '') + (k === ply ? ' on' : ''), text: P[k].m.san + (j ? ['', '', '?!', '?', '??'][j.c] : ''), on: { click: nav(() => k) } });
      moves.append(b);
      if (k === ply) requestAnimationFrame(() => { moves.scrollTop = b.offsetTop - moves.offsetTop - moves.clientHeight / 2 + 20; });
    }
  }
  function drawOpening() {
    names.textContent = '';
    const o = Book.ready ? openingOf(P.map(p => p.key)) : null;
    names.append(el('p', { class: 'big', text: T('Apertura', 'Opening') }));
    if (!o) return names.append(el('p', { class: 'mute', text: T('Il nome compare dopo le prime mosse.', 'The name appears after the first moves.') }));
    const to = openingLinks(P.map(p => p.key), o), first = P.length > 1 && norm(P[1].m.san);
    // tornando dalla lezione si ritrova la partita dov'era
    const leave = (...a) => { stack[stack.length - 1][1] = [G.id, orig ? orig.ply : ply, $('#main').scrollTop]; go(...a); };
    const lesson = x => x && [T('Lezione: ', 'Lesson: ') + byId(x.id).n + ' · ' + byId(x.id).lines[x.li].n, () => leave(Lesson, x.id, x.li)];
    const list = first && startWith(first).length ? [T(`Tutte le aperture con 1.${first}`, `All openings with 1.${first}`), () => leave(FirstMove, first)] : null;
    for (const [l, v, link] of [[T('Apertura (Bianco)', 'Opening (White)'), o.open, lesson(to.open) || list], [T('Difesa (Nero)', 'Defence (Black)'), o.def, lesson(to.def)], [T('Variante', 'Variation'), `${o.full} · ${o.eco}`, lesson(to.line)]]) {
      if (!v) continue;
      const kids = [el('small', { text: l }), el('b', { text: v })];
      names.append(link ? el('button', { class: 'jump golink', on: { click: link[1] } }, el('span', {}, ...kids, el('small', { class: 'to', text: link[0] })), el('i', { text: '›' })) : el('p', { class: 'kv' }, el('span', { class: 'mute', text: l }), kids[1]));
    }
  }
  function drawSum() {
    sum.textContent = ''; const n = P.length - 1; sum.hidden = !n; if (!n) return;
    const J = P.map((_, k) => k ? sureJudge(k) : null), left = J.filter((j, k) => k && !j).length;
    sum.append(el('p', { class: 'big', text: T('Riepilogo', 'Summary') }));
    if (left) sum.append(el('p', { class: 'mute', text: dead ? T('Motore non disponibile: giudizio incompleto.', 'Engine not available: incomplete review.') : T(`Analisi in corso: ${n - left} mosse su ${n}.`, `Analysing: ${n - left} of ${n} moves.`) }));
    if (full) sum.append(el('p', { class: 'mute', text: T('Memoria piena: la partita non è salvata. Elimina qualche vecchia partita.', 'Storage full: this game is not saved. Delete some old games.') }));
    const tb = el('div', { class: 'tb' }, el('span'), el('b', { text: WB('w') }), el('b', { text: WB('b') }));
    [T('Migliori', 'Best'), T('Buone', 'Good'), T('Imprecisioni', 'Inaccuracies'), T('Errori', 'Mistakes'), T('Errori gravi', 'Blunders')].forEach((l, c) => {
      tb.append(el('span', { class: 'm-' + KIND[c], text: l }));
      for (const s of 'wb') tb.append(el('span', { text: String(J.filter((j, k) => j && j.c === c && P[k].m.color === s).length) }));
    });
    sum.append(tb);
    const jump = (k, label, txt) => el('button', { class: 'jump', on: { click: () => { nav(() => k)(); $('#main').scrollTo({ top: 0, behavior: 'smooth' }); } } }, el('b', { text: label }), el('small', { text: txt }));
    // correzione d'apertura: errori dentro il libro e punto in cui si esce
    const fix = [];
    for (let k = 1; k <= Math.min(n, lastIn() + 1); k++) { const nt = openingNote(k, J[k]); if (nt) fix.push(jump(k, moveNo(k, P[k].m.san), nt.txt)); }
    if (fix.length) sum.append(el('p', { class: 'cat', text: T("In apertura", 'In the opening') }), ...fix.slice(0, 4));
    const worst = J.map((j, k) => ({ j, k })).filter(x => x.j && x.j.loss > 120).sort((a, b) => b.j.loss - a.j.loss).slice(0, 6).sort((a, b) => a.k - b.k);
    if (worst.length) sum.append(el('p', { class: 'cat', text: T('Mosse da rivedere', 'Moves to look at again') }), ...worst.map(({ j, k }) => jump(k, `${moveNo(k, P[k].m.san)} · ${j.v[0]}`, betterTxt({ score: P[k - 1].e.s }, uciMove(P[k - 1].fen, P[k - 1].e.b)))));
    else if (!left) sum.append(el('p', { class: 'mute', text: T('Nessun errore importante.', 'No serious mistakes.') }));
  }
  draw(); work(); if (top) $('#main').scrollTop = top;
  Book.load().then(() => { if (alive) { draw(true); save(); } });
  return () => { alive = false; if (orig) { P = orig.P; orig = null; } save(); };
}
