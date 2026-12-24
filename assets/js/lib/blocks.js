// লেসনের প্রতিটি অংশ ("ব্লক") কীভাবে আঁকা হবে।
// ব্লকের ধরন k দিয়ে চেনা যায়; নিচে প্রতিটির আকার লেখা আছে।
import { bn, esc, md } from './util.js';

const head = h => (h ? `<h3 class="blk-h">${md(h)}</h3>` : '');
const ans = s => `<span class="ans" tabindex="0">${md(s)}</span>`;
const cell = s => { const [m, n] = s.split('\n'); return ans(m) + (n ? `<small class="mn">${md(n)}</small>` : ''); };
const hl = (w, p) => {
  if (!p) return esc(w);
  const i = w.indexOf(p);
  return i < 0 ? esc(w) : esc(w.slice(0, i)) + '<em>' + esc(p) + '</em>' + esc(w.slice(i + p.length));
};

const CARD_TONE = { 'ভুল': 'bad', 'ফাঁদ': 'bad', 'মনে রাখুন': 'mem', 'বিস্তারিত': 'det' };
const CARD_OPEN = new Set(['সারমর্ম', 'বিস্তারিত', 'উদাহরণ', 'প্রশ্ন']); // "উত্তর লুকান" চালু থাকলেও এগুলো দেখা যায়
const cardLine = ([l, v]) => l
  ? `<p${CARD_TONE[l] ? ` class="${CARD_TONE[l]}"` : ''}><b class="lab">${md(l)}:</b> ${CARD_OPEN.has(l) ? md(v) : ans(v)}</p>`
  : `<p class="cont">${ans(v)}</p>`;

