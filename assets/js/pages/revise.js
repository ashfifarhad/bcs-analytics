// প্রিলি রিভিশন: বারবার আসা প্রশ্ন, শেষ মুহূর্তের তথ্য (টিক দেওয়া যায়), সাম্প্রতিক ঘটনা
import { bn, esc } from '../lib/util.js';
import { REP, LAST, NOW, NOW_ASOF } from '../data/revise.js';

const app = document.getElementById('app');

const rstate={sub:'বাংলা',done:{}};
try{rstate.done=JSON.parse(localStorage.getItem('bcs-rev-done')||'{}')}catch(e){}
export function rev(){
  const subs=Object.keys(LAST);
  const repBn=REP.filter(r=>r[0]==='বাংলা'), repEn=REP.filter(r=>r[0]==='ইংরেজি');
  const allN=subs.reduce((a,s)=>a+LAST[s].length,0), doneN=Object.keys(rstate.done).filter(k=>rstate.done[k]).length;
  const repTable=list=>`<div class="card scroll"><table class="cmp"><thead><tr><th>যা এসেছে</th><th class="n">কতবার</th><th>কোন বিসিএসে</th></tr></thead><tbody>${list.sort((a,b)=>b[2].length-a[2].length).map(r=>`<tr><td>${esc(r[1])}</td><td class="n"><b>${bn(r[2].length)}</b></td><td>${r[2].map(e=>`<span class="tag">${e}</span>`).join(' ')}</td></tr>`).join('')}</tbody></table></div>`;
  app.innerHTML=`
  <div class="band">
    <div><div class="eyebrow">প্রিলির আগে শেষবার</div>
      <h1>যা <span class="hi">বারবার আসে</span>, আর যা না জানলেই নয়</h1>
      <p>১২টি প্রশ্নপত্র গুনে একাধিকবার আসা প্রশ্ন, প্রতিটি বিষয়ের শেষ মুহূর্তের তথ্য আর সাম্প্রতিক ঘটনা।</p></div>
    <div class="kp">
      <div><b>${bn(REP.length)}</b><span>বারবার আসা সাহিত্যের প্রশ্ন</span></div>
      <div><b>${bn(allN)}</b><span>শেষ মুহূর্তের তথ্য</span></div>
      <div><b>${bn(NOW.length)}</b><span>সাম্প্রতিক ঘটনা</span></div>
      <div><b id="rdone">${bn(doneN)} / ${bn(allN)}</b><span>আপনার পড়া শেষ</span></div>
    </div>
  </div>
  <div class="sec"><div class="sech"><h2>একাধিক বিসিএসে এসেছে: বাংলা সাহিত্য</h2><span class="mut">একই লেখক, বই বা প্রশ্ন ২ বা তার বেশিবার</span></div>${repTable(repBn)}</div>
  <div class="sec"><div class="sech"><h2>একাধিক বিসিএসে এসেছে: ইংরেজি সাহিত্য</h2></div>${repTable(repEn)}
    <div class="src">৩৫তম থেকে ৫০তম পর্যন্ত ১২টি সাধারণ প্রিলির প্রশ্ন গুনে তৈরি। কোন প্রশ্ন একই বিষয়ের, সেই মিল আমরা দেখেছি; প্রশ্নের ভাষা হুবহু এক না-ও হতে পারে।</div></div>
  <div class="sec"><div class="qhead"><h2 style="font-size:clamp(22px,3vw,30px)">শেষ মুহূর্তের তথ্য</h2>
    <div class="filters" id="rs" role="group" aria-label="বিষয়">${subs.map(s=>`<button type="button" data-s="${esc(s)}" aria-pressed="${s===rstate.sub}">${esc(s)}</button>`).join('')}</div></div>
    <div class="card"><ul class="chk" id="rl"></ul><div class="src">টিক দিলে এই ব্রাউজারে মনে রাখা হয়।</div></div></div>
  <div class="sec"><div class="sech"><h2>সাম্প্রতিক ঘটনা</h2><span class="mut">সর্বশেষ হালনাগাদ: ${esc(NOW_ASOF)}</span></div>
    <div class="card"><ul class="facts">${NOW.map(n=>`<li><span>${esc(n[1])}${n[2]?`<br><span class="mut" style="font-size:14.5px">${esc(n[2])}</span>`:''}${n[3]?` <a href="${esc(n[3])}" target="_blank" rel="noopener" style="font-size:14.5px">সূত্র</a>`:''}</span><span class="tag">${esc(n[0])}</span></li>`).join('')}</ul></div></div>
  <div class="note">বারবার আসা প্রশ্নের তালিকা প্রকৃত প্রশ্নপত্র থেকে। শেষ মুহূর্তের তথ্য পাঠ্যবই ও সরকারি সূত্রের প্রচলিত তথ্য। সাম্প্রতিক ঘটনা সংবাদমাধ্যম থেকে যাচাই করা; পরীক্ষার আগের সপ্তাহে আরেকবার মিলিয়ে নিন।</div>`;
  const rl=document.getElementById('rl');
  const draw=()=>{rl.innerHTML=LAST[rstate.sub].map((f,i)=>{const k=rstate.sub+'|'+i;return `<li><label><input type="checkbox" data-k="${esc(k)}" ${rstate.done[k]?'checked':''}> <span>${esc(f)}</span></label></li>`}).join('');};
  draw();
  document.getElementById('rs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rstate.sub=b.dataset.s;document.querySelectorAll('#rs button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw();});
  rl.addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;rstate.done[k]=e.target.checked;try{localStorage.setItem('bcs-rev-done',JSON.stringify(rstate.done))}catch(_){} const d=Object.values(rstate.done).filter(Boolean).length;document.getElementById('rdone').textContent=bn(d)+' / '+bn(allN);});
}

