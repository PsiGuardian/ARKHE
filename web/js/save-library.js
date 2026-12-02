// Local browser storage, no network and no direct state writes into the engines.
export const AUTO_SLOT='auto';
export const MAX_NAMED_SAVES=8;
export const MAX_SAVE_BYTES=50*1024*1024;
export const MAX_LIBRARY_BYTES=96*1024*1024;
export const AUTO_INTERVAL_MS=15000;
export function saveName(value){if(typeof value!=='string')throw Error('Invalid save name');const name=value.trim();if(!name||name.length>60||/[\u0000-\u001f\u007f]/.test(name))throw Error('Invalid save name');return name;}
export function saveRecord(id,name,save,now=Date.now()){
 if(typeof id!=='string'||!id||id.length>100||!Number.isSafeInteger(now)||now<0||save?.format!=='arkhe-dominium'||![1,2].includes(save.version))throw Error('Invalid save record');
 const tick=save.psyche?.zetaCheckpoint?.engine?.state?.tick,worldId=save.psyche?.zetaCheckpoint?.worldId;if(!Number.isSafeInteger(tick)||tick<0||typeof worldId!=='string'||!worldId)throw Error('Invalid save checkpoint');
 const json=JSON.stringify(save),bytes=new TextEncoder().encode(json).length;if(bytes>MAX_SAVE_BYTES)throw Error('Save exceeds 50 MiB');
 return {id,name:saveName(name),tick,worldId,updatedAt:now,bytes,json};
}
export function planWrite(records,record){const other=records.filter(r=>r.id!==record.id);if(record.id!==AUTO_SLOT&&other.filter(r=>r.id!==AUTO_SLOT).length>=MAX_NAMED_SAVES)throw Error('Named save limit reached');if(other.reduce((n,r)=>n+r.bytes,0)+record.bytes>MAX_LIBRARY_BYTES)throw Error('Save library exceeds 96 MiB');return record;}
export function metadata(records){return records.map(({id,name,tick,worldId,updatedAt,bytes})=>({id,name,tick,worldId,updatedAt,bytes})).sort((a,b)=>a.id===AUTO_SLOT?-1:b.id===AUTO_SLOT?1:b.updatedAt-a.updatedAt);}
// Tracks edits, not wall-clock ticks. A restore/new world does not overwrite the old auto slot until a subsequent command.
export class AutoSaveClock{
 #revision=0;#written=0;#last=0;
 changed(){this.#revision++;}reset(){this.#revision=0;this.#written=0;this.#last=0;}
 due(now){return this.#revision!==this.#written&&now-this.#last>=AUTO_INTERVAL_MS;}
 begin(now){this.#last=now;return this.#revision;}
 saved(revision){this.#written=revision;}
}
const request=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error??Error('IndexedDB request failed'));});
function done(tx){return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=()=>reject(tx.error??Error('IndexedDB transaction aborted'));tx.onerror=()=>reject(tx.error??Error('IndexedDB transaction failed'));});}
export async function openSaveLibrary(indexedDB=globalThis.indexedDB){
 if(!indexedDB)throw Error('IndexedDB unavailable');const r=indexedDB.open('arkhe-save-library',1);r.onupgradeneeded=()=>{const store=r.result.createObjectStore('saves',{keyPath:'id'});};
 const db=await new Promise((resolve,reject)=>{let blocked=false;r.onblocked=()=>{blocked=true;reject(Error('IndexedDB upgrade blocked'));};r.onsuccess=()=>{if(blocked)r.result.close();else resolve(r.result);};r.onerror=()=>reject(r.error??Error('IndexedDB open failed'));});db.onversionchange=()=>db.close();
 async function transaction(mode,fn){const tx=db.transaction('saves',mode),finished=done(tx);try{const result=await fn(tx.objectStore('saves'));await finished;return result;}catch(e){try{tx.abort();}catch{}await finished.catch(()=>{});throw e;}}
 return {
  list:()=>transaction('readonly',async store=>metadata(await request(store.getAll()))),
  put:(id,name,save)=>{const record=saveRecord(id,name,save);return transaction('readwrite',async store=>{planWrite(await request(store.getAll()),record);await request(store.put(record));return record.id;});},
  get:id=>transaction('readonly',async store=>{const record=await request(store.get(id));if(!record)throw Error('Save not found');return JSON.parse(record.json);}),
  remove:id=>transaction('readwrite',store=>request(store.delete(id))),close:()=>db.close()
 };
}
