(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.RevenueLab=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const criteria=Object.freeze({fit:30,need:30,timing:20,access:20});
const states=Object.freeze(['supported','hypothesis','unknown','contradicted']);
const labels=Object.freeze({fit:'Solution fit',need:'Operational need',timing:'Timing signal',access:'Buyer-role visibility'});
const questions=Object.freeze({fit:'Which workflow and systems are in scope?',need:'What is the present cost, volume or delay of the problem?',timing:'What event or deadline makes a change important?',access:'Which role owns the workflow, budget and evaluation?'});
const statusOrder=Object.freeze({'Priority review':0,'Research first':1,'Hold':2});
function validate(a){
 if(!a||typeof a.id!=='string'||!a.id||typeof a.name!=='string'||typeof a.segment!=='string'||typeof a.restricted!=='boolean'||!a.evidence) throw new TypeError('Invalid account');
 for(const k of Object.keys(criteria)){
  const e=a.evidence[k];
  if(!e||!states.includes(e.state)||!Number.isInteger(e.level)||e.level<0||e.level>3||typeof e.note!=='string'||!e.note.trim())throw new TypeError('Invalid evidence: '+k);
  if((e.state==='unknown'||e.state==='contradicted')&&e.level!==0)throw new RangeError('Unknown or contradicted evidence must have level 0.');
 }
}
function assess(a){
 validate(a);
 const breakdown=Object.keys(criteria).map(key=>{
  const e=a.evidence[key],potential=e.level*criteria[key]/3,verified=e.state==='supported'?potential:0;
  return {key,label:labels[key],max:criteria[key],potential,verified,state:e.state,note:e.note,level:e.level};
 });
 const verified=Math.round(breakdown.reduce((n,x)=>n+x.verified,0));
 const potential=Math.round(breakdown.reduce((n,x)=>n+x.potential,0));
 const supported=breakdown.filter(x=>x.state==='supported').length;
 const core=breakdown.filter(x=>x.key==='fit'||x.key==='need');
 const blockers=[];
 if(a.restricted)blockers.push('Scenario restriction: do not advance.');
 if(core.some(x=>x.state==='contradicted'))blockers.push('Core fit or need is contradicted.');
 const priority=!blockers.length&&verified>=70&&core.every(x=>x.state==='supported'&&x.level>=2);
 const status=blockers.length?'Hold':priority?'Priority review':'Research first';
 const gaps=breakdown.filter(x=>x.state!=='supported'||x.level<2).map(x=>({criterion:x.label,question:questions[x.key]}));
 return {id:a.id,name:a.name,segment:a.segment,status,verified,potential,supported,breakdown,blockers,gaps};
}
function rank(accounts){if(!Array.isArray(accounts))throw new TypeError('Accounts must be an array');const ids=new Set();return accounts.map(a=>{const x=assess(a);if(ids.has(x.id))throw new Error('Duplicate account ID');ids.add(x.id);return x;}).sort((a,b)=>statusOrder[a.status]-statusOrder[b.status]||b.verified-a.verified||b.potential-a.potential||a.id.localeCompare(b.id));}
function createReview(accounts){
 const ranked=rank(accounts),byId=new Map(ranked.map(x=>[x.id,x])),reviewed=new Set();
 return Object.freeze({
  review(id,confirmed){const a=byId.get(id);if(!a||a.status!=='Priority review'||confirmed!==true)throw new Error('Only priority accounts with explicit review may be shortlisted.');reviewed.add(id);},
  remove(id){reviewed.delete(id);},
  status(){return ranked.map(x=>({id:x.id,reviewed:reviewed.has(x.id)}));},
  export(){if(!reviewed.size)throw new Error('Review at least one eligible account.');return {fictional:true,purpose:'Discovery planning only; no contact authorization',model:'heuristic-v1',accounts:ranked.filter(x=>reviewed.has(x.id)).map(x=>JSON.parse(JSON.stringify(x)))};}
 });
}
return Object.freeze({criteria,states,labels,assess,rank,createReview});
});
