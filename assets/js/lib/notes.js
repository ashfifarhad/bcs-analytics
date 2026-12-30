// নোট: যেকোনো শব্দ, লাইন বা পুরো পাতার গায়ে নিজের লেখা। এই ব্রাউজারের localStorage-এ থাকে, দাগ থেকে আলাদা জায়গায়।
// প্রতিটি নোট: { id, x: নোটের লেখা, s, e, q, pre, post, d: দাগের মতোই অবস্থান, at: সময় }। পুরো পাতার নোটে q খালি।
import { esc } from './util.js';
import { ext, locate, make, textNodes, fullText, selectedIn, notify, redraw } from './marks.js';

const KEY = 'bcs-notes-v1', HINT = 'bcs-notes-hint';
const SKIP = 'input,select,textarea,svg,.score,.crumbs,.lside,.ldone,.pn,.toggle,.rv';
const INLINE = 'mark,note-t,b,em,i,strong,sup,sub,a';

// ---------- রাখা ----------
let state = {}, savedOk = true;
function read() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); if (v && typeof v === 'object' && !Array.isArray(v)) state = v; } catch { /* আগের state-ই থাকুক */ }
}
function write() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); savedOk = true; } catch { savedOk = false; }
}
read();

export const notes = {
  pages: () => { read(); return Object.entries(state).filter(([, p]) => p.n?.length).map(([route, p]) => ({ route, t: p.t, n: p.n })); },
  remove(route, id) { read(); const p = state[route]; if (!p) return; p.n = p.n.filter(x => x.id !== id); if (!p.n.length) delete state[route]; write(); },
  put(route, t, note) { read(); const p = state[route] ||= { t, n: [] }; p.t = t || p.t; const i = p.n.findIndex(x => x.id === note.id); if (i < 0) p.n.push(note); else p.n[i] = note; write(); },
};

// ---------- পাতায় আঁকা ----------
let root = null, route = null, title = '', pending = null, cur = null;
const nodesNow = () => textNodes(root, SKIP);
const list = () => state[route]?.n || [];
const find = id => (cur?.note.id === id ? cur.note : list().find(x => x.id === id));
const place = (m, full) => (m.q ? locate(m, full, null, route.startsWith('learn/')) : null);

ext.clear = () => {
  root?.querySelectorAll('note-b').forEach(b => b.remove());
  root?.querySelectorAll('note-t').forEach(t => { const p = t.parentNode; t.replaceWith(...t.childNodes); p.normalize(); });
};
ext.draw = () => {
  if (!root?.isConnected) return;
  const all = cur?.isNew && !list().some(x => x.id === cur.note.id) ? [...list(), cur.note] : list();
  if (!all.length) return;
  const full = fullText(nodesNow());
  for (const m of all) {
    const p = place(m, full);
    if (!p) continue;
    let last = null;
    for (const { n, s, e } of nodesNow()) {
      if (s >= p[1] || e <= p[0]) continue;
      let a = Math.max(p[0], s) - s, b = Math.min(p[1], e) - s;
      if (!n.data.slice(a, b).trim()) continue;
      if (/flex|grid/.test(getComputedStyle(n.parentElement).display)) { a = 0; b = n.length; } // ভাঙলে লেখা আলাদা কলামে চলে যায়
      const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b);
      last = document.createElement('note-t'); last.dataset.n = m.id; r.surroundContents(last);
    }
    if (!last) continue;
    const icon = document.createElement('note-b');
    icon.dataset.n = m.id; icon.title = m.x;
    icon.setAttribute('role', 'button'); icon.setAttribute('aria-label', 'নোট খুলুন');
    if (!last.closest('button,a')) icon.tabIndex = 0;
    last.append(icon);
  }
};

// পুরো পাতার নোট উপরে দেখায়
const strip = document.createElement('div');
strip.className = 'wrap nt-page'; strip.hidden = true;
document.getElementById('app').before(strip);
function drawStrip() {
  const m = root && list().find(x => !x.q);
  strip.hidden = !m;
  strip.innerHTML = m ? `<button type="button"><b>এই পাতার নোট</b><span>${esc(m.x)}</span></button>` : '';
}
strip.addEventListener('click', e => { if (e.target.closest('button')) openPage(); });
const refresh = () => { redraw(); drawStrip(); };

