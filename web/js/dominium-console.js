import {syncChildren} from './performance.js';
// Client presentation and input ownership only; native ports retain all authority.
const DIRECTIONS=Object.freeze({ArrowUp:'north',ArrowDown:'south',ArrowLeft:'west',ArrowRight:'east',KeyW:'north',KeyS:'south',KeyA:'west',KeyD:'east',KeyZ:'north',KeyQ:'west'});
const terminal=new Set(['release','target-lost','energy-exhausted','repelled','self-recovery','rupture']);
const traits=['will','resistance','coherence','autonomy','adaptation'];
export function establishedLink(view,actor){const l=view?.psyche?.link;return !!l&&l.agentId===actor?.agentId&&['possession','maintenance'].includes(l.phase)&&l.progress>=50;}
export function linkPresentation(view,selected,{subjective=false,incarnating=false}={}){
 const p=view?.psyche,l=p?.link,id=l?.agentId??selected?.agentId??null;
 if(subjective)return {hidden:!incarnating,phase:incarnating&&establishedLink(view,selected)?l.phase:null,progress:null,id:null,traits:[],end:null};
 const profile=p?.profiles?.find(x=>x.agentId===id),end=!l?(p?.history??[]).findLast(e=>terminal.has(e.type)&&(id===null||e.agentId===id))??null:null;
 return {hidden:false,phase:l?.phase??(profile?'autonomy':null),progress:Number.isFinite(l?.progress)?l.progress:null,id,traits:traits.filter(k=>Number.isFinite(profile?.[k])).map(k=>({key:k,value:profile[k]})),end:end?{type:end.type,tick:end.tick,agentId:end.agentId}:null};
}
export function exitAfterLoss(view,selected,incarnating){return incarnating&&!establishedLink(view,selected)?(selected?'follow':'free'):null;}
export class MotorInput{
 #held=null;
 get direction(){return this.#held?.direction??null;}
 start(owner,direction){if(this.#held||!Object.values(DIRECTIONS).includes(direction))return false;this.#held={owner,direction};return true;}
 release(owner){if(this.#held?.owner!==owner)return false;this.clear();return true;}
 clear(){this.#held=null;}
}
export function bindMotorInput(doc,win,input,{enabled,move}){
 const buttons=[...doc.querySelectorAll('[data-direction]')];
 const start=(owner,direction)=>{if(!enabled(direction)||!input.start(owner,direction))return false;move(direction);return true;};
 for(const b of buttons){b.addEventListener('pointerdown',e=>{if(e.button!==0||b.disabled)return;e.preventDefault();if(start('p:'+e.pointerId,b.dataset.direction)){try{b.setPointerCapture(e.pointerId);}catch{ /* Window release is the fallback. */ }}});b.addEventListener('lostpointercapture',e=>input.release('p:'+e.pointerId));b.addEventListener('click',e=>{if(e.detail===0&&!input.direction&&enabled(b.dataset.direction))move(b.dataset.direction);});}
 for(const type of ['pointerup','pointercancel'])win.addEventListener(type,e=>input.release('p:'+e.pointerId));
 win.addEventListener('blur',()=>input.clear());
 win.addEventListener('keydown',e=>{const direction=DIRECTIONS[e.code];if(!direction||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target!==doc.getElementById('viewport')||!enabled(direction))return;e.preventDefault();start('k:'+e.code,direction);});
 win.addEventListener('keyup',e=>input.release('k:'+e.code));
 doc.addEventListener('focusin',e=>{if(e.target!==doc.getElementById('viewport'))input.clear();});
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden)input.clear();});
}
export function mountDominium(doc){
 const el=(tag,attrs={})=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
 const root=el('section',{id:'dominiumConsole'}),title=el('h3',{'data-i':'domLinkTitle'}),status=el('p',{id:'domLinkPhase'}),meters=el('div',{id:'domLinkMeters'}),last=el('p',{id:'domLinkEnd'}),outcome=el('p',{id:'domLinkOutcome',role:'status'});root.append(title,status,meters,last,outcome);doc.getElementById('imperium-incarnation').prepend(root);
 let result=null;
 return Object.freeze({reset(){result=null;},outcome(key,detail=''){result={key,detail:String(detail).slice(0,240)};},sync(view,actor,t,options){const m=linkPresentation(view,actor,options);root.hidden=m.hidden;status.textContent=m.hidden?'':(m.id===null?'':'#'+m.id+' · ')+(m.phase?t('phase-'+m.phase):t('domNoLink'));const labels=[];if(m.progress!==null||m.traits.length){for(const {key,value} of [...(m.progress===null?[]:[{key:'progress',value:m.progress}]),...m.traits]){const label=el('label'),bar=el('progress',{max:'100',value:String(value)}),text=el('span');text.textContent=(key==='progress'?t('domLinkProgress'):t('trait-'+key))+' '+value+'%';label.append(text,bar);labels.push(label);}}syncChildren(meters,...labels);last.textContent=m.end?t('domLastEnd')+' · #'+m.end.agentId+' · '+t('phase-'+m.end.type)+' · T'+m.end.tick:'';outcome.textContent=m.hidden||!result?'':t(result.key)+(result.detail?' : '+result.detail:'');}});
}
