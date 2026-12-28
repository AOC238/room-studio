/* The sales page: the working viewer at the top, the name and colour tool, the example enquiry, the clips and the demo form. */
import * as C from './core.js';
import { SITE } from './config.js';
import { enquiryHTML, pictures, mailCSS } from './enquiry.js';
import { brand, paint, readLogo, setLogo, copy, DEFCOL } from './brand.js';
const $ = i => document.getElementById(i), all = s => [...document.querySelectorAll(s)], P = C.PRICES, IMG = 'assets/img/', quiet = matchMedia('(prefers-reduced-motion:reduce)').matches;
document.head.append(Object.assign(document.createElement('style'), { textContent: mailCSS }));
const designs = { home: C.base('home'), room: C.base('room') }; let kind = 'home', E = null, starting = null, touched = false; const S = () => designs[kind];
setLogo('');

/* ---------- the viewer. It shows a finished picture first and starts the 3D when the page has settled ---------- */
const can = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } })(), gl = $('gl'), stage = $('stage');
function start() {
 if (starting || !can) return starting || Promise.resolve(null);
 return starting = import('./engine.js').then(async m => { if (!m.can3D) return null; const e = m.makeEngine(gl, {}); e.set(S()); fit(e); new ResizeObserver(() => fit(e)).observe(stage); await e.waitReady(); e.cam.zoom = zoomFor(); e.touch(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); E = e; gl.classList.add('on'); $('turnhint').classList.add('on'); setTimeout(() => $('turnhint').classList.remove('on'), 5000); new IntersectionObserver(q => { e.paused = !q[0].isIntersecting; e.touch(); }).observe(stage); later(); return e; }).catch(x => { console.error(x); return null; });
}
const fit = e => e.size(stage.clientWidth, stage.clientHeight), idle = window.requestIdleCallback || (f => setTimeout(f, 600)); addEventListener('load', () => setTimeout(() => idle(start, { timeout: 2500 }), quiet ? 200 : 1500)); stage.addEventListener('pointerdown', start, { once: true });
const zoomFor = () => stage.clientWidth / stage.clientHeight > 2 ? .93 : 1.06;
let p0 = null; gl.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; gl.setPointerCapture(e.pointerId); $('turnhint').classList.remove('on'); }); gl.addEventListener('pointermove', e => { if (!p0 || !E) return; E.cam.y += (e.clientX - p0[0]) * .007; if (e.pointerType == 'mouse') E.cam.h = C.clamp(E.cam.h + (e.clientY - p0[1]) * .012, 1.4, 6.5); p0 = [e.clientX, e.clientY]; E.touch(); }); for (const t of ['pointerup', 'pointercancel']) gl.addEventListener(t, () => p0 = null);
gl.addEventListener('keydown', e => { const d = { ArrowLeft: -.12, ArrowRight: .12 }[e.key]; if (d && E) { e.preventDefault(); E.cam.y += d; E.touch(); } });

/* ---------- the first choices ---------- */
const chip = (k, v) => { const s = S(), d = C.price({ ...s, [k]: v }, P).total - C.price({ ...s, [k]: C.base(kind)[k] }, P).total; return `<button data-k="${k}" data-v="${v}" id="h-${k}-${v}" aria-pressed="${s[k] == v}"><i style="background-image:url(${IMG}${k[0]}-${v}.webp)"></i><span>${C.OPTS[k][v][0]}</span><em>${d > 0 ? '+' + C.euro(d) : 'Included'}</em></button>`; };
function draw() { const f = document.activeElement?.id, s = S(); $('roofs').innerHTML = C.TYPES[kind].roofs.map(r => chip('roof', r)).join(''); $('clads').innerHTML = ['black', 'cedar', 'larch', 'render'].map(r => chip('clad', r)).join(''); $('hsum').textContent = C.euro(C.price(s, P).total); $('dw').textContent = C.m1(s.w) + ' m'; for (const b of all('[data-hb]')) b.setAttribute('aria-pressed', b.dataset.hb == kind); if (f && $(f)) $(f).focus({ preventScroll: true }); links(); }
async function change(fn) { touched = true; fn(); draw(); if (!E) { stage.classList.add('wait'); await start(); } if (E) { E.set(S()); later(); } else mail(null); }
all('[data-hb]').forEach(b => b.onclick = () => change(() => { kind = b.dataset.hb; if (E) E.cam.y = -.5; }));
$('demo').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; change(() => { designs[kind] = { ...S(), [b.dataset.k]: b.dataset.v }; }); if (b.dataset.k == 'roof' && E && kind == 'room' && E.cam.h < 6) { E.cam.h = 6.2; E.touch(); } });

