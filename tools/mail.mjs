// writes the example enquiry into the page, so it is there before any script runs
import fs from 'fs';import * as C from '../app/core.js';import {enquiryHTML} from '../app/enquiry.js';
const S=C.base('home'),I='assets/img/';fs.writeFileSync(new URL('./mail.html',import.meta.url),enquiryHTML({S,brand:{name:''},P:C.price(S),pic:{out:I+'s-front.webp',cut:I+'s-design.webp',plan:I+'s-plan.webp'}}).replace(/<img /g,'<img loading="lazy" width="1200" height="760" '));
