// কোন লেসন পড়া শেষ, কুইজে কত পেয়েছেন: এই ব্রাউজারেই রাখা হয়
import { store } from './util.js';

const KEY = 'bcs-learn-v1';
const state = store.get(KEY, { done: {}, quiz: {}, last: null });

const save = () => store.set(KEY, state);
const key = (sid, lid) => `${sid}/${lid}`;

export const progress = {
  isDone: (sid, lid) => !!state.done[key(sid, lid)],
  toggle(sid, lid) { const k = key(sid, lid); state.done[k] = !state.done[k]; if (!state.done[k]) delete state.done[k]; save(); return !!state.done[k]; },
  quiz: (sid, lid) => state.quiz[key(sid, lid)],
  setQuiz(sid, lid, score, total) { state.quiz[key(sid, lid)] = [score, total]; save(); },
  visit(sid, lid) { state.last = key(sid, lid); save(); },
  last: () => state.last,
  countDone(sid, lessons) { return lessons.filter(l => state.done[key(sid, l.id)]).length; },
  totalDone: () => Object.keys(state.done).length,
};
