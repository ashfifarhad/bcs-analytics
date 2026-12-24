// আমার দাগ: সব পাতার দাগানো লেখা এক জায়গায়
import { bn, esc, app, setTitle } from '../lib/util.js';
import { marks, COLORS, openAt, notify } from '../lib/marks.js';

let color = '';

export function marksPage() {
  setTitle('আমার দাগ');
  const pages = marks.pages(), all = pages.flatMap(p => p.m);
  if (color && !all.some(m => m.c === color)) color = '';
  const shown = pages.map(p => ({ ...p, m: p.m.filter(m => !color || m.c === color) })).filter(p => p.m.length);
  app().innerHTML = `
  <section class="phero2"><p class="eyebrow">নিজের বাছাই</p><h1>আমার দাগ</h1>
    <p class="mut intro">${all.length ? `${bn(pages.length)}টি পাতায় ${bn(all.length)}টি দাগ। কোনো লেখায় চাপ দিলে সেই জায়গায় চলে যাবেন।` : 'এখনো কিছু দাগানো হয়নি।'}</p></section>
  ${all.length ? `<div class="mk-bar" role="group" aria-label="রং বাছুন"><button type="button" data-f="" aria-pressed="${!color}">সব ${bn(all.length)}</button>${Object.entries(COLORS).map(([c, l]) => { const n = all.filter(m => m.c === c).length; return n ? `<button type="button" data-f="${c}" aria-pressed="${color === c}"><i class="hl-${c}"></i>${l} ${bn(n)}</button>` : ''; }).join('')}<button type="button" class="mk-copy" data-copy>সব কপি করুন</button></div>
  ${shown.map(p => `<section class="card mk-page"><h2><a href="#${esc(p.route)}">${esc(p.t)}</a></h2><ul>${p.m.map(m => `<li><a href="#${esc(p.route)}" data-go="${esc(m.id)}"><mark class="hl-${esc(m.c)}">${esc(m.d || m.q)}</mark></a><button type="button" data-del="${esc(m.id)}" data-r="${esc(p.route)}" aria-label="দাগ মুছুন">মুছুন</button></li>`).join('')}</ul></section>`).join('')}
  <p class="src">দাগগুলো শুধু এই ব্রাউজারে থাকে। অন্য ফোন বা কম্পিউটারে দেখা যাবে না, আর ব্রাউজারের ডেটা মুছলে হারিয়ে যাবে।</p>`
    : `<div class="card mk-how"><h2>কীভাবে দাগাবেন</h2><ol><li>যেকোনো টপিক খুলে গুরুত্বপূর্ণ লাইন বা শব্দ সিলেক্ট করুন। ফোনে লেখার ওপর আঙুল চেপে ধরুন।</li><li>হলুদ, সবুজ বা গোলাপি রং বেছে নিন।</li><li>দাগ মুছতে বা রং বদলাতে দাগের ওপর চাপ দিন।</li></ol><a class="btn" href="#learn">টপিক বেছে নিন →</a></div>`}`;
  app().onclick = async e => {
    if (!app().querySelector('.mk-bar')) return;
    const go = e.target.closest('[data-go]'), f = e.target.closest('[data-f]'), d = e.target.closest('[data-del]');
    if (go) openAt(go.dataset.go);
    else if (f) { color = f.dataset.f; marksPage(); }
    else if (d) { const before = marks.snapshot(); marks.remove(d.dataset.r, d.dataset.del); marksPage(); notify('দাগ মুছে গেছে।', () => { marks.restore(before); if (location.hash === '#marks') marksPage(); }); }
    else if (e.target.closest('[data-copy]')) {
      const text = shown.map(p => `${p.t}\n${p.m.map(m => `- ${m.d || m.q}`).join('\n')}`).join('\n\n');
      try { await navigator.clipboard.writeText(text); notify('সব দাগানো লেখা কপি হয়েছে।'); } catch { notify('কপি করা গেল না।'); }
    }
  };
}
