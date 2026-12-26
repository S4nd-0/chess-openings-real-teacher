'use strict';
/* Backup: esporta e ripristina tutti i dati in un file .json, a mano o in automatico (parte Android in Backup.java). */
const Backup = (() => {
  const A = window.AndroidBackup, KEYS = ['aperture.v1', 'valuta.v1', 'lang'], FORMAT = 'chess-openings-backup', VERSION = 1;
  let timer = null;
  const read = k => { const s = localStorage.getItem(k); return k === 'lang' ? s : JSON.parse(s); };
  // copia dei dati per la parte Android: il backup automatico gira ad app chiusa e non può leggere il localStorage
  function sync() {
    clearTimeout(timer); timer = null;
    if (!A) return false;
    const d = {};
    for (const k of KEYS) try { const v = read(k); if (v != null) d[k] = v; } catch (e) {}
    return A.sync(JSON.stringify(d));
  }
  const touch = () => { if (A && !timer) timer = setTimeout(sync, 500); };
  document.addEventListener('visibilitychange', () => { if (document.hidden && timer) sync(); });

  /* ---------- importazione ---------- */
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  // controlla il file e tiene solo i dati ben formati: { data, games, bad } oppure { err }
  function check(txt) {
    let f; try { f = JSON.parse(txt); } catch (e) { return { err: 'invalid' }; }
    if (!obj(f) || f.format !== FORMAT || !(f.version >= 1)) return { err: 'invalid' };
    if (f.version > VERSION) return { err: 'newer' };
    const d = f.data; if (!obj(d) || !obj(d['aperture.v1'])) return { err: 'invalid' };
    const src = d['aperture.v1'], db = { ...src, prog: {}, set: { level: '1200', color: 'w', ...(obj(src.set) ? src.set : {}) } };
    for (const [id, sides] of Object.entries(obj(src.prog) ? src.prog : {})) for (const s of ['w', 'b']) for (const [i, v] of Object.entries(obj(sides) && obj(sides[s]) ? sides[s] : {}))
      if (/^\d+$/.test(i) && obj(v) && [v.s, v.e, v.n].every(Number.isFinite)) ((db.prog[id] = db.prog[id] || {})[s] = db.prog[id][s] || {})[i] = { s: v.s, e: v.e, n: v.n };
    if (!BOARDS.some(b => b[0] === db.set.board)) delete db.set.board;
    if (!PIECESETS.some(p => p[0] === db.set.pieces)) delete db.set.pieces;
    const all = Array.isArray(d['valuta.v1']) ? d['valuta.v1'] : [];
    const games = all.filter(g => obj(g) && typeof g.id === 'string' && Number.isFinite(g.date) && Array.isArray(g.moves) && g.moves.every(m => typeof m === 'string') && Array.isArray(g.ev));
    return { data: { 'aperture.v1': JSON.stringify(db), 'valuta.v1': JSON.stringify(games), lang: d.lang === 'it' || d.lang === 'en' ? d.lang : LANG }, games: games.length, bad: all.length - games.length };
  }
  function restore(r) {
    const old = KEYS.map(k => [k, localStorage.getItem(k)]);
    const put = l => l.forEach(([k, v]) => v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
    try { put(Object.entries(r.data)); } catch (e) { put(old); return A.toast(T('Non riesco a salvare i dati del backup.', 'The backup data cannot be saved.')); }
    A.toast(T('Backup ripristinato', 'Backup restored') + ` · ${T('partite', 'games')}: ${r.games}` + (r.bad ? T(` (${r.bad} non leggibili)`, ` (${r.bad} unreadable)`) : ''));
    location.reload();
  }
  return { on: !!A, A, sync, touch, check, restore };
})();

/* ---------- schermata ---------- */
const ICONS = {
  import: 'M12 3v11m-4-4 4 4 4-4M4 16v4h16v-4', export: 'M12 14V3m-4 4 4-4 4 4M4 16v4h16v-4',
  freq: 'M12 7v5l3 2M20.5 12a8.5 8.5 0 1 1-2.5-6l2.5 2.5M20.5 4v4.5H16', folder: 'M3 6.5h6l2 2.5h10v10H3z', backup: 'M4 5h13l3 3v11H4zM8 5v5h7V5M8 19v-5h8v5'
};
function icon(name) {
  const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', ICONS[name]); s.append(p); return s;
}
const setRow = (ic, name, sub, click, bad) => el('button', { class: 'srow', on: { click } }, icon(ic), el('span', {}, el('b', { text: name }), el('small', { class: bad ? 'err' : '', text: sub })));
// finestra sopra la schermata; si chiude toccando fuori, con Annulla o il tasto indietro (appBack)
function modal(name, ...kids) {
  const d = el('dialog', { class: 'dlg' }, el('p', { class: 'big', text: name }), ...kids);
  d.addEventListener('click', e => { if (e.target === d) d.remove(); });
  d.addEventListener('cancel', () => d.remove());
  document.body.append(d); d.showModal(); return d;
}

function BackupScreen() {
  title('Backup');
  const FREQ = [[0, T('Disattivato', 'Disabled')], [1, T('Quotidiano', 'Daily')], [2, T('Ogni 2 giorni', 'Every 2 days')], [3, T('Ogni 3 giorni', 'Every 3 days')], [7, T('Settimanale', 'Weekly')], [14, T('Ogni 2 settimane', 'Every 2 weeks')], [30, T('Mensile', 'Monthly')]];
  const A = Backup.A, body = el('div'); let wantFreq = false;
  const cancelB = d => el('button', { text: T('Annulla', 'Cancel'), on: { click: () => d().remove() } });
  function chooseFreq(cur) {
    const d = modal(T('Frequenza del backup automatico', 'Auto backup frequency'), ...FREQ.map(([v, n]) => el('button', { class: 'radio' + (v === cur ? ' on' : ''), text: n, on: { click: () => { d.remove(); if (v !== cur) { Backup.sync(); A.setFrequency(v); draw(); } } } })), cancelB(() => d));
  }
  function askImport(r) {
    const d = modal(T('Sostituire i dati?', 'Replace your data?'),
      el('p', { text: T('Aperture allenate, partite valutate e impostazioni di adesso verranno sostituite con quelle del backup.', 'Your current training progress, reviewed games and settings will be replaced with those in the backup.') }),
      el('div', { class: 'row eq' }, cancelB(() => d), el('button', { class: 'pri', text: T('Sostituisci', 'Replace'), on: { click: () => { d.remove(); Backup.restore(r); } } })));
  }
  function draw() {
    const s = JSON.parse(A.state()), L = EN() ? 'en-GB' : 'it-IT', n = new Date(s.next);
    const freq = FREQ.find(f => f[0] === s.frequency)[1] + (s.frequency && s.next ? ` · ${n.toLocaleDateString(L)} ${n.toLocaleTimeString(L, { hour: '2-digit', minute: '2-digit' })}` : '');
    body.textContent = '';
    body.append(
      el('p', { class: 'cat', text: T('Importa', 'Import') }),
      el('div', { class: 'card grp' }, setRow('import', T('Importa', 'Import'), T('Ripristina i dati da un backup .json di Chess Openings.', 'Restore your data from a Chess Openings .json backup.'), () => A.pickImport())),
      el('p', { class: 'cat', text: T('Esporta', 'Export') }),
      el('div', { class: 'card grp' },
        setRow('freq', T('Frequenza del backup automatico', 'Auto backup frequency'), s.failed ? freq + T(" · L'ultimo backup non è riuscito: controlla la cartella.", ' · The last backup failed: check the folder.') : freq, () => { if (s.folder) chooseFreq(s.frequency); else { wantFreq = true; A.pickFolder(); } }, s.failed),
        s.frequency ? el('div', { class: 'keep' }, el('p', { text: T('Numero di backup da conservare', 'Number of backups to keep') }),
          el('div', { class: 'pills' }, ...[0, 1, 2, 3, 4, 5].map(v => el('button', { class: v === s.keep ? 'on' : '', text: v || T('Tutti', 'All'), on: { click: () => { if (v !== s.keep) { A.setKeep(v); draw(); } } } })))) : null,
        setRow('folder', T('Posizione del backup automatico', 'Auto backup location'), s.folder || T('Non impostata', 'Not set'), () => { wantFreq = false; A.pickFolder(); }),
        setRow('backup', T('Backup manuale', 'Backup all data now'), T('Salva aperture allenate, partite valutate e impostazioni in un file .json.', 'Save your training progress, reviewed games and settings to a .json file.'), () => { if (Backup.sync()) A.exportNow(); else A.toast(T('Backup non riuscito', 'Backup failed')); })));
  }
  window.onBackup = ev => {
    const w = wantFreq; if (ev !== 'refresh') wantFreq = false;
    if (ev === 'import') {
      const r = Backup.check(A.takeImport() || '');
      if (r.err) A.toast(r.err === 'newer' ? T("Questo backup è stato creato con una versione più recente dell'app. Aggiornala e riprova.", 'This backup was created with a newer version of the app. Update it and try again.') : T('Questo file non è un backup valido.', 'This file is not a valid backup.'));
      else askImport(r);
    } else if (ev === 'exported') A.toast(T('Backup manuale completato', 'Manual backup successful'));
    else if (ev === 'error') A.toast(T('Non riesco ad aprire il file o la cartella.', 'The file or folder cannot be opened.'));
    else if (ev === 'cancel' && w) A.toast(T('Per i backup automatici serve prima una cartella.', 'Set a backup folder first to enable automatic backups.'));
    draw();
    if (ev === 'folder' && w) chooseFreq(JSON.parse(A.state()).frequency);
  };
  $('#main').append(body); draw();
  return () => { window.onBackup = null; };
}
