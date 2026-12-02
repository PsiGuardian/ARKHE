// Presentation-only command centre. Reparent existing controls without replacing handlers.
export const COMMAND_SPACES=Object.freeze(['world','observation','influence','incarnation','chronicles','archives']);
export function allowedSpaces(subjective,incarnating){return COMMAND_SPACES.filter(id=>!subjective||!['world','influence','chronicles'].includes(id)&&(id!=='incarnation'||incarnating));}
export function mountImperium(doc,onNavigation=()=>{}){
 const by=id=>doc.getElementById(id),footer=doc.querySelector('footer');
 const make=(tag,attrs={},label)=>{const n=doc.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(label)n.textContent=label;return n;};
 const toolbar=footer.querySelector('.actions'),settings=doc.querySelector('header .settings'),hint=footer.querySelector('[data-i="hint"]'),modes=footer.querySelector('.modes');
 const nav=make('nav',{class:'imperium-nav','data-aria':'commandCentre','aria-label':'Centre de commande'}),body=make('div',{class:'imperium-body',id:'imperiumBody'});
 const panels={},buttons={};let active=null,allowed=COMMAND_SPACES,wasSubjective=false,wasIncarnating=false;
 const context=make('div',{id:'imperiumContext',class:'imperium-context'}),energy=make('span',{id:'imperiumEnergy'}),target=make('span',{id:'imperiumTarget'});
 context.append(energy,target);doc.querySelector('header').append(context);
 for(const id of COMMAND_SPACES){const panel=make('section',{id:'imperium-'+id,class:'imperium-panel','aria-labelledby':'imperium-tab-'+id});panel.hidden=true;panels[id]=panel;body.append(panel);const btn=make('button',{id:'imperium-tab-'+id,type:'button','data-i':'command-'+id,'aria-controls':panel.id,'aria-expanded':'false'});buttons[id]=btn;nav.append(btn);btn.addEventListener('click',()=>show(active===id?null:id,true));}
 const archives=make('div',{class:'actions'});archives.append(by('save'),footer.querySelector('label[for="restore"]'),by('restore'),by('reset'));
 panels.world.append(settings,by('biosphereInfo'),hint);
 panels.observation.append(by('selection'),modes,by('faunaPanel'),by('vitaPanel'),by('eyeNote'),by('phantasiaInfo'),by('phantasiaSound'));
 panels.influence.append(by('resonancePanel'));
 panels.incarnation.append(by('influence'),by('dominium'));
 const chronicle=make('button',{id:'imperiumChronicle',type:'button','data-i':'inspector'});chronicle.disabled=true;chronicle.addEventListener('click',()=>{if(!by('inspect').disabled)by('inspect').click();});
 panels.chronicles.append(chronicle,by('tracking'));
 panels.archives.append(archives,by('saveLibrary'));
 toolbar.classList.add('imperium-time');toolbar.append(by('fastNote'));
 // All original elements have been moved, not cloned or rebuilt.
 footer.append(toolbar,nav,body);footer.classList.add('imperium');
 for(const id of ['resonancePanel','influence','saveLibrary'])by(id).open=true;
 function show(id,user=false){if(id!==null&&!allowed.includes(id))return false;if(id===active)return true;const previous=active,focused=doc.activeElement;active=id;for(const k of COMMAND_SPACES){panels[k].hidden=k!==active;buttons[k].setAttribute('aria-expanded',String(k===active));}body.hidden=active===null;footer.dataset.imperiumCollapsed=String(active===null);if(previous&&panels[previous].contains(focused)){const fallback=buttons[previous].disabled?buttons[active??'observation']:buttons[previous];fallback.focus({preventScroll:true});}if(user)onNavigation();return true;}
 body.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();show(null,true);}});
 function sync({subjective=false,incarnating=false,energyValue=null,targetLabel='',energyLabel='',targetTitle=''}={}){
  allowed=allowedSpaces(subjective,incarnating);for(const id of COMMAND_SPACES)buttons[id].disabled=!allowed.includes(id);
  if(incarnating&&!wasIncarnating)show('incarnation');else if(subjective&&!wasSubjective)show('observation');else if(active!==null&&!allowed.includes(active))show('observation');
  wasSubjective=subjective;wasIncarnating=incarnating;
  energy.hidden=subjective||!Number.isFinite(energyValue);energy.textContent=energy.hidden?'':`${energyLabel} ${energyValue} E`;
  target.hidden=subjective||!targetLabel;target.textContent=target.hidden?'':`${targetTitle} ${targetLabel}`;
  chronicle.disabled=subjective||by('inspect').disabled;
 }
 body.hidden=true;footer.dataset.imperiumCollapsed='true';
 return Object.freeze({sync,show,get active(){return active;}});
}