// ---------- লেখার ঘর ----------
const box = document.createElement('div');
box.className = 'nt-box'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'নোট');
box.innerHTML = `<p class="nt-q"></p><textarea rows="4" aria-label="নোটের লেখা" placeholder="এখানে নোট লিখুন"></textarea>
  <div class="nt-f"><button type="button" class="nt-del">মুছুন</button><span role="status"></span><button type="button" class="nt-ok">হয়ে গেছে</button></div>`;
const area = box.querySelector('textarea'), status = box.querySelector('[role=status]');

const fab = document.createElement('button');
fab.type = 'button'; fab.className = 'nt-fab'; fab.hidden = true;
fab.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>নোট';
const bar = document.createElement('div');
bar.className = 'nt-bar'; bar.hidden = true; bar.setAttribute('role', 'status');
bar.innerHTML = '<span>যে শব্দে বা জায়গায় নোট রাখবেন, সেখানে চাপ দিন</span><div><button type="button" data-page>পুরো পাতার নোট</button><button type="button" data-stop>বাতিল</button></div>';
document.body.append(box, fab, bar);

const vv = window.visualViewport;
function fit() { // ফোনের কিবোর্ড যেন লেখার ঘর ঢেকে না দেয়
  if (box.hidden || !box.classList.contains('dock')) return;
  box.style.bottom = `${Math.max(0, vv ? innerHeight - vv.height - vv.offsetTop : 0) + 10}px`;
}
vv?.addEventListener('resize', fit); vv?.addEventListener('scroll', fit);

