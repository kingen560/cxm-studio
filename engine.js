import {validateChoiceExams} from './choice.js';
import {CASES} from './practice-bank.js';
import {cardBank} from './flashcards.js';
export const VERSION=1;
export const freshState=()=>({schema:VERSION,revision:0,choiceExams:[],sessions:[],cards:{},customQuestions:[],customSources:[],reviews:[],customCards:[],flashSession:null,demo:false});
export const uid=()=>globalThis.crypto.randomUUID();
export const words=t=>t.trim()?t.trim().split(/\s+/u).length:0;
export const normalized=t=>t.toLocaleLowerCase('nb').normalize('NFKC');
export const RUBRIC=[
 {name:'Conceptual precision',levels:['No relevant concepts explained','Concepts mentioned but unclear or incorrect','Relevant concepts explained with some inaccuracies','Precise concepts and clear distinctions','Precise and nuanced; defines the limits of the theory']},
 {name:'Application to the case',levels:['No connection to the case','Retells the case','Links theory to some case facts','Explains mechanisms using specific case facts','Coherent analysis; considers alternative explanations']},
 {name:'Critical discussion',levels:['No judgement','Unsupported claims','At least one justified limitation or trade-off','Compares alternatives and assumptions','Weighs alternatives and evidence carefully; avoids overgeneralisation']},
 {name:'Recommendations and justification',levels:['No relevant recommendations or implications','Generic suggestion','Relevant suggestion with some justification','Specific intervention and how to investigate its effects','Prioritised, feasible intervention with learning goals and limitations']}
];
export function evaluate(text,q,concepts){
 const n=normalized(text);const wc=words(text);
 const matches=q.concepts.map(id=>{const c=concepts.find(c=>c.id===id);const found=c.terms.filter(t=>n.includes(normalized(t)));return {id,found};});
 const ratio=matches.filter(m=>m.found.length).length/matches.length;
 const signals={application:/(for eksempel|eksempelvis|i dette|i caset|fordi|derfor|because|for example|this case)/iu.test(text),discussion:/(imidlertid|likevel|derimot|begrens|avheng|på den andre|however|depend|limitation|alternativ)/iu.test(text),action:/(foresl|anbefal|tiltak|teste|undersøk|måle|recommend|measure|investigat|implement|should)/iu.test(text)};
 // Scores are visible TEXT SIGNALS, never an estimated exam grade.
 const scores=[Math.round(ratio*4),signals.application?Math.min(4,Math.floor(wc/45)):0,signals.discussion?Math.min(4,Math.floor(wc/55)):0,signals.action?Math.min(4,Math.floor(wc/50)):0];
 return {kind:'heuristic',version:'1.0',words:wc,matches,missing:matches.filter(m=>!m.found.length).map(m=>m.id),signals,scores,total:scores.reduce((a,b)=>a+b,0),warning:'Keywords and text signals, not semantic assessment, a grade or examiner judgement. Negation, incorrect use and alternative phrasing can produce misleading results.'};
}
export function shuffled(items,rng=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function buildMockExam(questions, previous = [], rng = Math.random) {
 const usedTopics = new Set();
 const exposure = new Map();
 for (const id of previous) exposure.set(id, (exposure.get(id) || 0) + 1);
 return ['Diagnose', 'Design', 'Evaluate', 'Synthesize'].map(skill => {
  const options = shuffled(questions.filter(q => q.skill === skill && !usedTopics.has(q.topic)), rng)
   .sort((a, b) => (exposure.get(a.id) || 0) - (exposure.get(b.id) || 0));
  if (!options.length) throw Error('The practice exam bank is missing a task type.');
  usedTopics.add(options[0].topic);
  return options[0];
 });
}

export function weakConcepts(state,questions){
 const unassessed=new Set(questions.filter(q=>q.criteria).map(q=>q.id));
 const latest=new Map();for(const s of state.sessions)for(const e of s.entries){const a=e.attempts.at(-1);if(a && (a.mastery || !unassessed.has(e.questionId)))for(const m of a.feedback.matches){const prev=latest.get(m.id);if(!prev||prev.at<a.at)latest.set(m.id,{at:a.at,weak:a.mastery? !a.mastery.includes(m.id):!m.found.length});}}
 return [...latest].filter(([,v])=>v.weak).map(([k])=>k);
}
export function selectQuestions(bank,{count=4,topic='all',difficulty='all',weak=[],mode='practice',previous=[]}={},rng=Math.random){
 let pool=bank.filter(q=>(topic==='all'||q.topic===topic)&&(difficulty==='all'||q.difficulty===difficulty));
 if(mode==='mistakes')pool=pool.filter(q=>q.concepts.some(c=>weak.includes(c)));
 const mixed=shuffled(pool,rng).sort((a,b)=>Number(previous.includes(a.id))-Number(previous.includes(b.id)));
 const result=[];const seen=new Set();for(const q of mixed)if(!seen.has(q.topic)){result.push(q);seen.add(q.topic);if(result.length>=count)return result;}
 for(const q of mixed)if(!result.includes(q)){result.push(q);if(result.length>=count)break;}
 return result;
}
export function createSession(qs,mode,duration=0,now=Date.now()){
 if(!qs.length)throw Error('No questions match your selection.');
 return {id:uid(),mode,startedAt:now,deadline:duration?now+duration*60000:null,submittedAt:null,entries:qs.map(q=>({questionId:q.id,draft:'',attempts:[]}))};
}
export function submitEntry(entry,q,concepts,now=Date.now()){
 const a={id:uid(),at:now,text:entry.draft,feedback:evaluate(entry.draft,q,concepts)};entry.attempts.push(a);return a;
}
export function dueCards(state,now=Date.now()){return Object.entries(state.cards).filter(([,c])=>c.due<=now).sort((a,b)=>a[1].due-b[1].due).map(([id])=>id);}
export function schedule(card,rating,now=Date.now()){
 const old=card||{interval:0,reps:0,due:now};let interval;
 if(rating==='again')interval=0;else if(rating==='hard')interval=Math.max(1,Math.round(old.interval*1.2));else if(rating==='good')interval=old.interval?Math.round(old.interval*2):1;else if(rating==='easy')interval=old.interval?Math.round(old.interval*3):4;else throw Error('Invalid review rating.');
 return {interval:Math.min(180,interval),reps:old.reps+1,due:now+(interval?Math.min(180,interval)*86400000:600000)};
}
export function scheduleReview(card, rating, now = Date.now()) {
 // Extra successful repetitions before a due date cannot compound the interval.
 if (card?.reps && card.due > now && card.interval > 0 && ['good','easy'].includes(rating)) {
  return {...card, reps:card.reps + 1};
 }
 return schedule(card, rating, now);
}
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x);
const str=(x,max=100000)=>typeof x==='string'&&x.length<=max;
const num=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const fail=()=>{throw Error('Invalid or incompatible file. No data was changed.');};
function safeTree(x,depth=0){if(depth>30)fail();if(obj(x)){for(const [k,v]of Object.entries(x)){if(['__proto__','constructor','prototype'].includes(k))fail();safeTree(v,depth+1);}}else if(Array.isArray(x)){if(x.length>10000)fail();x.forEach(v=>safeTree(v,depth+1));}}
export function validateQuestion(q,data){
 if(obj(q)&&q.difficulty==='Middels')q={...q,difficulty:'Intermediate'};if(obj(q)&&q.difficulty==='Krevende')q={...q,difficulty:'Advanced'};
 if(!obj(q)||!str(q.id,120)||!/^custom-[a-zA-Z0-9-]+$/.test(q.id)||!data.topics.some(t=>t.id===q.topic)||!str(q.title,180)||!q.title||!str(q.case,6000)||!str(q.prompt,6000)||!q.prompt||!str(q.outline,6000)||!['Intermediate','Advanced'].includes(q.difficulty)||!Array.isArray(q.concepts)||!q.concepts.length||q.concepts.some(id=>!data.concepts.some(c=>c.id===id))||!obj(q.source)||!data.sources.some(s=>s.id===q.source.id&&Number.isInteger(q.source.page)&&q.source.page>=1&&q.source.page<=s.pages))fail();
 return {...q,origin:'User-created · verify the source yourself',minutes:30,caseTerms:[]};
}
export function validateImport(input,data,{stripAI=true}={}){
 safeTree(input);if(!obj(input)||input.schema!==1||!num(input.revision)||!Array.isArray(input.sessions)||!obj(input.cards)||!Array.isArray(input.customQuestions)||!Array.isArray(input.reviews)||typeof input.demo!=='boolean')fail();
 const customSources=input.customSources||[];if(!Array.isArray(customSources))fail();
 for(const s of customSources)if(!obj(s)||!/^u[a-f0-9]{64}$/.test(s.id)||!str(s.title,200)||!str(s.filename,240)||!Number.isInteger(s.pages)||s.pages<1||s.pages>10000||s.sha256!==s.id.slice(1)||s.path!==''||!['Brukerregistrert; sidetall og faginnhold må kontrolleres av brukeren','User-registered; page count and content must be checked by the user'].includes(s.status))fail();
 if(new Set([...data.sources,...customSources].map(s=>s.id)).size!==data.sources.length+customSources.length)fail();
 const catalog={...data,sources:[...data.sources,...customSources]};
 const custom=input.customQuestions.map(q=>validateQuestion(q,catalog));const bank=[...data.questions,...CASES,...custom];if(new Set(bank.map(q=>q.id)).size!==bank.length)fail();
 const customCards=input.customCards||[];if(!Array.isArray(customCards))fail();
 for(const c of customCards)if(!obj(c)||!/^user-card-[a-zA-Z0-9-]+$/.test(c.id)||c.kind!=='Your card'||!str(c.front,6000)||!c.front.trim()||!str(c.back,10000)||!c.back.trim()||!data.topics.some(t=>t.id===c.topic)||!obj(c.source)||!catalog.sources.some(s=>s.id===c.source.id&&Number.isInteger(c.source.page)&&c.source.page>0&&c.source.page<=s.pages))fail();
 const deck=cardBank(data,{customCards});const cids=new Set(deck.map(c=>c.id));if(cids.size!==deck.length)fail();
 // Legacy essay-sized cards stay in review history, outside the new practice deck.
 const archivedCards=new Set(data.questions.map(q=>q.id+'-case'));
 const knownCard=id=>cids.has(id)||archivedCards.has(id);
 let flashSession=input.flashSession||null;
 if(flashSession){const f=flashSession;if(!obj(f)||!Array.isArray(f.ids)||!f.ids.length||f.ids.some(id=>!knownCard(id))||new Set(f.ids).size!==f.ids.length||!Array.isArray(f.queue)||f.queue.length!==f.ids.length||new Set(f.queue).size!==f.ids.length||f.queue.some(id=>!f.ids.includes(id))||!Number.isInteger(f.index)||f.index<0||f.index>f.queue.length||!Number.isInteger(f.reviewed)||f.reviewed<0||!Number.isInteger(f.round)||f.round<1||!['unlimited','due'].includes(f.mode)||!num(f.startedAt)||typeof f.paused!=='boolean')fail();
 if(f.ids.some(id=>archivedCards.has(id))){
  const ids=f.ids.filter(id=>cids.has(id));
  const queue=f.queue.filter(id=>cids.has(id));
  const index=f.queue.slice(0,f.index).filter(id=>cids.has(id)).length;
  flashSession=ids.length?{...f,ids,queue,index}:null;
 }}
const ids=new Set();
 for(const s of input.sessions){if(!obj(s)||!str(s.id,120)||ids.has(s.id)||!['practice','exam','timed','mistakes','demo'].includes(s.mode)||!num(s.startedAt)||!(s.deadline===null||num(s.deadline))||!(s.submittedAt===null||num(s.submittedAt))||!Array.isArray(s.entries)||s.entries.length<1||s.entries.length>24)fail();ids.add(s.id);
 const qids=new Set();for(const e of s.entries){const q=bank.find(q=>q.id===e.questionId);if(!q||qids.has(q.id)||!str(e.draft)||!Array.isArray(e.attempts))fail();qids.add(q.id);
 for(const a of e.attempts){if(!obj(a)||!str(a.id,120)||!num(a.at)||!str(a.text))fail();a.feedback=evaluate(a.text,q,data.concepts);if(a.mastery&&(!Array.isArray(a.mastery)||a.mastery.some(id=>!q.concepts.includes(id))))fail();if(a.selfScores&&(!Array.isArray(a.selfScores)||a.selfScores.length!==4||a.selfScores.some(n=>!Number.isInteger(n)||n<0||n>4)))fail();if(a.selfNote!==undefined&&!str(a.selfNote,10000))fail();if(stripAI)delete a.ai;else if(a.ai&&(!obj(a.ai)||a.ai.kind!=='semantic-ai'||!str(a.ai.model,200)||!str(a.ai.feedback,20000)||!num(a.ai.at)||!Array.isArray(a.ai.scores)||a.ai.scores.length!==4||a.ai.scores.some(n=>!Number.isInteger(n)||n<0||n>4)))fail();}
 }}
 for(const [id,c]of Object.entries(input.cards))if(!knownCard(id)||!obj(c)||!num(c.interval)||c.interval>180||!num(c.reps)||!num(c.due))fail();
 for(const r of input.reviews)if(!obj(r)||!knownCard(r.id)||!num(r.at)||!['again','hard','good','easy'].includes(r.rating))fail();
 return {schema:1,revision:input.revision,choiceExams:validateChoiceExams(input.choiceExams??[]),sessions:input.sessions,cards:input.cards,customQuestions:custom,customSources,customCards,flashSession,reviews:input.reviews,demo:input.demo};
}
