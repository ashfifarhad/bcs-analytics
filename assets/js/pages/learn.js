// শেখার পাতা: সব বিষয়, একটি বিষয়ের শেখার পথ, আর একটি লেসন
import { bn, esc, md, app, setTitle } from '../lib/util.js';
import { progress } from '../lib/progress.js';
import { renderBlocks, wireBlocks, countQuiz } from '../lib/blocks.js';
import { SUBJECTS, loadSubject, loadAll } from '../data/subjects.js';
import { IMP } from '../data/imp.js';
import { S } from '../data/exam.js';

const stars = n => `<span class="stars" aria-label="গুরুত্ব ${bn(n)}/৩">${'★'.repeat(n)}<span>${'★'.repeat(3 - n)}</span></span>`;
const ring = (done, total, color) => {
  const p = total ? done / total : 0, r = 22, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 52 52" role="img" aria-label="${bn(done)} / ${bn(total)} লেসন শেষ"><circle cx="26" cy="26" r="${r}" class="ring-bg"/><circle cx="26" cy="26" r="${r}" stroke="${color}" stroke-dasharray="${(p * c).toFixed(1)} ${c.toFixed(1)}" class="ring-fg"/><text x="26" y="30" text-anchor="middle">${bn(Math.round(p * 100))}%</text></svg>`;
};
const bar = (done, total, color) => `<span class="pbar"><i style="width:${total ? (done / total) * 100 : 0}%;background:${color}"></i></span>`;
const KINDS = { map: 'মাইন্ড ম্যাপ', table: 'ছক', grid: 'ছক', time: 'টাইমলাইন', pairs: 'ফ্ল্যাশকার্ড', rtable: 'নিয়ম', steps: 'ধাপে ধাপে', compare: 'তুলনা', terms: 'লিখিতের টার্ম', facts: 'তথ্য', bank: 'বিগত প্রশ্ন', wq: 'লিখিত উত্তর', frame: 'বাক্যের ছাঁচ' };
const kinds = l => [...new Set(l.b.map(b => KINDS[b.k]).filter(Boolean))].slice(0, 3);

export const METHODS = [
  ['মাইন্ড ম্যাপ', 'মাঝখানে লেখক বা মূল শব্দ, চারপাশে ডালে বই, চরিত্র, সাল। এক পাতায় একটা ম্যাপ, ছয়টার বেশি ডাল নয়।'],
  ['গল্প বা বাক্য বানান', 'তালিকাকে একটা অদ্ভুত বাক্যে গাঁথুন। অদ্ভুত হলে মনে থাকে বেশি।'],
  ['আদ্যক্ষর', 'প্রতিটির প্রথম অক্ষর নিয়ে একটা শব্দ বা বাক্য।'],
  ['নিজে পরীক্ষা নিন', 'লেসনে "উত্তর লুকান" চালু করে প্রতিটি ডাল নিজে বলার চেষ্টা করুন, তারপর চাপ দিয়ে মিলিয়ে নিন।'],
  ['১-৩-৭-২১ দিনে ফিরে পড়া', 'নতুন লেসন পড়ার ১, ৩, ৭ আর ২১ দিন পরে কুইজটা আবার দিন।'],
];

// ---------- সব বিষয় ----------
export async function learnHub() {
  setTitle('শিখুন');
  const subs = await loadAll();
  const L = subs.reduce((a, s) => a + s.lessons.length, 0);
  const D = subs.reduce((a, s) => a + progress.countDone(s.id, s.lessons), 0);
  app().innerHTML = `
  <section class="phero2">
    <p class="eyebrow">শেখার পথ</p><h1>১২টি বিষয়, <span class="hl">${bn(L)}টি টপিক</span></h1>
    <p class="mut intro">বিষয় বেছে নিন, তারপর টপিক ধরে এগোন। প্রতিটি টপিকে মাইন্ড ম্যাপ, ছক বা টাইমলাইন, মনে রাখার কৌশল আর শেষে কুইজ। আপনার অগ্রগতি এই ব্রাউজারেই থাকে, লগইন লাগে না।</p>
    <div class="stats"><div><b>${bn(subs.length)}</b><span>বিষয়</span></div><div><b>${bn(L)}</b><span>টপিক</span></div><div><b>${bn(D)}<i>/${bn(L)}</i></b><span>আপনার শেষ</span></div></div>
  </section>
  <div class="rows">${subs.map(subjectCard).join('')}</div>
  <section class="sec"><div class="sech"><h2><span class="badge">০২</span>মুখস্থ করার ৫টি কৌশল</h2><span class="mut">প্রতিটি লেসনে এগুলোই কাজে লাগানো হয়েছে</span></div>
  <div class="methods">${METHODS.map((m, i) => `<div class="card"><span class="n">${bn(i + 1)}</span><h4>${esc(m[0])}</h4><p>${esc(m[1])}</p></div>`).join('')}</div></section>`;
}