function open(note, isNew, rect) {
  close(); pen(false); ext.hidePop();
  cur = { note, isNew, route, title };
  box.querySelector('.nt-q').textContent = note.q ? note.d || note.q : 'এই পাতার নোট';
  area.value = note.x; status.textContent = '';
  box.querySelector('.nt-del').hidden = isNew;
  box.hidden = false; fab.hidden = true;
  const dock = innerWidth < 700;
  box.classList.toggle('dock', dock);
  box.style.left = box.style.top = box.style.bottom = '';
  if (dock) {
    fit();
    // যে লেখার নোট, সেটি যেন লেখার ঘরের নিচে না পড়ে
    if (rect && rect.bottom > innerHeight * 0.4) scrollBy({ top: rect.top - 140 });
  } else {
    const w = box.offsetWidth, h = box.offsetHeight, r = rect || { left: innerWidth / 2, width: 0, top: 130, bottom: 130 };
    box.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))}px`;
    box.style.top = `${Math.max(70, r.bottom + 10 + h < innerHeight ? r.bottom + 10 : Math.min(innerHeight - h - 12, r.top - h - 10))}px`;
  }
  if (isNew || !dock) area.focus({ preventScroll: true });
  if (isNew) { getSelection().removeAllRanges(); redraw(); }
}

function save() {
  const x = area.value.trim();
  if (!x) return;
  cur.note.x = x;
  notes.put(cur.route, cur.title, cur.note);
  status.textContent = savedOk ? 'সেভ হয়েছে' : 'এই ব্রাউজারে সেভ করা যাচ্ছে না';
  status.classList.toggle('bad', !savedOk);
}
function removed(r, note, t) {
  notes.remove(r, note.id); refresh();
  notify('নোট মুছে গেছে।', () => { notes.put(r, t, note); refresh(); });
}
function close() {
  if (!cur) return;
  const c = cur, empty = !area.value.trim();
  cur = null; box.hidden = true; fab.hidden = !root;
  if (empty && list().some(x => x.id === c.note.id)) removed(c.route, c.note, c.title);
  else refresh();
}
ext.close = close;

area.addEventListener('input', save);
box.addEventListener('click', e => {
  if (e.target.closest('.nt-ok')) {
    const wrote = area.value.trim() && savedOk;
    close();
    if (wrote) notify('নোট রাখা হয়েছে। <a href="#marks">সব নোট দেখুন</a>');
  } else if (e.target.closest('.nt-del')) {
    const c = cur;
    cur = null; box.hidden = true; fab.hidden = !root;
    removed(c.route, c.note, c.title);
  }
});

// ---------- কোথায় নোট ----------
const blank = { s: 0, e: 0, q: '', pre: '', post: '', d: '' };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function openPage() {
  const old = list().find(x => !x.q);
  open(old || { ...blank, id: uid(), x: '', at: Date.now() }, !old);
}
function rectOf(s, e) {
  const x = nodesNow().find(n => n.e > s);
  if (!x) return null;
  const r = document.createRange(); r.setStart(x.n, s - x.s); r.setEnd(x.n, Math.min(e, x.e) - x.s);
  return r.getBoundingClientRect();
}
function openRange(s, e, rect = rectOf(s, e)) {
  const nodes = nodesNow(), full = fullText(nodes);
  const old = list().find(m => { const p = place(m, full); return p && p[0] === s && p[1] === e; });
  if (old) { open(old, false, rect); return; }
  const { c, ...pos } = make(nodes, full, s, e); // নোটের রং নেই
  open({ ...pos, x: '' }, true, rect);
}
function openId(id, rect) { const m = find(id); if (m) open(m, false, rect); }

// দাগের টুলবারের "নোট" বোতাম
ext.selected = () => (root ? selectedIn(root, nodesNow()) : null);
ext.note = ({ sel, mark, id }) => {
  if (id && find(id)) { openId(id, document.querySelector(`note-t[data-n="${CSS.escape(id)}"]`)?.getBoundingClientRect()); return; }
  if (mark) {
    const inside = nodesNow().filter(x => x.n.parentElement.closest(`mark[data-m="${CSS.escape(mark)}"]`));
    if (inside.length) openRange(inside[0].s, inside.at(-1).e);
  } else if (sel) openRange(sel.s, sel.e, sel.rect);
};

// চাপ দেওয়া জায়গার শব্দ
function wordAt(x, y) {
  document.body.classList.remove('nt-pen'); // বোতামের ভেতরের লেখাও যেন ধরা যায়
  let n, o;
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); n = p?.offsetNode; o = p?.offset; }
  else { const r = document.caretRangeFromPoint?.(x, y); n = r?.startContainer; o = r?.startOffset; }
  const nodes = nodesNow();
  let i = nodes.findIndex(k => k.n === n);
  if (i < 0) { // বোতাম বা ফাঁকা জায়গা: চাপ দেওয়া ঘরের সবচেয়ে কাছের লেখা
    const el = document.elementFromPoint(x, y);
    if (!el || el === root || !root.contains(el)) return null;
    let best = Infinity;
    nodes.forEach((k, j) => {
      if (!el.contains(k.n) || !k.n.data.trim()) return;
      const r = document.createRange();
      for (const w of k.n.data.matchAll(/\S+/g)) {
        r.setStart(k.n, w.index); r.setEnd(k.n, w.index + w[0].length);
        const b = r.getBoundingClientRect();
        if (!b.width) continue;
        const d = Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom));
        if (d < best) { best = d; i = j; o = w.index; }
      }
    });
    if (i < 0) return null;
  }
  const host = k => { let p = k.n.parentElement; while (p.matches(INLINE)) p = p.parentElement; return p; };
  let a = i, b = i;
  while (a > 0 && host(nodes[a - 1]) === host(nodes[i])) a--;
  while (b < nodes.length - 1 && host(nodes[b + 1]) === host(nodes[i])) b++;
  const from = nodes[a].s, t = nodes.slice(a, b + 1).map(k => k.n.data).join('');
  let s = nodes[i].s + o - from;
  const words = [...t.matchAll(/\S+/g)].map(w => {
    const core = w[0].match(/[\p{L}\p{M}\p{N}](?:.*[\p{L}\p{M}\p{N}])?/u);
    return core ? [w.index + core.index, w.index + core.index + core[0].length] : [w.index, w.index + w[0].length];
  });
  if (!words.length) return null;
  const gap = w => Math.max(w[0] - s, 0, s - w[1]);
  const w = words.reduce((p, q) => (gap(q) < gap(p) ? q : p));
  return [from + w[0], from + w[1]];
}

let penOn = false;
function pen(on) {
  penOn = on; bar.hidden = !on; fab.hidden = on || !root || !!cur;
  document.body.classList.toggle('nt-pen', on);
}
fab.addEventListener('click', () => {
  const sel = ext.selected();
  if (sel) openRange(sel.s, sel.e, sel.rect); else pen(true);
});
fab.addEventListener('pointerdown', e => e.preventDefault()); // সিলেকশন যেন না হারায়
fab.addEventListener('mousedown', e => e.preventDefault());
bar.addEventListener('click', e => { if (e.target.closest('[data-page]')) openPage(); else if (e.target.closest('[data-stop]')) pen(false); });

const UI = '.nt-box,.nt-bar,.nt-fab,.hl-pop,.hl-toast,.nt-page';
let covered = false, ghost = 0;
const stop = e => { e.preventDefault(); e.stopPropagation(); };
document.addEventListener('click', e => {
  const t = e.target;
  if (!t.closest || t.closest(UI)) return;
  if (Date.now() - ghost < 400) { stop(e); return; } // ওই চাপেরই বাকি click
  covered = !!t.closest('.selftest .ans:not(.shown)');
  if (penOn && t.closest('main')) {
    stop(e);
    const sel = ext.selected(), w = sel ? [sel.s, sel.e] : wordAt(e.clientX, e.clientY);
    if (w) openRange(w[0], w[1]); else openPage();
    return;
  }
  const icon = t.closest('note-b');
  if (icon) { stop(e); openId(icon.dataset.n, icon.getBoundingClientRect()); return; }
  if (cur) close();
}, true);
addEventListener('pointerdown', () => { ghost = 0; }, true);
// উত্তর দেওয়া কুইজের বোতাম বন্ধ থাকে, সেখানে click আসে না
document.addEventListener('pointerup', e => {
  const icon = !penOn && e.target.closest?.('button:disabled note-b');
  if (icon) { ghost = Date.now(); openId(icon.dataset.n, icon.getBoundingClientRect()); }
}, true);
// নোটের লেখায় চাপ: দাগানো হলে রঙের টুলবার আসে, বোতাম বা লিংকে নিজের কাজ হয়, নইলে নোট খোলে
document.addEventListener('click', e => {
  const n = e.target.closest?.('note-t');
  if (!n || !root?.contains(n) || n.closest('a,button,mark') || !getSelection().isCollapsed) return;
  if (covered) return; // প্রথম চাপে লুকানো উত্তর খোলে, নোট নয়
  e.preventDefault(); openId(n.dataset.n, n.getBoundingClientRect());
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (cur) close(); else if (penOn) pen(false); }
  const icon = e.target.closest?.('note-b');
  if (icon && (e.key === 'Enter' || e.key === ' ')) { stop(e); openId(icon.dataset.n, icon.getBoundingClientRect()); }
});
addEventListener('storage', e => { if (e.key === KEY && !cur) { read(); if (root) refresh(); } }); // অন্য ট্যাবে লিখলে

// ---------- রাউটার থেকে ডাকা হয় ----------
export const openNote = id => { pending = id; };
export function unmountNotes() { close(); pen(false); root = null; route = null; fab.hidden = true; strip.hidden = true; }
// marks.mount-এর আগে ডাকতে হয়, কারণ আঁকা সেখান থেকে হয়
export function mountNotes(id, name) { read(); route = id; title = name; root = document.getElementById('app'); }
export function readyNotes() {
  fab.hidden = false; drawStrip();
  if (pending) {
    const id = pending, el = document.querySelector(`note-t[data-n="${CSS.escape(id)}"]`), m = find(id);
    pending = null;
    if (el) { el.scrollIntoView({ block: 'center' }); document.querySelectorAll(`note-t[data-n="${CSS.escape(id)}"]`).forEach(x => x.classList.add('hl-flash')); }
    if (m) openId(id, el?.getBoundingClientRect());
    if (m?.q && !el) notify('পাতার লেখা বদলেছে বা অন্য ভাগে আছে, তাই নোটের জায়গাটি পাওয়া যায়নি। নোটটি ঠিক আছে।', null, 8000);
    return;
  }
  try {
    if (!localStorage.getItem(HINT) && document.getElementById('lbody') && document.querySelector('.hl-toast').hidden) { localStorage.setItem(HINT, '1'); notify('যেকোনো শব্দে বা জায়গায় নিজের নোট লিখতে নিচের "নোট" বোতাম চাপুন।', null, 8000); }
  } catch { /* */ }
}
