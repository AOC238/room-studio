/* Virtual Showroom core: the buildings, the parts, the placement rules, the example prices and the link format.
   Nothing here touches the page, so the same file is used by the tests. Sizes are in metres. x runs left to right, z from back to front. */
export const TH = .175, CE = 2.4, FL = .3, GAP = .12;
const m1 = n => (+n).toFixed(1), r2 = n => Math.round(n * 100) / 100, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- finishes. Keep the order: links store the position in each list, so only add to the end ---------- */
export const ROOF = { sheet: ['Steel sheet', '#3a3e42'], slate: ['Natural slate', '#4a4f57'], seam: ['Standing seam metal', '#44494e'], tile: ['Clay tiles', '#8d4a34'], membrane: ['Rubber membrane', '#2f3234'], sedum: ['Living sedum', '#66703f'], shingle: ['Shingles', '#4b4a48'] };
export const CLAD = { black: ['Black timber', '#26272a'], cedar: ['Red cedar', '#8c5433'], larch: ['Natural larch', '#b48c5f'], weathered: ['Silvered timber', '#8d8781'], render: ['White render', '#e9e7e0'] };
export const FRAME = { black: ['Black', '#1d1e20'], slate: ['Slate grey', '#3b444c'], white: ['White', '#e4e4df'], green: ['Dark green', '#2b3d34'], oak: ['Oak finish', '#94683c'] };
export const FRONT = { yellow: ['Bright yellow', '#f2b705'], black: ['Black', '#1d1e20'], white: ['White', '#e4e4df'], green: ['Dark green', '#2b4a3a'], blue: ['Deep blue', '#23507a'], red: ['Red', '#a3271f'] };
export const DECK = { char: ['Charcoal boards', '#46494c'], grey: ['Grey boards', '#84868a'], larch: ['Larch boards', '#b08a60'] };
export const WALL = { white: ['Soft white', '#ece9e1'], cream: ['Warm cream', '#e3d4b6'], sage: ['Pale sage', '#b9c2ae'], blue: ['Dusty blue', '#a1b0bb'], timber: ['Timber lined', '#cda878'] };
export const FLOOR = { oak: ['Oak boards', '#b18a5e'], walnut: ['Walnut boards', '#6d4c35'], herring: ['Oak herringbone', '#b48d61'], concrete: ['Polished concrete', '#9a9893'], tile: ['Stone tiles', '#c4beb3'], carpet: ['Wool carpet', '#a9a297'] };
export const KIT = { white: ['White', '#ecebe5'], sage: ['Sage', '#8f9e88'], navy: ['Navy', '#2c3b4d'], black: ['Black', '#2a2b2d'], oak: ['Oak', '#c79a6b'] };
export const SOLAR = { no: ['No panels'], yes: ['Solar panels'] };
export const OPTS = { roof: ROOF, clad: CLAD, frame: FRAME, dcol: FRONT, deck: DECK, wall: WALL, floor: FLOOR, kit: KIT, solar: SOLAR };
export const OPTNAME = { roof: 'Roof', clad: 'Cladding', frame: 'Frames and trim', dcol: 'Front door', deck: 'Step and deck boards', wall: 'Inside walls', floor: 'Floor', kit: 'Kitchen', solar: 'Solar' };

/* ---------- windows and doors: width, bottom and top. d = a door ---------- */
export const OPEN = {
 win: { n: 'Standard window', w: 1.2, y0: .9, y1: 2.1 }, wins: { n: 'Small window', w: .6, y0: 1.2, y1: 2.1 }, winw: { n: 'Wide window', w: 1.8, y0: .9, y1: 2.1 },
 wint: { n: 'Tall window', w: .6, y0: .06, y1: 2.1 }, winp: { n: 'Picture window', w: 2, y0: .45, y1: 2.1 }, winh: { n: 'High window', w: 1.2, y0: 1.5, y1: 2.1 },
 front: { n: 'Front door', w: .95, y0: 0, y1: 2.1, d: 1 }, glazed: { n: 'Glazed door', w: .95, y0: 0, y1: 2.1, d: 1 }, french: { n: 'French doors', w: 1.6, y0: 0, y1: 2.1, d: 1 },
 slide: { n: 'Sliding doors', w: 2.4, y0: 0, y1: 2.1, d: 1 }, slidew: { n: 'Wide sliding doors', w: 3.3, y0: 0, y1: 2.1, d: 1 }, garage: { n: 'Garage door', w: 2.6, y0: 0, y1: 2.15, d: 1 } };
export const STEPS = { none: { n: 'No step', o: 0, x: 0 }, one: { n: 'One step', o: .42, x: .12 }, two: { n: 'Two wide steps', o: .78, x: .3 }, deck: { n: 'Deck', o: 2.3, x: .5 }, ramp: { n: 'Ramp', o: 4.1, x: .1 } };

/* ---------- things for inside and outside: width, depth, height. back = stands against a wall ---------- */
export const ITEM = {
 bed2: { n: 'Double bed', w: 2.3, d: 2.05, h: 1, back: 1 }, bed1: { n: 'Single bed', w: .95, d: 1.98, h: .85, back: 1 }, ward: { n: 'Fitted wardrobe', w: 1.5, d: .6, h: 2.15, back: 1 },
 sofa: { n: 'Sofa', w: 1.8, d: .95, h: .8, back: 1 }, arm: { n: 'Armchair', w: .84, d: 1, h: 1 }, lounge: { n: 'Lounge chair', w: 1.02, d: 1.2, h: 1.1 },
 coffee: { n: 'Coffee table', w: 1.2, d: .6, h: .4 }, round: { n: 'Round coffee table', w: 1.1, d: 1.1, h: .45 }, dine: { n: 'Table and four chairs', w: 1.75, d: 1.65, h: .9 }, cafe: { n: 'Small round table', w: 1.5, d: .8, h: .8 },
 desk: { n: 'Desk and chair', w: 1.4, d: 1.3, h: 1.2, back: 1, hw: .75 }, tv: { n: 'TV and stand', w: 1.5, d: .42, h: 1.2, back: 1, hw: .5 }, side: { n: 'Sideboard', w: 2.44, d: .54, h: .7, back: 1 },
 shelf: { n: 'Shelf unit', w: 1.08, d: .38, h: 1.56, back: 1 }, rack: { n: 'Steel shelving', w: 2.35, d: .72, h: 2.3, back: 1 }, plant: { n: 'Tall plant', w: .6, d: .64, h: 1.35, soft: 1 }, plant2: { n: 'Leafy plant', w: .7, d: .66, h: .84, soft: 1 },
 rug: { n: 'Rug', w: 2.1, d: 1.5, h: .01, flat: 1 }, bench: { n: 'Workbench', w: 1.8, d: .7, h: 1.6, back: 1, hw: .9 }, sbench: { n: 'Two-level sauna bench', w: 1.7, d: 1.15, h: .9, back: 1 }, stove: { n: 'Sauna heater', w: .5, d: .45, h: .95, back: 1 },
 ottoman: { n: 'Footstool', w: .9, d: .64, h: .45 }, stool: { n: 'Bar stool', w: .47, d: .48, h: 1 },
 patio: { n: 'Outdoor table and chairs', w: .8, d: 1.95, h: .86, out: 1 }, planter: { n: 'Timber planter', w: 1.26, d: .5, h: .9, out: 1 }, pot: { n: 'Potted plant', w: .7, d: .66, h: .84, out: 1 }, seat: { n: 'Garden bench', w: 1.6, d: .6, h: .85, out: 1 } };

