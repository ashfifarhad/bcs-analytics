// শেখার বিষয়ের তালিকা। প্রতিটি বিষয়ের লেসন আলাদা ফাইলে: content/<id>.js
// ana = বিশ্লেষণের কোন পাতার সাথে যুক্ত (data/exam.js-এর S.id)
export const SUBJECTS = [
  { id: 'bnlit', name: 'বাংলা সাহিত্য', en: 'Bangla Literature', color: '#c9452f', ana: 'bangla', glyph: 'সা', desc: 'চর্যাপদ থেকে মুক্তিযুদ্ধের সাহিত্য: পরীক্ষায় আসা প্রশ্ন, বইয়ের চরিত্র ও মূল কথা, উক্তি, পত্রিকা' },
  { id: 'bngr', name: 'বাংলা ভাষা ও ব্যাকরণ', en: 'Bangla Grammar', color: '#b5677d', ana: 'bangla', glyph: 'ব্যা', desc: 'বানান ও বাক্য শুদ্ধি, বাগধারা, সমাস, সন্ধি, কারক, বিসিএস লিখিতের উত্তর' },
  { id: 'enlit', name: 'English Literature', en: 'English Literature', color: '#1f4f5b', ana: 'english', glyph: 'Li', desc: 'Shakespeare, Romantic থেকে Modern: পরীক্ষায় আসা প্রশ্ন, বইয়ের চরিত্র, উক্তি, টার্ম ও নোবেল' },
  { id: 'enlang', name: 'English Language', en: 'English Language', color: '#5f9aa8', ana: 'english', glyph: 'En', desc: 'Preposition, idioms, grammar এর নিয়ম, লিখিতের usage, synonym-antonym' },
  { id: 'bd', name: 'বাংলাদেশ বিষয়াবলি', en: 'Bangladesh Affairs', color: '#3f7d4e', ana: 'bdaffairs', glyph: 'বা', desc: 'সাম্প্রতিক ২০২৪–২৬, মুক্তিযুদ্ধ, সংবিধান, সরকার, উন্নয়ন, অর্থনীতি, সংস্কৃতি, পররাষ্ট্রনীতি' },
  { id: 'intl', name: 'আন্তর্জাতিক বিষয়াবলি', en: 'International Affairs', color: '#8a6fb0', ana: 'intl', glyph: 'আ', desc: '২০২৬ সালের বিশ্ব, যুদ্ধ ও জোট, জাতিসংঘ ও সংস্থা, অর্থনীতি, তত্ত্ব, চুক্তি, জলবায়ু' },
  { id: 'geo', name: 'ভূগোল, পরিবেশ ও দুর্যোগ', en: 'Geography', color: '#d39b32', ana: 'geo', glyph: 'ভূ', desc: 'বাংলাদেশের ভূপ্রকৃতি, নদী, বায়ুমণ্ডল, প্রণালী, দুর্যোগ' },
  { id: 'sci', name: 'সাধারণ বিজ্ঞান', en: 'General Science', color: '#2f8f83', ana: 'science', glyph: 'বি', desc: 'মানবদেহ, পুষ্টি, রসায়ন, পদার্থ, প্রযুক্তির নীতি' },
  { id: 'ict', name: 'কম্পিউটার ও আইসিটি', en: 'ICT', color: '#4c6fa8', ana: 'ict', glyph: 'আই', desc: 'সংখ্যা পদ্ধতি, নেটওয়ার্ক, হার্ডওয়্যার, সাইবার নিরাপত্তা' },
  { id: 'math', name: 'গাণিতিক যুক্তি', en: 'Mathematics', color: '#a0522d', ana: 'math', glyph: 'গ', desc: 'সূত্র ও সমীকরণ, শতকরা, মুনাফা, লগ, বিন্যাস ও সম্ভাবনা, জ্যামিতি; সমাধান, শর্টকাট ও লিখিতের নমুনা' },
  { id: 'mental', name: 'মানসিক দক্ষতা', en: 'Mental Ability', color: '#7a6a3a', ana: 'math', glyph: 'মা', desc: 'ধারা, কোডিং, ধাঁধা, ঘড়ি ও ক্যালেন্ডার, চিত্র, দিক, রক্তের সম্পর্ক, যৌক্তিক সিদ্ধান্ত' },
  { id: 'eth', name: 'নৈতিকতা, মূল্যবোধ ও সুশাসন', en: 'Ethics', color: '#6b7f3a', ana: 'ethics', glyph: 'নৈ', desc: 'দার্শনিক, মূল্যবোধ, সুশাসন, শুদ্ধাচার, প্রতিষ্ঠান' },
];

const cache = {};
export async function loadSubject(id) {
  const meta = SUBJECTS.find(s => s.id === id);
  if (!meta) return null;
  if (!cache[id]) cache[id] = import(`../../../content/${id}.js`).then(m => ({ ...meta, ...m.default, lessons: m.default.units.flatMap(u => u.lessons.map(l => ({ ...l, unit: u.t }))) }));
  return cache[id];
}
export const loadAll = () => Promise.all(SUBJECTS.map(s => loadSubject(s.id)));
