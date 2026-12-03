"""POTESTAS DOM contract. No native session or WebGL is emulated."""
from pathlib import Path
import json,re,os
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
css=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text()
modules='\n'.join((web/'js'/p).read_text().replace('export const ','const ').replace('export function ','function ').replace('export class ','class ') for p in ['imperium.js','resonance-console.js','performance.js'])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=css)
        page.evaluate('(d)=>window.dict=d',json.loads((web/'locales/fr.json').read_text()))
        page.add_script_tag(content=modules+'''
window.ui=mountImperium(document);window.calls=[];window.prepared=[];
window.entries=['Χ01','Χ05','Ψ03','Λ09','Χ02'].map(id=>({id,name:id}));
window.q=mountCustos(document,{entries,changed:()=>{},selectTarget:()=>{},submit:offer=>calls.push(offer),syncOptions:(sel,actors,key)=>{syncChildren(sel,new Option('—',''),...actors.map(a=>new Option(a.key,a.key)));syncSelectValue(sel,key);}});
window.pref=new Map();window.pot=mountPotestas(document,{entries,storage:{getItem:k=>pref.get(k)??null,setItem:(k,v)=>pref.set(k,v)},prepare:id=>{prepared.push(id);q.prepare(id);ui.show('influence');render();},changed:()=>render()});
window.actor={key:'h1',agentId:1,x:0,z:0,action:'rest'};window.view={worldId:'a',tick:0,actors:[actor],psyche:{profiles:[{agentId:1,resistance:25}]},resonanceActive:[]};window.offer={worldId:'a',tick:0,key:'h1',spec:{target:{radius:0}},plan:{version:2,targetIds:[1],cost:6,startTick:0,endTick:1}};
window.render=(visible=true,ready=true)=>{q.sync({visible:visible&&ui.active==='influence',enabled:ready,actors:[actor],selected:'h1',offer,t:k=>dict[k]??k});return pot.sync({view,actor,offer:q.offer,visible,ready,selectedPower:q.values().id,quick:ui.active==='influence'&&!q.laboratory,t:k=>dict[k]??k,journal:[{kind:'wave',tick:0,targetIds:[1],components:['Χ05'],cost:6}]});};render();
''')
        assert page.locator('#potestasBar').is_visible();assert page.locator('#potestasFavorites button').count()==3
        assert page.locator('#potestasBar').bounding_box()['width']<=w
        page.locator('#potestasFavorites [data-power="Χ05"]').click();assert page.locator('#custosPanel').is_visible();assert page.locator('#custosPower').input_value()=='Χ05';assert page.evaluate('calls.length===0 && prepared.length===1')
        page.locator('#custosRadius').fill('12');assert page.evaluate('q.values().radius===12');assert page.evaluate('calls.length===0')
        page.locator('#custosPower').select_option('Λ09');page.evaluate('render()');page.locator('#potestasFavorite').click();assert page.locator('#potestasFavorites button').count()==4
        page.locator('#custosPower').select_option('Χ02');page.evaluate('render()');assert page.locator('#potestasFavorite').is_disabled()
        page.locator('#custosPower').select_option('Λ09');page.evaluate('render()');page.locator('#potestasFavorite').click();assert page.locator('#potestasFavorites button').count()==3
        page.locator('#viewport').focus();page.keyboard.press('Alt+Digit1');assert page.evaluate("prepared.at(-1)==='Χ01' && q.values().radius===0 && calls.length===0")
        page.evaluate("view={...view,tick:1,resonanceActive:[{eventId:'e1',agentId:1,action:'motor-dance',startTick:1,endTick:3,intensity:.7,effectiveIntensity:0}]};render()")
        assert '25%' in page.locator('#potestasResistance').inner_text();assert 'T1' in page.locator('#potestasActive').inner_text();assert '1' in page.locator('#potestasNotice').inner_text()
        page.evaluate('render(false)');assert page.locator('#potestasBar').is_hidden();assert page.locator('#potestasActive').inner_text()=='';assert page.locator('#potestasNotice').inner_text()=='';assert page.locator('#potestasResistance').inner_text()==''
        page.locator('#viewport').focus();page.keyboard.press('Alt+Digit1');assert page.evaluate('prepared.length===2 && calls.length===0')
        page.evaluate("render();actor={...actor,action:'explore'};view={...view,tick:2,actors:[actor],echo:{agents:[{agentId:2,records:[{subject:1,originTick:1,heardTick:1,kind:'motor-dance',mode:'witness'}]}]}};render()")
        page.locator('#vigilance summary').click();assert '#1' in page.locator('#vigilanceReceipts').inner_text();assert 'T1 → T2' in page.locator('#vigilanceActions').inner_text();assert '#2' in page.locator('#vigilanceWitnesses').inner_text()
        page.evaluate('render(false)');assert all(page.locator('#'+k).text_content()=='' for k in ['vigilanceReceipts','vigilanceActions','vigilanceWitnesses'])
        assert not errors,errors;print(f'{w}x{h}: favorites, preparation only, radius, keyboard, native schedules and privacy PASS');page.close()
    browser.close()