/* ---------- example prices, in whole euro. A visitor can edit these on their own device. A link can never set one ---------- */
export const PRICES = {
 'base:home': 60000, 'base:corner': 68000, 'base:room': 24000, 'base:sauna': 14500, 'base:garage': 19500, 'base:pod': 16500, 'size': 1200,
 'roof:sheet': 0, 'roof:slate': 1200, 'roof:seam': 800, 'roof:tile': 950, 'roof:membrane': 0, 'roof:sedum': 1500, 'roof:shingle': 0,
 'clad:black': 0, 'clad:cedar': 1600, 'clad:larch': 900, 'clad:weathered': 1100, 'clad:render': 700,
 'frame:black': 0, 'frame:slate': 0, 'frame:white': 0, 'frame:green': 250, 'frame:oak': 450, 'wall:timber': 850, 'floor:oak': 0, 'floor:walnut': 480, 'floor:herring': 690, 'floor:concrete': 350, 'floor:tile': 420, 'floor:carpet': 0, 'kit:oak': 650, 'solar:yes': 3200,
 'open:win': 450, 'open:wins': 320, 'open:winw': 780, 'open:wint': 620, 'open:winp': 1250, 'open:winh': 380, 'open:front': 950, 'open:glazed': 820, 'open:french': 1400, 'open:slide': 2200, 'open:slidew': 3100, 'open:garage': 1800,
 'step:none': 0, 'step:one': 180, 'step:two': 340, 'step:deck': 1100, 'step:ramp': 690,
 'item:ward': 540, 'item:bench': 380, 'item:rack': 260, 'item:sbench': 900, 'item:stove': 750, 'item:planter': 140 };

/* ---------- the buildings ---------- */
export const TYPES = {
 home: { n: 'Two bedroom home', s: 'Pitched roof, two bedrooms', k: 'home', w: [11, 12.8], d: [4.6, 5.4], form: 'gx', roofs: ['sheet', 'seam', 'slate', 'tile'], ridge: 32 },
 corner: { n: 'Corner home', s: 'L-shaped, flat roof', k: 'home', w: [9, 11], d: [5.9, 7], form: 'flat', roofs: ['membrane', 'sedum'] },
 room: { n: 'Garden room', s: 'Covered front, one open room', k: 'room', w: [5.2, 7.6], d: [3.6, 4.8], form: 'flat', roofs: ['membrane', 'sedum'], canopy: 1.05 },
 sauna: { n: 'Sauna cabin', s: 'Hot room and changing room', k: 'room', w: [4.2, 5.4], d: [2.5, 3.2], form: 'mono', roofs: ['sheet', 'seam', 'sedum'], ridge: 11 },
 garage: { n: 'Garage and workshop', s: 'Gable front, wide door', k: 'room', w: [5.4, 6.6], d: [6.4, 8], form: 'gz', roofs: ['sheet', 'seam', 'slate', 'tile'], ridge: 28 },
 pod: { n: 'Arched cabin', s: 'Curved roof, for guests', k: 'room', w: [3.4, 4], d: [5.2, 6.8], form: 'arch', roofs: ['shingle', 'seam', 'slate'] } };
const BASE = {
 home: { roof: 'sheet', clad: 'black', frame: 'black', dcol: 'yellow', deck: 'char', wall: 'white', floor: 'oak', kit: 'sage' },
 corner: { roof: 'membrane', clad: 'black', frame: 'black', dcol: 'yellow', deck: 'char', wall: 'white', floor: 'oak', kit: 'white' },
 room: { roof: 'membrane', clad: 'cedar', frame: 'slate', dcol: 'black', deck: 'char', wall: 'white', floor: 'oak', kit: 'white' },
 sauna: { roof: 'sheet', clad: 'larch', frame: 'black', dcol: 'black', deck: 'larch', wall: 'timber', floor: 'tile', kit: 'white' },
 garage: { roof: 'sheet', clad: 'black', frame: 'slate', dcol: 'green', deck: 'grey', wall: 'white', floor: 'concrete', kit: 'white' },
 pod: { roof: 'shingle', clad: 'larch', frame: 'green', dcol: 'green', deck: 'larch', wall: 'timber', floor: 'oak', kit: 'white' } };

