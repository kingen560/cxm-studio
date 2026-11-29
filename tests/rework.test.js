import test from 'node:test';
import assert from 'node:assert/strict';
import {DATA} from '../data.js';
import {CASES} from '../practice-bank.js';
import {cardBank, filterCards, interleaveCards, reviewPack, THEORY_KINDS} from '../flashcards.js';
import {buildMockExam, createSession, freshState, RUBRIC, schedule, scheduleReview, submitEntry, validateImport, weakConcepts} from '../engine.js';

test('New cases have standalone prompts, criteria and checked source ranges', () => {
 assert.equal(CASES.length, 28);
 assert.equal(new Set(CASES.map(q => q.topic)).size, 12);
 assert.equal(new Set(CASES.map(q => q.id)).size, CASES.length);
 for (const q of CASES) {
  assert.equal(q.criteria.length, RUBRIC.length);
  assert.ok(q.criteria.every(c => c.length > 30));
  assert.ok(DATA.sources.some(s => s.id === q.source.id && q.source.page > 0 && q.source.page <= s.pages));
  assert.ok(q.concepts.every(id => DATA.concepts.some(c => c.id === id)));
  assert.doesNotMatch(q.case + q.prompt, /\b(slide|lecture|page) \d+\b/i);
  assert.ok(![60,107].includes(q.source.page));
  assert.ok(DATA.questions.every(legacy => legacy.id !== q.id && legacy.prompt !== q.prompt));
 }
});

test('Mock selects one of each skill on distinct topics with time to plan and review', () => {
 const exam = buildMockExam(CASES, [], () => .42);
 assert.deepEqual(exam.map(q => q.skill), ['Diagnose','Design','Evaluate','Synthesize']);
 assert.equal(new Set(exam.map(q => q.topic)).size, 4);
 assert.equal(exam.reduce((total, q) => total + q.minutes, 0), 165);
 const next = buildMockExam(CASES, exam.map(q => q.id), () => .42);
 assert.ok(next.every(q => !exam.some(earlier => earlier.id === q.id)));
});

test('New review requires a self-assessed gap and passes case criteria to ChatGPT', () => {
 const state = freshState();
 const q = CASES[0];
 const session = createSession([q], 'practice');
 state.sessions.push(session);
 const entry = session.entries[0];
 entry.draft = 'A short answer.';
 const attempt = submitEntry(entry,q,DATA.concepts);
 assert.deepEqual(weakConcepts(state,CASES), []);
 attempt.mastery = [q.concepts[0]];
 assert.deepEqual(weakConcepts(state,CASES),q.concepts.slice(1));
 assert.ok(reviewPack(q,entry.draft,DATA.concepts,RUBRIC,DATA.sources).includes(q.criteria[0]));
 assert.equal(validateImport(structuredClone(state),DATA).sessions[0].entries[0].draft,entry.draft);
});

test('Legacy essay and flashcard history survives while old case cards leave the queue', () => {
 const state=freshState();
 const question=DATA.questions[0];
 const session=createSession([question],'practice');
 session.entries[0].draft='Old essay text';
 state.sessions.push(session);
 const retired=question.id+'-case';
 state.cards[retired]=schedule(null,'good',1);
 state.reviews=[{id:retired,at:1,rating:'good'}];
 state.flashSession={ids:[retired,'cx-1','cx-2'],queue:[retired,'cx-1','cx-2'],index:2,reviewed:2,round:1,mode:'unlimited',startedAt:1,paused:true};
 const restored=validateImport(structuredClone(state),DATA);
 assert.equal(restored.sessions[0].entries[0].draft,'Old essay text');
 assert.deepEqual(restored.reviews,state.reviews);
 assert.equal(restored.flashSession.index,1);
 assert.deepEqual(restored.flashSession.queue,['cx-1','cx-2']);
 assert.ok(!cardBank(DATA).some(c => c.id === retired));
});

test('Mixed decks interleave; missed scope follows latest rating; extra successes do not inflate spacing', () => {
 const cards=cardBank(DATA);
 const byId=new Map(cards.map(c=>[c.id,c]));
 const queue=interleaveCards(cards,()=>.38);
 assert.equal(new Set(queue).size,cards.length);
 assert.ok(queue.slice(1).every((id,i)=>byId.get(id).topic!==byId.get(queue[i]).topic));
 const state=freshState();
 state.reviews=[{id:'cx-1',rating:'again'},{id:'cx-2',rating:'hard'},{id:'cx-1',rating:'good'}];
 assert.deepEqual(filterCards(cards,{scope:'missed',kind:'theory'},state).map(c=>c.id),['cx-2']);
 const first=scheduleReview(null,'good',100);
 assert.equal(scheduleReview(first,'easy',200).due,first.due);
 assert.ok(scheduleReview(first,'again',200).due < first.due);
 assert.equal(scheduleReview(first,'good',first.due).interval,2);
});

test('The theory preset excludes practice scenarios and includes every core topic', () => {
 const theory=filterCards(cardBank(DATA),{kind:'theory'});
 assert.equal(theory.length,67);
 assert.equal(new Set(theory.map(card=>card.topic)).size,12);
 for(const kind of THEORY_KINDS) assert.ok(theory.some(card=>card.kind===kind));
 assert.ok(theory.some(card=>card.front==='What is customer experience (CX)?'));
 const state=freshState();
 state.reviews=[{id:'theory-01',rating:'again'},{id:'cx-1-application',rating:'again'},{id:'theory-02',rating:'hard'}];
 assert.deepEqual(filterCards(cardBank(DATA),{kind:'theory',scope:'missed'},state).map(c=>c.id),['theory-01','theory-02']);
 state.reviews.push({id:'theory-01',rating:'good'});
 assert.deepEqual(filterCards(cardBank(DATA),{kind:'theory',scope:'missed'},state).map(c=>c.id),['theory-02']);
});
