/* The example enquiry email: the visitor's own design, set out the way a builder would receive it. Nothing is ever sent. */
import * as C from './core.js';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export { esc };
export const FAKE = { name: 'Aoife Sample', phone: '000 000 0000', email: 'aoife@example.com', area: 'Westport, Co. Mayo' };
export function priceRows(P) { return `<tr class="base"><td>${esc(P.included[0])}<small>Includes ${esc(P.included.slice(1).map(s => s.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase())).join(', '))}</small></td><td>${C.euro(P.base)}</td></tr>` + P.lines.map(l => `<tr><td>${esc(l.n)}${l.qty > 1 ? `<small>${l.qty} at ${C.euro(l.each)}</small>` : ''}</td><td>+${C.euro(l.total)}</td></tr>`).join('') + `<tr class="tot"><td>Illustrative total</td><td>${C.euro(P.total)}</td></tr>`; }
export function pictures(E, S, w = 1200) {
 const T = C.TYPES[S.b], h = Math.round(w * .6), room = C.layout(S).rooms.find(r => r.id == 'living' || r.id == 'main' || r.id == 'hot').id, out = o => ({ cam: { y: o, h: C.eyeFor(S), zoom: 1.08 } });
 const j = c => c.toDataURL('image/jpeg', .86); const L = C.layout(S), ph = Math.round(w * Math.min(.95, Math.max(.5, (S.d + 3) / (S.w + 2.2))));
 return { out: j(E.snap('out', w, h, out(-.5))), cut: j(E.snap('cut', w, h, { cam: { cy: .0, a: 60, zoom: 1.16 } })), inside: j(E.snap('in', w, h, { look: { r: room } })), plan: j(E.snap('plan', w, ph, { font: '"Instrument Sans",system-ui,sans-serif' })), room: L.rooms.find(r => r.id == room).n, name: T.n };
}
const who = b => b.name ? esc(b.name) : '', head = S => `${C.TYPES[S.b].n}, ${C.m1(S.w)} × ${C.m1(S.d)} m`, img = (s, a) => s ? `<img src="${s}" alt="${esc(a)}">` : '';
const fig = (s, a, cap) => s ? `<figure>${img(s, a)}${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>` : '', SAMPLE = 'Sample picture of this building. The finishes chosen are listed below.';
const from = b => `<div class="who"><span class="av">${esc((b.name || 'Website')[0].toUpperCase())}</span><div><b>${who(b) ? who(b) + ' website' : 'Your website'}</b><span>to ${who(b) || 'your inbox'}</span></div></div>`, FLAG = '<p class="flag">Example enquiry. Nothing has been sent.</p>';
/* the whole email */
export function enquiryHTML({ S, brand, P, pic, cost }) {
 const T = C.TYPES[S.b], n = T.n.toLowerCase(), f = C.facts(S).filter(x => x[0] != 'Building');
 return `<article class="mail">${FLAG}
<header>${from(brand)}<h3>New enquiry: ${esc(n)}, ${C.m1(S.w)} × ${C.m1(S.d)} m</h3></header>
<p class="lead"><b>${FAKE.name}</b> designed a ${esc(n)} on your website and would like to talk about it.</p>
<dl class="cust"><div><dt>Phone</dt><dd>${FAKE.phone}</dd></div><div><dt>Email</dt><dd>${FAKE.email}</dd></div><div><dt>Area</dt><dd>${FAKE.area}</dd></div></dl>
${fig(pic.out, pic.sample ? 'Sample picture of a ' + n : `The ${n} from the front, as designed`, pic.sample ? SAMPLE : '')}<div class="pair">${fig(pic.cut, 'The same design with the roof lifted off', 'Roof lifted off')}${fig(pic.plan, `Floor plan, ${C.m1(S.w)} by ${C.m1(S.d)} metres`, 'Floor plan, outside sizes')}</div>
${pic.inside ? `<details class="more"><summary>See inside</summary>${img(pic.inside, 'Inside: ' + pic.room)}</details>` : ''}
<h4>What they chose</h4><dl class="facts">${f.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
<details class="more"${cost ? ' open' : ''}><summary>Example build cost and upgrades</summary><p class="ex">Illustrative build cost. Example prices only. Your own prices would go here, or you can leave prices out.</p><table>${priceRows(P)}</table></details>
<p class="ft">The customer shown is made up. This design has not been checked for structure or planning permission.</p></article>`;
}
/* the same email at a glance, for the preview on the sales page */
export function briefHTML({ S, brand, pic }) {
 const n = C.TYPES[S.b].n.toLowerCase();
 return `<article class="brief">${FLAG}${from(brand)}<h3>${esc(head(S))}</h3><p class="bl">${FAKE.area}</p>
<ul><li>${C.CLAD[S.clad][0]} cladding</li><li>${C.ROOF[S.roof][0]}${S.roof == 'sheet' || S.roof == 'seam' || S.roof == 'membrane' || S.roof == 'slate' || S.roof == 'sedum' ? ' roof' : ', roof'}</li></ul>
<div class="bp">${fig(pic.out, pic.sample ? 'Sample picture of a ' + n : `The ${n}, as designed`, pic.sample ? 'Sample picture' : 'Outside')}${fig(pic.plan, `Floor plan, ${C.m1(S.w)} by ${C.m1(S.d)} metres`, 'Floor plan')}</div>
<dl class="bc"><div><dt>Customer</dt><dd>${FAKE.name}</dd></div><div><dt>Phone</dt><dd>${FAKE.phone}</dd></div><div><dt>Email</dt><dd>${FAKE.email}</dd></div></dl></article>`;
}
export const mailCSS = `.mail{background:#fff;color:#171c1e;border:1px solid #e3dfd7;border-radius:10px;padding:clamp(16px,4vw,36px);max-width:760px;margin:auto;font-size:16px;line-height:1.5}.mail *{box-sizing:border-box}.mail p,.mail h3,.mail h4,.mail dl,.mail dd,.mail figure{margin:0}.mail .flag{background:#fff3cc;padding:8px 12px;border-radius:4px;font-weight:600;font-size:15px;margin-bottom:20px}.mail .who{display:flex;gap:12px;align-items:center;font-size:15px}.mail .who div{display:grid}.mail .who span:not(.av){color:#565e60}.mail .av{width:42px;height:42px;border-radius:50%;background:var(--b,#2a6f97);color:var(--on,#fff);display:grid;place-content:center;font-weight:700}.mail h3{font-size:clamp(21px,3.4vw,27px);line-height:1.2;margin:18px 0 14px;letter-spacing:-.02em;font-weight:600}.mail .cust{display:flex;flex-wrap:wrap;gap:6px 30px;margin:14px 0 20px}.mail .cust div{display:flex;gap:8px}.mail dt{color:#565e60}.mail .cust dd{font-weight:600}.mail img{display:block;width:100%;height:auto;border-radius:3px}.mail .pair{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px;align-items:start}.mail figcaption{font-size:14px;color:#565e60;margin-top:6px}.mail h4{font-size:19px;font-weight:600;letter-spacing:-.012em;margin:28px 0 8px}.mail .facts div{display:grid;grid-template-columns:140px 1fr;gap:14px;padding:8px 0;border-top:1px solid #e9e5dd}.mail table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.mail td{padding:9px 0;border-top:1px solid #e9e5dd;vertical-align:top}.mail td+td{text-align:right;white-space:nowrap;padding-left:16px}.mail td small{display:block;color:#565e60;font-size:14px}.mail .tot td{font-weight:700;font-size:19px;border-top:2px solid #171c1e}.mail .ex,.mail .ft{color:#565e60;font-size:15px}.mail .ex{margin-bottom:10px}.mail .ft{margin-top:20px}.mail .more{margin-top:20px;border-top:1px solid #e9e5dd}.mail .more summary{cursor:pointer;font-weight:650;font-size:18px;padding:12px 0;min-height:48px;list-style:none;display:flex;justify-content:space-between;align-items:center}.mail .more summary::-webkit-details-marker{display:none}.mail .more summary::after{content:"+";font-size:24px;font-weight:400}.mail .more[open] summary::after{content:"–"}@media(max-width:560px){.mail .pair{grid-template-columns:1fr}.mail .facts div{grid-template-columns:104px 1fr;gap:10px}.mail{font-size:15px}}`;
