// দাগ ও নোট: সব পাতার দাগানো লেখা আর নিজের নোট এক জায়গায়
import { bn, esc, app, setTitle } from '../lib/util.js';
import { marks, COLORS, openAt, notify } from '../lib/marks.js';
import { notes, openNote } from '../lib/notes.js';

let pick = ''; // '' সব, 'n' শুধু নোট, নইলে দাগের রং

// [{ route, t, m: [দাগ], n: [নোট] }], সবশেষে বদলানো পাতা আগে
function merged() {
  const by = new Map(marks.pages().map(p => [p.route, { ...p, n: [] }]));
  for (const p of notes.pages()) by.set(p.route, { m: [], ...by.get(p.route), route: p.route, t: p.t, n: [...p.n].sort((a, b) => a.s - b.s) });
  const last = p => Math.max(...[...p.m, ...p.n].map(x => x.at));
  return [...by.values()].sort((a, b) => last(b) - last(a));
}
const quote = n => (n.q ? n.d || n.q : 'পুরো পাতার নোট');
const noteLi = (p, n) => `<li><a href="#${esc(p.route)}" data-note="${esc(n.id)}"><span class="mk-on">${esc(quote(n))}</span><span class="mk-note">${esc(n.x)}</span></a><button type="button" data-del="${esc(n.id)}" data-kind="n" data-r="${esc(p.route)}" aria-label="নোট মুছুন">মুছুন</button></li>`;
const markLi = (p, m) => `<li><a href="#${esc(p.route)}" data-go="${esc(m.id)}"><mark class="hl-${esc(m.c)}">${esc(m.d || m.q)}</mark></a><button type="button" data-del="${esc(m.id)}" data-r="${esc(p.route)}" aria-label="দাগ মুছুন">মুছুন</button></li>`;

export function marksPage() {
  setTitle('দাগ ও নোট');
  const pages = merged(), M = pages.flatMap(p => p.m), N = pages.flatMap(p => p.n), total = M.length + N.length;
  if (pick && !(pick === 'n' ? N.length : M.some(m => m.c === pick))) pick = '';
  const shown = pages.map(p => ({ ...p, m: p.m.filter(m => !pick || m.c === pick), n: !pick || pick === 'n' ? p.n : [] })).filter(p => p.m.length || p.n.length);
  const tab = (f, icon, l, n) => (n ? `<button type="button" data-f="${f}" aria-pressed="${pick === f}">${icon}${l} ${bn(n)}</button>` : '');
  app().innerHTML = `
  <section class="phero2"><p class="eyebrow">নিজের বাছাই</p><h1>দাগ ও নোট</h1>
    <p class="mut intro">${total ? `${bn(pages.length)}টি পাতায় ${[N.length && `${bn(N.length)}টি নোট`, M.length && `${bn(M.length)}টি দাগ`].filter(Boolean).join(' ও ')}। কোনোটায় চাপ দিলে সেই জায়গায় চলে যাবেন।` : 'এখনো কোনো দাগ বা নোট নেই।'}</p></section>
  ${total ? `<div class="mk-bar" role="group" aria-label="কী দেখবেন">${tab('', '', 'সব', total)}${tab('n', '<i class="nt-i"></i>', 'নোট', N.length)}${Object.entries(COLORS).map(([c, l]) => tab(c, `<i class="hl-${c}"></i>`, l, M.filter(m => m.c === c).length)).join('')}<button type="button" class="mk-copy" data-copy>সব কপি করুন</button></div>
  ${shown.map(p => `<section class="card mk-page"><h2><a href="#${esc(p.route)}">${esc(p.t)}</a></h2><ul>${p.n.map(n => noteLi(p, n)).join('')}${p.m.map(m => markLi(p, m)).join('')}</ul></section>`).join('')}
  <p class="src">দাগ ও নোট শুধু এই ব্রাউজারে থাকে। অন্য ফোন বা কম্পিউটারে দেখা যাবে না, আর ব্রাউজারের ডেটা মুছলে হারিয়ে যাবে।</p>`
    : `<div class="card mk-how"><h2>কীভাবে নোট লিখবেন</h2><ol><li>যেকোনো পাতায় নিচের ডান কোণের "নোট" বোতাম চাপুন।</li><li>যে শব্দে বা জায়গায় নোট রাখবেন, সেখানে চাপ দিয়ে লিখুন। নিজে থেকেই সেভ হয়।</li></ol><h2>কীভাবে দাগাবেন</h2><ol><li>যেকোনো টপিক খুলে গুরুত্বপূর্ণ লাইন বা শব্দ সিলেক্ট করুন। ফোনে লেখার ওপর আঙুল চেপে ধরুন।</li><li>হলুদ, সবুজ বা গোলাপি রং বেছে নিন, অথবা "নোট" চাপুন।</li><li>দাগ মুছতে বা রং বদলাতে দাগের ওপর চাপ দিন।</li></ol><a class="btn" href="#learn">টপিক বেছে নিন →</a></div>`}`;
  app().onclick = async e => {
    if (!app().querySelector('.mk-bar')) return;
    const go = e.target.closest('[data-go]'), nt = e.target.closest('[data-note]'), f = e.target.closest('[data-f]'), d = e.target.closest('[data-del]');
    const again = () => { if (location.hash === '#marks') marksPage(); };
    if (go) openAt(go.dataset.go);
    else if (nt) openNote(nt.dataset.note);
    else if (f) { pick = f.dataset.f; marksPage(); }
    else if (d && d.dataset.kind === 'n') {
      const p = pages.find(x => x.route === d.dataset.r), n = p.n.find(x => x.id === d.dataset.del);
      notes.remove(p.route, n.id); marksPage(); notify('নোট মুছে গেছে।', () => { notes.put(p.route, p.t, n); again(); });
    } else if (d) { const before = marks.snapshot(); marks.remove(d.dataset.r, d.dataset.del); marksPage(); notify('দাগ মুছে গেছে।', () => { marks.restore(before); again(); }); }
    else if (e.target.closest('[data-copy]')) {
      const text = shown.map(p => `${p.t}\n${[...p.n.map(n => `- ${quote(n)}\n  নোট: ${n.x}`), ...p.m.map(m => `- ${m.d || m.q}`)].join('\n')}`).join('\n\n');
      try { await navigator.clipboard.writeText(text); notify('সব দাগ ও নোট কপি হয়েছে।'); } catch { notify('কপি করা গেল না।'); }
    }
  };
}
