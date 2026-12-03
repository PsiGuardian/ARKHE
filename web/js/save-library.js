// MEMORIA: local, versioned envelopes; native checkpoints remain authoritative.
export const AUTO_SLOT='auto';
export const MAX_NAMED_SAVES=32;
export const MAX_SAVE_BYTES=50*1024*1024;
export const MAX_LIBRARY_BYTES=96*1024*1024;
export const AUTO_INTERVAL_MS=15000;
const bytes=s=>new TextEncoder().encode(s);
const nat=n=>Number.isSafeInteger(n)&&n>=0;
export function saveName(value){if(typeof value!=='string')throw Error('Invalid save name');const name=value.trim();if(!name||name.length>60||/[\u0000-\u001f\u007f]/.test(name))throw Error('Invalid save name');return name;}
export function checkpointInfo(save){
 const c=save?.psyche?.zetaCheckpoint,e=c?.engine,s=e?.state;
 if(save?.format!=='arkhe-dominium'||![1,2].includes(save.version)||!nat(s?.tick)||typeof c?.worldId!=='string'||!c.worldId||c.worldId.length>200||typeof e?.version!=='string'||!Array.isArray(s.agents))throw Error('Invalid native checkpoint');
 return {worldId:c.worldId,tick:s.tick,profile:e.version,population:s.agents.length};
}
export function validateJournal(rows,tick){
 if(!Array.isArray(rows)||rows.length>64)throw Error('Invalid intervention journal');let previous=-1;
 return Array.from(rows,r=>{if(!r||!['wave','waveCancel','frontCancel'].includes(r.kind)||!nat(r.tick)||r.tick<previous||r.tick>tick||!(r.id===null||typeof r.id==='string'&&r.id.length<=200))throw Error('Invalid intervention journal');previous=r.tick;
 const row={kind:r.kind,tick:r.tick,id:r.id};if(r.kind==='wave'){if(!nat(r.cost)||!Array.isArray(r.components)||r.components.length<1||r.components.length>4||!Array.from(r.components).every(c=>typeof c==='string'&&/^[ΩΨΧΦΛΘ][0-9]{2}$/.test(c))||![r.targets,r.quota].every(n=>n===null||nat(n)))throw Error('Invalid wave journal');Object.assign(row,{cost:r.cost,components:[...r.components],targets:r.targets,quota:r.quota});if(Object.hasOwn(r,'targetIds')){if(!Array.isArray(r.targetIds)||r.targetIds.length!==r.targets||r.targetIds.length<1||r.targetIds.length>24||r.quota!==null||!Array.from(r.targetIds).every(id=>nat(id)&&id>0)||new Set(r.targetIds).size!==r.targetIds.length)throw Error('Invalid receipt targets');row.targetIds=[...r.targetIds];}}return row;});
}
async function digest(payload){if(!globalThis.crypto?.subtle)throw Error('SHA-256 unavailable');return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(payload))),b=>b.toString(16).padStart(2,'0')).join('');}
export async function packSave(save,journal=[]){const info=checkpointInfo(save),payload=JSON.stringify({save,journal:validateJournal(journal,info.tick)});if(bytes(payload).length>MAX_SAVE_BYTES)throw Error('Save exceeds 50 MiB');const envelope={format:'arkhe-memoria',version:1,digest:await digest(payload),payload};if(bytes(JSON.stringify(envelope)).length>MAX_SAVE_BYTES)throw Error('Save exceeds 50 MiB');return envelope;}
export async function unpackSave(envelope){
 if(envelope?.format!=='arkhe-memoria'||envelope.version!==1||typeof envelope.payload!=='string'||typeof envelope.digest!=='string'||!(/^[a-f0-9]{64}$/).test(envelope.digest)||bytes(envelope.payload).length>MAX_SAVE_BYTES||bytes(JSON.stringify(envelope)).length>MAX_SAVE_BYTES)throw Error('Invalid MEMORIA envelope');
 if(await digest(envelope.payload)!==envelope.digest)throw Error('MEMORIA checksum mismatch');const {save,journal}=JSON.parse(envelope.payload),info=checkpointInfo(save);return {save,journal:validateJournal(journal,info.tick)};
}
export async function saveRecord(id,name,save,journal=[],now=Date.now()){
 if(typeof id!=='string'||!id||id.length>100||!nat(now))throw Error('Invalid save record');const info=checkpointInfo(save),automatic=id===AUTO_SLOT;
 if(!automatic&&id.startsWith('auto:'))throw Error('Reserved save ID');const json=JSON.stringify(await packSave(save,journal));return {id:automatic?'auto:'+info.worldId:id,name:saveName(name),...info,automatic,updatedAt:now,bytes:bytes(json).length,journalCount:journal.length,json};
}
export function planWrite(records,record,{exclusive=false}={}){const prior=records.find(r=>r.id===record.id);if(exclusive&&prior)throw Error('Checkpoint already exists');if(prior&&prior.worldId!==record.worldId)throw Error('Checkpoint identity collision');const other=records.filter(r=>r.id!==record.id);if(!record.automatic&&other.filter(r=>!r.automatic).length>=MAX_NAMED_SAVES)throw Error('Named save limit reached');if(other.reduce((n,r)=>n+r.bytes,0)+record.bytes>MAX_LIBRARY_BYTES)throw Error('Save library exceeds 96 MiB');return record;}
export function metadata(records){return records.map(({id,name,tick,worldId,profile,population,automatic,updatedAt,bytes,journalCount})=>({id,name,tick,worldId,profile,population,automatic,updatedAt,bytes,journalCount})).sort((a,b)=>b.updatedAt-a.updatedAt||a.id.localeCompare(b.id));}
export function worldGroups(entries){const groups=new Map();for(const e of entries){if(!groups.has(e.worldId))groups.set(e.worldId,[]);groups.get(e.worldId).push(e);}return [...groups].map(([worldId,points])=>({worldId,name:points.find(p=>!p.automatic)?.name??worldId,points}));}
export class AutoSaveClock{
 #revision=0;#written=0;#last=0;
 get dirty(){return this.#revision!==this.#written;}
 changed(){this.#revision++;}reset(){this.#revision=0;this.#written=0;this.#last=0;}
 due(now){return this.dirty&&now-this.#last>=AUTO_INTERVAL_MS;}
 begin(now){this.#last=now;return this.#revision;}
 saved(revision){this.#written=revision;}
}
const request=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error??Error('IndexedDB request failed'));});
function done(tx){return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error??Error('IndexedDB transaction aborted'));tx.onerror=()=>reject(tx.error??Error('IndexedDB transaction failed'));});}
export async function openSaveLibrary(indexedDB=globalThis.indexedDB){
 if(!indexedDB)throw Error('IndexedDB unavailable');const r=indexedDB.open('arkhe-memoria-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('saves',{keyPath:'id'});
 const db=await new Promise((resolve,reject)=>{let blocked=false;r.onblocked=()=>{blocked=true;reject(Error('IndexedDB upgrade blocked'));};r.onsuccess=()=>{if(blocked)r.result.close();else resolve(r.result);};r.onerror=()=>reject(r.error??Error('IndexedDB open failed'));});db.onversionchange=()=>db.close();
 async function transaction(mode,fn){const tx=db.transaction('saves',mode),finished=done(tx);try{const result=await fn(tx.objectStore('saves'));await finished;return result;}catch(e){try{tx.abort();}catch{}await finished.catch(()=>{});throw e;}}
 async function read(id){const record=await transaction('readonly',store=>request(store.get(id)));if(!record)throw Error('Save not found');const envelope=JSON.parse(record.json),data=await unpackSave(envelope),info=checkpointInfo(data.save);if(info.worldId!==record.worldId||info.tick!==record.tick)throw Error('Checkpoint metadata mismatch');return {envelope,data};}
 return {list:()=>transaction('readonly',async store=>metadata(await request(store.getAll()))),
  put:async(id,name,save,journal=[],options={})=>{const record=await saveRecord(id,name,save,journal);return transaction('readwrite',async store=>{planWrite(await request(store.getAll()),record,options);await request(store.put(record));return record.id;});},
  get:async id=>(await read(id)).data,export:async id=>(await read(id)).envelope,
  remove:id=>transaction('readwrite',store=>request(store.delete(id))),close:()=>db.close()};
}

// Explicit return never replaces the automatic slot or removes an older checkpoint.
export async function saveReturnCheckpoint(library,id,name,save,journal){
 if(!library||typeof id!=='string'||!id||id===AUTO_SLOT||id.startsWith('auto:'))throw Error('Return requires a named checkpoint');
 const written=await library.put(id,name,save,journal,{exclusive:true}),verified=await library.get(written);
 if(written!==id||JSON.stringify(verified.save)!==JSON.stringify(save)||JSON.stringify(verified.journal)!==JSON.stringify(journal))throw Error('Return checkpoint mismatch');
 return written;
}
