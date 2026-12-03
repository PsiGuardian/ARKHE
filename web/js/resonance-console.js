// Read-only console: native catalogue, native quotes and confirmed receipts.
const fold=s=>String(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z);
export function filterWaves(catalog,executable,{family='',query='',availableOnly=false}={}){
 const words=fold(query).trim().split(/\s+/).filter(Boolean),ids=new Set(executable);
 return catalog.filter(w=>(!family||w.id.startsWith(family))&&(!availableOnly||ids.has(w.id))&&words.every(word=>fold(`${w.id} ${w.name} ${w.description}`).includes(word)));
}
// Plan geometry only. Future contacts, obstacles and effects are never inferred.
export function previewModel(actors,selectedId,spec,plan,fronts=[]){
 const targets=new Set(plan?.version===2?plan.targetIds:[]),center=actors.find(a=>a.agentId===selectedId);
 const shapes=[];
 if(plan?.version===3&&point(plan.origin))shapes.push({origin:plan.origin,radius:plan.range,direction:plan.direction,aperture:plan.aperture,kind:'draft'});
 if(plan?.version===2&&point(center)&&spec?.target.radius>0)shapes.push({origin:center,radius:spec.target.radius,direction:0,aperture:360,kind:'draft'});
 for(const f of fronts)if(f.status==='active'&&point(f.origin)&&Number.isFinite(f.radius)&&f.radius>=0)shapes.push({origin:f.origin,radius:f.radius,direction:f.direction,aperture:f.aperture,kind:'active'});
 return {actors:actors.filter(point).map(a=>({id:a.agentId,x:a.x,z:a.z,target:targets.has(a.agentId),selected:a.agentId===selectedId})),shapes};
}
export function sectorPath(origin,radius,direction,aperture){
 const p=a=>[origin.x+radius*Math.sin(a*Math.PI/180),origin.z-radius*Math.cos(a*Math.PI/180)];
 const a=p(direction-aperture/2),b=p(direction+aperture/2);
 return `M ${origin.x} ${origin.z} L ${a.join(' ')} A ${radius} ${radius} 0 ${aperture>180?1:0} 1 ${b.join(' ')} Z`;
}
export class InterventionLog{
 #rows=[];#limit;
 constructor(limit=64){if(!Number.isSafeInteger(limit)||limit<1||limit>256)throw Error('Journal limit');this.#limit=limit;}
 reset(){this.#rows=[];}
 record(kind,result){
  const r=result?.receipt,v=result?.view;if(!r||!Number.isSafeInteger(v?.tick)||!['wave','waveCancel','frontCancel'].includes(kind))return false;
  if(kind==='wave'&&(!Number.isFinite(r.cost)||!Array.isArray(r.components)))return false;
  const row={kind,tick:v.tick,id:r.id??r.eventId??null,...(kind==='wave'?{cost:r.cost,components:[...r.components],targets:r.version===3?null:r.targetIds?.length??null,quota:r.version===3?r.quota:null}:{})};
  this.#rows.push(row);if(this.#rows.length>this.#limit)this.#rows.shift();return true;
 }
 restore(rows){this.#rows=structuredClone(rows.slice(-this.#limit));}
 rows(){return structuredClone(this.#rows);}
}
export function mountResonance(doc,changed){
 const by=id=>doc.getElementById(id),panel=by('resonancePanel'),ns='http://www.w3.org/2000/svg';
 const el=(tag,attrs={},text='')=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);n.textContent=text;return n;};
 const label=(key)=>el('span',{'data-i':key});
 const filters=el('div',{class:'actions resonance-filters'}),search=el('input',{id:'resonanceSearch',type:'search','data-aria':'resonanceSearch',maxlength:'120'}),available=el('input',{id:'resonanceAvailable',type:'checkbox'}),check=el('label');check.append(available,label('resonanceAvailable'));const searchLabel=el('label',{for:search.id});searchLabel.append(label('resonanceSearch'));filters.append(searchLabel,search,check);const family=by('waveFamily'),all=el('option',{value:'','data-i':'resonanceAllFamilies'});family.append(all);family.setAttribute('data-aria','resonanceFamily');
 const count=el('p',{id:'resonanceCount',role:'status'});panel.insertBefore(filters,panel.querySelector('.actions'));filters.after(count);
 const plot=el('section',{class:'resonance-plot'}),heading=el('h3',{'data-i':'resonanceMap'}),legend=el('small',{'data-i':'resonanceMapNote'}),svg=doc.createElementNS(ns,'svg');svg.setAttribute('role','img');svg.setAttribute('data-aria','resonanceMap');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','xMidYMid meet');plot.append(heading,svg,legend);by('waveQuote').after(plot);
 const journal=el('section',{class:'resonance-journal'}),list=el('ol',{id:'resonanceJournal'});journal.append(el('h3',{'data-i':'resonanceJournalTitle'}),el('small',{'data-i':'resonanceJournalNote'}),list);panel.append(journal);
 const log=new InterventionLog();search.addEventListener('input',changed);available.addEventListener('change',changed);
 function draw(model){
  svg.replaceChildren();const extents=model.actors.flatMap(a=>[[a.x,a.z]]);for(const s of model.shapes)extents.push([s.origin.x-s.radius,s.origin.z-s.radius],[s.origin.x+s.radius,s.origin.z+s.radius]);
  if(!extents.length){svg.setAttribute('viewBox','0 0 100 100');return;}
  const xs=extents.map(p=>p[0]),zs=extents.map(p=>p[1]),minX=Math.min(...xs),minZ=Math.min(...zs),size=Math.max(8,Math.max(...xs)-minX,Math.max(...zs)-minZ),pad=size*.08;
  svg.setAttribute('viewBox',`${minX-pad} ${minZ-pad} ${size+2*pad} ${size+2*pad}`);
  const node=(tag,attrs)=>{const n=doc.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));svg.append(n);return n;};
  for(const s of model.shapes){const color=s.kind==='draft'?'#dcc38c':'#82c4ca',attrs={fill:s.kind==='draft'?'#dcc38c22':'none',stroke:color,'stroke-width':1.5,'vector-effect':'non-scaling-stroke',...(s.kind==='draft'?{'stroke-dasharray':'4 3'}:{})};if(s.radius===0)node('circle',{...attrs,cx:s.origin.x,cy:s.origin.z,r:size*.009});else if(s.aperture===360)node('circle',{...attrs,cx:s.origin.x,cy:s.origin.z,r:s.radius});else node('path',{...attrs,d:sectorPath(s.origin,s.radius,s.direction,s.aperture)});}
  for(const a of model.actors){const n=node('circle',{cx:a.x,cy:a.z,r:size*(a.selected?.012:.007),fill:a.target||a.selected?'#ffe4a3':'#9eac9d',stroke:a.selected?'#fff':'none','stroke-width':1,'vector-effect':'non-scaling-stroke'}),title=doc.createElementNS(ns,'title');title.textContent='#'+a.id;n.append(title);}
 }
 return Object.freeze({placePlot(parent){if(parent){if(plot.parentElement!==parent)parent.append(plot);}else if(plot.previousElementSibling!==by('waveQuote'))by('waveQuote').after(plot);},filters:()=>({query:search.value,availableOnly:available.checked}),count:(n,total,ready,t)=>{count.textContent=`${n}/${total} · ${ready} ${t('resonanceExecutable')}`;},reset:()=>log.reset(),rows:()=>log.rows(),restore:rows=>log.restore(rows),record:(kind,result)=>log.record(kind,result),render(model,t,hidden){draw(hidden?{actors:[],shapes:[]}:model);list.replaceChildren(...(hidden?[]:log.rows().reverse().map(r=>el('li',{},`T${r.tick} · ${t('resonanceLog-'+r.kind)}${r.components?' · '+r.components.join(' + '):''}${r.cost!==undefined?' · '+r.cost+' E':''}${r.id?' · '+r.id:''}`))));}});
}

// CUSTOS: a curated view of the existing native catalogue, never a new power registry.
export const CUSTOS_IDS=Object.freeze(['Χ01','Χ02','Χ04','Χ05','Ψ01','Ψ03','Λ09']);
export function custosEntries(catalog,executable){return CUSTOS_IDS.map(id=>catalog.find(w=>w.id===id)).filter(w=>w&&executable.includes(w.id));}
export function custosQuote({view,actor,id,amplitude,duration,entries,planner}){
 if(!view||!actor||typeof actor.key!=='string'||!actor.key||!view.actors.some(a=>a.key===actor.key&&a.agentId===actor.agentId)||!entries.some(e=>e.id===id))return null;
 const spec={version:2,components:[{id,amplitude,action:null}],target:{mode:'individual',agentId:actor.agentId,radius:0},duration,signal:'continuous',propagation:'direct',delay:0,period:1};
 const plan=planner(spec);return {worldId:view.worldId,tick:view.tick,key:actor.key,spec,plan};
}
export function sameCustosQuote(a,b){return !!a&&!!b&&JSON.stringify(a)===JSON.stringify(b);}
export function mountCustos(doc,{entries,changed,selectTarget,submit,syncOptions}){
 const by=id=>doc.getElementById(id),root=by('custosPanel'),lab=by('resonancePanel'),power=by('custosPower'),target=by('custosTarget');let laboratory=false,quote=null;
 for(const e of entries){const n=doc.createElement('option');n.value=e.id;n.textContent=e.name;power.append(n);}
 function mode(value){laboratory=value;quote=null;changed();}
 by('custosGame').onclick=()=>mode(false);by('custosLab').onclick=()=>mode(true);
 target.onchange=()=>selectTarget(target.value||null);target.onblur=()=>queueMicrotask(changed);power.onchange=changed;for(const n of [by('custosAmplitude'),by('custosDuration')]){n.oninput=changed;n.onchange=changed;}
 by('custosEmit').onclick=()=>{if(quote&&!by('custosEmit').disabled)submit(quote);};
 return Object.freeze({get laboratory(){return laboratory;},values:()=>({id:power.value,amplitude:Number(by('custosAmplitude').value),duration:Number(by('custosDuration').value)}),sync({visible,enabled,actors=[],selected=null,offer=null,error='',activity='',receipt='',t}){
  root.hidden=!visible;lab.hidden=!visible||!laboratory;by('custosQuick').hidden=laboratory;by('custosGame').setAttribute('aria-pressed',String(!laboratory));by('custosLab').setAttribute('aria-pressed',String(laboratory));quote=visible&&enabled&&!laboratory?offer:null;
  if(!visible){by('custosQuote').textContent='';by('custosActivity').textContent='';by('custosReceipt').textContent='';by('custosEmit').disabled=true;syncOptions(target,[],'');return;}
  for(const n of power.options){const label=n.value+' — '+t('custos-'+n.value);if(n.textContent!==label)n.textContent=label;}
  syncOptions(target,actors,selected??'');if(target.value!==(selected??'')){quote=null;offer=null;error=t('custosStale');}target.disabled=!enabled;for(const n of [power,by('custosAmplitude'),by('custosDuration')])n.disabled=!enabled||!entries.length;
  by('custosDescription').textContent=power.value?t('spectrum-'+power.value):t('custosUnavailable');
  by('custosQuote').textContent=offer?`${t('resonanceEstimate')}: ${offer.plan.cost} E · ${offer.plan.targetIds.length} ${t('resonanceTargets')} · T${offer.plan.startTick} → T${offer.plan.endTick}`:error?`${t('custosQuoteUnavailable')}: ${error}`:t('resonanceSelect');
  by('custosEmit').disabled=!quote;by('custosActivity').textContent=activity;by('custosReceipt').textContent=receipt;
 }});
}
