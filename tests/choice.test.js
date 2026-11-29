import test from 'node:test';
import assert from 'node:assert/strict';
import {DATA} from '../data.js';
import {CHOICE_BANK} from '../choice-bank.js';
import {newChoiceExam, choiceQuestion, pickChoice, submitChoiceExam, scoreChoiceExam} from '../choice.js';
import {freshState, validateImport} from '../engine.js';

test('Every syllabus topic has two self-contained multiple-choice questions with valid keys and sources', () => {
 for (const topic of DATA.topics) assert.equal(CHOICE_BANK.filter(q => q.topic === topic.id).length, 2);
 for (const q of CHOICE_BANK) {
  const source = DATA.sources.find(s => s.id === q.source.id);
  assert.ok(source && q.source.page >= 1 && q.source.page <= source.pages);
  assert.equal(q.options.length, 4);
  assert.equal(new Set(q.options.map(option => option.text)).size, 4);
  assert.ok(q.options[q.answer] && q.options.every(option => option.explanation.length));
  assert.doesNotMatch(q.prompt, /\b(slide|lecture|page) \d+\b/i);
 }
});

test('Each attempt covers all topics and prioritises unseen items, with persisted option orders', () => {
 const first = newChoiceExam([], 100, () => .25);
 const second = newChoiceExam([first], 200, () => .25);
 assert.equal(first.entries.length, 12);
 assert.equal(new Set(first.entries.map(entry => choiceQuestion(entry.questionId).topic)).size, 12);
 assert.ok(second.entries.every(entry => !first.entries.some(old => old.questionId === entry.questionId)));
 assert.ok(first.entries.some(entry => entry.order.indexOf(0) !== 0));
 const saved = {...freshState(),choiceExams:[first]};
 assert.deepEqual(validateImport(JSON.parse(JSON.stringify(saved)), DATA).choiceExams, [first]);
});

test('Answers can change during the exam, then lock after the deadline or submission', () => {
 const exam = newChoiceExam([], 100);
 const entry = exam.entries[0];
 assert.ok(pickChoice(exam, 2, 101));
 assert.ok(pickChoice(exam, 0, 102));
 assert.equal(entry.selected, 0);
 assert.equal(scoreChoiceExam(exam), 1);
 assert.equal(pickChoice(exam, 1, exam.deadline), false);
 assert.ok(submitChoiceExam(exam, exam.deadline + 500));
 assert.equal(exam.submittedAt, exam.deadline);
 assert.equal(pickChoice(exam, 2, 105), false);
 assert.equal(submitChoiceExam(exam, exam.deadline + 999), false);
});

test('Old exports load and malformed multiple-choice state is rejected', () => {
 const old = freshState();
 delete old.choiceExams;
 assert.deepEqual(validateImport(old, DATA).choiceExams, []);
 const state = freshState();
 state.choiceExams.push(newChoiceExam([], 100));
 state.choiceExams[0].entries[0].order = [0,0,2,3];
 assert.throws(() => validateImport(state, DATA), /Invalid multiple-choice history/);
});
