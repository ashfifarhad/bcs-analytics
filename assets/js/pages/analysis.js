// বিশ্লেষণের পাতা: সারসংক্ষেপ, বিষয়ভিত্তিক বিশ্লেষণ, অগ্রাধিকার, বিশেষ বিশ্লেষণ, টপিক তালিকা, সাহিত্যের গণনা
import { bn, esc, pct } from '../lib/util.js';
import { S, papers, tot, sorted, share, stk, legend, all, N } from '../data/exam.js';
import { SYN, CONF, TERMS, GOV } from '../data/deep.js';
import { IMP } from '../data/imp.js';
import { LIT, LITX } from '../data/lit.js';

const app = document.getElementById('app');
const state = {};

export function overview(){
  const ranked=[...S].sort((a,b)=>share(b).C+share(b).K-share(a).C-share(a).K);
  app.innerHTML=`
  <div class="hero">
    <div class="card">
      <div class="eyebrow">বিসিএস প্রিলিমিনারি · ৩৫তম–৫০তম</div>
      <h1>৫০তম প্রিলিতে <span class="hl">${bn(pct(all[1]+all[2],N))}%</span> প্রশ্ন ধারণা ও হিসাব থেকে</h1>
      <p class="mut">৫০তমের ২০০টি প্রশ্ন একটি একটি করে ধরনে ভাগ করা, আর ১২টি সাধারণ প্রিলির টপিক র‍্যাংকিং। যেকোনো বিষয়ে ক্লিক করে বিস্তারিত বিশ্লেষণ দেখুন।</p>
      <div class="big">
        <div style="background:var(--red)"><b>${bn(all[0])}</b><span>মুখস্থ তথ্য · ${bn(pct(all[0],N))}%</span></div>
        <div style="background:var(--deep)"><b>${bn(all[1])}</b><span>ধারণা · ${bn(pct(all[1],N))}%</span></div>
        <div style="background:light-dark(#b8852a,#9c7424)"><b>${bn(all[2])}</b><span>হিসাব · ${bn(pct(all[2],N))}%</span></div>
      </div>
    </div>
    <div class="card">
      <h3>৫০তমে প্রতিটি বিষয়ের প্রশ্নের ধরন</h3>
      ${ranked.map(s=>{const p=share(s);return `<a class="tr" href="#${s.id}"><span><b>${esc(s.short)}</b><small>${bn(p.n)} প্রশ্ন</small></span>${stk(p.R,p.C,p.K,`${s.short}: মুখস্থ ${p.R}%, ধারণা ${p.C}%, হিসাব ${p.K}%`)}<span class="pc">${bn(p.C+p.K)}%</span></a>`}).join('')}
      ${legend}
      <div class="src">ডানের সংখ্যা: ধারণা + হিসাবের অংশ। ক্রম: বেশি থেকে কম।</div>
    </div>
  </div>

  <div class="sec"><div class="sech"><h2>বিষয়ভিত্তিক বিশ্লেষণ</h2><span class="mut">১০টি বিষয় · ক্লিক করে বিস্তারিত</span></div>
  <div class="grid">${S.map(s=>{const p=share(s),r=sorted(s)[0],d=s.m[1]-s.m[0];
    return `<a class="card sc" href="#${s.id}"><div class="row2"><span class="tag">${bn(s.m[1])} নম্বর</span><span class="chg ${d>0?'up':d<0?'dn':''}">${d>0?'▲ +'+bn(d):d<0?'▼ −'+bn(-d):'অপরিবর্তিত'}</span></div>
    <h3>${esc(s.name)}</h3>
    ${stk(p.R,p.C,p.K,`${s.short}: মুখস্থ ${p.R}%, ধারণা ${p.C}%, হিসাব ${p.K}%`)}
    <div class="row2"><span>মুখস্থ ${bn(p.R)}%</span><span>ধারণা ${bn(p.C)}%</span><span>হিসাব ${bn(p.K)}%</span></div>
    <div class="toptopic"><b>সবচেয়ে বেশি আসা টপিক</b>${esc(r[0])} · ~${bn(r[2])} প্রশ্ন</div></a>`}).join('')}</div></div>

  <div class="sec"><div class="sech"><h2>নম্বর বণ্টন ও তুলনা</h2><span class="mut">৫০তম থেকে নতুন বণ্টন</span></div>
  <div class="card scroll"><table class="cmp"><thead><tr><th>বিষয়</th><th class="n">৩৫–৪৭তম</th><th class="n">৫০তম</th><th class="n hide">১২ প্রিলিতে প্রশ্ন (আনু.)</th><th>৫০তমে ধারণা + হিসাব</th></tr></thead>
  <tbody>${S.map(s=>{const p=share(s),d=s.m[1]-s.m[0];return `<tr><td><a href="#${s.id}"><b>${esc(s.short)}</b></a></td><td class="n">${bn(s.m[0])}</td><td class="n"><span class="chg ${d>0?'up':d<0?'dn':''}">${bn(s.m[1])}</span></td><td class="n hide">${bn(tot(s))}</td><td><div style="display:flex;gap:8px;align-items:center"><span class="bt" style="flex:1"><i style="width:${p.C+p.K}%"></i></span><span style="width:3em;text-align:right">${bn(p.C+p.K)}%</span></div></td></tr>`}).join('')}</tbody></table>
  <div class="src">গণিত ও মানসিক দক্ষতা একসাথে (৫০তমে ২০ + ১৫ নম্বর), কারণ প্রশ্নপত্রে বিষয় আলাদা করে লেখা থাকে না।</div></div></div>

  <div class="sec"><div class="sech"><h2>কোন পরীক্ষাগুলো ধরা হয়েছে</h2></div>
  <div class="card"><div class="filters" style="pointer-events:none">${papers.map(p=>`<span class="tag" style="font-size:14px;padding:5px 12px;${p[2]?'background:var(--deep);color:#fff':''}">${esc(p[0])} · ${bn(p[1])}</span>`).join('')}</div>
  <p class="mut" style="margin:12px 0 0">গাঢ়: ১২টি সাধারণ প্রিলি, বিশ্লেষণে আছে। হালকা: বিশেষ বিসিএস (চিকিৎসক বা শিক্ষক), কাঠামো আলাদা বলে বাদ।</p></div></div>`;
}

