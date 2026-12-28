/* The sales page: the working preview, the enquiry it leads to, the name and colour tool, the clips and the demo form. */
import * as C from './core.js';
import * as K from './state.js';
import * as F from './stills.js';
import { SITE } from './config.js';
import { enquiryHTML, briefHTML, pictures, mailCSS } from './enquiry.js';
import { brand, paint, readLogo, setLogo, copy, DEFCOL } from './brand.js';
const $ = i => document.getElementById(i), all = s => [...document.querySelectorAll(s)], IMG = 'assets/img/', ST = 'assets/stills/';
document.head.append(Object.assign(document.createElement('style'), { textContent: mailCSS }));

/* ---------- the design. It is shared with the full designer while the tab is open ---------- */
let designs, kind, linked, touched, P, bad; const S = () => designs[kind] ||= C.base(kind);
function load(mode) { const o = K.open(mode); designs = o.designs; kind = o.kind; linked = o.linked; touched = !!o.touched; bad = o.bad; brand.name = o.name; brand.col = o.col; if (!o.name && !o.col && !o.touched) setLogo(''); P = K.prices().list; S(); }
const keep = () => { K.keep({ kind, designs, name: brand.name, col: brand.col, linked, touched }); if (/^#v=/.test(location.hash)) history.replaceState(null, '', C.makeHash({ name: brand.name, col: brand.col, S: S() })); };

/* ---------- the picture: a finished one first. 3D starts when someone wants to turn it, or when only 3D can show the design ---------- */
const can = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })(), gl = $('gl'), stage = $('stage'), real = $('real'), note = $('stnote');
let E = null, starting = null, dead = !can;
function start() {
 if (dead) return Promise.resolve(null); if (starting) return starting; $('spin').classList.add('busy'); $('spin').lastElementChild.textContent = 'Loading 3D';
 const stop = () => { dead = true; E = null; gl.classList.remove('on'); gl.tabIndex = -1; $('spin').hidden = true; show(); mail(); };
 return starting = import('./engine.js').then(async m => { if (!m.can3D) { stop(); return null; } const e = m.makeEngine(gl, { onLost: stop }); Object.assign(e.cam, F.cam(S())); e.set(S()); fit(e); new ResizeObserver(() => fit(e)).observe(stage); await e.waitReady(); if (dead || e.lost) return null; e.set(S()); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); E = e; gl.classList.add('on'); gl.tabIndex = 0; $('spin').classList.remove('busy'); $('spin').lastElementChild.textContent = 'Drag to turn it'; setTimeout(() => $('spin').hidden = true, 5000); new IntersectionObserver(q => { e.paused = e.lost || !q[0].isIntersecting; e.touch(); }).observe(stage); show(); mail(); return e; }).catch(x => { console.error(x); stop(); return null; });
}
const fit = e => { if (stage.clientWidth) e.size(stage.clientWidth, stage.clientHeight); };
let turn = 0; function show() {
 const s = S(), exact = F.match(s).out, f = F.files(s, ST), text = F.words(s), id = ++turn; $('dw').textContent = `${C.m1(s.w)} × ${C.m1(s.d)} m`; gl.setAttribute('aria-label', `${text}, in 3D. Use the left and right arrow keys to turn it.`);
 if (E) { E.set(s); if (!E.moved) Object.assign(E.cam, F.cam(s)); else E.cam.h = Math.max(E.cam.h, s.roof == 'sedum' ? C.eyeFor(s) : 0); E.touch(); note.hidden = true; return; }
 const say = t => { note.textContent = t; note.hidden = !t; }, settled = () => say(exact ? '' : dead ? `Sample picture of this building. Your choice: ${text}, ${C.m1(s.w)} × ${C.m1(s.d)} m.` : 'Sample picture. Loading your exact design.');
 if (!exact) start(); if (real.dataset.f == f.big) { settled(); return; }
 const i = new Image(), slow = setTimeout(() => { if (id == turn) { stage.classList.add('wait'); say(`Loading picture: ${text}`); } }, 160); i.sizes = real.sizes; i.srcset = f.small == f.big ? '' : `${f.small} 720w, ${f.big} 1200w`; i.src = f.big;
 const done = ok => { clearTimeout(slow); if (id != turn) return; if (ok) { real.srcset = i.srcset; real.src = i.src; real.alt = text; real.dataset.f = f.big; stage.classList.remove('wait'); settled(); } else { stage.classList.add('wait'); say(`The picture did not load. Your choice: ${text}.`); } }; i.onload = () => done(true); i.onerror = () => done(false);
}
$('spin').onclick = start; real.addEventListener('pointerdown', start);
let p0 = null; gl.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; gl.setPointerCapture(e.pointerId); $('spin').hidden = true; }); gl.addEventListener('pointermove', e => { if (!p0 || !E) return; E.moved = true; E.cam.y += (e.clientX - p0[0]) * .007; if (e.pointerType == 'mouse') E.cam.h = C.clamp(E.cam.h + (e.clientY - p0[1]) * .012, 1.4, 7); p0 = [e.clientX, e.clientY]; E.touch(); }); for (const t of ['pointerup', 'pointercancel']) gl.addEventListener(t, () => p0 = null);
gl.addEventListener('keydown', e => { const d = { ArrowLeft: -.12, ArrowRight: .12 }[e.key]; if (d && E) { e.preventDefault(); E.moved = true; E.cam.y += d; E.touch(); } });

