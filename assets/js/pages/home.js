// প্রথম পাতা: কোথা থেকে শুরু, বিষয়গুলো, আজকের কুইজ, বিশ্লেষণের মূল কথা
import { bn, esc, app, setTitle } from '../lib/util.js';
import { progress } from '../lib/progress.js';
import { renderBlocks, wireBlocks, countQuiz } from '../lib/blocks.js';
import { loadAll } from '../data/subjects.js';
import { S, all, N } from '../data/exam.js';
import { pct } from '../lib/util.js';
import { subjectCard } from './learn.js';

// তারিখ ধরে প্রতিদিন একই ৫টি প্রশ্ন (দিন বদলালে বদলায়)
function dailyQuiz(subs) {
  const pool = [];
  subs.forEach(s => s.lessons.forEach(l => l.b.filter(b => b.k === 'quiz').forEach(b => b.x.forEach(q => pool.push([s, l, q])))));
  let seed = Number(new Date().toISOString().slice(0, 10).replace(/-/g, ''));
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const out = [];
  while (out.length < 5 && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  return out;
}

export async function home() {
  setTitle('');
  const subs = await loadAll();
  const L = subs.reduce((a, s) => a + s.lessons.length, 0);
  const Q = subs.reduce((a, s) => a + s.lessons.reduce((b, l) => b + countQuiz(l.b), 0), 0);
  const D = progress.totalDone();
  const last = progress.last();
  let cont = null;
  if (last) { const [sid, lid] = last.split('/'); const s = subs.find(x => x.id === sid); const l = s && s.lessons.find(x => x.id === lid); if (l) cont = { s, l }; }
  const first = subs[0], q5 = dailyQuiz(subs);
  const concept = pct(all[1] + all[2], N);
  app().innerHTML = `
  <section class="phero2 home">
    <p class="eyebrow">বিসিএস প্রিলিমিনারি ও লিখিত · লগইন ছাড়াই</p>
    <h1>কী পড়বেন, কীভাবে মনে রাখবেন: <span class="hl">বিষয় ধরে, টপিক ধরে</span></h1>
    <p class="mut intro">প্রতিটি টপিকে মাইন্ড ম্যাপ, ছক, টাইমলাইন আর মনে রাখার কৌশল, শেষে কুইজ। বিগত প্রিলির প্রশ্ন বিশ্লেষণ করে কোনটা বেশি গুরুত্বপূর্ণ তাও দেখানো আছে।</p>
    <div class="shero-cta">${cont ? `<a class="btn" href="#learn/${cont.s.id}/${cont.l.id}">চালিয়ে যান: ${esc(cont.l.t)} →</a>` : `<a class="btn" href="#learn/${first.id}/${first.lessons[0].id}">প্রথম টপিক শুরু করুন →</a>`}<a class="btn ghost" href="#learn">সব বিষয়</a></div>
    <div class="stats"><div><b>${bn(subs.length)}</b><span>বিষয়</span></div><div><b>${bn(L)}<i>+</i></b><span>টপিক</span></div><div><b>${bn(Q)}</b><span>কুইজের প্রশ্ন</span></div><div><b>${bn(D)}</b><span>আপনার শেষ করা</span></div></div>
  </section>

  <section class="sec"><div class="sech"><h2><span class="badge">০১</span>বিষয় বেছে নিন</h2><a class="more" href="#learn">শেখার পথ →</a></div>
    <div class="rows">${subs.map(subjectCard).join('')}</div></section>

  <section class="sec two">
    <div><div class="sech"><h2><span class="badge">০২</span>আজকের ৫ প্রশ্ন</h2><span class="mut">সব লেসন থেকে, প্রতিদিন নতুন</span></div>
      <div id="daily">${renderBlocks([{ k: 'quiz', x: q5.map(x => x[2]) }])}</div>
      <p class="src">${q5.map(([s, l], i) => `${bn(i + 1)}. <a href="#learn/${s.id}/${l.id}">${esc(l.t)}</a>`).join(' · ')}</p></div>
    <div><div class="sech"><h2><span class="badge">০৩</span>প্রশ্ন কেমন বদলাচ্ছে</h2><a class="more" href="#overview">পুরো বিশ্লেষণ →</a></div>
      <a class="card insight" href="#overview"><b class="bignum">${bn(concept)}%</b><span>৫০তম প্রিলির প্রশ্ন ধারণা আর হিসাব থেকে, শুধু মুখস্থ থেকে নয়। তাই প্রতিটি লেসনে "কেন" আর "কীভাবে চিনবেন" রাখা হয়েছে।</span></a>
      <div class="qlinks">
        <a class="card" href="#focus"><b>কী আগে পড়বেন</b><small>টপিক ধরে প্রত্যাশিত নম্বর</small></a>
        <a class="card" href="#lit"><b>সাহিত্য: কোনটা কতবার</b><small>১২টি প্রিলির প্রতিটি প্রশ্ন গুনে</small></a>
        <a class="card" href="#rev"><b>শেষ মুহূর্তের রিভিশন</b><small>বারবার আসা প্রশ্ন ও সাম্প্রতিক ঘটনা</small></a>
        <a class="card" href="#topics"><b>গুরুত্বপূর্ণ টপিক</b><small>প্রিলি তালিকা ও লিখিতের টার্ম</small></a>
      </div></div>
  </section>`;
  wireBlocks(document.getElementById('daily'));
}