export function detail(s){
  const i=S.indexOf(s), p=share(s), T=tot(s), rows=sorted(s);
  const areas=[...new Set(s.t.map(r=>r[1]))];
  const d=s.m[1]-s.m[0];
  const prev=S[(i-1+S.length)%S.length], next=S[(i+1)%S.length];
  app.innerHTML=`
  <div class="band">
    <div><div class="eyebrow">${esc(s.name)} · বিষয় ${bn(i+1)} / ${bn(S.length)}</div>
      <h1>${s.head({R:bn(p.R),C:bn(p.C),K:bn(p.K),CK:bn(p.C+p.K),oC:bn(p.oC)})}</h1><p>${esc(s.sub)}</p></div>
    <div class="kp">
      <div><b>${bn(s.m[0])} → ${bn(s.m[1])}</b><span>নম্বর (৩৫–৪৭তম → ৫০তম)</span></div>
      <div><b>~${bn(T)}</b><span>১২ প্রিলিতে প্রশ্ন (আনু.)</span></div>
      <div><b>${bn(p.n)}</b><span>৫০তমে প্রশ্ন (প্রকৃত)</span></div>
      <div><b>${bn(s.t.filter(r=>r[3]).length)} / ${bn(s.t.length)}</b><span>টপিক ৫০তমে এসেছে</span></div>
    </div>
  </div>

  <div class="two">
    <div class="card"><h3>প্রশ্নের ধরন কীভাবে বদলাল</h3>
      <div class="tr"><span><b>৩৫–৪৭তম</b><small>আনুমানিক</small></span>${stk(p.oR,p.oC,p.oK,'৩৫–৪৭তম')}<span></span></div>
      <div class="tr"><span><b>৫০তম</b><small>প্রকৃত</small></span>${stk(p.R,p.C,p.K,'৫০তম')}<span></span></div>
      <table class="cmp" style="margin-top:8px"><thead><tr><th>ধরন</th><th class="n">আগে</th><th class="n">৫০তম</th><th class="n">পরিবর্তন</th></tr></thead><tbody>
      ${[['মুখস্থ তথ্য','R',p.oR,p.R],['ধারণা','C',p.oC,p.C],['হিসাব ও যুক্তি','K',p.oK,p.K]].map(([l,c,a,b])=>`<tr><td><i class="sw ${c}"></i>${l}</td><td class="n">${bn(a)}%</td><td class="n">${bn(b)}%</td><td class="n chg ${b>a?'up':b<a?'dn':''}">${b===a?'—':(b>a?'+':'−')+bn(Math.abs(b-a))}</td></tr>`).join('')}
      </tbody></table></div>
    <div class="card"><h3>সবচেয়ে বেশি আসা ৩টি টপিক</h3><div class="boxes">
      ${rows.slice(0,3).map((r,k)=>`<div class="box"><b class="n">${bn(k+1)}</b><span>${esc(r[0])}</span><small>~${bn(r[2])} প্রশ্ন</small></div>`).join('')}
      </div><div class="src">১২টি সাধারণ প্রিলিতে আনুমানিক প্রশ্নসংখ্যা।</div></div>
  </div>

  <div class="sec"><div class="sech"><h2>সব টপিক, বেশি থেকে কম</h2>
    <div class="filters" id="af" role="group" aria-label="অংশ ছাঁকুন">${['সব',...areas].map(a=>`<button type="button" data-a="${esc(a)}" aria-pressed="${a==='সব'}">${esc(a)}</button>`).join('')}</div></div>
    <div class="card"><div class="lg" style="margin:0"><span><i class="sw C"></i>৫০তম প্রিলিতে এসেছে</span><span><i class="sw" style="background:var(--grey)"></i>৫০তমে আসেনি</span><span>সংখ্যা: ১২ প্রিলিতে আনুমানিক প্রশ্ন</span></div><div class="bars" id="bars"></div></div></div>

  <div class="sec"><div class="sech"><h2>উত্তর বের করার সূত্র</h2><span class="mut">৫০তমের প্রশ্ন থেকে</span></div>
    <div class="rules">${s.rules.map((r,k)=>`<div class="card rule"><span class="n">${bn(k+1)}</span><h4>${esc(r[0])}</h4><p>${esc(r[1])}</p><div class="ex">${esc(r[2])}</div></div>`).join('')}</div></div>

  <div class="sec"><div class="sech"><h2>বারবার আসা তথ্য</h2><span class="mut">ছোট তালিকা · কোন বিসিএসে এসেছে তা মেলানো হয়নি</span></div>
    <div class="card"><ul class="facts">${s.facts.map(f=>`<li><span>${esc(f[0])}</span><span class="tag">${esc(f[1])}</span></li>`).join('')}</ul></div></div>

  <div class="sec"><div class="qhead"><h2 style="font-size:clamp(22px,3vw,30px)">৫০তম প্রিলিতে যা এসেছে</h2>
    <div style="display:flex;gap:8px;flex-wrap:wrap" class="filters"><button type="button" id="hide" aria-pressed="false">উত্তর লুকান (অনুশীলন)</button><input type="search" id="qs" placeholder="প্রশ্ন বা উত্তর খুঁজুন" aria-label="৫০তমের প্রশ্নে খুঁজুন"></div></div>
    <div class="card"><ol class="qs" id="ql"></ol><p class="empty" id="qe" hidden>কিছু পাওয়া যায়নি।</p>
    <div class="src">প্রশ্ন সংক্ষেপে, প্রথম আলোর প্রকাশিত সমাধান থেকে। কয়েকটি উত্তর নিয়ে সমাধানেই সংশয় আছে।</div></div></div>

  <div class="note" style="border-color:var(--teal)"><a href="#topics-${s.id}" style="color:var(--teal);font-weight:600">${esc(s.short)}-এর গুরুত্বপূর্ণ টপিক, প্রিলি + লিখিত →</a></div>${s.id==='bangla'||s.id==='english'?`<div class="note" style="border-color:var(--red)"><a href="#lit" style="color:var(--teal);font-weight:600">সাহিত্যের কোন লেখক থেকে কতটি প্রশ্ন এসেছে, প্রতিটি প্রশ্ন গুনে →</a></div>`:''}
  <div class="pn"><a class="card" href="#${prev.id}"><small>← আগের বিষয়</small><b>${esc(prev.short)}</b></a><a class="card" href="#${next.id}"><small>পরের বিষয় →</small><b>${esc(next.short)}</b></a></div>`;

  const st=state[s.id]||(state[s.id]={a:'সব',q:'',h:false});
  const bars=document.getElementById('bars');
  const drawBars=()=>{const list=rows.filter(r=>st.a==='সব'||r[1]===st.a);const mx=list[0]?list[0][2]:1;
    bars.innerHTML=list.map(r=>`<div class="br"><span class="t">${esc(r[0])}<em>${esc(r[1])}${r[3]?' · ৫০তমে এসেছে':''}</em></span><span class="bt"><i class="${r[3]?'':'g'}" style="width:${r[2]/mx*100}%"></i></span><span class="v">${bn(r[2])}</span></div>`).join('');
    document.querySelectorAll('#af button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===st.a));};
  document.getElementById('af').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.a=b.dataset.a;drawBars();});
  drawBars();
  const ql=document.getElementById('ql'),qe=document.getElementById('qe'),inp=document.getElementById('qs');
  const drawQ=()=>{const q=st.q.trim().toLowerCase();const list=s.qs.filter(x=>!q||x.toLowerCase().includes(q));
    ql.innerHTML=list.map(x=>{const j=x.indexOf(':');return j>0?`<li>${esc(x.slice(0,j))}: ${st.h?'<button type="button" class="rv">উত্তর দেখুন</button><b hidden>':'<b>'}${esc(x.slice(j+1).trim())}</b></li>`:`<li>${esc(x)}</li>`}).join('');qe.hidden=list.length>0;document.getElementById('hide').setAttribute('aria-pressed',st.h);};
  document.getElementById('hide').addEventListener('click',()=>{st.h=!st.h;drawQ();});
  ql.addEventListener('click',e=>{const b=e.target.closest('.rv');if(!b)return;b.nextElementSibling.hidden=false;b.remove();});
  inp.value=st.q; inp.addEventListener('input',()=>{st.q=inp.value;drawQ();}); drawQ();
}

