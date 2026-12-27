(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.DemoAccounts=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const s=(level,note)=>({state:'supported',level,note}),h=(level,note)=>({state:'hypothesis',level,note}),u=note=>({state:'unknown',level:0,note}),c=note=>({state:'contradicted',level:0,note});
const a=(id,name,segment,fit,need,timing,access,restricted=false)=>({id,name,segment,restricted,evidence:{fit,need,timing,access}});
return [
 a('A01','Multisite logistics','Operations',s(3,'Sample operations brief: centralized shipment exceptions.'),s(3,'Sample discovery: 180 exceptions per week handled manually.'),s(3,'Sample milestone: workflow pilot next month.'),s(2,'Sample role map: operations lead identified.')),
 a('A02','Regional services network','Services',s(3,'Sample workflow map: repeatable dispatch intake.'),s(3,'Sample interview: duplicate data entry consumes staff time.'),s(2,'Sample plan: process review this quarter.'),s(2,'Sample role map: service director identified.')),
 a('A03','B2B software support','Technology',s(3,'Sample ticket flow: repeatable support triage.'),s(2,'Sample ticket summary: long response queues.'),s(2,'Sample plan: evaluating workflow tooling.'),s(3,'Sample role map: support and systems leads identified.')),
 a('A04','Industrial distributor','Operations',s(3,'Sample inventory intake supports structured requests.'),s(2,'Sample operations note: order corrections recur.'),h(3,'Inferred urgency from an assumed expansion; no date.'),s(2,'Sample role map: operations manager identified.')),
 a('A05','Creative production team','Services',s(2,'Sample workflow: repeated project handoffs.'),h(3,'Possible costly revision delays; not measured.'),h(2,'Potential seasonal pressure; no confirmed deadline.'),u('No buyer role identified.')),
 a('A06','Cloud tooling studio','Technology',h(3,'Possible overlap with automated research; integration unknown.'),s(3,'Sample workflow: manual research review backlog.'),s(3,'Sample milestone: new release planned.'),s(3,'Sample role map: engineering and product roles known.')),
 a('A07','Field maintenance group','Operations',s(3,'Sample field service intake is standardized.'),s(3,'Sample report: technician dispatch bottleneck.'),s(3,'Sample renewal due this quarter.'),s(3,'Sample stakeholder map complete.'),true),
 a('A08','Local design practice','Services',c('Sample discovery: required process is bespoke and not supported.'),s(3,'Sample intake: high workload.'),s(3,'Sample deadline: new campaign.'),s(3,'Sample role map: owner identified.')),
 a('A09','Customer success platform','Technology',s(2,'Sample account handoff workflow matches some features.'),s(2,'Sample note: handoffs require review.'),u('No timing evidence in sample.'),h(2,'Likely champion role, not confirmed.')),
 a('A10','Specialty assembly unit','Operations',s(3,'Sample process: structured production handoffs.'),c('Sample interview: existing process meets needs; no gap reported.'),s(3,'Sample calendar contains a review.'),s(3,'Sample role map: plant manager identified.')),
 a('A11','Member services center','Services',s(3,'Sample process: structured eligibility inquiries.'),s(3,'Sample discovery: repeated manual routing.'),u('No documented decision date.'),s(2,'Sample role map: member services lead identified.')),
 a('A12','Integration advisory group','Technology',h(2,'Possible fit, based only on sector.'),u('No workflow pain evidence.'),u('No timing evidence.'),u('No decision-making role identified.'))
];
});