const dr = (p, w, h, s) => ({ p, q: p + w, y0: 0, y1: 2.05, k: 'in', h, s });
const wl = (id, n, ax, a, b, o, dir, re) => ({ id, n, ax, a, b, o, dir, re });
/* walls, inner walls, rooms and fixed units for a building at a size. The four numbers after each room rectangle say which edges are real walls */
export function layout(S) {
 const t = TH, g = .05, PI = Math.PI, W = S.w, D = S.d, T = TYPES[S.b], L = { W, D, T, walls: [], parts: [], rooms: [], fix: [], box: [[0, W, 0, D]], out: [[0, 0], [W, 0], [W, D], [0, D]] };
 const four = () => L.walls.push(wl(0, 'Front', 'x', 0, W, D, -1), wl(1, 'Back', 'x', 0, W, 0, 1), wl(2, 'Left', 'z', 0, D, 0, 1), wl(3, 'Right', 'z', 0, D, W, -1));
 if (S.b == 'home') {
  four(); const X = x => x * W / 11, a0 = X(2.85), a = X(6.8), b = X(8.35), dv = D * .5; Object.assign(L, { a0, a, b, dv });
  L.parts.push(['z', t, D - t, a0, [dr(D - t - 1.02, .8, 'q', -1)]], ['z', t, D - t, a, [dr(dv + .2, .8, 'p', -1)]], ['z', t, D - t, b, [dr(dv + .2, .8, 'p', 1)]], ['x', a, b, dv, [dr((a + b) / 2 - .39, .78, 'p', -1)]]);
  L.rooms.push({ id: 'living', n: 'Living room and kitchen', s: 'Living room', q: [[a0 + g, a - g, t, D - t, 1, 1, 1, 1]], l: [(a0 + a) / 2 + .2, D * .60], c: [a0 + .32, D - t - .3, a - .8, .5] },
   { id: 'bed', n: 'Main bedroom', s: 'Main bedroom', q: [[b + g, W - t, t, D - t, 1, 1, 1, 1]], l: [(b + W - t) / 2, D - t - .6], c: [W - t - .28, D - t - .3, b + .7, .6] },
   { id: 'bed2', n: 'Second bedroom', s: 'Second bedroom', q: [[t, a0 - g, t, D - t, 1, 1, 1, 1]], l: [(t + a0) / 2, D - t - .6], c: [a0 - .35, D - t - .3, .8, .5] },
   { id: 'bath', n: 'Shower room', s: 'Shower room', q: [[a + g, b - g, t, dv - g, 1, 1, 1, 1]], l: [(a + b) / 2 - .1, dv - .45], c: [a + .28, dv - .28, b - .3, .5] },
   { id: 'hall', n: 'Hall', s: 'Hall', q: [[a + g, b - g, dv + g, D - t, 1, 1, 1, 1]], l: [(a + b) / 2, (dv + D - t) / 2 + .15], c: [b - .3, D - t - .3, a + .3, dv] });
  const kl = X(2.85); L.fix.push(['kit', a0 + .06, t, 0, kl, 1.0, 2.0], ['loo', a + .42, t, 0], ['shower', b - g - .8, t, 0, .8, .9], ['basin', b - g, dv - .62, -PI / 2]);
  L.foot = [[a0, a0 + .06 + kl - .6, t, t + .64, 1.05, 'The kitchen'], [a0 + kl - .55, a0 + .07 + kl, t, t + .64, 2.12, 'The fridge'], [a + .2, a + .66, t, t + .72, .8, 'The toilet'], [b - g - .8, b, t, t + .9, 2.1, 'The shower'], [b - g - .46, b, dv - .92, dv - .3, 1.9, 'The basin']];
 } else if (S.b == 'corner') {
  const X = x => x * W / 9, Z = z => z * D / 6, Lw = X(4.65), Dw = Z(4.05), k = X(2.02), s = X(4.25), b = X(5.92), hv = X(3.09), st = Z(.965), bk = Z(2.31), hb = Z(3.39), cx = Lw - t, cz = Dw - t, ds = cx - (cz - hb);
  Object.assign(L, { Lw, Dw, box: [[0, Lw, 0, D], [Lw, W, 0, Dw]], out: [[0, 0], [W, 0], [W, Dw], [Lw, Dw], [Lw, D], [0, D]], diag: [ds, hb, cx, cz] });
  L.walls.push(wl(0, 'Front', 'x', 0, Lw, D, -1), wl(1, 'Back', 'x', 0, W, 0, 1), wl(2, 'Left', 'z', 0, D, 0, 1), wl(3, 'Right', 'z', 0, Dw, W, -1), wl(4, 'Bedroom front', 'x', Lw - .05, W, Dw, -1, 1), wl(5, 'Inner corner', 'z', Dw - t, D, Lw, -1, 1));
  L.parts.push(['x', t, k, st, [dr(k - .88, .75, 'q', 1)]], ['z', t, bk, k, []], ['x', k, b, bk, [dr(s - .92, .78, 'q', -1), dr(s + .12, .78, 'p', -1)]], ['z', t, bk, s, []], ['z', t, cz, b, [dr(cz - .9, .8, 'q', 1)]], ['z', bk, hb, hv, [dr(bk + .13, .8, 'p', -1)]], ['x', hv, ds, hb, []]);
  L.rooms.push({ id: 'living', n: 'Living room and kitchen', s: 'Living room', q: [[t, k - g, st + g, bk, 1, 1, 1, 0], [t, hv - g, bk, hb, 1, 1, 0, 0], [t, cx, hb, D - t, 1, 1, 0, 1]], l: [X(2.35), Z(4.6)], c: [t + .3, D - t - .32, X(3.1), Z(2.5)] },
   { id: 'bed', n: 'Bedroom', s: 'Bedroom', q: [[b + g, W - t, t, cz, 1, 1, 1, 1]], l: [(b + W - t) / 2, Z(3.2)], c: [b + .4, cz - .3, W - .75, .75] }, { id: 'study', n: 'Study', s: 'Study', q: [[k + g, s - g, t, bk - g, 1, 1, 1, 1]], l: [(k + s) / 2, Z(1.85)], c: [k + .35, bk - .3, s - .4, .3] },
   { id: 'bath', n: 'Shower room', s: 'Shower room', q: [[s + g, b - g, t, bk - g, 1, 1, 1, 1]], l: [(s + b) / 2 - .1, Z(1.75)], c: [s + .3, bk - .28, b - .3, .5] }, { id: 'hall', n: 'Hall', s: 'Hall', q: [[hv + g, ds, bk + g, hb, 1, 0, 1, 1], [ds, b - g, bk + g, cz, 0, 1, 1, 1]], l: [X(4.75), Z(3.0)], c: [b - .32, cz - .55, hv, bk + .5] }, { id: 'store', n: 'Store', s: 'Store', q: [[t, k - g, t, st - g, 1, 1, 1, 1]], l: [(t + k) / 2, (t + st) / 2], x: 1 });
  const kl = Z(3.42) - st - g; L.fix.push(['kit', t, Z(3.42), PI / 2, kl, Z(3.42) - Z(2.4), .52], ['loo', X(4.72), t, 0], ['shower', b - g - .85, t, 0, .85, .95], ['basin', b - g, Z(1.62), -PI / 2], ['shelves', t + .02, t, 0, k - t - .1]);
  L.foot = [[t, t + .64, st + g, Z(3.42), 1.05, 'The kitchen'], [t, t + .64, st, st + .66, 2.12, 'The fridge'], [X(4.72) - .23, X(4.72) + .23, t, t + .72, .8, 'The toilet'], [b - g - .85, b, t, t + .95, 2.1, 'The shower'], [b - g - .46, b, Z(1.62) - .3, Z(1.62) + .3, 1.9, 'The basin'], [t, k, t, t + .34, 1.8, 'The store shelves']];
 } else if (S.b == 'sauna') {
  four(); const a = W * .4; L.a = a; L.parts.push(['z', t, D - t, a, [dr(D - t - .98, .75, 'q', 1)]]);
  L.rooms.push({ id: 'hot', n: 'Hot room', s: 'Hot room', q: [[a + g, W - t, t, D - t, 1, 1, 1, 1]], l: [(a + W) / 2, D - t - .45], c: [a + .3, D - t - .25, W - .7, .4] }, { id: 'change', n: 'Changing room', s: 'Changing room', q: [[t, a - g, t, D - t, 1, 1, 1, 1]], l: [(t + a) / 2, D * .55], c: [a - .28, D - t - .25, t + .3, .4] }); L.foot = [];
 } else {
  four(); const n = { room: 'Garden room', garage: 'Garage and workshop', pod: 'Cabin' }[S.b];
  L.rooms.push({ id: 'main', n, s: 'Inside', q: [[t, W - t, t, D - t, 1, 1, 1, 1]], l: [W / 2, D * .5], c: S.b == 'pod' ? [W - t - .3, D - t - .3, W * .38, .8] : [t + .32, D - t - .28, W - .9, .6] }); L.foot = [];
 }
 for (const r of L.rooms) r.a = r.q.reduce((s, v) => s + (v[1] - v[0]) * (v[3] - v[2]), 0);
 return L;
}
/* what each building starts with. Openings: [kind, wall, centre along the wall, step]. Things: [kind, x, z, quarter turns] */
function start(b, w, d) {
 const S = { b, w, d }, L = layout(S), X = x => x * w / TYPES[b].w[0], Z = z => z * d / TYPES[b].d[0], i = d - TH;
 if (b == 'home') return [[['win', 0, X(1.55), 'none'], ['slide', 0, X(4.95), 'two'], ['front', 0, (L.a + L.b) / 2, 'one'], ['win', 0, X(9.65), 'none'], ['winh', 1, L.a0 + 1.06, 'none'], ['wins', 1, L.a + .42, 'none'], ['wint', 2, d / 2, 'none'], ['wint', 3, d / 2, 'none']],
  [['bed2', (L.b + w - TH + .05) / 2, TH + 1.03, 0], ['bed1', TH + .5, TH + 1.02, 0], ['ward', L.a0 - .36, 1.15, 3], ['dine', L.a0 + 1.1, Z(2.55), 0], ['sofa', L.a - .53, Z(1.5), 3], ['rug', L.a - 1.5, Z(1.95), 1], ['plant', L.a - .42, i - .36, 0]]];
 if (b == 'corner') return [[['french', 0, X(1.35), 'two'], ['wint', 0, L.Lw - .65, 'none'], ['win', 1, X(3.1), 'none'], ['wins', 1, X(4.72), 'none'], ['winh', 2, Z(2.35), 'none'], ['winw', 2, Z(4.7), 'none'], ['front', 4, L.Lw + .64, 'one'], ['win', 4, X(7.6), 'none'], ['wint', 5, d - .75, 'none']],
  [['bed2', (X(5.92) + w - TH + .05) / 2, TH + 1.03, 0], ['desk', X(3.12), TH + .66, 0], ['dine', X(1.2), Z(4.35), 0], ['sofa', X(3), Z(3.39) + .53, 0], ['plant', L.Lw - TH - .36, d - TH - .38, 0], ['ward', w - TH - .31, Z(3.05), 3]]];
 if (b == 'room') return [[['slide', 0, w * .36, 'two'], ['wint', 0, w - .95, 'none'], ['win', 3, d * .45, 'none']], [['desk', w - TH - .67, d * .42, 3], ['sofa', w * .33, TH + .5, 0], ['rug', w * .33, TH + 1.5, 0], ['plant', w - TH - .38, d - TH - .38, 0], ['shelf', w - TH - .62, TH + .21, 0]]];
 if (b == 'sauna') return [[['glazed', 0, L.a / 2 + .08, 'two'], ['winp', 0, (L.a + w) / 2 - .07, 'none']], [['sbench', w - TH - .87, TH + .59, 0], ['stove', L.a + .32, TH + .25, 0]]];
 if (b == 'garage') return [[['garage', 0, 1.75, 'none'], ['front', 0, w - 1, 'one'], ['winh', 2, d * .5, 'none'], ['win', 3, d * .3, 'none']], [['bench', w - TH - .37, d * .3, 3], ['rack', 1.6, TH + .39, 0]]];
 return [[['french', 0, w / 2, 'deck'], ['wins', 3, d * .62, 'none']], [['bed2', w / 2, TH + 1.04, 0], ['arm', w - TH - .55, d - 1.75, 3], ['rug', w / 2, d - 1.6, 1], ['plant2', TH + .4, d - TH - .42, 0]]];
}
const op = a => ({ k: a[0], w: a[1], u: r2(a[2]), s: a[3] || 'none' }), it = a => ({ k: a[0], x: r2(a[1]), z: r2(a[2]), r: a[3] || 0 });
export function base(b, w, d) { const T = TYPES[b]; w = w || T.w[0]; d = d || T.d[0]; const [o, i] = start(b, w, d); const S = { b, w, d }; for (const k in OPTS) S[k] = k == 'solar' ? 'no' : BASE[b][k]; S.ops = o.map(op); S.items = i.map(it); return S; }

