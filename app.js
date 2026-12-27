'use strict';
const L=globalThis.RevenueLab, accounts=globalThis.DemoAccounts, ranked=L.rank(accounts), review=L.createReview(accounts);
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const statusClass=s=>s==='Priority review'?'priority':s==='Hold'?'hold':'research';
let selected=ranked[0].id;
function reviewedIds(){return new Set(review.status().filter(x=>x.reviewed).map(x=>x.id));}
function summary(){const r=reviewedIds();$('all').textContent=ranked.length;$('priority').textContent=ranked.filter(a=>a.status==='Priority review').length;$('research').textContent=ranked.filter(a=>a.status==='Research first').length;$('held').textContent=ranked.filter(a=>a.status==='Hold').length;$('shortlisted').textContent=r.size;}
function renderQueue(){
 const segment=$('segment').value,filter=$('filter').value,query=$('search').value.trim().toLowerCase(),r=reviewedIds();
 const visible=ranked.filter(a=>(!segment||a.segment===segment)&&(!filter||a.status===filter)&&(!query||(a.name+' '+a.id+' '+a.segment).toLowerCase().includes(query)));
 if(!visible.some(a=>a.id===selected))selected=visible[0]?.id||null;
 $('queue').replaceChildren();$('results').textContent=visible.length+' of '+ranked.length+' sample accounts';
 for(const a of visible){const b=el('button',undefined,'account');b.type='button';b.setAttribute('aria-pressed',String(a.id===selected));b.setAttribute('aria-label',a.id+' '+a.name);const left=el('div');left.append(el('strong',a.name),el('small',a.id+' · '+a.segment+(r.has(a.id)?' · Reviewed':'')),el('span',a.status,'badge '+statusClass(a.status)));const right=el('div',undefined,'score');right.append(el('b',a.verified),el('small','supported / 100'));b.append(left,right);b.addEventListener('click',()=>{selected=a.id;renderQueue();});$('queue').append(b);}
 renderDetail();
}
function renderDetail(){
 const root=$('detail'),a=ranked.find(x=>x.id===selected);root.replaceChildren();if(!a){root.append(el('h2','No matching accounts'),el('p','Change the filters or search to investigate a sample account.'));return;}
 const top=el('div',undefined,'detail-top'),t=el('div');t.append(el('h2',a.name),el('p',a.id+' · '+a.segment+' · Fictional example'));top.append(t,el('span',a.status,'badge '+statusClass(a.status)));root.append(top);
 const scores=el('div',undefined,'scorepair');for(const [label,n] of [['Supported evidence',a.verified],['Potential incl. hypotheses',a.potential]]){const c=el('div',undefined,'stat');c.append(el('strong',n+' / 100'),el('span',label));scores.append(c);}root.append(scores,el('p',a.supported+' of 4 factors supported by sample evidence.'));
 for(const x of a.breakdown){const line=el('div',undefined,'evidence'),head=el('div',undefined,'evidence-heading');head.append(el('b',x.label),el('span',x.verified.toFixed(1)+' / '+x.max+' · '+x.state,'label'));const bar=el('div',undefined,'bar'),i=el('i');i.style.width=(x.verified/x.max*100)+'%';bar.setAttribute('aria-hidden','true');bar.append(i);line.append(head,bar,el('p',x.note));root.append(line);}
 if(a.blockers.length){root.append(el('h3','Blocking findings'));const list=el('ul');a.blockers.forEach(x=>list.append(el('li',x)));root.append(list);}
 root.append(el('h3','Discovery plan'));const plan=el('ul');if(a.gaps.length)a.gaps.forEach(g=>plan.append(el('li',g.question)));else plan.append(el('li','Validate sample assumptions and quantify the business case.'));plan.append(el('li','Clarify evaluation criteria and decision process without assuming a purchase.'));root.append(plan);
 if(a.status==='Priority review'&&!reviewedIds().has(a.id)){
 const box=el('input');box.type='checkbox';box.id='confirm';const label=el('label',undefined,'check');label.append(box,el('span','I reviewed the fictional evidence and discovery questions.'));const b=el('button','Add to reviewed shortlist','action');b.type='button';b.disabled=true;box.addEventListener('change',()=>b.disabled=!box.checked);b.addEventListener('click',()=>{review.review(a.id,box.checked);$('message').textContent=a.name+' added to reviewed shortlist.';render();});root.append(label,b);
 }else root.append(el('p',reviewedIds().has(a.id)?'Already reviewed for discovery planning.':a.status==='Hold'?'Held: not eligible for shortlist.':'Research gaps must be addressed before shortlisting.'));
}
function renderReview(){const r=reviewedIds(),list=$('reviewList');list.replaceChildren();if(!r.size)list.append(el('p','Review an eligible account to start a shortlist.'));for(const a of ranked.filter(x=>r.has(x.id))){const row=el('div',undefined,'review-row');row.append(el('span',a.id+' · '+a.name+' ('+a.verified+' supported)'));const b=el('button','Remove');b.type='button';b.setAttribute('aria-label','Remove '+a.name);b.addEventListener('click',()=>{review.remove(a.id);$('message').textContent='Account removed.';render();});row.append(b);list.append(row);}$('export').disabled=!r.size;}
function render(){summary();renderQueue();renderReview();}
for(const id of ['segment','filter'])$(id).addEventListener('change',renderQueue);$('search').addEventListener('input',renderQueue);
$('export').addEventListener('click',()=>{try{const payload=review.export(),url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download='ex1-fictional-reviewed-shortlist.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('message').textContent='Download requested: fictional discovery plan only.';}catch(e){$('message').textContent=e.message;}});
render();