/* ---------- name and colour ---------- */
const dlink = (s = S()) => 'design/' + C.makeHash({ name: brand.name, col: brand.col, S: s });
function links() { $('full').href = $('mk-o').href = dlink(); for (const a of all('[data-try]')) a.href = dlink(a.dataset.try in designs && touched ? designs[a.dataset.try] : C.base(a.dataset.try)); }
const COLS = ['#2a6f97', '#1f6f54', '#8a3324', '#3d3a5c', '#b85c1e', '#22272b']; $('cols').insertAdjacentHTML('afterbegin', COLS.map(c => `<button type="button" data-c="${c}" style="background:${c}" aria-label="Colour ${c}" aria-pressed="false"></button>`).join(''));
function rebrand() { paint(); links(); const slug = brand.name.toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '').slice(0, 24); $('mk-u').textContent = (slug || 'yourcompany') + '.ie'; for (const b of all('[data-c]')) b.setAttribute('aria-pressed', b.dataset.c == (brand.col || DEFCOL)); $('mk-c').value = brand.col || DEFCOL; clearTimeout(rebrand.t); rebrand.t = setTimeout(() => mail(last), 250); }
$('mk-n').oninput = () => { brand.name = C.cleanName($('mk-n').value); rebrand(); }; $('cols').onclick = e => { const c = e.target.dataset?.c; if (c) { brand.col = c; rebrand(); } }; $('mk-c').oninput = () => { brand.col = C.cleanCol($('mk-c').value); rebrand(); };
$('mk-l').onchange = async e => { try { setLogo(await readLogo(e.target.files[0])); rebrand(); $('mk-m').textContent = 'Logo added on this device.'; } catch (x) { $('mk-m').textContent = 'That picture could not be used. Try a PNG or JPEG under 6 MB.'; } };
$('mk-z').onclick = () => { brand.name = brand.col = ''; setLogo(''); $('mk').reset(); rebrand(); $('mk-m').textContent = 'Cleared.'; };
$('mk-k').onclick = async () => { $('mk-m').textContent = await copy(new URL(dlink(), location.href.split('#')[0].split('?')[0]).href) ? 'Demo link copied.' : 'Copying is blocked in this browser. Press Open it and copy the address from there.'; };

/* ---------- pictures that follow the design ---------- */
let last = { out: IMG + 's-front.webp', cut: IMG + 's-design.webp', plan: IMG + 's-plan.webp' }, seen = false, due; function mail(pic) { if (!touched && !brand.name && !brand.col && !brand.logo) return; $('mail').innerHTML = enquiryHTML({ S: S(), brand, P: C.price(S(), P), pic: pic || last }); }
function later() { if (!touched) return; clearTimeout(due); due = setTimeout(refresh, seen ? 350 : 900); }
function refresh() { if (!E) return; last = pictures(E, S(), 1000); mail(last); $('mk-i').src = last.out; $('mk-i').alt = 'Your design on a website with your name'; }
new IntersectionObserver(q => { seen = q.some(e => e.isIntersecting); }, { rootMargin: '400px' }).observe($('enquiry')); $('toenq').onclick = () => { if (touched) { clearTimeout(due); refresh(); } };

/* ---------- silent clips: only fetched when they are close, only playing when they are seen ---------- */
for (const v of all('video[data-src]')) { const btn = v.parentElement.querySelector('.pl'), play = () => { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }, sync = () => { btn.textContent = v.paused ? 'Play' : 'Pause'; btn.setAttribute('aria-label', (v.paused ? 'Play: ' : 'Pause: ') + v.getAttribute('aria-label')); }; let stopped = quiet || navigator.connection?.saveData; btn.hidden = false; btn.onclick = () => { stopped = !v.paused; v.paused ? play() : v.pause(); }; v.onplay = v.onpause = sync; sync(); new IntersectionObserver(q => { q[0].isIntersecting ? !stopped && play() : v.pause(); }, { threshold: .35 }).observe(v); }