/* ---------- finishes ---------- */
const chip = (k, v) => `<button type="button" data-k="${k}" data-o="${v}" id="h-${k}-${v}" aria-pressed="${S()[k] == v}"><i style="background-image:url(${IMG}${k[0]}-${v}.webp)"></i><span>${C.OPTS[k][v][0]}</span></button>`;
function draw() {
 const f = document.activeElement?.id, s = S(), T = C.TYPES[kind], p = C.price(s, P), cl = ['black', 'cedar', 'larch', 'render']; if (!cl.includes(s.clad)) cl[3] = s.clad;
 $('roofs').innerHTML = T.roofs.slice(0, 4).map(r => chip('roof', r)).join(''); $('clads').innerHTML = cl.map(r => chip('clad', r)).join('');
 const other = $('kinds').querySelector('[data-x]'); if (kind != 'home' && kind != 'room') { const b = other || document.createElement('button'); b.type = 'button'; b.dataset.x = 1; b.dataset.hb = kind; b.textContent = T.n; if (!other) $('kinds').append(b); } else if (other && !designs[other.dataset.hb]) other.remove();
 for (const b of all('[data-hb]')) b.setAttribute('aria-pressed', b.dataset.hb == kind); $('hsum').textContent = C.euro(p.total); $('hlines').innerHTML = `<li><span>${p.included[0]}</span><span>${C.euro(p.base)}</span></li>` + p.lines.map(l => `<li><span>${l.n}${l.qty > 1 ? ` (${l.qty})` : ''}</span><span>+${C.euro(l.total)}</span></li>`).join('');
 if (f && $(f)) $(f).focus({ preventScroll: true }); links(); carry();
}
function change(fn, said) { touched = true; fn(); draw(); show(); mail(); keep(); if (said) $('fed').textContent = said; }
$('kinds').onclick = e => { const b = e.target.closest('[data-hb]'); if (b && b.dataset.hb != kind) change(() => { kind = b.dataset.hb; S(); if (E) E.moved = false; }, `The enquiry is now for a ${C.TYPES[b.dataset.hb].n.toLowerCase()}.`); };
document.querySelector('.pick').onclick = e => { const b = e.target.closest('[data-k]'); if (b) change(() => { designs[kind] = { ...S(), [b.dataset.k]: b.dataset.o }; }, `${C.OPTS[b.dataset.k][b.dataset.o][0]} is now in the enquiry.`); };

