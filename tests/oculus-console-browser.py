"""DOM-only Chromium test. No native session or WebGL is launched."""
from pathlib import Path
import json,re,os
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
css=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text()
modules='\n'.join((web/'js'/p).read_text().replace("import {syncChildren} from './performance.js';\n",'').replace('export const ','const ').replace('export function ','function ').replace('export class ','class ') for p in ['imperium.js','performance.js','oculus-console.js'])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=css)
        page.add_script_tag(content=modules+"\nwindow.ui=mountImperium(document);window.frames=[];window.overlays=[];window.atlas=mountOculus(document,{focus:f=>frames.push(f),fronts:v=>overlays.push(v)});ui.show('observation');window.v={actors:[{key:'h1',agentId:1,x:4,z:2}],fauna:{animals:[{key:'a1',id:1,species:'wolf',x:10,z:8}]},biology:{natura:{sites:[{id:'water1',kind:'water',x:2,z:5,availableG:0}]}}};")
        page.evaluate('(d)=>{window.dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;atlas.sync(v,k=>dict[k],false,false);}',json.loads((web/'locales/fr.json').read_text()))
        page.locator('#oculusAtlas summary').click();assert page.locator('.oculus-map circle').count()==3
        page.locator('#oculusAtlas select').nth(0).select_option('wolf');page.locator('[data-i=oculusFrameGroup]').click();assert page.evaluate('frames[0]')=={'x':10,'z':8,'radius':8}
        page.locator('[data-i=oculusFrameSite]').click();assert page.evaluate('frames[1]')=={'x':2,'z':5,'radius':8};assert '0 g' in page.locator('#oculusAtlas select').nth(1).inner_text()
        page.locator('#oculusAtlas input').uncheck();assert page.evaluate('overlays')==[False]
        page.evaluate('atlas.sync(v,k=>dict[k],false,true)');assert page.locator('[data-i=oculusFrameGroup]').is_disabled();assert page.locator('.oculus-map circle').count()==3
        page.evaluate('atlas.sync(v,k=>dict[k],true,false)');assert page.locator('#oculusAtlas').is_hidden();assert page.locator('.oculus-map circle').count()==0
        page.evaluate('(d)=>{window.dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;atlas.sync(v,k=>dict[k],false,false);}',json.loads((web/'locales/en.json').read_text()));assert 'Water' in page.locator('#oculusAtlas select').nth(1).inner_text()
        assert page.locator('#viewport').bounding_box()['height']>0;assert not errors,errors;print(f'{w}x{h}: atlas, framing, overlay, privacy and locale PASS');page.close()
    browser.close()