export function subjectCard(s, i) {
  const d = progress.countDone(s.id, s.lessons), n = s.lessons.length;
  const q = s.lessons.reduce((a, l) => a + countQuiz(l.b), 0);
  return `<a class="row" href="#learn/${s.id}">
    <span class="row-n">${bn(String(i + 1).padStart(2, '0'))}</span>
    <span class="row-b"><b>${esc(s.name)}</b><small>${esc(s.desc)}</small></span>
    <span class="row-m"><span>${bn(n)}টি টপিক · ${bn(q)} প্রশ্ন</span>${d ? bar(d, n, 'var(--teal)') + `<small>${bn(d)} / ${bn(n)} শেষ</small>` : ''}</span>
    <span class="row-go" aria-hidden="true">→</span></a>`;
}

// ---------- একটি বিষয় ----------
export async function subjectPage(id) {
  const s = await loadSubject(id);
  if (!s) return learnHub();
  setTitle(s.name);
  const done = progress.countDone(s.id, s.lessons), n = s.lessons.length;
  const next = s.lessons.find(l => !progress.isDone(s.id, l.id)) || s.lessons[0];
  const exam = S.find(x => x.id === s.ana), imp = IMP[s.ana];
  let k = 0;
  app().innerHTML = `
  <nav class="crumbs" aria-label="অবস্থান"><a href="#learn">শিখুন</a><span>›</span><span>${esc(s.name)}</span></nav>
  <section class="phero2">
    <p class="eyebrow">${esc(s.en)}</p>
    <h1>${esc(s.name)}</h1>
    <p class="mut intro">${md(s.intro || s.desc)}</p>
    <div class="shero-cta"><a class="btn" href="#learn/${s.id}/${next.id}">${done ? 'চালিয়ে যান' : 'শুরু করুন'}: ${esc(next.t)} →</a>${exam ? `<a class="btn ghost" href="#${exam.id}">এই বিষয়ের প্রশ্ন বিশ্লেষণ</a>` : ''}</div>
    <div class="stats"><div><b>${bn(n)}</b><span>টপিক</span></div><div><b>${bn(s.lessons.reduce((a, l) => a + countQuiz(l.b), 0))}</b><span>কুইজের প্রশ্ন</span></div><div><b>${bn(done)}<i>/${bn(n)}</i></b><span>আপনার শেষ</span></div>${exam ? `<div><b>${bn(exam.m[1])}</b><span>৫০তমে নম্বর${['bangla', 'english', 'math'].includes(s.ana) ? ' (পুরো বিষয়)' : ''}</span></div>` : ''}</div>
  </section>
  <div class="split">
    <div class="path">${s.units.map((u, ui) => `<section class="unit"><div class="unit-h"><span class="unit-n">${bn(String(ui + 1).padStart(2, '0'))}</span><h2>${esc(u.t)}</h2>${u.s ? `<p class="mut">${md(u.s)}</p>` : ''}</div>
      <ol class="rows">${u.lessons.map(l => { k++; const dn = progress.isDone(s.id, l.id), q = progress.quiz(s.id, l.id);
        return `<li><a class="row ${dn ? 'done' : ''}" href="#learn/${s.id}/${l.id}"><span class="row-n">${dn ? '✓' : bn(String(k).padStart(2, '0'))}</span>
        <span class="row-b"><b>${esc(l.t)}</b><small>${md(l.s || '')}</small><span class="chips">${kinds(l).map(c => `<i>${c}</i>`).join('')}${countQuiz(l.b) ? `<i>${bn(countQuiz(l.b))}টি প্রশ্ন${q ? ` · পেয়েছেন ${bn(q[0])}` : ''}</i>` : ''}</span></span>
        <span class="row-m">${stars(l.lvl || 2)}</span><span class="row-go" aria-hidden="true">→</span></a></li>`; }).join('')}</ol></section>`).join('')}</div>
    <aside class="side">
      ${imp ? `<div class="card"><h3>প্রিলিতে কোন টপিক আগে</h3><ol class="mini">${imp.pre.slice(0, 8).map(r => `<li><span>${esc(r[0])}</span>${stars(r[2])}</li>`).join('')}</ol><p class="src">★ আমাদের আনুমানিক গুরুত্ব, ৩৫–৫০তম প্রিলি দেখে। <a href="#topics-${s.ana}">পুরো তালিকা ও লিখিতের টার্ম →</a></p></div>` : ''}
      <div class="card"><h3>কীভাবে পড়বেন</h3><ol class="mini plain"><li>লেসন পড়ুন, ম্যাপের ডালগুলো জোরে বলুন</li><li>"উত্তর লুকান" চালু করে নিজে মনে করুন</li><li>শেষে কুইজ দিন, তারপর "পড়া শেষ" চাপুন</li><li>১, ৩, ৭ আর ২১ দিন পরে কুইজটা আবার</li></ol></div>
    </aside>
  </div>`;
}