const R = {
  // {k:'p', x:'লেখা'}
  p: b => `<p class="lead">${md(b.x)}</p>`,

  // {k:'map', h:'কেন্দ্র', s:'ব্যাখ্যা', b:[[শাখা, তথ্য]], t:'মনে রাখার সূত্র'}
  map: b => `<article class="blk mm">
    <div class="mmrow"><div class="hub"><b>${md(b.h)}</b>${b.s ? `<span>${md(b.s)}</span>` : ''}</div>
    <ul class="brs">${b.b.map(([k, v]) => `<li><b>${md(k)}</b> ${ans(v)}</li>`).join('')}</ul></div>
    ${b.t ? `<div class="tip"><b>মনে রাখুন:</b> ${md(b.t)}</div>` : ''}</article>`,

  // {k:'facts', h, x:[[প্রশ্ন/বিষয়, উত্তর]]}
  facts: b => `<section class="blk card">${head(b.h)}<dl class="kv">${b.x.map(([k, v]) => `<dt>${md(k)}</dt><dd>${ans(v)}</dd>`).join('')}</dl></section>`,

  // {k:'table', h, c:[কলাম], r:[[সারি]], n:'নোট', nb:1 হলে প্রথম কলাম গাঢ় নয়}। ঘরে \n দিলে পরের অংশ ছোট নোট হয়
  table: b => `<section class="blk card">${head(b.h)}<div class="scroll"><table class="tbl${b.nb ? ' nb' : ''}${b.c.length > 3 ? ' wide' : ''}"><thead><tr>${b.c.map(c => `<th>${md(c)}</th>`).join('')}</tr></thead>
    <tbody>${b.r.map(r => `<tr>${r.map((c, i) => `<td>${i ? cell(c) : md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.n ? `<p class="src">${md(b.n)}</p>` : ''}</section>`,

  // {k:'gloss', h, x:[[শব্দ, অর্থ]]}: লম্বা তালিকা, দুই কলামে
  gloss: b => `<section class="blk card">${head(b.h)}<dl class="gloss">${b.x.map(([w, m]) => `<div><dt>${md(w)}</dt><dd>${ans(m)}</dd></div>`).join('')}</dl></section>`,

  // {k:'count', h, x:[[নাম, সংখ্যা]], n:'নোট'}: সংখ্যার তুলনা, আনুভূমিক বারে
  count: b => { const max = Math.max(...b.x.map(r => r[1])); return `<section class="blk card">${head(b.h)}<ul class="count">${b.x.map(([l, v]) => `<li><span>${md(l)}</span><span class="track"><i style="width:${(v / max) * 100}%"></i></span><b>${bn(v.toLocaleString('en-IN'))}</b></li>`).join('')}</ul>${b.n ? `<p class="src">${md(b.n)}</p>` : ''}</section>`; },

  // {k:'card', h:'বই বা নিয়মের নাম', s:'ধরন', x:[[লেবেল, লেখা]], f:'<svg>'}: চরিত্র, নিয়ম, প্রশ্ন, সমাধান ইত্যাদি। লেবেল '' হলে আগের লাইনের পরের ধাপ
  card: b => `<article class="blk note-card"><header><h3>${md(b.h)}</h3>${b.s ? `<span>${md(b.s)}</span>` : ''}</header>${b.f ? `<div class="fig" role="img" aria-label="${esc(b.h)}">${b.f}</div>` : ''}${b.x.map(cardLine).join('')}</article>`,

  // {k:'poet', x:'লেখকের নাম', s:'জন্ম-মৃত্যু | পরিচয়'}: এর ঠিক পরের card-গুলো এই লেখকের, একসঙ্গে ঘিরে দেখানো হয়
  poet: b => `<header class="poet"><h2>${md(b.x)}</h2>${b.s ? `<p>${md(b.s)}</p>` : ''}</header>`,

  // {k:'band', x}: পাতার ভেতরে বড় ভাগের শিরোনাম / {k:'note', x}: ছোট নোট
  band: b => `<h2 class="blk blk-band">${md(b.x)}</h2>`,
  note: b => `<p class="src note-l">${md(b.x)}</p>`,

  // {k:'time', h, x:[[সাল, ঘটনা]]}
  time: b => `<section class="blk card">${head(b.h)}<ol class="tl">${b.x.map(([y, t]) => `<li><b>${md(y)}</b><span>${ans(t)}</span></li>`).join('')}</ol></section>`,

  // {k:'pairs', h, x:[[সামনে, পেছনে]]}: ক্লিক করলে উল্টায়
  pairs: b => `<section class="blk">${head(b.h)}<div class="flips">${b.x.map(([a, c]) => `<button type="button" class="flip"><span class="f">${md(a)}</span><span class="bk">${md(c)}</span></button>`).join('')}</div><p class="src">কার্ডে চাপ দিন, উল্টো পাশে উত্তর।</p></section>`,

  // {k:'compare', h, x:[{t:'শিরোনাম', i:['তথ্য']}]}
  compare: b => `<section class="blk">${head(b.h)}<div class="cmpcols">${b.x.map(c => `<div class="card"><h4>${md(c.t)}</h4><ul>${c.i.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div></section>`,

  // {k:'list', h, x:['তথ্য']}
  list: b => `<section class="blk card">${head(b.h)}<ul class="dots">${b.x.map(i => `<li>${md(i)}</li>`).join('')}</ul></section>`,

  // {k:'steps', h, x:[[ধাপ, ব্যাখ্যা, উদাহরণ]]}
  steps: b => `<section class="blk">${head(b.h)}<div class="steps">${b.x.map(([t, d, e], i) => `<div class="card step"><span class="n">${bn(i + 1)}</span><h4>${md(t)}</h4><p>${md(d)}</p>${e ? `<div class="ex">${md(e)}</div>` : ''}</div>`).join('')}</div></section>`,

  // {k:'tip', x} / {k:'trap', x}
  tip: b => `<div class="blk callout tip-c"><b>মনে রাখার কৌশল</b><p>${md(b.x)}</p></div>`,
  trap: b => `<div class="blk callout trap-c"><b>যেখানে ভুল হয়</b><p>${md(b.x)}</p></div>`,

  // {k:'rule', q, r, w:[[শব্দ, রঙ করার অংশ]], x}
  rule: b => `<article class="blk sp"><h3>${md(b.q)}</h3><div class="rulebox">${md(b.r)}</div>
    <div class="wgrid">${b.w.map(w => `<span>${hl(w[0], w[1])}</span>`).join('')}</div>${b.x ? `<div class="tip"><b>সাবধান:</b> ${md(b.x)}</div>` : ''}</article>`,

  // {k:'words', h, x:['শব্দ']}
  words: b => `<section class="blk card">${head(b.h)}<div class="wgrid big">${b.x.map(w => `<span>${md(w)}</span>`).join('')}</div></section>`,

  // {k:'terms', x:[[অংশ, টার্ম, ইংরেজি, মানে, তথ্য, যে প্রশ্নে লিখবেন]]}
  terms: b => `<section class="blk">${head(b.h)}<div class="terms">${b.x.map(w => `<article class="term"><div class="tg"><span>${esc(w[0])}</span></div><h3>${esc(w[1])}</h3><div class="en">${esc(w[2])}</div><p>${esc(w[3])}</p><dl><dt>তথ্য</dt><dd>${esc(w[4])}</dd><dt>যে প্রশ্নে লিখবেন</dt><dd>${esc(w[5])}</dd></dl></article>`).join('')}</div></section>`,

  // {k:'quiz', x:[[প্রশ্ন, [বিকল্প], সঠিক সূচক, ব্যাখ্যা]]}
  quiz: b => `<section class="blk quizset" data-n="${b.x.length}"><div class="quiz-h"><h3>নিজেকে যাচাই</h3><span class="score">০ / ${bn(b.x.length)}</span></div>
    ${b.x.map(([q, o, a, w], i) => `<div class="q" data-a="${a}"><p><b>${bn(i + 1)}.</b> ${md(q)}</p><div class="opts">${o.map((x, j) => `<button type="button" data-j="${j}">${md(x)}</button>`).join('')}</div>${w ? `<p class="why" hidden>${md(w)}</p>` : ''}</div>`).join('')}</section>`,
};

export function renderBlocks(blocks) {
  let html = '', open = false;
  for (const b of blocks) {
    if (open && b.k !== 'card') { html += '</section>'; open = false; }
    if (b.k === 'poet') { html += '<section class="blk poet-set">'; open = true; }
    html += R[b.k] ? R[b.k](b) : '';
  }
  return html + (open ? '</section>' : '');
}

export const countQuiz = blocks => blocks.filter(b => b.k === 'quiz').reduce((a, b) => a + b.x.length, 0);

// ক্লিক-নির্ভর অংশগুলো চালু করে। onQuiz(সঠিক, মোট) প্রতিটি উত্তরের পরে ডাকা হয়।
export function wireBlocks(root, { onQuiz } = {}) {
  root.addEventListener('click', e => {
    const f = e.target.closest('.flip');
    if (f) { f.classList.toggle('on'); return; }
    const a = e.target.closest('.ans');
    if (a && root.classList.contains('selftest')) { a.classList.add('shown'); return; }
    const btn = e.target.closest('.q .opts button');
    if (!btn) return;
    const q = btn.closest('.q');
    if (q.dataset.done) return;
    const right = +q.dataset.a, j = +btn.dataset.j;
    q.dataset.done = j === right ? 'ok' : 'no';
    q.querySelectorAll('.opts button').forEach((x, k) => {
      x.disabled = true;
      if (k === right) x.classList.add('right');
      else if (k === j) x.classList.add('wrong');
    });
    const why = q.querySelector('.why'); if (why) why.hidden = false;
    const set = q.closest('.quizset');
    const ok = set.querySelectorAll('.q[data-done=ok]').length, n = +set.dataset.n;
    set.querySelector('.score').textContent = `${bn(ok)} / ${bn(n)}`;
    if (onQuiz) {
      const all = root.querySelectorAll('.q').length;
      const answered = root.querySelectorAll('.q[data-done]').length;
      if (answered === all) onQuiz(root.querySelectorAll('.q[data-done=ok]').length, all);
    }
  });
  root.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('ans')) { e.preventDefault(); e.target.classList.add('shown'); }
  });
}