/* ---------- placement rules. Each check answers '' when the spot is fine, or says in plain words why it is not ---------- */
export const wallOf = (L, id) => L.walls.find(w => w.id == id);
const hit = (a, b, m = 0) => a[0] < b[1] - m && a[1] > b[0] + m && a[2] < b[3] - m && a[3] > b[2] + m;
export function itemRect(o, pad = 0) { const I = ITEM[o.k], q = o.r % 2, w = (q ? I.d : I.w) / 2 + pad, d = (q ? I.w : I.d) / 2 + pad; return [o.x - w, o.x + w, o.z - d, o.z + d]; }
/* the ground a step, deck or ramp covers */
export function stepRect(L, o) { const s = STEPS[o.s]; if (!OPEN[o.k].d || !s || !s.o) return null; const w = wallOf(L, o.w), c = w.a * 0 + o.u, h = OPEN[o.k].w / 2 + s.x, far = w.o - w.dir * (s.o + (L.T.canopy && w.id == 0 ? L.T.canopy : 0)), a = Math.min(w.o, far), b = Math.max(w.o, far); return w.ax == 'x' ? [c - h, c + h, a, b] : [a, b, c - h, c + h]; }
/* the clear floor needed just inside a door */
const doorRect = (L, o, dep = .5) => { const w = wallOf(L, o.w), h = OPEN[o.k].w / 2 - .06, i = w.o + w.dir * TH, a = Math.min(i, i + w.dir * dep), b = Math.max(i, i + w.dir * dep); return w.ax == 'x' ? [o.u - h, o.u + h, a, b] : [a, b, o.u - h, o.u + h]; };
const partDoors = L => L.parts.flatMap(([ax, a, b, c, ops]) => ops.map(q => ax == 'x' ? [q.p + .06, q.q - .06, c - .4, c + .4] : [c - .4, c + .4, q.p + .06, q.q - .06]));
/* the strip of floor along the inside of a wall between two points */
const strip = (w, p, q, dep = .3) => { const i = w.o + w.dir * TH, a = Math.min(i, i + w.dir * dep), b = Math.max(i, i + w.dir * dep); return w.ax == 'x' ? [p, q, a, b] : [a, b, p, q]; };
export function checkOpen(S, L, o, skip = -1) {
 const K = OPEN[o.k], w = wallOf(L, o.w); if (!K || !w) return 'That wall is not part of this building.';
 const h = K.w / 2, p = o.u - h, q = o.u + h, lo = w.a + (w.re && w.ax == 'x' ? .16 : w.re ? TH + .12 : .26), hi = w.b - .26;
 if (p < lo - .001 || q > hi + .001) return q - p > hi - lo ? 'It is too wide for this wall.' : 'It is too close to the corner.';
 for (let i = 0; i < S.ops.length; i++) { const e = S.ops[i]; if (i == skip || e.w != o.w) continue; const f = OPEN[e.k].w / 2; if (p < e.u + f + GAP - .001 && q > e.u - f - GAP + .001) return 'It overlaps another window or door.'; }
 for (const [ax, a, b, c] of L.parts) if (ax != w.ax) { const end = w.dir > 0 ? a : b; if (Math.abs(end - w.o) < TH + .06 && p < c + .11 && q > c - .11) return 'An inner wall meets the outside wall there.'; }
 for (const r of L.foot || []) if (r[4] > K.y0 && hit(strip(w, p, q, K.d ? .6 : .25), r, .03)) return `${r[5]} is in the way.`;
 for (const e of S.items) { const I = ITEM[e.k]; if (I.out || I.flat || I.soft) continue; if ((I.hw || I.h) > K.y0 + .01 && (K.d || I.h > 1.2) && hit(K.d ? doorRect(L, o) : strip(w, p, q, .25), itemRect(e), .03)) return `The ${I.n.toLowerCase()} is in the way.`; }
 if (K.d && o.s != 'none') return checkStep(S, L, o, skip);
 return '';
}
export function checkStep(S, L, o, skip = -1) {
 const r = stepRect(L, o); if (!r) return '';
 for (const b of L.box) if (hit(r, b, .02)) return 'There is not enough room outside this door.';
 for (let i = 0; i < S.ops.length; i++) { if (i == skip) continue; const s = stepRect(L, S.ops[i]); if (s && hit(r, s, .01)) return 'It would run into the steps of the next door.'; }
 for (const e of S.items) if (ITEM[e.k].out && hit(r, itemRect(e), .02)) return `The ${ITEM[e.k].n.toLowerCase()} is in the way outside.`;
 return '';
}
export function checkItem(S, L, o, skip = -1) {
 const I = ITEM[o.k]; if (!I) return 'Unknown item.'; const r = itemRect(o);
 if (I.out) {
  if (r[0] < -2.4 || r[1] > L.W + 2.4 || r[2] < -1.6 || r[3] > L.D + 5) return 'That is too far from the building.';
  for (const b of L.box) if (hit([r[0] - .1, r[1] + .1, r[2] - .1, r[3] + .1], b)) return 'That spot is inside the building.';
  for (const e of S.ops) { const s = stepRect(L, e); if (s && e.s != 'deck' && hit(r, s, .01)) return 'Keep the steps clear.'; if (s && e.s == 'deck' && hit(r, s, .01) && !(r[0] >= s[0] - .01 && r[1] <= s[1] + .01 && r[2] >= s[2] - .01 && r[3] <= s[3] + .01)) return 'Place it fully on the deck or fully off it.'; }
 } else {
  const rm = L.rooms.find(q => q.q.some(v => o.x > v[0] && o.x < v[1] && o.z > v[2] && o.z < v[3])); if (!rm || rm.x) return 'Place it inside a room.';
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) { const x = r[0] + (r[1] - r[0]) * i / 8, z = r[2] + (r[3] - r[2]) * j / 8; if (!rm.q.some(v => x > v[0] - .011 && x < v[1] + .011 && z > v[2] - .011 && z < v[3] + .011)) return 'It does not fit inside the walls there.'; }
  if (L.diag) { const [a, b, c, d] = L.diag, n = [d - b, a - c], l = Math.hypot(...n), f = (x, z) => ((x - a) * n[0] + (z - b) * n[1]) / l, s = [f(r[0], r[2]), f(r[1], r[2]), f(r[0], r[3]), f(r[1], r[3])]; if (rm.id == 'living' && r[1] > a && r[2] < d && Math.max(...s) > -.05 && Math.min(...s) < .05) return 'It does not fit inside the walls there.'; }
  for (const f of L.foot || []) if (hit(r, f, .01)) return `${f[5]} is there already.`;
  if (!I.flat) { for (const d of partDoors(L)) if (hit(r, d, .02)) return 'Keep the doorway clear.'; for (const e of S.ops) if (OPEN[e.k].d && hit(r, doorRect(L, e, I.soft ? .3 : .5), .02)) return 'Keep the doorway clear.';
   if (I.h > 1.2 && !I.soft) for (const e of S.ops) { const K = OPEN[e.k], w = wallOf(L, e.w); if ((I.hw || I.h) > K.y0 + .01 && hit(strip(w, e.u - K.w / 2, e.u + K.w / 2, .25), r, .03)) return 'It would cover a window.'; } }
 }
 if (!I.flat) for (let i = 0; i < S.items.length; i++) { const e = S.items[i], J = ITEM[e.k]; if (i == skip || J.flat || !!J.out != !!I.out) continue; if (hit(r, itemRect(e), .01)) return `The ${J.n.toLowerCase()} is there already.`; }
 return '';
}
/* slide to the closest free spot, or say there is none */
export function nearOpen(S, L, o, skip = -1, reach = 20) { for (let k = 0; k <= reach * 20; k++) for (const s of k ? [1, -1] : [1]) { const n = { ...o, u: r2(o.u + s * k * .05) }; if (!checkOpen(S, L, n, skip)) return n; } return null; }
export function nearItem(S, L, o, skip = -1, reach = 1.2) { if (!checkItem(S, L, o, skip)) return o; for (let r = .05; r <= reach; r += .05) for (let a = 0; a < 16; a++) { const n = { ...o, x: r2(o.x + Math.cos(a * Math.PI / 8) * r), z: r2(o.z + Math.sin(a * Math.PI / 8) * r) }; if (!checkItem(S, L, n, skip)) return n; } return null; }
/* pull a thing onto the closest wall and turn it to face the room */
export function snapItem(S, L, o, turn = true) {
 const I = ITEM[o.k]; if (I.out) return { ...o, x: r2(Math.round(o.x * 20) / 20), z: r2(Math.round(o.z * 20) / 20) };
 const rm = L.rooms.find(q => q.q.some(v => o.x > v[0] - .2 && o.x < v[1] + .2 && o.z > v[2] - .2 && o.z < v[3] + .2)); let n = { ...o, x: Math.round(o.x * 20) / 20, z: Math.round(o.z * 20) / 20 }; if (!rm || rm.x) return n;
 let best = null; for (const v of rm.q) if (o.x > v[0] - .3 && o.x < v[1] + .3 && o.z > v[2] - .3 && o.z < v[3] + .3) for (const [i, e, r] of [[0, v[0], 1], [1, v[1], 3], [2, v[2], 0], [3, v[3], 2]]) { if (!v[4 + i]) continue; const d = Math.abs((i < 2 ? o.x : o.z) - e); if (!best || d < best.d) best = { d, i, e, r }; }
 if (best && I.back && turn && best.d < 1.35) n.r = best.r;
 const R = itemRect({ ...n, x: 0, z: 0 }); for (const v of rm.q) if (o.x > v[0] - .3 && o.x < v[1] + .3 && o.z > v[2] - .3 && o.z < v[3] + .3) { const k = I.back && turn ? .5 : .16;
  if (v[4] && Math.abs(n.x + R[0] - v[0]) < (n.r == 1 ? k : .16)) n.x = v[0] - R[0]; else if (v[5] && Math.abs(n.x + R[1] - v[1]) < (n.r == 3 ? k : .16)) n.x = v[1] - R[1];
  if (v[6] && Math.abs(n.z + R[2] - v[2]) < (n.r == 0 ? k : .16)) n.z = v[2] - R[2]; else if (v[7] && Math.abs(n.z + R[3] - v[3]) < (n.r == 2 ? k : .16)) n.z = v[3] - R[3]; }
 n.x = r2(n.x); n.z = r2(n.z); return n;
}
/* the first good spot for a new part, so everything can also be added with one button */
export function autoOpen(S, L, k, w) { const W = wallOf(L, w), c = (W.a + W.b) / 2; return nearOpen(S, L, { k, w, u: r2(c), s: OPEN[k].d ? 'one' : 'none' }) || (OPEN[k].d ? nearOpen(S, L, { k, w, u: r2(c), s: 'none' }) : null); }
export function autoItem(S, L, k, room) {
 const I = ITEM[k]; if (I.out) { for (let z = L.D + 1.4; z < L.D + 4; z += .2) for (let x = 0; x <= L.W; x += .2) for (const X of [L.W - .8 - x]) { const o = { k, x: r2(X), z: r2(z), r: 0 }; if (!checkItem(S, L, o)) return o; } return null; }
 const rs = [...L.rooms.filter(r => r.id == room), ...L.rooms.filter(r => r.id != room && r.a > 4)];
 for (const rm of rs) for (const v of rm.q) { const c = [];
  for (let r = 0; r < 4; r++) { const R = itemRect({ k, x: 0, z: 0, r }); if (I.back) { if (!v[[6, 4, 7, 5][r]]) continue; if (r % 2) { const x = r == 1 ? v[0] - R[0] : v[1] - R[1]; for (let z = v[2] - R[2]; z <= v[3] - R[3] + .001; z += .1) c.push([x, z, r]); } else { const z = r == 0 ? v[2] - R[2] : v[3] - R[3]; for (let x = v[0] - R[0]; x <= v[1] - R[1] + .001; x += .1) c.push([x, z, r]); } } else if (r < 2) for (let z = v[2] - R[2]; z <= v[3] - R[3] + .001; z += .15) for (let x = v[0] - R[0]; x <= v[1] - R[1] + .001; x += .15) c.push([x, z, r]); }
  for (const [x, z, r] of c) { const o = { k, x: r2(x), z: r2(z), r }; if (!checkItem(S, L, o)) return o; } }
 return null;
}