/* ---------- the two views, in the same space ---------- */
function view(v) { for (const b of all('.vs [data-v]')) b.setAttribute('aria-pressed', b.dataset.v == v); $('see').inert = v != 'see'; $('get').inert = v != 'get'; $('demo').classList.toggle('got', v == 'get'); if (v == 'get') mail(); }
for (const b of all('[data-v]')) b.onclick = () => { view(b.dataset.v); if (!b.closest('.vs')) { document.querySelector(`.vs [data-v=${b.dataset.v}]`).focus({ preventScroll: true }); const t = $('demo').getBoundingClientRect().top; if (t < 0) $('demo').scrollIntoView(); } };
view('see');

/* ---------- the example enquiry, always from the same design ---------- */
let pic, due; const now = () => F.pictures(S(), ST, true);
function paintMail() { const s = S(), T = C.TYPES[s.b]; $('mini').innerHTML = briefHTML({ S: s, brand, pic }); if ($('d-mail').open) full(); $('hm-q').textContent = `How much for a ${s.b == 'home' ? 'modular home' : T.n.toLowerCase()}?`; $('hm-i').src = pic.out; $('hm-i').alt = pic.sample ? 'Sample picture of this building' : F.words(s); $('hm-s').innerHTML = `<p><b>${T.n}, ${C.m1(s.w)} × ${C.m1(s.d)} m</b></p><p>Westport, Co. Mayo</p><p>${C.CLAD[s.clad][0]} cladding, ${C.ROOF[s.roof][0].toLowerCase()} roof</p><p>${pic.sample ? '' : 'Exterior view, floor'}${pic.sample ? 'Floor' : ''} plan, customer contact details</p>`; }
/* finished pictures when they match, otherwise fresh ones from the 3D */
function mail() { clearTimeout(due); pic = now(); if (pic.sample && E && !E.lost) due = setTimeout(() => { if (E) try { pic = pictures(E, S(), 1000); paintMail(); } catch (e) { console.error(e); } }, 250); paintMail(); }
const full = () => { $('mail').innerHTML = enquiryHTML({ S: S(), brand, P: C.price(S(), P), pic: pic.sample || pic.out.startsWith('data:') ? pic : F.pictures(S(), ST) }); };
$('mail-o').onclick = () => { full(); $('d-mail').showModal(); $('d-mail').scrollTop = 0; $('dm-t').focus({ preventScroll: true }); }; $('d-mail').addEventListener('click', e => { if (e.target == $('d-mail') || e.target.closest('[data-close]')) $('d-mail').close(); });

