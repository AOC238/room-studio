/* The sample builder's name, colour and logo. The name and colour can travel in a link. A logo never leaves the device. */
import * as C from './core.js';
export const DEFCOL = '#2a6f97';
export const brand = { name: '', col: '', logo: '' };
try { brand.logo = sessionStorage.getItem('rs-logo') || ''; } catch (e) {}
export function paint(el = document.documentElement) { const c = brand.col || DEFCOL; el.classList.toggle('branded', !!(brand.name || brand.col || brand.logo)); el.style.setProperty('--b', c); el.style.setProperty('--on', C.onCol(c)); el.style.setProperty('--bi', C.inkCol(c));
 for (const m of document.querySelectorAll('[data-brand]')) { m.replaceChildren(); if (brand.logo) { const i = new Image(); i.src = brand.logo; i.alt = brand.name || 'Your logo'; m.append(i); } else m.textContent = brand.name || 'Sample designer'; }
 for (const m of document.querySelectorAll('[data-pre]')) m.hidden = !(brand.name || brand.logo); }
export function readLogo(f) { return new Promise((ok, no) => { if (!f || !/^image\/(png|jpeg|webp|svg\+xml)$/.test(f.type) || f.size > 6e6) return no(new Error('type')); const u = URL.createObjectURL(f), i = new Image(); i.onload = () => { const w = i.naturalWidth || 400, h = i.naturalHeight || 160, k = Math.min(1, 440 / w, 160 / h), c = document.createElement('canvas'); c.width = Math.max(1, w * k); c.height = Math.max(1, h * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/png')); }; i.onerror = () => { URL.revokeObjectURL(u); no(new Error('bad')); }; i.src = u; }); }
export function setLogo(d) { brand.logo = d || ''; try { d ? sessionStorage.setItem('rs-logo', d) : sessionStorage.removeItem('rs-logo'); } catch (e) {} }
export async function copy(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; (document.querySelector('dialog[open]') || document.body).append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); return ok; } }
