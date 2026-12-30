// রাউটার ও কাঠামো। ঠিকানা (#...) দেখে কোন পাতা আঁকা হবে তা ঠিক করে।
//   #home                    প্রথম পাতা
//   #learn, #learn/<বিষয়>, #learn/<বিষয়>/<লেসন>   শেখার পথ
//   #overview, #focus, #deep, #lit, #topics(-<বিষয়>), #<বিষয়ের id>   প্রশ্ন বিশ্লেষণ
//   #rev                     রিভিশন
//   #marks                   দাগ ও নোট: সব দাগানো লেখা আর নিজের নোট
import { esc, setTitle } from './lib/util.js';
import { S } from './data/exam.js';
import { home } from './pages/home.js';
import { learnHub, subjectPage, lessonPage } from './pages/learn.js';
import { overview, detail, focus, deep, topics, lit } from './pages/analysis.js';
import { rev } from './pages/revise.js';
import { marksPage } from './pages/marks.js';
import { mount, unmount } from './lib/marks.js';
import { mountNotes, unmountNotes, readyNotes } from './lib/notes.js';

const NAV = [['home', 'হোম'], ['learn', 'শিখুন'], ['overview', '<span class="wide">প্রশ্ন </span>বিশ্লেষণ'], ['rev', 'রিভিশন'], ['marks', 'দাগ ও নোট']];
const ANA = [['overview', 'সারসংক্ষেপ'], ['focus', 'কী আগে পড়বেন'], ['deep', 'বিশেষ বিশ্লেষণ'], ['lit', 'সাহিত্য: কোনটা কতবার'], ['topics', 'গুরুত্বপূর্ণ টপিক']];
const OLD = { memo: 'learn', spell: 'learn/bngr/spelling' }; // পুরোনো লিংক

function nav(section, sub) {
  nav.current = section;
  document.getElementById('nav').innerHTML = NAV.map(([id, l]) => `<a href="#${id}" ${id === section ? 'aria-current="page"' : ''}>${l}</a>`).join('');
  const sn = document.getElementById('subnav');
  if (section === 'overview') {
    sn.hidden = false;
    sn.innerHTML = `<div class="wrap pills">${ANA.map(([id, l]) => `<a href="#${id}" ${id === sub ? 'aria-current="page"' : ''}>${l}</a>`).join('')}<span class="sep"></span>${S.map(s => `<a href="#${s.id}" ${s.id === sub ? 'aria-current="page"' : ''}>${esc(s.short)}</a>`).join('')}</div>`;
    const a = sn.querySelector('[aria-current]'); if (a && a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'center' });
  } else { sn.hidden = true; sn.innerHTML = ''; }
}

async function route() {
  let id = decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'home';
  if (OLD[id]) { location.replace('#' + OLD[id]); return; }
  const [a, b, c] = id.split('/');
  const s = S.find(x => x.id === a);
  unmountNotes(); unmount();
  try {
    if (a === 'learn') { nav('learn'); await (c ? lessonPage(b, c) : b ? subjectPage(b) : learnHub()); }
    else if (a === 'rev') { nav('rev'); rev(); setTitle('প্রিলি রিভিশন'); }
    else if (s) { nav('overview', s.id); detail(s); setTitle(s.short + ' · প্রশ্ন বিশ্লেষণ'); }
    else if (a === 'overview') { nav('overview', 'overview'); overview(); setTitle('প্রশ্ন বিশ্লেষণ'); }
    else if (a === 'focus') { nav('overview', 'focus'); focus(); setTitle('কী আগে পড়বেন'); }
    else if (a === 'deep') { nav('overview', 'deep'); deep(); setTitle('বিশেষ বিশ্লেষণ'); }
    else if (a === 'lit') { nav('overview', 'lit'); lit(); setTitle('সাহিত্য: কোনটা কতবার'); }
    else if (a === 'topics' || a.startsWith('topics-')) { nav('overview', 'topics'); topics(a.slice(7)); setTitle('গুরুত্বপূর্ণ টপিক'); }
    else if (a === 'marks') { nav('marks'); marksPage(); }
    else { nav('home'); await home(); }
  } catch (err) {
    console.error(err);
    document.getElementById('app').innerHTML = `<div class="card"><h2>পাতাটি খোলা যায়নি</h2><p class="mut">${esc(err.message)}</p><p><a href="#home">প্রথম পাতায় ফিরুন</a></p></div>`;
  }
  if (!(a === 'deep' && b)) window.scrollTo(0, 0);
  if ((decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'home') !== id) return; // এর মধ্যে অন্য পাতায় চলে গেছেন
  if (nav.current === 'marks') return;
  // পড়ার পাতায় দাগ ও নোট দুটোই, তালিকার পাতায় শুধু নোট
  const reading = document.getElementById('lbody') || nav.current === 'overview' || nav.current === 'rev';
  const at = nav.current === 'home' ? 'home' : a === 'deep' ? a : id, name = nav.current === 'home' ? 'হোম' : document.title.replace(' · বিসিএস প্রস্তুতি', '');
  mountNotes(at, name); mount(at, name, { list: !reading }); readyNotes();
}

// আলো/অন্ধকার থিম
const themeBtn = document.getElementById('theme');
const applyTheme = t => { if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
let theme = null; try { theme = localStorage.getItem('bcs-theme'); } catch { /* */ }
applyTheme(theme);
themeBtn.addEventListener('click', () => {
  const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  theme = dark ? 'light' : 'dark'; applyTheme(theme);
  try { localStorage.setItem('bcs-theme', theme); } catch { /* */ }
});

addEventListener('hashchange', route);
route();