/* ---------- keep any design inside the rules, wherever it came from ---------- */
export function clean(s) {
 if (!s || !Object.hasOwn(TYPES, s.b)) return base('home'); const T = TYPES[s.b], B = base(s.b), S = { b: s.b, w: r2(clamp(+s.w || T.w[0], ...T.w)), d: r2(clamp(+s.d || T.d[0], ...T.d)) };
 for (const k in OPTS) S[k] = typeof s[k] == 'string' && Object.hasOwn(OPTS[k], s[k]) ? s[k] : B[k]; if (!T.roofs.includes(S.roof)) S.roof = B.roof; if (T.k != 'home') S.kit = B.kit;
 S.ops = []; S.items = []; const L = layout(S);
 for (const o of Array.isArray(s.ops) ? s.ops.slice(0, 40) : B.ops) { if (!o || !Object.hasOwn(OPEN, o.k) || !isFinite(o.u)) continue; let n = { k: o.k, w: o.w | 0, u: r2(+o.u), s: OPEN[o.k].d && Object.hasOwn(STEPS, o.s) ? o.s : 'none' }; if (!wallOf(L, n.w)) continue; n = nearOpen(S, L, n, -1, 1.5) || (n.s != 'none' ? nearOpen(S, L, { ...n, s: 'none' }, -1, 1.5) : null); if (n) S.ops.push(n); }
 for (const o of Array.isArray(s.items) ? s.items.slice(0, 60) : B.items) { if (!o || !Object.hasOwn(ITEM, o.k) || !isFinite(o.x) || !isFinite(o.z)) continue; const n = nearItem(S, L, { k: o.k, x: r2(+o.x), z: r2(+o.z), r: (o.r | 0) & 3 }); if (n) S.items.push(n); }
 return S;
}
/* a new size: everything keeps its place in proportion, then shifts only if it has to */
export function resize(S, w, d) {
 const T = TYPES[S.b]; w = r2(clamp(w, ...T.w)); d = r2(clamp(d, ...T.d)); const A = layout(S), n = { ...S, w, d, ops: [], items: [] }, L = layout(n), fx = w / S.w, fz = d / S.d; let lost = 0;
 for (const o of S.ops) { const a = wallOf(A, o.w), b = wallOf(L, o.w), u = b.a + (o.u - a.a) * (b.b - b.a) / (a.b - a.a), m = nearOpen(n, L, { ...o, u: r2(u) }, -1, 2); if (m) n.ops.push(m); else lost++; }
 for (const o of S.items) { const I = ITEM[o.k], R = itemRect({ ...o, x: 0, z: 0 }); let x = o.x * fx, z = o.z * fz; if (I.out) { x = o.x + (w - S.w) * (o.x > S.w / 2 ? 1 : 0); z = o.z + (o.z > S.d / 2 ? d - S.d : 0); } const s = snapItem(n, L, { ...o, x, z }, false), m = nearItem(n, L, s, -1, 1.4) || nearItem(n, L, { ...o, x: r2(x), z: r2(z) }, -1, 1.4); if (m) n.items.push(m); else lost++; }
 n.lost = lost; return n;
}
export const area = S => { const L = layout(S); return L.box.reduce((s, b) => s + (b[1] - b[0]) * (b[3] - b[2]), 0); };

