// দাগানো: পাতার লেখা সিলেক্ট করে রং দিয়ে দাগানো। দাগ এই ব্রাউজারের localStorage-এ থাকে।
// প্রতিটি দাগ: { id, s, e: পাতার লেখায় শুরু ও শেষ, c: রং, q: দাগানো লেখা, pre, post: আগে-পরের লেখা, d: তালিকায় দেখানোর রূপ, at: সময় }
// পাতার লেখা পরে বদলালে q আর আগে-পরের লেখা মিলিয়ে দাগের নতুন জায়গা খোঁজা হয়।

const KEY = 'bcs-marks-v1', HINT = 'bcs-marks-hint', CTX = 16;
export const COLORS = { y: 'হলুদ', g: 'সবুজ', p: 'গোলাপি' };
const SKIP = 'button,input,select,textarea,svg,.score,.crumbs,.subnav,.pills';
const BLOCK = 'td,th,dt,dd,li,p,h1,h2,h3,h4,small,figcaption';

// ---------- রাখা ----------
let state = {}, savedOk = true;
function read() {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '{}'); if (v && typeof v === 'object' && !Array.isArray(v)) state = v; } catch { /* আগের state-ই থাকুক */ }
}
function write() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); savedOk = true; } catch { savedOk = false; }
}
read();

export const marks = {
  // [{ route, t: পাতার নাম, m: [দাগ] }], সবশেষে দাগানো পাতা আগে
  pages: () => { read(); return Object.entries(state).filter(([, p]) => p.m?.length).map(([route, p]) => ({ route, t: p.t, m: p.m })).sort((a, b) => Math.max(...b.m.map(x => x.at)) - Math.max(...a.m.map(x => x.at))); },
  remove(route, id) { read(); const p = state[route]; if (!p) return; p.m = p.m.filter(x => x.id !== id); if (!p.m.length) delete state[route]; write(); },
  snapshot: () => { read(); return JSON.stringify(state); },
  restore(s) { state = JSON.parse(s); write(); },
};

// ---------- পাতার লেখা ও অবস্থান ----------
let root = null, route = null, title = '', pending = null, sel = null, active = null, plain = false;
// notes.js এখানে নিজের কাজ বসায়: আঁকা, মোছা, "নোট" বোতাম
export const ext = { draw() {}, clear() {}, close() {}, note() {}, selected: () => null, hidePop: () => hide() };

