// ছোট সহায়ক ফাংশন: বাংলা অঙ্ক, HTML এস্কেপ, শতাংশ, লোকাল স্টোরেজ
const DIGITS = '০১২৩৪৫৬৭৮৯';
export const bn = n => String(n).replace(/\d/g, d => DIGITS[d]);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const pct = (a, t) => (t ? Math.round((a / t) * 100) : 0);
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const app = () => document.getElementById('app');

// **শব্দ** লিখলে গাঢ় হয়, [লেখা](#ঠিকানা) লিখলে সাইটের ভেতরের লিংক, a^{x} ও a_{x} লিখলে ঘাত ও ভিত্তি, বাকিটা এস্কেপ করা
export const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((#[\w/-]+)\)/g, '<a href="$2">$1</a>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');

export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* প্রাইভেট মোডে চুপচাপ থাকুক */ }
  },
};

export const setTitle = t => { document.title = t ? `${t} · বিসিএস প্রস্তুতি` : 'বিসিএস প্রস্তুতি: টপিক ধরে শিখুন'; };
