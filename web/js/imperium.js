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
 panels.world.append(settings,by('portalInGameGuide'),by('biosphereInfo'),hint);
 panels.observation.append(by('selection'),modes,by('faunaPanel'),by('vitaPanel'),by('eyeNote'),by('phantasiaInfo'),by('phantasiaSound'));
 panels.influence.append(by('custosPanel'),by('resonancePanel'));
 panels.incarnation.append(by('influence'),by('dominium'));
 const chronicle=make('button',{id:'imperiumChronicle',type:'button','data-i':'inspector'});chronicle.disabled=true;chronicle.addEventListener('click',()=>{if(!by('inspect').disabled)by('inspect').click();});
 panels.chronicles.append(chronicle,by('tracking'));
 panels.archives.append(archives,by('saveLibrary'),by('portalReturn'));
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

// PORTALIS: UI intent only. No native session creation, storage writes or ticks here.
export function parsePortalSeed(value){
 if(typeof value!=='string'||!/^\d{1,10}$/.test(value.trim()))throw Error('Invalid seed');
 const seed=Number(value.trim());if(!Number.isSafeInteger(seed)||seed<0||seed>4294967295)throw Error('Invalid seed');return seed;
}
// Preferences are local presentation metadata, never native profile or seed.
export const PORTAL_PREFS_KEY='arkhe-portalis-preferences-v1';
export function portalPreferences(value){return {language:['fr','en'].includes(value?.language)?value.language:'fr',quality:['auto','low','medium','high'].includes(value?.quality)?value.quality:'medium'};}
export function loadPortalPreferences(storage){try{return portalPreferences(JSON.parse(storage.getItem(PORTAL_PREFS_KEY)));}catch{return portalPreferences(null);}}
export function storePortalPreferences(storage,value){try{storage.setItem(PORTAL_PREFS_KEY,JSON.stringify(portalPreferences(value)));return true;}catch{return false;}}
export function latestPortalPoint(groups){return groups.flatMap(g=>g.points).reduce((a,p)=>!a||p.updatedAt>a.updatedAt||p.updatedAt===a.updatedAt&&p.id<a.id?p:a,null);}
export function mountPortalis(doc,{enter,translate,onLanguage,onQuality,onEntered=()=>{}}){
 const by=id=>doc.getElementById(id),root=by('portal'),game=by('game'),title=by('portalTitle'),select=by('portalSaved'),file=by('portalImport');
 let ready=false,busy=false,closed=false,available=null,groups=[],status='portalLoading',detail='',selected=null,settingsBusy=false;
 const t=key=>translate(key),option=(label,value)=>{const n=doc.createElement('option');n.textContent=label;n.value=value;return n;};
 function current(){return groups.flatMap(g=>g.points).find(p=>p.id===select.value)||null;}
 function controls(){if(closed)return;const enabled=ready&&!busy&&!settingsBusy;root.setAttribute('aria-busy',String(busy||settingsBusy));by('portalSeed').disabled=!enabled;by('portalNew').disabled=!enabled;select.disabled=!enabled||!available||!groups.length;by('portalResume').disabled=!enabled||!available||!current();file.disabled=!enabled;by('portalLang').disabled=busy||settingsBusy;by('portalQuality').disabled=busy||settingsBusy;const p=current();by('portalSaveInfo').textContent=p?`${p.worldId} · ${t('tick')} ${p.tick} · ${t('memoriaAgents')} ${p.population} · ${p.profile}`:'';by('portalLibraryStatus').textContent=available===null?'':available?(groups.length?'':t('portalEmpty')):t('portalStorageUnavailable');const latest=latestPortalPoint(groups);by('portalLatest').disabled=!enabled||!available||!latest;by('portalLatestInfo').textContent=latest?`${latest.automatic?t('saveAutoName'):latest.name} · ${latest.worldId} · ${t('tick')} ${latest.tick} · ${new Date(latest.updatedAt).toLocaleString(doc.documentElement.lang)}`:'';by('portalStatus').textContent=t(status)+(detail?' : '+detail:'');}
 function rebuild(){if(closed)return;const prior=select.value||selected;const nodes=[option(t('portalChoose'),'')];for(const g of groups){const group=doc.createElement('optgroup');group.label=g.name===g.worldId?g.worldId:g.name+' · '+g.worldId;for(const p of g.points)group.append(option(`${p.automatic?t('saveAutoName'):p.name} · ${t('tick')} ${p.tick} · ${new Date(p.updatedAt).toLocaleString(doc.documentElement.lang)}`,p.id));nodes.push(group);}select.replaceChildren(...nodes);select.value=groups.some(g=>g.points.some(p=>p.id===prior))?prior:'';selected=select.value;controls();}
 function block(reason){ready=false;status='portalFatal';detail=reason;controls();}
 async function launch(kind){if(!ready||busy||settingsBusy||closed)return false;let intent;try{if(kind==='new')intent={kind,seed:parsePortalSeed(by('portalSeed').value)};else if(kind==='resume'){const point=current();if(!available||!point)return false;intent={kind,id:point.id};}else if(kind==='import'){const chosen=file.files[0];if(!chosen)return false;intent={kind,file:chosen};}else return false;}catch{status='portalSeedInvalid';detail='';controls();by('portalSeed').focus();return false;}
  busy=true;status='portalStarting';detail='';controls();try{await enter(Object.freeze(intent));closed=true;root.hidden=true;game.inert=false;game.removeAttribute('aria-hidden');game.classList.add('portal-entered');by('viewport').focus({preventScroll:true});onEntered();return true;}catch(error){if(ready){status='portalFailed';detail=String(error?.message??error);}return false;}finally{busy=false;file.value='';controls();}}
 by('portalLatest').addEventListener('click',()=>{if(!ready||busy||settingsBusy||closed||!available)return;const p=latestPortalPoint(groups);if(p){select.value=p.id;selected=select.value;controls();select.focus();}});
 by('portalCreate').addEventListener('submit',e=>{e.preventDefault();void launch('new');});by('portalResume').addEventListener('click',()=>void launch('resume'));file.addEventListener('change',()=>void launch('import'));select.addEventListener('change',()=>{selected=select.value;controls();});
 by('portalLang').addEventListener('change',async()=>{if(busy||settingsBusy||closed)return;settingsBusy=true;controls();try{await onLanguage(by('portalLang').value);}catch(error){status='failure';detail=String(error?.message??error);by('portalLang').value=doc.documentElement.lang;}finally{settingsBusy=false;controls();}});
 by('portalQuality').addEventListener('change',()=>{if(!busy&&!settingsBusy&&!closed)onQuality(by('portalQuality').value);});
 game.inert=true;game.setAttribute('aria-hidden','true');root.hidden=false;title.focus({preventScroll:true});controls();
 return Object.freeze({reopen(){if(!closed||busy||settingsBusy)return false;closed=false;ready=true;status='portalReady';detail='';selected=null;select.value='';game.inert=true;game.setAttribute('aria-hidden','true');game.classList.remove('portal-entered');root.hidden=false;rebuild();title.focus({preventScroll:true});return true;},setReady(){if(closed)return;ready=true;status='portalReady';detail='';controls();if(doc.activeElement===title)by('portalNew').focus({preventScroll:true});},setLibrary(next,ok){groups=next;available=ok;rebuild();},localized(){rebuild();},block,get closed(){return closed;}});
}