export function focus(){
  const items=[];S.forEach(s=>{const T=tot(s);s.t.forEach(r=>items.push({s,r,e:r[2]/T*s.m[1]}))});
  items.sort((a,b)=>b.e-a.e);
  const top=items.slice(0,25), mx=top[0].e;
  const hot=items.filter(x=>x.r[3]).slice(0,25).length;
  app.innerHTML=`
  <div class="band"><div><div class="eyebrow">নিজস্ব বিশ্লেষণ · কী আগে পড়বেন</div>
   <h1>প্রথম <span class="hl">২৫টি</span> টপিকেই পরের প্রিলির প্রায় <span class="hl">${bn(Math.round(top.reduce((a,x)=>a+x.e,0)))}</span> নম্বর</h1>
   <p>প্রতিটি টপিক থেকে গড়ে কত নম্বরের প্রশ্ন আসতে পারে, তা হিসাব করা হয়েছে: বিষয়ের ভেতরে টপিকের অংশ × ৫০তমের নম্বর। কোনটা পড়ব কি না, এই সিদ্ধান্তে সময় না নষ্ট করে এই তালিকা ধরে এগোন।</p></div>
   <div class="kp"><div><b>${bn(items.length)}</b><span>মোট টপিক</span></div><div><b>${bn(hot)} / ২৫</b><span>শীর্ষ ২৫-এর যতগুলো ৫০তমে এসেছে</span></div></div></div>
  <div class="sec"><div class="sech"><h2>অগ্রাধিকার তালিকা</h2><span class="mut">প্রত্যাশিত নম্বর, আনুমানিক</span></div>
  <div class="card"><div class="bars">${top.map((x,k)=>`<div class="br"><span class="t">${bn(k+1)}. ${esc(x.r[0])}<em><a href="#${x.s.id}">${esc(x.s.short)}</a>${x.r[3]?' · ৫০তমে এসেছে':''}</em></span><span class="bt"><i class="${x.r[3]?'':'g'}" style="width:${x.e/mx*100}%"></i></span><span class="v">${bn(x.e.toFixed(1))}</span></div>`).join('')}</div>
  <div class="src">ডানের সংখ্যা: একটি প্রিলিতে ওই টপিক থেকে গড়ে কত নম্বর আসতে পারে। ভিত্তি আনুমানিক টপিক সংখ্যা, তাই ক্রমটাই মূল কথা।</div></div></div>
  <div class="sec"><div class="sech"><h2>বিষয় অনুযায়ী সময় ভাগ</h2><span class="mut">৫০তমের নম্বর ধরে</span></div>
  <div class="card">${S.map(s=>`<div class="br"><span class="t"><a href="#${s.id}">${esc(s.short)}</a><em>${bn(s.m[1])} নম্বর</em></span><span class="bt"><i style="width:${s.m[1]/35*100}%"></i></span><span class="v">${bn(Math.round(s.m[1]/2))}%</span></div>`).join('')}
  <div class="src">ডানের সংখ্যা: মোট পড়ার সময়ের কত অংশ এই বিষয়ে দেওয়া যুক্তিসঙ্গত (নম্বরের অনুপাতে)।</div></div></div>`;
}


