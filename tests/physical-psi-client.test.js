import test from 'node:test';
import assert from 'node:assert/strict';
import {createPhysicalPsiClient} from '../web/js/physical-psi-client.js';
const input={transactionId:'p1',expectedRevision:0,originM:[0,.5,0],radiusM:.2,amplitudePPM:500000,durationMs:500};
test('physical PSI client sends SI request only and accepts correlated host receipt',async()=>{
 const observation={version:1,revision:1,physicalTimeS:0,externalRemainingUJ:75000,externalSpentUJ:25000,regions:[]};
 const api=createPhysicalPsiClient({observe:async()=>observation,emit:async c=>{assert.deepEqual(c,input);c.originM[0]=0;return {status:'committed',receipt:{id:c.transactionId,kind:'emit-psi-pulse',revision:1,result:{pulse:{id:c.transactionId,originM:c.originM,radiusM:c.radiusM,amplitudePPM:c.amplitudePPM,durationMs:c.durationMs,workUJ:25000}}},observation};}});
 const r=await api.emit(input);assert.equal(r.receipt.result.pulse.workUJ,25000);assert.deepEqual(await api.observe(),observation);
 await assert.rejects(api.emit({...input,energy:100}),/explicit physical pulse request/);
});
test('client cannot declare a successful physical intervention without native receipt',async()=>{
 const api=createPhysicalPsiClient({observe:async()=>null,emit:async()=>({status:'committed',receipt:{kind:'wave',cost:50}})});
 await assert.rejects(api.emit(input),/confirmed native receipt/);await assert.rejects(api.observe(),/native observation/);
});