/* ---------- the example price. Everything is worked out again from the design each time, so nothing can be counted twice ---------- */
export function price(S, P = PRICES) {
 const T = TYPES[S.b], B = base(S.b), v = k => Math.max(0, Math.round(+P[k] || 0)), lines = [], b = v('base:' + S.b); const add = (n, qty, each) => { if (qty > 0 && each > 0) lines.push({ n, qty, each, total: qty * each }); };
 const m2 = Math.round((area(S) - area(B)) * 10) / 10; if (m2 >= .1) { const t = Math.round(m2 * v('size')); if (t) lines.push({ n: `Larger size, ${m1(m2)} m² extra`, qty: 1, each: t, total: t }); }
 for (const k in OPTS) if (S[k] != B[k]) add(k == 'solar' ? 'Solar panels' : `${OPTNAME[k]}: ${OPTS[k][S[k]][0].toLowerCase()}`, 1, v(k + ':' + S[k]) - v(k + ':' + B[k]));
 /* parts: the base includes a set of windows, doors and steps. Like is matched with like first, then what is left is a swap or an extra */
 const match = (have, inc, key, name) => { const h = {}, i = {}; for (const k of have) h[k] = (h[k] || 0) + 1; for (const k of inc) i[k] = (i[k] || 0) + 1; for (const k in h) { const n = Math.min(h[k], i[k] || 0); h[k] -= n; if (n) i[k] -= n; }
  const free = Object.entries(i).flatMap(([k, n]) => Array(n).fill(k)).sort((a, b) => v(key + b) - v(key + a)), left = Object.entries(h).flatMap(([k, n]) => Array(n).fill(k)).sort((a, b) => v(key + b) - v(key + a)), swap = {}, extra = {};
  for (const k of left) { const f = free.shift(); if (f) { const q = k + '|' + f; swap[q] = (swap[q] || 0) + 1; } else extra[k] = (extra[k] || 0) + 1; }
  for (const q in swap) { const [k, f] = q.split('|'); add(`${name(k)} in place of ${name(f).toLowerCase()}`, swap[q], v(key + k) - v(key + f)); } for (const k in extra) add(name(k), extra[k], v(key + k)); };
 for (const d of [0, 1]) { const f = o => !!OPEN[o.k].d == !!d; match(S.ops.filter(f).map(o => o.k), B.ops.filter(f).map(o => o.k), 'open:', k => (d ? '' : 'Extra ') && 0 || OPEN[k].n); }
 match(S.ops.filter(o => o.s != 'none').map(o => o.s), B.ops.filter(o => o.s != 'none').map(o => o.s), 'step:', k => STEPS[k].n);
 match(S.items.map(o => o.k), B.items.map(o => o.k), 'item:', k => ITEM[k].n);
 const inc = [`${T.n}, ${m1(B.w)} × ${m1(B.d)} m`, `${ROOF[B.roof][0]} roof`, CLAD[B.clad][0], ...count(B.ops.map(o => OPEN[o.k].n)), ...count(B.ops.filter(o => o.s != 'none').map(o => STEPS[o.s].n)), ...count(B.items.filter(o => v('item:' + o.k)).map(o => ITEM[o.k].n)), ...(T.k == 'home' ? ['Kitchen and shower room'] : [])];
 return { base: b, lines, included: inc, total: b + lines.reduce((s, l) => s + l.total, 0) };
}
export const count = a => { const c = {}; for (const k of a) c[k] = (c[k] || 0) + 1; return Object.entries(c).map(([k, n]) => n > 1 ? `${n} × ${k.toLowerCase()}` : k); };
export const euro = n => '€' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* the choices in words, for the plan, the enquiry and the summary */
export function facts(S) {
 const T = TYPES[S.b], wd = count(S.ops.filter(o => !OPEN[o.k].d).map(o => OPEN[o.k].n)), dd = count(S.ops.filter(o => OPEN[o.k].d).map(o => OPEN[o.k].n)), st = count(S.ops.filter(o => o.s != 'none').map(o => STEPS[o.s].n)), lay = count(S.items.map(o => ITEM[o.k].n)), hasF = S.ops.some(o => o.k == 'front');
 return [['Building', T.n], ['Size', `${m1(S.w)} × ${m1(S.d)} m, ${m1(area(S))} m² outside`], ['Roof', ROOF[S.roof][0] + (S.solar == 'yes' ? ', with solar panels' : '')], ['Cladding', CLAD[S.clad][0]], ['Frames and trim', FRAME[S.frame][0]], ['Windows', wd.join(', ') || 'None'], ['Doors', (dd.join(', ') || 'None') + (hasF ? `. Front door in ${FRONT[S.dcol][0].toLowerCase()}` : '')], ['Steps', st.length ? st.join(', ') + `. ${DECK[S.deck][0]}` : 'None'], ['Inside walls', WALL[S.wall][0]], ['Floor', FLOOR[S.floor][0]], ...(T.k == 'home' ? [['Kitchen', KIT[S.kit][0]]] : []), ['Shown in the plan', lay.join(', ') || 'Empty rooms']];
}