/* ---------- name and colour ---------- */
const hash = s => C.makeHash({ name: brand.name, col: brand.col, S: s });
function links() { $('full').href = 'design/' + hash(S()); for (const a of all('[data-try]')) a.href = 'design/' + hash(designs[a.dataset.try] || C.base(a.dataset.try)); }
const COLS = ['#2a6f97', '#1f6f54', '#8a3324', '#3d3a5c', '#b85c1e', '#22272b'], CN = ['Blue', 'Green', 'Brick red', 'Purple', 'Orange', 'Charcoal']; $('cols').insertAdjacentHTML('afterbegin', COLS.map((c, i) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="${CN[i]}" aria-pressed="false"></button>`).join(''));
function rebrand() { paint(); links(); for (const b of all('[data-c]')) b.setAttribute('aria-pressed', b.dataset.c == (brand.col || DEFCOL)); $('mk-c').value = brand.col || DEFCOL; if (pic) paintMail(); company(); }
const mine = () => { rebrand(); keep(); };
$('mk-n').oninput = () => { brand.name = C.cleanName($('mk-n').value); mine(); }; $('cols').onclick = e => { const c = e.target.dataset?.c; if (c) { brand.col = c; mine(); } }; $('mk-c').oninput = () => { brand.col = C.cleanCol($('mk-c').value); mine(); };
$('mk-l').onchange = async e => { try { setLogo(await readLogo(e.target.files[0])); mine(); $('mk-m').textContent = 'Logo added on this device. A link shows your name in text instead.'; } catch (x) { $('mk-m').textContent = 'That picture could not be used. Try a PNG or JPEG under 6 MB.'; } };
$('mk-z').onclick = () => { brand.name = brand.col = ''; linked = false; setLogo(''); $('mk').reset(); if (/^#v=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); mine(); $('mk-m').textContent = 'Cleared. Your design is still here.'; };
$('mk-k').onclick = async () => { $('mk-m').textContent = await copy(new URL('./', location.href.split(/[?#]/)[0]).href + hash(S())) ? 'Demo link copied.' : 'Copying is blocked in this browser. Open the full designer and copy the address from there.'; };

/* ---------- silent clips, fetched only when someone presses play ---------- */
for (const b of all('.pl')) { const v = b.parentElement.querySelector('video'); b.onclick = () => { for (const o of all('video')) if (o != v) o.pause(); if (!v.src) v.src = v.dataset.src; v.controls = true; v.play().then(() => v.focus()).catch(() => {}); }; v.onplay = () => b.hidden = true; v.onpause = () => { if (!v.seeking) b.hidden = false; }; v.onerror = () => { v.controls = false; b.hidden = false; }; }
{ const o = new IntersectionObserver(q => { for (const e of q) if (!e.isIntersecting) e.target.pause(); }); for (const v of all('video')) o.observe(v); }

/* ---------- the demo form. Only the function send() knows how a request travels, so an address can be added in site.json later ---------- */
const f = $('bk'), D = $('bk-d'), live = !!SITE.demoEndpoint; let typedCo = false;
for (const a of all('a[href="#book"][data-pk]')) a.addEventListener('click', () => { f.pack.value = a.dataset.pk; });
if (live) { $('bk-b').textContent = 'Request my free demo'; $('bk-n').textContent = `Your details go to ${SITE.name} so we can arrange the demo. Nothing else.`; }
const val = n => f[n].value.trim(), tried = () => { const s = S(); return touched ? `${C.TYPES[s.b].n} ${C.m1(s.w)} × ${C.m1(s.d)} m, ${C.CLAD[s.clad][0].toLowerCase()}, ${C.ROOF[s.roof][0].toLowerCase()}` : ''; };
function company() { if (!typedCo) f.company.value = brand.name; } f.company.addEventListener('input', () => typedCo = true);
function carry() { const t = tried(); $('bk-k').hidden = !t; $('bk-k').textContent = t ? `We’ll know which design you tried: ${t}.` : ''; }
const wordsOf = () => `Hello,\n\nI would like to book a free demo of the building designer.\n\nName: ${val('name')}\nCompany: ${val('company')}\nEmail: ${val('email')}\nPhone: ${val('phone') || 'Not given'}\nInterested in: ${f.pack.value}${tried() ? `\nDesign tried: ${tried()}` : ''}\n\nThank you.`, href = () => `mailto:${SITE.demoEmail}?subject=${encodeURIComponent('Free demo: ' + val('company'))}&body=${encodeURIComponent(wordsOf())}`;
const panel = (t, x, m, again) => { $('bk-t').textContent = t; $('bk-x').textContent = x; $('bk-m').textContent = m ? wordsOf() : ''; for (const i of ['bk-a', 'bk-c', 'bk-r']) $(i).hidden = !m; $('bk-g').hidden = !again; $('bk-a').className = again ? 'b' : 'b y'; $('bk-a').textContent = again ? 'Send it by email instead' : 'Open email draft again'; $('bk-a').href = href(); $('bk-s').textContent = ''; f.hidden = true; D.hidden = false; D.focus({ preventScroll: true }); D.scrollIntoView({ block: 'nearest' }); };
async function send() { const c = new AbortController(), k = setTimeout(() => c.abort(), 20000); try { const r = await fetch(SITE.demoEndpoint, { method: 'POST', body: JSON.stringify({ name: val('name'), company: val('company'), email: val('email'), phone: val('phone'), pack: f.pack.value, kind: tried() || C.TYPES[kind].n + ' designer' }), signal: c.signal }), j = await r.json(); if (!r.ok || j.ok !== true) throw new Error('refused'); } finally { clearTimeout(k); } }
const FAIL = `We could not send your request. Your details are still here. Try again, or send the same message by email to ${SITE.demoEmail}.`;
let busy = false; async function submit(b) {
 if (busy) return; busy = true; const t = b.textContent; b.disabled = true; b.textContent = 'Sending…'; try { if (val('hp-x')) throw new Error('filled in by a machine'); await send(); panel('We have your request', `We’ll email ${val('email')} to arrange a time.`, false); } catch (x) { panel(navigator.onLine === false ? 'You seem to be offline' : 'That did not go through', FAIL, true, true); } finally { busy = false; b.disabled = false; b.textContent = t; }
}
f.onsubmit = e => { e.preventDefault(); const miss = []; for (const [n, t] of [['name', 'your name'], ['company', 'your company'], ['email', 'an email address we can reply to']]) { const ok = val(n) && (n != 'email' || /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]{2,}$/.test(val(n))); f[n].setAttribute('aria-invalid', !ok); if (!ok) miss.push([n, t]); } if (miss.length) { const w = miss.map(m => m[1]); $('bk-e').textContent = 'Please add ' + (w.length > 1 ? w.slice(0, -1).join(', ') + ' and ' + w.at(-1) : w[0]) + '.'; f[miss[0][0]].focus(); return; } $('bk-e').textContent = '';
 if (live) return submit($('bk-b')); panel('Your email draft is ready', `Your email app should open with the message below. Press send there, or we won’t get it. If nothing opened, copy the text and email it to ${SITE.demoEmail}.`, true); location.href = href(); };
$('bk-g').onclick = () => submit($('bk-g')); for (const n of ['name', 'company', 'email']) f[n].addEventListener('input', () => f[n].removeAttribute('aria-invalid')); $('bk-r').onclick = () => { D.hidden = true; f.hidden = false; f.name.focus(); }; $('bk-c').onclick = async () => { $('bk-s').textContent = await copy(`To: ${SITE.demoEmail}\n\n${wordsOf()}`) ? 'Copied.' : 'Copying is blocked in this browser. Select the text above instead.'; };

/* ---------- arriving: links to a section open it first, then land on it ---------- */
function arrive() { const h = location.hash.slice(1); if (!h || /^v=/.test(h)) return; const t = document.getElementById(h); if (!t) return; if (h == 'enquiry' || h == 'mail') view('get'); for (let d = t; d; d = d.parentElement?.closest('details')) if (d.tagName == 'DETAILS') d.open = true; (h == 'mail' ? $('demo') : t).scrollIntoView({ behavior: 'instant' }); }
function all_() { $('mk-n').value = brand.name; rebrand(); draw(); show(); mail(); if (touched || linked || brand.name) keep(); }
addEventListener('hashchange', () => { if (/^#v=/.test(location.hash)) { load('link'); all_(); $('demo').scrollIntoView(); } else arrive(); });
addEventListener('pageshow', e => { if (e.persisted) { load('back'); all_(); } });
{ const n = document.querySelector('.nav'), o = () => n.classList.toggle('off', scrollY > 8); addEventListener('scroll', o, { passive: true }); o(); }
load(); real.dataset.f = ST + 'home-sheet-black.webp'; all_(); if (bad) $('fed').textContent = 'That link was old or incomplete, so here is a standard design.';
document.readyState == 'complete' ? arrive() : addEventListener('load', arrive); setTimeout(() => document.documentElement.classList.add('s'), 600);
/* have the first likely tap ready */
addEventListener('load', () => setTimeout(() => { if (navigator.connection?.saveData || S().clad == 'cedar') return; const x = F.files({ ...S(), clad: 'cedar' }, ST), i = new Image(); i.sizes = real.sizes; if (x.small != x.big) i.srcset = `${x.small} 720w, ${x.big} 1200w`; i.src = x.big; }, 900));
window.RSH = { get E() { return E; }, get S() { return S(); }, get dead() { return dead; }, start };
