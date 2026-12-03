"""DOM-only CUSTOS contract; native planner/receipts tested separately in Node."""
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
window.ui=mountImperium(document);window.consoleUI=mountResonance(document,()=>{});ui.show('influence');window.calls=[];window.target=null;window.changed=0;
window.q=mountCustos(document,{entries:[{id:'Χ05',name:'Dance'}],changed:()=>changed++,selectTarget:k=>target=k,submit:offer=>calls.push(offer),syncOptions:(sel,actors,key)=>{syncChildren(sel,new Option('—',''),...actors.map(a=>new Option(a.key,a.key)));syncSelectValue(sel,key);}});
window.actors=[{key:'h1',agentId:1,x:0,z:0}];window.offer={worldId:'a',tick:0,key:'h1',spec:{target:{radius:0}},plan:{version:2,targetIds:[1],cost:6,startTick:0,endTick:1}};
window.render=(visible=true,enabled=true,selected='h1',o=offer)=>q.sync({visible,enabled,actors:visible?actors:[],selected,offer:o,t:k=>dict[k]??k,activity:visible?'observed':'',receipt:visible?'receipt':''});
for(const n of document.querySelectorAll('[data-i]'))n.textContent=dict[n.dataset.i]??n.dataset.i;render();consoleUI.placePlot(document.querySelector('#custosPreview'));consoleUI.render(previewModel(actors,1,offer.spec,offer.plan),k=>dict[k],false);
''')
        assert page.locator('#custosPanel').is_visible() and page.locator('#resonancePanel').is_hidden();assert page.locator('#custosPower option').count()==1
        assert '6 E' in page.locator('#custosQuote').inner_text();assert page.locator('#custosEmit').is_enabled();assert page.locator('#viewport').bounding_box()['height']>0
        page.locator('#custosPreview summary').click();assert page.locator('#custosPreview svg circle').count()==1
        page.locator('#custosEmit').click();assert page.evaluate('calls.length===1 && calls[0].key===\'h1\'')
        page.evaluate('render(true,false)');assert page.locator('#custosEmit').is_disabled();page.evaluate('render(true,true,null,null)');assert page.locator('#custosEmit').is_disabled()
        page.evaluate('render()');page.locator('#custosTarget').focus();page.evaluate("actors.push({key:'h2',agentId:2,x:1,z:1});render(true,true,'h2',{...offer,key:'h2'})");assert page.locator('#custosEmit').is_disabled();assert 'devis a changé' in page.locator('#custosQuote').inner_text();page.locator('#custosPower').focus();page.evaluate('render()');assert page.locator('#custosEmit').is_enabled()
        page.evaluate('render()');page.locator('#custosLab').click();page.evaluate('render();consoleUI.placePlot(null)');assert page.locator('#custosQuick').is_hidden() and page.locator('#resonancePanel').is_visible();assert page.locator('#resonancePanel svg').count()==1
        page.locator('#custosGame').click();page.evaluate('render()');assert page.locator('#custosQuick').is_visible();page.locator('#custosTarget').select_option('');assert page.evaluate('target===null')
        page.evaluate("render(false);consoleUI.render({actors:[],shapes:[]},k=>dict[k],true);ui.sync({subjective:true})");assert page.locator('#custosPanel').is_hidden() and page.locator('#custosReceipt').inner_text()=='';assert page.locator('#custosEmit').is_disabled();assert page.locator('.resonance-plot svg *').count()==0
        assert not errors,errors;print(f'{w}x{h}: quick/lab, quote, explicit confirmation, map, selection and privacy PASS');page.close()
    browser.close()
