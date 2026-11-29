import {CHOICE_BANK} from './choice-bank.js';

export const CHOICE_MINUTES = 25;
const byId = new Map(CHOICE_BANK.map(question => [question.id, question]));
export const choiceQuestion = id => byId.get(id);
export const choiceTopics = [...new Set(CHOICE_BANK.map(question => question.topic))];

function shuffle(items, random) {
 const order = [...items];
 for (let i = order.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [order[i], order[j]] = [order[j], order[i]];
 }
 return order;
}

export function newChoiceExam(history, now = Date.now(), random = Math.random) {
 const exposure = new Map();
 for (const exam of history) {
  for (const {questionId} of exam.entries) {
   exposure.set(questionId, (exposure.get(questionId) || 0) + 1);
  }
 }
 const selected = choiceTopics.map(topic => shuffle(CHOICE_BANK.filter(q => q.topic === topic), random)
  .sort((a,b) => (exposure.get(a.id) || 0) - (exposure.get(b.id) || 0))[0]);
 return {
  id: globalThis.crypto.randomUUID(),
  startedAt: now,
  deadline: now + CHOICE_MINUTES * 60000,
  submittedAt: null,
  index: 0,
  entries: shuffle(selected, random).map(q => ({
   questionId:q.id, order:shuffle([0,1,2,3], random), selected:null
  }))
 };
}

export function submitChoiceExam(exam, now = Date.now()) {
 if (exam.submittedAt !== null) return false;
 exam.submittedAt = Math.min(now, exam.deadline);
 return true;
}

export function pickChoice(exam, value, now = Date.now()) {
 if (exam.submittedAt !== null || now >= exam.deadline) return false;
 const entry = exam.entries[exam.index];
 if (!entry.order.includes(value)) return false;
 entry.selected = value;
 return true;
}

export function scoreChoiceExam(exam) {
 return exam.entries.filter(entry => entry.selected === choiceQuestion(entry.questionId).answer).length;
}

export function validateChoiceExams(exams) {
 if (!Array.isArray(exams)) throw Error('Invalid multiple-choice history.');
 const ids = new Set();
 for (const exam of exams) {
  if (!exam || typeof exam.id !== 'string' || !/^[0-9a-f-]{36}$/.test(exam.id) || ids.has(exam.id) ||
      !Number.isSafeInteger(exam.startedAt) || exam.startedAt < 0 ||
      !Number.isSafeInteger(exam.deadline) || exam.deadline !== exam.startedAt + CHOICE_MINUTES * 60000 ||
      (exam.submittedAt !== null && (!Number.isSafeInteger(exam.submittedAt) || exam.submittedAt < exam.startedAt || exam.submittedAt > exam.deadline)) ||
      !Array.isArray(exam.entries) || exam.entries.length !== choiceTopics.length ||
      !Number.isInteger(exam.index) || exam.index < 0 || exam.index >= exam.entries.length) {
   throw Error('Invalid multiple-choice history.');
  }
  ids.add(exam.id);
  const topics = new Set();
  for (const entry of exam.entries) {
   const question = entry && choiceQuestion(entry.questionId);
   if (!question || topics.has(question.topic) ||
       !Array.isArray(entry.order) || entry.order.length !== question.options.length ||
       new Set(entry.order).size !== question.options.length ||
       entry.order.some(value => !Number.isInteger(value) || value < 0 || value >= question.options.length) ||
       (entry.selected !== null && !entry.order.includes(entry.selected))) {
    throw Error('Invalid multiple-choice history.');
   }
   topics.add(question.topic);
  }
 }
 return exams;
}