export function textNodes(top = root, skip = SKIP) {
  const w = document.createTreeWalker(top, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement.closest(skip) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
  const list = []; let pos = 0, n;
  while ((n = w.nextNode())) { list.push({ n, s: pos, e: pos + n.length }); pos += n.length; }
  return list;
}
export const fullText = nodes => nodes.map(x => x.n.data).join('');

// আলাদা ঘর বা লাইনের লেখা তালিকায় " · " দিয়ে আলাদা দেখায়
function display(nodes, s, e) {
  let out = '', last = null;
  for (const x of nodes) {
    if (x.e <= s || x.s >= e) continue;
    const part = x.n.data.slice(Math.max(0, s - x.s), e - x.s);
    if (!part.trim()) continue;
    const b = x.n.parentElement.closest(BLOCK);
    out += (last && b !== last ? ' · ' : '') + part;
    last = b;
  }
  return out.replace(/\s+/g, ' ').trim();
}

// পরে যোগ হওয়া অংশ (লেখকের নাম, "বিস্তারিত") বাদ দিয়ে খোঁজা: পুরোনো দাগ এগুলোর দুপাশ জুড়ে থাকলেও যেন থেকে যায়
const ADDED = '.poet,.det';
function locateAcross(m, nodes) {
  const old = nodes.filter(x => !x.n.parentElement.closest(ADDED)), full = fullText(old);
  if (old.length === nodes.length) return null;
  const p = locate(m, full);
  if (!p) return null;
  const real = (i, end) => { let pos = 0; for (const x of old) { const len = x.e - x.s; if (end ? i <= pos + len : i < pos + len) return x.s + i - pos; pos += len; } };
  return [real(p[0]), real(p[1], true)];
}

const WORD = /[\p{L}\p{M}]/u;
export function locate(m, full, nodes, anywhere = true) {
  if (full.slice(m.s, m.e) === m.q && (full.slice(0, m.s).endsWith(m.pre) || full.startsWith(m.post, m.e))) return [m.s, m.e];
  let best = null;
  for (let i = full.indexOf(m.q); i >= 0; i = full.indexOf(m.q, i + 1)) {
    const near = (m.pre && full.slice(0, i).endsWith(m.pre) ? 1 : 0) + (m.post && full.startsWith(m.post, i + m.q.length) ? 1 : 0);
    if (!near && m.q.length < CTX) continue; // ছোট শব্দ অন্য জায়গায় মিললে ভুল দাগ পড়বে
    const d = Math.abs(i - m.s);
    if (!best || near > best.near || (near === best.near && d < best.d)) best = { i, near, d };
  }
  if (!best && anywhere) { // আশপাশের লেখা বদলে গেলেও ছোট শব্দটি পাতায় একবারই থাকলে সেটিই
    const at = [];
    for (let i = full.indexOf(m.q); i >= 0; i = full.indexOf(m.q, i + 1)) if (!WORD.test(full[i - 1] || ' ') || !WORD.test(m.q[0])) at.push(i);
    if (at.length === 1 && m.q.trim().length > 2) best = { i: at[0] };
  }
  return best ? [best.i, best.i + m.q.length] : nodes ? locateAcross(m, nodes) : null;
}

export const make = (nodes, full, s, e, c, old) => ({ id: old?.id || Date.now().toString(36) + Math.random().toString(36).slice(2, 7), s, e, c, q: full.slice(s, e), pre: full.slice(Math.max(0, s - CTX), s), post: full.slice(e, e + CTX), d: display(nodes, s, e), at: old?.at || Date.now() });

// ---------- আঁকা ----------
const seen = new MutationObserver(() => draw());
function draw() {
  if (!root?.isConnected) return;
  seen.disconnect();
  ext.clear();
  root.querySelectorAll('mark[data-m]').forEach(m => { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); });
  const list = state[route]?.m || [];
  if (list.length) {
    const nodes = textNodes(), full = fullText(nodes);
    const at = []; // লম্বা দাগ আগে; পাতা বদলে দুটি দাগ এক জায়গায় পড়লে ছোটটি আঁকা হয় না
    for (const m of [...list].sort((a, b) => b.q.length - a.q.length)) {
      const p = locate(m, full, nodes);
      if (p && !at.some(x => x.p[0] < p[1] && x.p[1] > p[0])) at.push({ m, p });
    }
    for (const { n, s, e } of nodes) {
      for (const { m, p } of at.filter(x => x.p[0] < e && x.p[1] > s).sort((a, b) => b.p[0] - a.p[0])) {
        const a = Math.max(p[0], s) - s, b = Math.min(p[1], e) - s;
        if (!n.data.slice(a, b).trim()) continue;
        const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b);
        const el = document.createElement('mark'); el.className = 'hl-' + m.c; el.dataset.m = m.id; r.surroundContents(el);
      }
    }
  }
  ext.draw();
  seen.observe(document.getElementById('app'), { childList: true, subtree: true });
}

export const redraw = () => draw();

// সিলেকশন থেকে [শুরু, শেষ]
export function selectedIn(top, nodes) {
  const g = getSelection();
  if (!g.rangeCount || g.isCollapsed) return null;
  const r = g.getRangeAt(0);
  if (!r.intersectsNode(top)) return null;
  const full = fullText(nodes);
  let s = Infinity, e = -1;
  for (const x of nodes) {
    if (!r.intersectsNode(x.n)) continue;
    const a = x.s + (x.n === r.startContainer ? r.startOffset : 0), b = x.n === r.endContainer ? x.s + r.endOffset : x.e;
    if (b > a) { s = Math.min(s, a); e = Math.max(e, b); }
  }
  while (s < e && /\s/.test(full[s])) s++;
  while (e > s && /\s/.test(full[e - 1])) e--;
  return e > s ? { s, e, q: full.slice(s, e), rect: r.getBoundingClientRect() } : null;
}
const selected = () => (root && !plain ? selectedIn(root, textNodes()) : null);

