// writes the first example enquiry into the page, so it is there before any script runs
import fs from 'fs';import * as C from '../app/core.js';import { briefHTML } from '../app/enquiry.js';
const S = C.base('home'), I = 'assets/stills/home-'; fs.writeFileSync(new URL('./brief.html', import.meta.url), briefHTML({ S, brand: { name: '' }, pic: { out: I + 'sheet-black-s.webp', plan: I + 'plan.webp' } }).replace(/<img /g, '<img loading="lazy" width="720" height="450" '));
