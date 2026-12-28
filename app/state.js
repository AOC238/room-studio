/* One design, shared by the sales page and the full designer for as long as the tab is open.
   A shared link always wins when it is opened. Back, refresh and moving between the pages carry on with the same design.
   Typing the address into a tab, or opening a new one, starts clean. Nothing here is sent anywhere. */
import * as C from './core.js';
const KEY = 'rs-tab';
const read = () => { try { const o = JSON.parse(sessionStorage.getItem(KEY)); return o && typeof o == 'object' ? o : null; } catch (e) { return null; } };
export const wipe = () => { try { sessionStorage.removeItem(KEY); sessionStorage.removeItem('rs-logo'); } catch (e) {} };
/* the site's own folder, so the same rule works under /room-studio/ or on a domain of its own */
const root = new URL(document.documentElement.dataset.root || './', location.href.split(/[?#]/)[0]).href;
const inside = () => document.referrer.startsWith(root), nav = () => performance.getEntriesByType?.('navigation')[0]?.type || 'navigate';

/* what to open: { kind, designs, name, col, bad, linked }. mode is 'link' for a link opened in a page that is already here, 'back' when the browser brings a page back */
export function open(mode = '') {
 const link = C.readHash(/[#&]v=/.test(location.hash) ? location.hash : ''), kept = read(), typed = mode ? mode == 'link' : nav() == 'navigate', out = { kind: 'home', designs: {}, name: '', col: '', bad: false, linked: !!link };
 if (link && (typed || !kept)) { if (typed) wipe(); const S = link.S || C.base('home'); out.kind = S.b; out.designs[S.b] = S; out.name = link.name; out.col = link.col; out.bad = link.bad; return out; }
 if (kept && (!typed || inside())) { for (const k in kept.d || {}) { const S = C.decode(kept.d[k]); if (S && S.b == k) out.designs[k] = S; } if (Object.hasOwn(C.TYPES, kept.k)) out.kind = kept.k; out.name = C.cleanName(kept.n); out.col = C.cleanCol(kept.c); out.linked = out.linked || !!kept.l; out.touched = !!kept.t; return out; }
 if (typed) wipe(); return out;
}
export function keep({ kind, designs, name, col, linked, touched }) { const d = {}; for (const k in designs) d[k] = C.encode(designs[k]); try { sessionStorage.setItem(KEY, JSON.stringify({ k: kind, d, n: name, c: col, l: linked ? 1 : 0, t: touched ? 1 : 0 })); } catch (e) {} }
/* the example prices, with any a visitor typed on this device. A link can never set one */
export function prices() { const p = { ...C.PRICES }; let edited = false; try { const q = JSON.parse(localStorage.getItem('rs-prices')); if (q && typeof q == 'object') for (const k in p) if (Number.isFinite(q[k]) && q[k] >= 0 && q[k] < 1e7) { const v = Math.round(q[k]); if (v != p[k]) edited = true; p[k] = v; } } catch (e) {} return { list: p, edited }; }