// [s, e] অংশ থেকে পুরোনো দাগ সরিয়ে, c থাকলে নতুন দাগ বসায়
function apply(s, e, c) {
  read();
  const nodes = textNodes(), full = fullText(nodes), page = state[route] || { m: [] };
  const rest = page.m.flatMap(m => {
    const p = locate(m, full, nodes);
    if (!p || p[1] <= s || p[0] >= e) return [m];
    return [[p[0], Math.min(s, p[1])], [Math.max(e, p[0]), p[1]]].filter(([a, b]) => b > a && full.slice(a, b).trim()).map(([a, b], i) => make(nodes, full, a, b, m.c, i ? null : m));
  });
  if (c) rest.push(make(nodes, full, s, e, c));
  rest.sort((a, b) => a.s - b.s);
  if (rest.length) state[route] = { t: title, m: rest }; else delete state[route];
  write();
}

// ---------- রঙের টুলবার ও ছোট বার্তা ----------
const pop = document.createElement('div');
pop.className = 'hl-pop'; pop.hidden = true; pop.setAttribute('role', 'toolbar'); pop.setAttribute('aria-label', 'দাগানোর রং');
pop.innerHTML = Object.entries(COLORS).map(([c, l]) => `<button type="button" class="hl-c hl-${c}" data-c="${c}" aria-label="${l} রঙে দাগান"></button>`).join('') + '<button type="button" class="hl-n" data-note>নোট</button><button type="button" class="hl-x" data-x>মুছুন</button>';
const toast = document.createElement('div');
toast.className = 'hl-toast'; toast.hidden = true; toast.setAttribute('role', 'status');
document.body.append(pop, toast);

let timer = 0;
function say(html, undo, ms = 4500) {
  clearTimeout(timer);
  toast.innerHTML = html + (undo ? ' <button type="button">ফেরান</button>' : '');
  if (undo) toast.querySelector('button').addEventListener('click', () => { undo(); toast.hidden = true; });
  toast.hidden = false;
  timer = setTimeout(() => { toast.hidden = true; }, ms);
}
export const notify = say;