// ---------- একটি লেসন ----------
export async function lessonPage(sid, lid) {
  const s = await loadSubject(sid);
  if (!s) return learnHub();
  const i = s.lessons.findIndex(l => l.id === lid);
  if (i < 0) return subjectPage(sid);
  const l = s.lessons[i], prev = s.lessons[i - 1], next = s.lessons[i + 1];
  setTitle(`${l.t} · ${s.name}`);
  progress.visit(sid, lid);
  const nq = countQuiz(l.b);
  const done = () => progress.countDone(s.id, s.lessons);
  let unit = '';
  const side = s.lessons.map((x, j) => { const h = x.unit !== unit ? `<li class="u">${esc(x.unit)}</li>` : ''; unit = x.unit;
    return h + `<li><a href="#learn/${s.id}/${x.id}" ${j === i ? 'aria-current="page"' : ''} class="${progress.isDone(s.id, x.id) ? 'done' : ''}"><span class="dot"></span>${esc(x.t)}</a></li>`; }).join('');
  app().innerHTML = `
  <div class="lesson-wrap">
    <aside class="lside"><a class="lside-h" href="#learn/${s.id}"><span class="glyph sm">${esc(s.glyph)}</span><span><b>${esc(s.name)}</b><small id="lsd">${bn(done())} / ${bn(s.lessons.length)} শেষ</small></span></a>
      ${bar(done(), s.lessons.length, s.color)}<ol class="lnav">${side}</ol></aside>
    <article class="lesson">
      <nav class="crumbs" aria-label="অবস্থান"><a href="#learn">শিখুন</a><span>›</span><a href="#learn/${s.id}">${esc(s.name)}</a><span>›</span><span>${esc(l.unit)}</span></nav>
      <header class="lhead"><p class="eyebrow">টপিক ${bn(i + 1)} / ${bn(s.lessons.length)}</p><h1>${esc(l.t)}</h1>${l.s ? `<p class="mut">${md(l.s)}</p>` : ''}
        <div class="lmeta">${stars(l.lvl || 2)}<span>${bn(l.b.length)}টি অংশ</span>${nq ? `<span>${bn(nq)}টি প্রশ্ন</span>` : ''}
        <button type="button" class="toggle" id="selftest" aria-pressed="false">উত্তর লুকান (নিজে পরীক্ষা)</button></div></header>
      <div class="lbody" id="lbody">${renderBlocks(l.b)}</div>
      <div class="ldone"><button type="button" class="btn" id="donebtn" aria-pressed="${progress.isDone(sid, lid)}">${progress.isDone(sid, lid) ? '✓ পড়া শেষ' : 'পড়া শেষ হিসেবে চিহ্নিত করুন'}</button></div>
      <nav class="pn">${prev ? `<a class="card" href="#learn/${s.id}/${prev.id}"><small>← আগের টপিক</small><b>${esc(prev.t)}</b></a>` : '<span></span>'}${next ? `<a class="card" href="#learn/${s.id}/${next.id}"><small>পরের টপিক →</small><b>${esc(next.t)}</b></a>` : `<a class="card" href="#learn/${s.id}"><small>বিষয় শেষ →</small><b>${esc(s.name)}-এর সব টপিক</b></a>`}</nav>
    </article>
  </div>`;
  const body = document.getElementById('lbody');
  wireBlocks(body, { onQuiz: (ok, n) => progress.setQuiz(sid, lid, ok, n) });
  const st = document.getElementById('selftest');
  st.addEventListener('click', () => { const on = body.classList.toggle('selftest'); st.setAttribute('aria-pressed', on); body.querySelectorAll('.ans.shown').forEach(a => a.classList.remove('shown')); });
  const db = document.getElementById('donebtn');
  db.addEventListener('click', () => {
    const d = progress.toggle(sid, lid);
    db.setAttribute('aria-pressed', d); db.textContent = d ? '✓ পড়া শেষ' : 'পড়া শেষ হিসেবে চিহ্নিত করুন';
    const a = document.querySelector('.lnav a[aria-current]'); if (a) a.classList.toggle('done', d);
    document.getElementById('lsd').textContent = `${bn(done())} / ${bn(s.lessons.length)} শেষ`;
    document.querySelector('.lside .pbar i').style.width = `${(done() / s.lessons.length) * 100}%`;
  });
}