/* ---------- links. A short text that holds the design and nothing else: no price, no address, no picture ---------- */
const O36 = n => n.toString(36), K = o => Object.keys(o), OK = K(OPTS), TK = K(TYPES), PK = K(OPEN), SK = K(STEPS), IK = K(ITEM), z36 = (n, l) => Math.max(0, Math.round(n)).toString(36).padStart(l, '0');
export function encode(S) { return ['1', TK.indexOf(S.b) + z36(S.w * 100, 2) + z36(S.d * 100, 2), OK.map(k => O36(K(OPTS[k]).indexOf(S[k]))).join(''), S.ops.map(o => o.w + O36(PK.indexOf(o.k)) + SK.indexOf(o.s) + z36(o.u * 100, 2)).join(''), S.items.map(o => O36(IK.indexOf(o.k)) + o.r + z36(o.x * 100 + 600, 3) + z36(o.z * 100 + 600, 3)).join('')].join('.'); }
export function decode(t) {
 try {
  if (typeof t != 'string' || t.length > 1200 || !/^1\.[0-9a-z]{5}\.[0-9a-z]{9}\.([0-9a-z]{5})*\.([0-9a-z]{8})*$/.test(t)) return null; const [, h, o, w, i] = t.split('.'), n = s => parseInt(s, 36), b = TK[n(h[0])]; if (!b) return null;
  const S = { b, w: n(h.slice(1, 3)) / 100, d: n(h.slice(3, 5)) / 100, ops: [], items: [] }; OK.forEach((k, j) => { S[k] = K(OPTS[k])[n(o[j])]; });
  for (const m of w.match(/.{5}/g) || []) S.ops.push({ w: n(m[0]), k: PK[n(m[1])], s: SK[n(m[2])], u: n(m.slice(3)) / 100 }); for (const m of i.match(/.{8}/g) || []) S.items.push({ k: IK[n(m[0])], r: n(m[1]), x: n(m.slice(2, 5)) / 100 - 6, z: n(m.slice(5)) / 100 - 6 });
  return clean(S);
 } catch (e) { return null; }
}
/* the sample builder's name and colour: plain text and a six-figure colour only */
export const cleanName = s => String(s || '').normalize('NFC').replace(/[^\p{L}\p{N} &'’.,\-+()]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
export const cleanCol = s => /^#?[0-9a-f]{6}$/i.test(s || '') ? '#' + s.replace('#', '').toLowerCase() : '';
export function makeHash({ name, col, S }) { const q = new URLSearchParams(); q.set('v', '1'); if (cleanName(name)) q.set('n', cleanName(name)); if (cleanCol(col)) q.set('c', cleanCol(col).slice(1)); if (S) q.set('d', encode(S)); return '#' + q; }
export function readHash(h) { const q = new URLSearchParams(String(h || '').replace(/^#/, '').slice(0, 2000)); if (![...q.keys()].length) return null; const d = q.get('d'), S = d ? decode(d) : null, b = q.get('b'); return { name: cleanName(q.get('n')), col: cleanCol(q.get('c')), S: S || (Object.hasOwn(TYPES, b) ? base(b) : null), bad: q.has('v') && q.get('v') != '1' || !!d && !S }; }
/* readable colours whatever brand colour is picked */
const lin = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }; export const lum = h => { const n = parseInt(h.slice(1), 16); return .2126 * lin(n >> 16) + .7152 * lin(n >> 8 & 255) + .0722 * lin(n & 255); };
export const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
export const onCol = h => contrast(h, '#ffffff') >= 4.5 || contrast(h, '#ffffff') >= contrast(h, '#10181d') ? '#ffffff' : '#10181d';
/* the brand colour, darkened only as far as needed to be readable as text on white */
export function inkCol(h) { let n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255], o = h; for (let i = 0; i < 40 && contrast(o, '#ffffff') < 4.6; i++) { c = c.map(v => v * .93); o = '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join(''); } return o; }
export { m1, r2, clamp };
/* how high to stand for the outside view: low for a pitched roof, high enough to see a planted one */
export const eyeFor = S => S.roof == 'sedum' ? (S.b == 'sauna' ? 5.2 : 6.9) : S.b == 'room' || S.b == 'corner' ? 3 : 2.5;
