import {syncChildren} from './performance.js';
// Presentation-only world atlas. No command, navigation or territory inference.
export const GROUPS=Object.freeze(['all','human','mammoth','wolf','bird','fish']);
const point=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.z);
export function atlasModel(view,group='all'){
 const actors=[...(view?.actors??[]).map(a=>({...a,species:'human',id:a.agentId})),...(view?.fauna?.animals??[])].filter(point).map(a=>({key:a.key,id:a.id,species:a.species,x:a.x,z:a.z,action:a.natura?.activity??a.action}));
 const sites=new Map();for(const [source,rows] of [['human',view?.biology?.natura?.sites??[]],['fauna',view?.fauna?.sites??[]],['carcass',view?.fauna?.carcasses??[]]])for(const s of rows)if(point(s)&&s.id!==undefined){const key=JSON.stringify([source,s.id]);sites.set(key,{key,id:s.id,source,kind:source==='carcass'?'carcass':s.kind,x:s.x,z:s.z,availableG:Number.isFinite(s.availableG)?s.availableG:null,medium:s.medium??null});}
 return {actors,sites:[...sites.values()],group:actors.filter(a=>group==='all'||a.species===group)};
}
export function frameBounds(points){
 if(!points.length||!points.every(point))return null;
 const xs=points.map(p=>p.x),zs=points.map(p=>p.z),minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
 return {x:(minX+maxX)/2,z:(minZ+maxZ)/2,radius:Math.min(150,Math.max(8,Math.hypot(maxX-minX,maxZ-minZ)*1.6+6))};
}
export function smoothCamera(previous,next,dt,snap=false){
 if(!previous||snap)return {position:[...next.position],look:[...next.look]};
 const a=1-Math.exp(-9*Math.max(0,Math.min(.1,Number.isFinite(dt)?dt:0)));
 const blend=(p,q)=>p.map((x,i)=>x+(q[i]-x)*a);
 return {position:blend(previous.position,next.position),look:blend(previous.look,next.look)};
}
// Compensate translation of the same tracked visual anchor before smoothing orbit.
// Subjective camera remains exact; switching targets must not inherit displacement.
export function trackingCamera(state,next,dt,{identity=null,anchor=null,snap=false}={}){
 let previous=state.pose;const same=identity!==null&&state.identity===identity&&anchor&&state.anchor;
 if(previous&&same&&!snap&&Number.isFinite(dt)&&dt>0){const delta=anchor.map((v,i)=>v-state.anchor[i]);previous={position:previous.position.map((v,i)=>v+delta[i]),look:previous.look.map((v,i)=>v+delta[i])};}
 const pose=smoothCamera(previous,next,dt,snap);state.pose=pose;state.identity=identity;state.anchor=anchor?[...anchor]:null;return pose;
}
export function mountOculus(doc,{focus,fronts}){
 const ns='http://www.w3.org/2000/svg',el=(tag,attrs={})=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
 const root=el('details',{id:'oculusAtlas'}),summary=el('summary',{'data-i':'oculusAtlas'}),controls=el('div',{class:'actions'}),group=el('select',{'data-aria':'oculusGroup'}),site=el('select',{'data-aria':'oculusSite'}),groupFocus=el('button',{type:'button','data-i':'oculusFrameGroup'}),siteFocus=el('button',{type:'button','data-i':'oculusFrameSite'}),toggle=el('input',{type:'checkbox',checked:''}),label=el('label'),legend=el('small',{'data-i':'oculusLegend'}),detail=el('small'),svg=doc.createElementNS(ns,'svg');
 svg.setAttribute('role','img');svg.setAttribute('data-aria','oculusAtlas');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('class','oculus-map');
 for(const id of GROUPS){const option=el('option',{value:id,'data-i':id==='all'?'oculusAll':id==='human'?'oculusHuman':'species-'+id});group.append(option);}
 label.append(toggle,el('span',{'data-i':'oculusFronts'}));controls.append(group,groupFocus,site,siteFocus,label);root.append(summary,controls,svg,legend,detail);doc.getElementById('imperium-observation').append(root);
 let view=null,t=k=>k,blocked=true,privateView=true,model=atlasModel(null),lastSites='',lastView=null,lastGroup=null,lastLocale=null,lastPrivate=null,localeToken=null,lastToken=null;
 function redraw(){
  const visibleView=privateView?null:view,dirty=visibleView!==lastView||group.value!==lastGroup||t!==lastLocale||privateView!==lastPrivate||localeToken!==lastToken;
  if(dirty){model=atlasModel(visibleView,group.value);lastView=visibleView;lastGroup=group.value;lastLocale=t;lastPrivate=privateView;lastToken=localeToken;}const rows=model.sites;
  groupFocus.disabled=blocked||!model.group.length;siteFocus.disabled=blocked||!rows.length;group.disabled=blocked;site.disabled=blocked||!rows.length;toggle.disabled=blocked;
  if(!dirty)return;const signature=JSON.stringify(rows.map(s=>[s.key,t('oculus-'+s.kind),s.id,s.availableG,s.medium]));if(signature!==lastSites){if(privateView)site.blur();syncChildren(site,...rows.map(s=>{const o=el('option',{value:s.key});o.textContent=`${t('oculus-'+s.kind)} · ${s.id}${s.availableG===null?'':' · '+s.availableG+' g'}`;return o;}));lastSites=signature;}
  detail.textContent=privateView?'':`${t('oculusGroup')} : ${model.group.length}/${model.actors.length} · ${t('oculusSite')} : ${rows.length}`;svg.replaceChildren();const frame=frameBounds([...model.actors,...rows]);if(!frame)return;
  const points=[...model.actors,...rows],span=Math.max(8,...points.map(p=>2*Math.max(Math.abs(p.x-frame.x),Math.abs(p.z-frame.z))))*1.12;svg.setAttribute('viewBox',`${frame.x-span/2} ${frame.z-span/2} ${span} ${span}`);const chosen=new Set(model.group.map(a=>a.key));
  function mark(p,color,r,description){const n=doc.createElementNS(ns,'circle');for(const [k,v] of Object.entries({cx:p.x,cy:p.z,r:span*r,fill:color}))n.setAttribute(k,String(v));const title=doc.createElementNS(ns,'title');title.textContent=description;n.append(title);svg.append(n);}
  for(const s of rows)mark(s,s.kind==='water'?'#82c4ca':s.kind==='carcass'?'#b68c76':'#8cb57a',.009,`${t('oculus-'+s.kind)} ${s.id}`);
  for(const a of model.actors)mark(a,chosen.has(a.key)?'#ffe4a3':'#9eac9d',.007,`${a.species} #${a.id} · ${a.action??''}`);
 }
 group.addEventListener('change',redraw);groupFocus.addEventListener('click',()=>{if(!blocked){const f=frameBounds(model.group);if(f)focus(f);}});siteFocus.addEventListener('click',()=>{if(!blocked){const s=model.sites.find(s=>s.key===site.value);if(s)focus(frameBounds([s]));}});toggle.addEventListener('change',()=>{if(!blocked)fronts(toggle.checked);});
 return Object.freeze({sync(next,translate,subjective,busy,token=translate){view=next;localeToken=token;if(t!==translate){t=translate;lastSites='';}root.hidden=subjective;privateView=subjective;blocked=subjective||busy||!view;redraw();}});
}