/* ---------- the demo form ---------- */
const f = $('bk'), D = $('bk-d'); for (const a of all('a[href="#book"][data-pk]')) a.addEventListener('click', () => { if (a.dataset.pk) f.pack.value = a.dataset.pk; });
{ const b = new URLSearchParams(location.search).get('b'); f.kind.value = { homes: 'Modular home designer', rooms: 'Garden room designer' }[b] || ''; }
if (SITE.demoEndpoint) { $('bk-b').textContent = 'Book a free demo'; $('bk-n').textContent = `Your details go to ${SITE.name} so we can arrange the demo. Nothing else.`; }
const val = n => f[n].value.trim(), words = () => `Hello,\n\nI would like to book a free demo of the building designer.\n\nName: ${val('name')}\nCompany: ${val('company')}\nEmail: ${val('email')}\nPhone: ${val('phone') || 'Not given'}\nInterested in: ${f.pack.value}\nDesigner tried: ${f.kind.value || C.TYPES[kind].n}\n\nThank you.`, href = () => `mailto:${SITE.demoEmail}?subject=${encodeURIComponent('Free demo: ' + val('company'))}&body=${encodeURIComponent(words())}`;
const panel = (t, x, m) => { $('bk-t').textContent = t; $('bk-x').textContent = x; $('bk-m').textContent = m ? words() : ''; for (const i of ['bk-a', 'bk-c', 'bk-r']) $(i).hidden = !m; $('bk-a').href = href(); $('bk-s').textContent = ''; f.hidden = true; D.hidden = false; D.focus({ preventScroll: true }); D.scrollIntoView({ block: 'nearest' }); };
const draft = lead => { panel('Your email draft is ready to send', `${lead}Your email app should open with the message below. It is not sent until you press send there. If nothing opened, copy the text and send it to ${SITE.demoEmail}.`, true); location.href = href(); };
let busy = false; f.onsubmit = async e => { e.preventDefault(); if (busy) return; const miss = []; for (const [n, t] of [['name', 'your name'], ['company', 'your company'], ['email', 'an email address we can reply to']]) { const ok = val(n) && (n != 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val(n))); f[n].setAttribute('aria-invalid', !ok); if (!ok) miss.push([n, t]); } if (miss.length) { $('bk-e').textContent = 'Please add ' + miss.map(m => m[1]).join(' and ').replace(/ and (?=.* and )/g, ', ') + '.'; f[miss[0][0]].focus(); return; } $('bk-e').textContent = '';
 if (!SITE.demoEndpoint) { draft(''); return; } if (val('hp-x')) { panel('Thank you', 'We’ll be in touch to arrange your demo.', false); return; }
 busy = true; const b = $('bk-b'), t = b.textContent; b.disabled = true; b.textContent = 'Sending…'; try { const c = new AbortController(), k = setTimeout(() => c.abort(), 20000), r = await fetch(SITE.demoEndpoint, { method: 'POST', body: JSON.stringify({ name: val('name'), company: val('company'), email: val('email'), phone: val('phone'), pack: f.pack.value, kind: f.kind.value }), signal: c.signal }); clearTimeout(k); const j = await r.json(); if (!r.ok || j.ok !== true) throw new Error('refused'); panel('Your request has been sent', 'We’ll reply by email to arrange your demo.', false); } catch (x) { draft('We could not send it from here. '); } finally { busy = false; b.disabled = false; b.textContent = t; } };
for (const n of ['name', 'company', 'email']) f[n].oninput = () => f[n].removeAttribute('aria-invalid'); $('bk-r').onclick = () => { D.hidden = true; f.hidden = false; f.name.focus(); }; $('bk-c').onclick = async () => { $('bk-s').textContent = await copy(`To: ${SITE.demoEmail}\n\n${words()}`) ? 'Copied.' : 'Copying is blocked in this browser. Select the text above instead.'; };

/* land exactly on the section that was asked for, then scroll smoothly from there on */
const land = () => { const t = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView({ behavior: 'instant' }); setTimeout(() => document.documentElement.classList.add('s'), 300); }; document.readyState == 'complete' ? land() : addEventListener('load', land);
draw(); window.RSH = { get E() { return E; }, get S() { return S(); }, start, dlink };
