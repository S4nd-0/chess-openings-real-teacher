'use strict';
/* Lingua: italiano o inglese. Scelta al primo avvio, poi dalle impostazioni (⚙). */
let LANG = null;
try { LANG = localStorage.getItem('lang'); } catch (e) {}
if (LANG !== 'it' && LANG !== 'en') LANG = null;
const EN = () => LANG === 'en';
const T = (it, en) => EN() ? en : it;
function setLang(l) { try { localStorage.setItem('lang', l); } catch (e) {} location.reload(); }
// contenuti: in inglese si sostituiscono i testi italiani con la traduzione
if (EN() && window.CONTENT_EN) {
  const tr = s => (typeof s === 'string' && CONTENT_EN[s]) || s;
  for (const L of LESSONS) {
    L.n = tr(L.n); L.cat = tr(L.cat); L.intro = tr(L.intro);
    L.main = L.main.map(m => [m[0], tr(m[1])]);
    for (const v of L.vars || []) { v.n = tr(v.n); v.moves = v.moves.map(m => [m[0], tr(m[1])]); }
  }
  for (const B of BASIC) { B.n = tr(B.n); B.cat = tr(B.cat); B.intro = tr(B.intro); }
  for (const G of GAMES) { G.t = tr(G.t); G.p = tr(G.p); G.y = tr(G.y); G.note = tr(G.note); for (const k in G.notes) G.notes[k] = tr(G.notes[k]); }
}
document.documentElement.lang = LANG || 'it';