let shownAt = 0;
function show(rect, current, colors = true) {
  ext.close();
  shownAt = scrollY; toast.hidden = true;
  pop.querySelector('.hl-x').hidden = !current;
  pop.querySelectorAll('.hl-c').forEach(b => { b.hidden = !colors; b.setAttribute('aria-pressed', b.dataset.c === current); });
  pop.hidden = false;
  pop.classList.toggle('dock', touch); // ফোনে নিজস্ব কপি-মেনুর সাথে ঠোকাঠুকি এড়াতে নিচে বসে
  if (touch) { pop.style.left = pop.style.top = ''; return; }
  const w = pop.offsetWidth, h = pop.offsetHeight, below = rect.bottom + 8;
  pop.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, rect.left + rect.width / 2 - w / 2))}px`;
  pop.style.top = `${Math.max(70, below + h < innerHeight ? below : Math.min(innerHeight - h - 8, rect.top - h - 8))}px`;
}
let noteSel = null, noteId = null; // "নোট" বোতাম চাপলে যেখানে বা যে নোট
function hide() { pop.hidden = true; sel = active = noteSel = noteId = null; }

let touch = matchMedia('(pointer: coarse)').matches, down = false, wait = 0;
const check = () => {
  if (down) return;
  const g = selected(), n = ext.selected();
  if (g || n) { show((g || n).rect, null, !!g); sel = g; noteSel = n; active = noteId = null; } else if (!active) hide();
};
addEventListener('pointerdown', e => {
  touch = e.pointerType !== 'mouse';
  if (e.target.closest?.('.hl-pop')) return;
  down = !touch;
  if (active) hide();
}, true);
addEventListener('pointerup', () => { down = false; clearTimeout(wait); wait = setTimeout(check, 10); }, true);
addEventListener('pointercancel', () => { down = false; }, true);
document.addEventListener('selectionchange', () => { clearTimeout(wait); wait = setTimeout(check, 180); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) hide(); });
addEventListener('scroll', () => { if (!touch && active && Math.abs(scrollY - shownAt) > 60) hide(); }, { passive: true });
pop.addEventListener('pointerdown', e => e.preventDefault()); // সিলেকশন যেন না হারায়
pop.addEventListener('mousedown', e => e.preventDefault());

pop.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || !root) return;
  if ('note' in b.dataset) { const at = { sel: noteSel, mark: active, id: noteId }; hide(); ext.note(at); return; }
  const before = marks.snapshot(), c = b.dataset.c, back = () => { marks.restore(before); draw(); };
  if (active) {
    const page = state[route], m = page?.m.find(x => x.id === active);
    if (m && c) { m.c = c; write(); } else if (m) marks.remove(route, active);
  } else if (sel) {
    if (fullText(textNodes()).slice(sel.s, sel.e) !== sel.q) { hide(); return; }
    apply(sel.s, sel.e, c);
  } else return;
  const removed = !c;
  getSelection().removeAllRanges(); hide(); draw();
  say(!savedOk ? 'এই ব্রাউজারে সেভ করা যাচ্ছে না, পাতা বন্ধ করলে দাগ থাকবে না।' : removed ? 'দাগ মুছে গেছে।' : 'দাগানো হয়েছে। <a href="#marks">সব দাগ দেখুন</a>', back);
});

// দাগে চাপ দিলে রং বদলানো বা মোছা
document.addEventListener('click', e => {
  const m = e.target.closest?.('mark[data-m]');
  if (!m || !root?.contains(m) || !getSelection().isCollapsed || m.closest('a')) return;
  if (m.closest('.selftest .ans:not(.shown)')) return;
  e.preventDefault(); // টিক-বাক্সের লেখায় চাপ দিলে টিক যেন না বদলায়
  const d = state[route]?.m.find(x => x.id === m.dataset.m);
  if (d) { clearTimeout(wait); show(m.getBoundingClientRect(), d.c); active = d.id; sel = noteSel = null; noteId = e.target.closest('note-t')?.dataset.n; }
});

addEventListener('storage', e => { if (e.key === KEY) { read(); draw(); } }); // অন্য ট্যাবে দাগালে

// ---------- রাউটার থেকে ডাকা হয় ----------
export const openAt = id => { pending = id; };
export function unmount() { seen.disconnect(); root = null; route = null; toast.hidden = true; hide(); }
// list: তালিকার পাতা, এখানে রং দেওয়া যায় না, শুধু নোট
export function mount(id, name, { list = false } = {}) {
  read(); plain = list;
  route = id; title = name;
  root = document.getElementById('lbody') || document.getElementById('app');
  draw();
  if (pending) {
    const els = document.querySelectorAll(`mark[data-m="${CSS.escape(pending)}"]`);
    pending = null;
    if (els.length) { els[0].scrollIntoView({ block: 'center' }); els.forEach(x => x.classList.add('hl-flash')); }
    else say('পাতার লেখা বদলেছে বা অন্য ভাগে আছে, তাই দাগটি এখানে দেখা যাচ্ছে না।');
    return;
  }
  try {
    if (!plain && !localStorage.getItem(HINT)) { localStorage.setItem(HINT, '1'); say('গুরুত্বপূর্ণ লাইন বা শব্দ সিলেক্ট করুন, দাগানোর রং আসবে।', null, 8000); }
  } catch { /* */ }
}
