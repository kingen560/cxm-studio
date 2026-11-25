/** Optional same-origin endpoint; keys belong exclusively on a separately secured server. */
export async function requestSemanticFeedback({question,answer,signal}){
 const response=await fetch('./api/evaluate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({questionId:question.id,answer}),signal});
 if(!response.ok)throw Error('AI er ikke tilkoblet eller tjenesten feilet. Lokal tekstkontroll er fortsatt tilgjengelig.');
 const data=await response.json();
 if(data.kind!=='semantic-ai'||typeof data.model!=='string'||typeof data.feedback!=='string'||data.feedback.length>20000||!Array.isArray(data.scores)||data.scores.length!==4||data.scores.some(n=>!Number.isInteger(n)||n<0||n>4))throw Error('AI-tjenesten returnerte et ugyldig svar.');
 return {kind:data.kind,model:data.model,feedback:data.feedback,scores:data.scores,at:Date.now()};
}