export function deep(){
  app.innerHTML=`
  <div class="band"><div><div class="eyebrow">বিশেষ বিশ্লেষণ</div><h1>মুখস্থ নয়, <span class="hl">চিনে নিন</span>: চারটি গভীর বিশ্লেষণ</h1>
   <p>প্রতিশব্দ, গুলিয়ে যাওয়া বই, বাংলাদেশ বিষয়াবলির নতুন টার্ম আর সুশাসনের ধারণা। প্রতিটি অংশে মূল কৌশল আর ছোট তালিকা।</p></div>
   <div class="kp"><div><b>${bn(SYN.length)}</b><span>প্রতিশব্দের গুচ্ছ</span></div><div><b>${bn(CONF.length)}</b><span>গুলিয়ে যাওয়া বইয়ের জোড়া</span></div><div><b>${bn(TERMS.length)}</b><span>বাংলাদেশের টার্ম</span></div><div><b>${bn(GOV.escap.length)}</b><span>সুশাসনের বৈশিষ্ট্য</span></div></div></div>
  <div class="pills" style="margin-top:14px;flex-wrap:wrap"><a href="#deep" data-j="syn">প্রতিশব্দ</a><a href="#deep" data-j="conf">গুলিয়ে যাওয়া বই</a><a href="#deep" data-j="terms">বাংলাদেশের টার্ম</a><a href="#deep" data-j="gov">সুশাসন</a></div>

  <div class="sec" id="syn"><div class="sech"><h2>শব্দ ভাঙলেই প্রতিশব্দ</h2><span class="mut">শেষের অংশটাই অর্থ বলে দেয়</span></div>
   <div class="rules">${SYN.map((g,k)=>`<div class="card rule"><span class="n">${bn(k+1)}</span><h4>${esc(g[0])}</h4><p>${esc(g[1])}</p><div class="ex">${g[2].map(esc).join(' · ')} = <b>${esc(g[3])}</b></div></div>`).join('')}</div>
   <div class="note">৫০তমে এসেছে: ভাত = তণ্ডুল, স্বর্গ = ত্রিদিব ও সুরপুর, আকাশ-পৃথিবীর মাঝখান = রোদসী।</div></div>

  <div class="sec" id="conf"><div class="sech"><h2>নামে মিল, লেখক আলাদা</h2><span class="mut">যে জোড়াগুলো অপশনে পাশাপাশি বসানো হয়</span></div>
   <div class="card scroll"><table class="cmp"><thead><tr><th>বই</th><th>লেখক</th><th>যার সাথে গুলিয়ে যায়</th><th>লেখক</th></tr></thead><tbody>
   ${CONF.map(c=>`<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td><td><b>${esc(c[2])}</b></td><td>${esc(c[3])}</td></tr>`).join('')}</tbody></table>
   <div class="src">কৌশল: শিরোনামের মিল দেখলে লেখকের যুগ আর ধরন (উপন্যাস, নাটক, কাব্য) মিলিয়ে নিন।</div></div></div>

  <div class="sec" id="terms"><div class="sech"><h2>বাংলাদেশ বিষয়াবলির ১০ টার্ম</h2><span class="mut">ব্লু ইকোনমি থেকে মোবাইল আর্থিক সেবা</span></div>
   <div class="rules">${TERMS.map((t,k)=>`<div class="card rule"><span class="n">${bn(k+1)}</span><h4>${esc(t[0])}</h4><p>${esc(t[1])}</p></div>`).join('')}</div></div>

  <div class="sec" id="gov"><div class="sech"><h2>সুশাসন: ধারণাটা বুঝুন</h2><span class="mut">৫০তমে নৈতিকতার ১৮টি প্রশ্নের সবকটি ধারণাভিত্তিক</span></div>
   <div class="two" style="margin-top:0">
    <div class="card"><h3>ধারণাটি কোথা থেকে এল</h3><ul class="facts">${GOV.timeline.map(t=>`<li><span><b class="hl">${esc(t[0])}</b> · ${esc(t[1])}<br><span class="mut" style="font-size:14.5px">${esc(t[2])}</span></span></li>`).join('')}</ul></div>
    <div class="card"><h3>বিশ্বব্যাংকের সুশাসন সূচক (WGI): ৬টি মাত্রা</h3><ol style="margin:0;padding-left:1.4em">${GOV.wgi.map(w=>`<li>${esc(w)}</li>`).join('')}</ol>
     <div class="note">সূচকের মান মোটামুটি −২.৫ (দুর্বল) থেকে +২.৫ (ভালো)। শূন্য মানে বিশ্বের গড়, অর্থাৎ মাঝারি। ৫০তমে ঠিক এটাই জানতে চেয়েছে।</div></div>
   </div>
   <div class="card" style="margin-top:14px"><h3>জাতিসংঘের ইসক্যাপ অনুযায়ী সুশাসনের ৮টি বৈশিষ্ট্য</h3>
    <div class="filters" style="pointer-events:none">${GOV.escap.map(e=>`<span class="tag" style="font-size:15px;padding:6px 14px">${esc(e)}</span>`).join('')}</div>
    <div class="src">উত্তর বের করার সূত্রগুলো দেখুন <a href="#ethics">নৈতিকতা</a> পাতায়।</div></div></div>`;
  app.querySelectorAll('[data-j]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.getElementById(a.dataset.j).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}));
}


const stars=n=>'★'.repeat(n)+'<span style="opacity:.25">'+'★'.repeat(3-n)+'</span>';
const tstate={sub:'bangla',mode:'both',q:''};
export function topics(sid){
  if(sid&&IMP[sid]) tstate.sub=sid;
  const s=S.find(x=>x.id===tstate.sub), d=IMP[s.id];
  app.innerHTML=`
  <div class="band">
    <div><div class="eyebrow">প্রিলি + লিখিত</div>
      <h1>প্রতিটি বিষয়ের <span class="hi">সবচেয়ে গুরুত্বপূর্ণ টপিক</span></h1>
      <p>প্রিলির জন্য কোন টপিক আগে, আর লিখিতের জন্য কোন টার্মগুলো সংজ্ঞা, তথ্য আর প্রয়োগসহ লিখতে জানতে হবে।</p></div>
    <div class="kp">
      <div><b>${bn(S.length)}</b><span>বিষয়</span></div>
      <div><b>${bn(Object.values(IMP).reduce((a,x)=>a+x.pre.length,0))}</b><span>প্রিলি টপিক</span></div>
      <div><b>${bn(Object.values(IMP).reduce((a,x)=>a+x.wr.length,0))}</b><span>লিখিতের টার্ম</span></div>
      <div><b>★★★</b><span>= প্রায় প্রতি বিসিএসে (আনু.)</span></div>
    </div>
  </div>
  <div class="sec" style="margin-top:22px">
    <div class="filters" id="tsub" role="group" aria-label="বিষয় বেছে নিন">${S.map(x=>`<a href="#topics-${x.id}" class="tbtn" ${x.id===s.id?'aria-current="page"':''}>${esc(x.short)}</a>`).join('')}</div>
    <div class="qhead" style="margin-top:14px">
      <div class="filters" id="tmode" role="group" aria-label="পরীক্ষা">${[['both','প্রিলি + লিখিত'],['pre','শুধু প্রিলি'],['wr','শুধু লিখিত']].map(([k,l])=>`<button type="button" data-m="${k}" aria-pressed="${tstate.mode===k}">${l}</button>`).join('')}</div>
      <input type="search" id="tq" placeholder="টপিক বা টার্ম খুঁজুন" aria-label="টপিক খুঁজুন" value="${esc(tstate.q)}">
    </div>
  </div>
  <div id="tbody"></div>
  <div class="note">★ চিহ্ন আমাদের আনুমানিক গুরুত্ব: ৩৫–৫০তম প্রিলির আনুমানিক প্রশ্নসংখ্যা আর লিখিতের প্রচলিত প্রশ্নধারা দেখে দেওয়া, প্রশ্ন গুনে নয়। সাম্প্রতিক তথ্য (তারিখ, সংখ্যা, সর্বশেষ সিদ্ধান্ত) পরীক্ষার আগে পত্রিকা বা সরকারি সূত্রে মিলিয়ে নিন। লিখিতের নম্বর বণ্টন পিএসসির সর্বশেষ সিলেবাসে দেখে নিন।</div>`;
  const body=document.getElementById('tbody');
  const draw=()=>{
    const q=tstate.q.trim().toLowerCase(), m=tstate.mode;
    const hit=a=>!q||a.join(' ').toLowerCase().includes(q);
    const pre=d.pre.map((r,i)=>[r,i]).filter(([r])=>hit(r));
    const wr=d.wr.filter(hit);
    let h='';
    if(m!=='wr') h+=`<div class="sec"><div class="sech"><h2>প্রিলি: ${esc(s.short)}-এর গুরুত্বপূর্ণ টপিক</h2><span class="mut">বেশি গুরুত্ব থেকে কম · <a href="#${s.id}" style="color:var(--teal)">টপিকভিত্তিক প্রশ্নসংখ্যা দেখুন</a></span></div>
      <div class="card">${pre.length?`<ol class="tlist">${pre.map(([r,i])=>`<li><b class="n">${bn(i+1)}</b><span><b>${esc(r[0])}</b><small>${esc(r[1])}</small></span><span class="st" aria-label="গুরুত্ব ${bn(r[2])}/৩">${stars(r[2])}</span></li>`).join('')}</ol>`:'<p class="empty">কিছু পাওয়া যায়নি।</p>'}</div></div>`;
    if(m!=='pre') h+=`<div class="sec"><div class="sech"><h2>লিখিত: যে টার্মগুলো লিখতে জানতে হবে</h2><span class="mut">${esc(d.paper)}</span></div>
      ${wr.length?`<div class="terms">${wr.map(w=>`<article class="term"><div class="tg"><span>${esc(w[0])}</span></div><h3>${esc(w[1])}</h3><div class="en">${esc(w[2])}</div><p>${esc(w[3])}</p><dl><dt>তথ্য</dt><dd>${esc(w[4])}</dd><dt>যে প্রশ্নে লিখবেন</dt><dd>${esc(w[5])}</dd></dl></article>`).join('')}</div>`:'<div class="card"><p class="empty">কিছু পাওয়া যায়নি।</p></div>'}</div>`;
    body.innerHTML=h;
  };
  draw();
  document.getElementById('tmode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tstate.mode=b.dataset.m;document.querySelectorAll('#tmode button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();});
  document.getElementById('tq').addEventListener('input',e=>{tstate.q=e.target.value;draw();});
}


const lstate={k:'bn'};
export function lit(){
  const k=lstate.k, X=LITX[k], D=LIT[k], ex=Object.keys(D);
  const all=ex.flatMap(e=>D[e].map(q=>({e,era:q[0],b:q[1]})));
  const N=all.length;
  const eraC=X.eras.map(([c,l])=>({c,l,n:all.filter(q=>q.era===c).length}));
  const bk={};all.forEach(q=>{(bk[q.b]||(bk[q.b]={b:q.b,n:0,per:{}})).n++;bk[q.b].per[q.e]=(bk[q.b].per[q.e]||0)+1;});
  const named=Object.values(bk).filter(x=>x.b!==X.other).sort((a,b)=>b.n-a.n||Object.keys(b.per).length-Object.keys(a.per).length);
  const oth=bk[X.other]?bk[X.other].n:0;
  const mx=named[0].n, emx=Math.max(...eraC.map(x=>x.n));
  const per=ex.map(e=>D[e].length);
  const cell=n=>n?`<td class="n hm" style="background:color-mix(in srgb,var(--teal) ${Math.min(100,n*28)}%,transparent);${n>=3?'color:#fff;':''}">${bn(n)}</td>`:'<td class="n hm"></td>';
  app.innerHTML=`
  <div class="band">
    <div><div class="eyebrow">৩৫তম–৫০তম সাধারণ বিসিএস প্রিলি · ১২টি পরীক্ষা</div>
      <h1>সাহিত্যে <span class="hi">কোন লেখক ও যুগ থেকে কতটি প্রশ্ন</span></h1>
      <p>প্রতিটি প্রশ্ন আলাদা করে গুনে, লেখক বা বিষয় আর যুগ অনুযায়ী সাজানো। এখানকার সংখ্যা আনুমানিক নয়।</p></div>
    <div class="kp">
      <div><b>${bn(ex.length)}</b><span>প্রশ্নপত্র</span></div>
      <div><b>${bn(N)}</b><span>${X.name}ের প্রশ্ন গোনা হয়েছে</span></div>
      <div><b>${bn(Math.round(N/ex.length))}</b><span>গড়ে প্রতি বিসিএসে</span></div>
      <div><b>${esc(X.lab(named[0].b))}</b><span>সবচেয়ে বেশি: ${bn(named[0].n)}টি প্রশ্ন</span></div>
    </div>
  </div>
  <div class="sec" style="margin-top:22px"><div class="filters" id="lk" role="group" aria-label="সাহিত্য বেছে নিন">${Object.entries(LITX).map(([c,x])=>`<button type="button" data-k="${c}" aria-pressed="${c===k}">${x.name}</button>`).join('')}</div></div>

  <div class="two">
    <div class="card"><h3>যুগ অনুযায়ী প্রশ্ন</h3><div class="bars">
      ${eraC.map(x=>`<div class="br"><span class="t">${esc(x.l)}<em>${bn(pct(x.n,N))}% · প্রতি বিসিএসে গড়ে ${bn((x.n/ex.length).toFixed(1))}টি</em></span><span class="bt"><i style="width:${x.n/emx*100}%"></i></span><span class="v">${bn(x.n)}</span></div>`).join('')}
    </div></div>
    <div class="card"><h3>প্রতিটি বিসিএসে কতটি প্রশ্ন</h3><div class="bars">
      ${ex.map((e,i)=>{const c=X.eras.map(([cc])=>D[e].filter(q=>q[0]===cc).length);return `<div class="tr" style="grid-template-columns:4.5em minmax(0,1fr) 2.4em"><span><b>${e}</b></span><span class="stk">${c.map((n,j)=>n?`<i style="width:${n/per[i]*100}%;background:${ERA_COL[j]}" title="${esc(X.eras[j][1])}: ${bn(n)}"></i>`:'').join('')}</span><span class="pc">${bn(per[i])}</span></div>`}).join('')}
    </div><div class="lg">${X.eras.map(([c,l],j)=>`<span><i class="sw" style="background:${ERA_COL[j]}"></i>${esc(l)}</span>`).join('')}</div></div>
  </div>

  <div class="sec"><div class="sech"><h2>লেখক ও টপিক: কতটি প্রশ্ন, কয়টি বিসিএসে</h2><span class="mut">বেশি থেকে কম</span></div>
    <div class="card"><div class="bars">
      ${named.map(x=>{const m=Object.keys(x.per).length;return `<div class="br"><span class="t">${esc(X.lab(x.b))}<em>${bn(ex.length)}টির মধ্যে ${bn(m)}টি বিসিএসে এসেছে${m>=ex.length-2?' · প্রায় প্রতিবার':''}</em></span><span class="bt"><i style="width:${x.n/mx*100}%"></i></span><span class="v">${bn(x.n)}</span></div>`}).join('')}
    </div><div class="src">"${esc(X.lab(X.other))}" (${bn(oth)}টি প্রশ্ন) তালিকায় নেই: যেসব লেখক বা বিষয় থেকে এক-দুটির বেশি প্রশ্ন আসেনি, সেগুলো এখানে।</div></div></div>

  <div class="sec"><div class="sech"><h2>কোন বিসিএসে কোন টপিক থেকে কতটি</h2><span class="mut">ঘর যত গাঢ়, প্রশ্ন তত বেশি</span></div>
    <div class="card scroll"><table class="cmp hmt"><thead><tr><th>লেখক / টপিক</th>${ex.map(e=>`<th class="n">${e.replace('তম','')}</th>`).join('')}<th class="n">মোট</th></tr></thead><tbody>
      ${named.map(x=>`<tr><td>${esc(X.lab(x.b))}</td>${ex.map(e=>cell(x.per[e]||0)).join('')}<td class="n"><b>${bn(x.n)}</b></td></tr>`).join('')}
      <tr><td class="mut">${esc(X.lab(X.other))}</td>${ex.map(e=>`<td class="n mut">${bn((bk[X.other]&&bk[X.other].per[e])||0)}</td>`).join('')}<td class="n mut">${bn(oth)}</td></tr>
      <tr><td><b>মোট</b></td>${per.map(n=>`<td class="n"><b>${bn(n)}</b></td>`).join('')}<td class="n"><b>${bn(N)}</b></td></tr>
    </tbody></table></div></div>

  <div class="note">কীভাবে গোনা হয়েছে: ৩৫তম–৪৭তমের প্রশ্ন প্রকাশিত প্রশ্নপত্র থেকে (livemcq.com-এর প্রশ্নব্যাংক), ৫০তমের প্রশ্ন প্রথম আলোর সমাধান থেকে। সাহিত্যের প্রশ্নই শুধু গোনা হয়েছে; ব্যাকরণ, বাগধারা, শব্দার্থ বাদ। কোন প্রশ্ন কোন লেখক বা যুগে পড়বে, সেই ভাগ আমাদের; দুই লেখকের তুলনা করা প্রশ্ন একজনের ঘরে গেছে। বাতিল প্রশ্ন আর সীমানায় থাকা কয়েকটি প্রশ্ন বাদ দেওয়া হয়েছে, তাই কোনো বিসিএসে মোট সংখ্যা এক-দুটি কম-বেশি হতে পারে। প্রশ্ন গোনা হয়েছে, উত্তর মেলানো হয়নি।</div>`;
  document.getElementById('lk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;lstate.k=b.dataset.k;lit();});
}
const ERA_COL=['#c9452f','#d39b32','#1f4f5b','#5f9aa8','#8a6fb0','#3f7d4e','#b5677d','#7a8a8c','#cdd6d6'];
