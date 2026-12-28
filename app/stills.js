/* Finished pictures of each building in every standard roof and wall finish. They show at once, and they are what a visitor sees
   if 3D is slow, missing or stops. A picture only counts as exact when nothing it shows differs from the design. */
import * as C from './core.js';
import { drawPlan } from './plan.js';
const J = JSON.stringify, BIG = new Set(['home', 'room']);
const same = (S, B, keys) => keys.every(k => J(S[k]) == J(B[k]));
export function match(S) { const B = C.base(S.b), size = same(S, B, ['w', 'd', 'ops']); return { out: size && same(S, B, ['frame', 'dcol', 'deck', 'solar', 'wall', 'floor', 'kit', 'items']), cut: size && same(S, B, ['frame', 'dcol', 'deck', 'wall', 'floor', 'kit', 'items']), inside: size && same(S, B, ['frame', 'dcol', 'wall', 'floor', 'kit', 'items']) }; }
/* where the pictures are, seen from this page */
export const files = (S, dir) => { const p = `${dir}${S.b}-`, o = `${p}${S.roof}-${S.clad}`; return { big: o + '.webp', small: o + (BIG.has(S.b) ? '-s' : '') + '.webp', cut: `${p}cut-${S.clad}.webp`, inside: `${p}in.webp`, plan: `${p}plan.webp` }; };
export const words = S => `${C.TYPES[S.b].n}, ${C.CLAD[S.clad][0].toLowerCase()}, ${C.ROOF[S.roof][0].toLowerCase()} roof`;
/* the camera used for those pictures, so the live 3D takes over without a jump */
export const cam = S => ({ y: -.5, h: C.eyeFor(S), zoom: 1.04 });
/* pictures for the example enquiry without 3D. Anything that would not match is left out, apart from one outside picture that says what it is */
export function pictures(S, dir, small) { const f = files(S, dir), m = match(S), L = C.layout(S), r = L.rooms.find(q => q.id == 'living' || q.id == 'main' || q.id == 'hot'); return { out: small ? f.small : f.big, sample: !m.out, cut: m.cut ? f.cut : '', inside: m.inside ? f.inside : '', plan: m.cut ? f.plan : drawPlan(S, 1100), room: r.n, name: C.TYPES[S.b].n }; }
