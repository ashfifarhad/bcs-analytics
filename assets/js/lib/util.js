// ছোট সহায়ক ফাংশন: বাংলা অঙ্ক, HTML এস্কেপ, শতাংশ, লোকাল স্টোরেজ
const DIGITS = '০১২৩৪৫৬৭৮৯';
export const bn = n => String(n).replace(/\d/g, d => DIGITS[d]);
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const pct = (a, t) => (t ? Math.round((a / t) * 100) : 0);
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const app = () => document.getElementById('app');

// গাঢ় অংশের সীমা যেন অক্ষর আর তার কারচিহ্নের মাঝখানে না পড়ে: কা**র্ত**িক → কা**র্তি**ক, বা**ং**লা → **বাং**লা
const SIGN = '\\u0981-\\u0983\\u09bc\\u09be-\\u09cd\\u09d7';
const LETTER = `[\\u0985-\\u09b9\\u09dc-\\u09e1]`;
const CUT = new RegExp(`((?:${LETTER}\\u09bc?\\u09cd)*${LETTER}[${SIGN}]*)?\\*\\*(.+?)\\*\\*([${SIGN}]*)`, 'g');
const wholeLetters = s => s.replace(CUT, (_, before = '', bold, after) =>
  (before.endsWith('\u09cd') || new RegExp(`^[${SIGN}]`).test(bold) ? `**${before}` : `${before}**`) + `${bold}${after}**`);

// **শব্দ** লিখলে গাঢ় হয়, [লেখা](#ঠিকানা) লিখলে সাইটের ভেতরের লিংক, a^{x} ও a_{x} লিখলে ঘাত ও ভিত্তি, বাকিটা এস্কেপ করা
export const md = s => wholeLetters(esc(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\((#[\w/-]+)\)/g, '<a href="$2">$1</a>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');

export const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* প্রাইভেট মোডে চুপচাপ থাকুক */ }
  },
};

export const setTitle = t => { document.title = t ? `${t} · বিসিএস প্রস্তুতি` : 'বিসিএস প্রস্তুতি: টপিক ধরে শিখুন'; };
