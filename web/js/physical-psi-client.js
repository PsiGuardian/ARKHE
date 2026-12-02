// Candidate client for the host-owned PERTURBATIO physical world.
// The old normalized resonance console is a separate gameplay contract.
const req=(x,m)=>{if(!x)throw RangeError('ARKHE physical PSI: '+m)};
const copy=structuredClone,nat=x=>Number.isSafeInteger(x)&&x>=0;
const vector=x=>Array.isArray(x)&&x.length===3&&x.every(Number.isFinite);
export function createPhysicalPsiClient(transport){
 req(typeof transport?.observe==='function'&&typeof transport?.emit==='function','host transport required');
 async function observe(){
  const o=await transport.observe();
  req(o?.version===1&&nat(o.revision)&&nat(o.externalRemainingUJ)&&nat(o.externalSpentUJ)&&Number.isFinite(o.physicalTimeS)&&Array.isArray(o.regions),'native observation');
  return copy(o);
 }
 async function emit(input){
  req(input&&Object.keys(input).every(k=>['transactionId','expectedRevision','originM','radiusM','amplitudePPM','durationMs'].includes(k))&&typeof input.transactionId==='string'&&input.transactionId.length>0&&nat(input.expectedRevision)&&vector(input.originM)&&Number.isFinite(input.radiusM)&&input.radiusM>0&&nat(input.amplitudePPM)&&input.amplitudePPM>0&&input.amplitudePPM<=1000000&&nat(input.durationMs)&&input.durationMs>0,'explicit physical pulse request');
  const r=await transport.emit(copy(input)),p=r?.receipt?.result?.pulse;
  req(['committed','retry'].includes(r?.status)&&r.receipt.kind==='emit-psi-pulse'&&r.receipt.id===input.transactionId&&r.receipt.revision===input.expectedRevision+1&&p?.id===input.transactionId&&p.radiusM===input.radiusM&&p.amplitudePPM===input.amplitudePPM&&p.durationMs===input.durationMs&&vector(p.originM)&&p.originM.every((v,i)=>v===input.originM[i])&&nat(p.workUJ)&&p.workUJ>0,'confirmed native receipt required');
  req(r.observation?.version===1&&nat(r.observation.revision)&&r.observation.revision>=r.receipt.revision&&nat(r.observation.externalRemainingUJ)&&nat(r.observation.externalSpentUJ),'confirmed observation required');
  return copy(r);
 }
 return Object.freeze({version:1,observe,emit});
}
