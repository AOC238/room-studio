/* The sales page: the working designer in a frame, the visitor's own branding, the enquiry it leads to, the films and the demo form. */
import * as C from './core.js';
import * as K from './state.js';
import * as F from './stills.js';
import { SITE } from './config.js';
import { enquiryHTML, briefHTML, mailCSS } from './enquiry.js';
import { brand, paint, readLogo, setLogo, copy, DEFCOL } from './brand.js';
const $ = i => document.getElementById(i), all = s => [...document.querySelectorAll(s)], ST = 'assets/stills/', frame = $('mini');
document.head.append(Object.assign(document.createElement('style'), { textContent: mailCSS }));

/* ---------- the design. It is shared with the designer in the frame, and with the full one, while the tab is open ---------- */
let designs, kind, linked, touched, P, bad; const S = () => designs[kind] ||= C.base(kind);
function load(mode) { const o = K.open(mode); designs = o.designs; kind = o.kind; linked = o.linked; touched = !!o.touched; bad = o.bad; brand.name = o.name; brand.col = o.col; if (!o.name && !o.col && !o.touched && !o.linked && !mode && !logoKept()) setLogo(''); P = K.prices().list; S(); }
const logoKept = () => { try { return !!sessionStorage.getItem('rs-tab'); } catch (e) { return false; } };
const keep = () => { K.keep({ kind, designs, name: brand.name, col: brand.col, linked, touched }); if (/^#v=/.test(location.hash)) history.replaceState(null, '', C.makeHash({ name: brand.name, col: brand.col, S: S() })); };

/* ---------- the designer in its frame. A finished picture holds the space until it is ready ---------- */
const inner = () => { try { return frame.contentWindow.RS || null; } catch (e) { return null; } };
const poster = () => { const f = F.files(S(), ST), i = $('poster'); if (i.getAttribute('src') != f.big) { i.srcset = f.small == f.big ? '' : `${f.small} 720w, ${f.big} 1200w`; i.src = f.big; i.alt = F.words(S()); } };
const begin = () => { if (!frame.src) frame.src = frame.dataset.src; };
addEventListener('message', e => { if (e.source !== frame.contentWindow || !e.data) return; if (e.data.rs == 'up') $('frame').classList.add('on'); if (e.data.rs == 'design') { load('back'); links(); carry(); mail(); } if (e.data.rs == 'enquiry') $('system').scrollIntoView(); });

/* ---------- the example enquiry and the branded example, always from the same design ---------- */
let pic, due; const exact = () => F.pictures(S(), ST, true);
function fresh() { try { const p = inner()?.pics(1000); return p && p.out.startsWith('data:') ? p : null; } catch (e) { return null; } }
/* finished pictures when they match, otherwise fresh ones from the 3D */
function mail(tries = 0) { clearTimeout(due); if (!tries) pic = exact(); if (pic.sample) due = setTimeout(() => { const p = fresh(); if (p) { pic = p; paintAll(); } else if (tries < 12) mail(tries + 1); }, tries ? 900 : 200); if (!tries) paintAll(); }
function paintAll() {
 const s = S(), T = C.TYPES[s.b], clad = C.CLAD[s.clad][0], roof = C.ROOF[s.roof][0]; $('brief').innerHTML = briefHTML({ S: s, brand, pic }); if ($('d-mail').open) full();
 for (const i of ['hm-i', 'mk-i']) { $(i).src = pic.out; $(i).alt = pic.sample ? 'Sample picture of this building' : F.words(s); }
 $('hm-s').innerHTML = `<p><b>${T.n}, ${C.m1(s.w)} × ${C.m1(s.d)} m</b></p><p>${clad}, ${roof.toLowerCase()} roof${pic.sample ? '. Sample picture' : ''}</p>`; $('mk-t').textContent = T.n; $('mk-d').textContent = `${C.m1(s.w)} × ${C.m1(s.d)} m`; $('mk-f').innerHTML = [['r', s.roof, roof], ['c', s.clad, clad]].map(([k, v, t]) => `<li><i style="background-image:url(assets/img/${k}-${v}.webp)"></i>${t}</li>`).join('');
}
const full = () => { $('mail').innerHTML = enquiryHTML({ S: S(), brand, P: C.price(S(), P), pic: pic.out.startsWith('data:') || pic.sample ? pic : F.pictures(S(), ST) }); };
$('mail-o').onclick = () => { full(); $('d-mail').showModal(); $('d-mail').scrollTop = 0; $('dm-t').focus({ preventScroll: true }); }; $('d-mail').addEventListener('click', e => { if (e.target == $('d-mail') || e.target.closest('[data-close]')) $('d-mail').close(); });

/* ---------- name, logo and colour ---------- */
const hash = s => C.makeHash({ name: brand.name, col: brand.col, S: s });
function links() { for (const a of all('[data-try]')) a.href = 'design/' + hash(designs[a.dataset.try] || C.base(a.dataset.try)); }
const COLS = ['#2a6f97', '#1f6f54', '#8a3324', '#3d3a5c', '#b85c1e', '#22272b'], CN = ['Blue', 'Green', 'Brick red', 'Purple', 'Orange', 'Charcoal']; $('cols').insertAdjacentHTML('afterbegin', COLS.map((c, i) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="${CN[i]}" aria-pressed="false"></button>`).join(''));
function rebrand() { paint(); if (!brand.name && !brand.logo) for (const m of all('.mock [data-brand]')) m.textContent = 'Your business'; $('mk-u').textContent = (brand.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '').slice(0, 24) || 'yourbusiness') + '.ie'; links(); for (const b of all('[data-c]')) b.setAttribute('aria-pressed', b.dataset.c == (brand.col || DEFCOL)); $('mk-c').value = brand.col || DEFCOL; if (pic) paintAll(); company(); }
const mine = () => { rebrand(); keep(); try { inner()?.again(); } catch (e) {} };
$('mk-n').oninput = () => { brand.name = C.cleanName($('mk-n').value); mine(); }; $('cols').onclick = e => { const c = e.target.dataset?.c; if (c) { brand.col = c; mine(); } }; $('mk-c').oninput = () => { brand.col = C.cleanCol($('mk-c').value); mine(); };
$('mk-l').onchange = async e => { try { setLogo(await readLogo(e.target.files[0])); mine(); $('mk-m').textContent = 'Your logo is on the designer.'; } catch (x) { $('mk-m').textContent = 'That picture could not be used. Try a PNG or JPEG under 6 MB.'; } };
$('mk-z').onclick = () => { brand.name = brand.col = ''; linked = false; setLogo(''); $('mk').reset(); if (/^#v=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); mine(); $('mk-m').textContent = 'Cleared. Your building is still here.'; };
$('mk-k').onclick = async () => { $('mk-m').textContent = await copy(new URL('./', location.href.split(/[?#]/)[0]).href + hash(S())) ? 'Demo link copied.' : 'Copying is blocked in this browser. Open the full designer and copy the address from there.'; };

/* ---------- silent films, fetched only when someone presses play ---------- */
for (const b of all('.pl')) { const v = b.parentElement.querySelector('video'); b.onclick = () => { for (const o of all('video')) if (o != v) o.pause(); if (!v.src) v.src = v.dataset.src; v.controls = true; v.play().then(() => v.focus()).catch(() => {}); }; v.onplay = () => b.hidden = true; v.onpause = () => { if (!v.seeking) b.hidden = false; }; v.onerror = () => { v.controls = false; b.hidden = false; }; }
{ const o = new IntersectionObserver(q => { for (const e of q) if (!e.isIntersecting && document.fullscreenElement != e.target) e.target.pause(); }); for (const v of all('video')) o.observe(v); }

/* ---------- the demo form. It goes to the address set in site.json, which passes it on by email ---------- */
const f = $('bk'), D = $('bk-d'); let typedCo = false;
for (const a of all('a[href="#book"][data-pk]')) a.addEventListener('click', () => { f.pack.value = a.dataset.pk; });
const val = n => f[n].value.trim(), tried = () => { const s = S(); return touched ? `${C.TYPES[s.b].n} ${C.m1(s.w)} × ${C.m1(s.d)} m, ${C.CLAD[s.clad][0].toLowerCase()}, ${C.ROOF[s.roof][0].toLowerCase()}` : ''; };
function company() { if (!typedCo) f.company.value = brand.name; } f.company.addEventListener('input', () => typedCo = true);
function carry() { const t = tried(); $('bk-k').hidden = !t; $('bk-k').textContent = t ? `We’ll know which design you tried: ${t}.` : ''; }
const panel = (t, x, retry) => { $('bk-t').textContent = t; $('bk-x').textContent = x; $('bk-w').hidden = !retry; f.hidden = true; D.hidden = false; D.focus({ preventScroll: true }); D.scrollIntoView({ block: 'nearest' }); };
async function send() { if (!SITE.demoEndpoint) throw new Error('no address set'); const c = new AbortController(), k = setTimeout(() => c.abort(), 25000); try { const r = await fetch(SITE.demoEndpoint, { method: 'POST', body: JSON.stringify({ name: val('name'), company: val('company'), phone: val('phone'), email: val('email'), pack: f.pack.value, kind: tried() || C.TYPES[kind].n + ' designer' }), signal: c.signal }), j = await r.json(); if (!r.ok || j.ok !== true) throw new Error('refused'); } finally { clearTimeout(k); } }
let busy = false; async function submit(b) {
 if (busy) return; busy = true; const t = b.textContent; b.disabled = true; b.textContent = 'Sending…'; try { if (val('hp-x')) throw new Error('filled in by a machine'); await send(); panel('Thank you. We have your request', `We’ll ring ${val('phone')} or email ${val('email')} to arrange a time.`, false); } catch (x) { panel(navigator.onLine === false ? 'You seem to be offline' : 'That did not go through', 'We could not send your request. Your details are still here, so please try again.', true); } finally { busy = false; b.disabled = false; b.textContent = t; }
}
const GOOD = { name: v => v, company: v => v, phone: v => v.replace(/\D/g, '').length > 6 && /^[\d\s()+.-]+$/.test(v), email: v => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(v) }, ASK = { name: 'your name', company: 'your business name', phone: 'a phone number', email: 'an email address' };
f.onsubmit = e => { e.preventDefault(); const miss = Object.keys(GOOD).filter(n => { const ok = !!GOOD[n](val(n)); f[n].setAttribute('aria-invalid', !ok); return !ok; }); if (miss.length) { const w = miss.map(n => ASK[n]); $('bk-e').textContent = 'Please add ' + (w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w.at(-1) : w[0]) + '.'; f[miss[0]].focus(); return; } $('bk-e').textContent = ''; submit($('bk-b')); };
$('bk-g').onclick = () => submit($('bk-g')); for (const n in GOOD) f[n].addEventListener('input', () => f[n].removeAttribute('aria-invalid')); $('bk-r').onclick = () => { D.hidden = true; f.hidden = false; f.name.focus(); };

/* ---------- arriving ---------- */
function arrive() { const h = location.hash.slice(1); if (!h || /^v=/.test(h)) return; const t = $(h == 'mail' ? 'enquiry' : h); if (t) t.scrollIntoView({ behavior: 'instant' }); }
function everything() { $('mk-n').value = brand.name; pic = exact(); rebrand(); poster(); carry(); mail(); if (touched || linked || brand.name) keep(); }
addEventListener('hashchange', () => { if (/^#v=/.test(location.hash)) { load('link'); everything(); try { inner()?.again(); } catch (e) {} $('demo').scrollIntoView(); } else arrive(); });
addEventListener('pageshow', e => { if (e.persisted) { load('back'); everything(); try { inner()?.again(); } catch (e) {} } });
{ const n = document.querySelector('.nav'), o = () => n.classList.toggle('off', scrollY > 8); addEventListener('scroll', o, { passive: true }); o(); }
load(); everything(); if (bad) $('mk-m').textContent = 'That link was old or incomplete, so here is a standard design.';
if (document.readyState == 'complete') { arrive(); begin(); } else addEventListener('load', () => { arrive(); setTimeout(begin, 60); }); setTimeout(() => document.documentElement.classList.add('s'), 600);
window.RSH = { get S() { return S(); }, get pic() { return pic; }, inner };
