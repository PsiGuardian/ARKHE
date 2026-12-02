"""DOM-only browser test: actual Chromium, no server or WebGL required."""
from pathlib import Path
import json,re,os
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=(web/'index.html').read_text(); ids=re.findall(r'\bid="([^"]+)"',html)
html=re.sub(r'<script\b[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
css=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text()
module=(web/'js/imperium.js').read_text().replace('export const ','const ').replace('export function ','function ')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=css)
        page.evaluate('window.original = new Map(Array.from(document.querySelectorAll("[id]"), e=>[e.id,e])); window.moves=0; window.inspectClicks=0; document.querySelector("#inspect").onclick=()=>inspectClicks++; void 0;')
        page.add_script_tag(content=module+'\nwindow.ui=mountImperium(document,()=>moves++);')
        page.evaluate('(d)=>{for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;}',json.loads((web/'locales/fr.json').read_text()))
        assert page.evaluate('Array.from(original).every(([id,e])=>document.getElementById(id)===e)'), page.evaluate('Array.from(original).filter(([id,e])=>document.getElementById(id)!==e).map(([id])=>id)')
        assert page.evaluate('new Set(Array.from(document.querySelectorAll("[id]"),e=>e.id)).size===document.querySelectorAll("[id]").length')
        assert page.locator('#imperiumBody').is_hidden(); collapsed=page.locator('#viewport').bounding_box();assert collapsed['height']>0 and collapsed['width']>0
        for name in ['world','observation','influence','incarnation','chronicles','archives']:
            page.locator('#imperium-tab-'+name).click();assert page.locator('#imperium-'+name).is_visible();assert page.locator('#imperium-tab-'+name).get_attribute('aria-expanded')=='true';assert page.locator('#viewport').bounding_box()['height']>0
            assert page.locator('#pause').is_visible();assert page.locator('#speed').is_visible()
        page.locator('#imperium-tab-archives').click();assert page.locator('#imperiumBody').is_hidden()
        page.locator('#imperium-tab-observation').click();page.locator('[data-mode=free]').evaluate('(e)=>{e.disabled=false;e.focus()}');page.keyboard.press('Escape');assert page.locator('#imperiumBody').is_hidden();assert page.locator('#imperium-tab-observation').evaluate('(e)=>document.activeElement===e')
        page.evaluate("ui.sync({energyValue:743,targetLabel:'#4',energyLabel:'Énergie',targetTitle:'Cible'})");assert page.locator('#imperiumEnergy').inner_text()=='Énergie 743 E'
        page.locator('#imperium-tab-influence').click();page.evaluate("ui.sync({subjective:true,energyValue:743,targetLabel:'#4'})");assert page.locator('#imperium-observation').is_visible();assert page.locator('#imperiumEnergy').is_hidden();assert page.locator('#imperiumTarget').is_hidden();assert page.locator('#imperium-tab-influence').is_disabled();assert page.locator('#imperium-tab-chronicles').is_disabled()
        page.evaluate('ui.sync({subjective:true,incarnating:true})');assert page.locator('#imperium-incarnation').is_visible();assert page.locator('#imperium-tab-incarnation').is_enabled()
        page.evaluate('ui.sync({subjective:false,incarnating:false});document.querySelector("#inspect").disabled=false;ui.sync()');page.locator('#imperium-tab-chronicles').click();page.locator('#imperiumChronicle').click();assert page.evaluate('inspectClicks')==1, page.evaluate('inspectClicks')
        page.evaluate('(d)=>{for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;}',json.loads((web/'locales/en.json').read_text()));assert page.locator('#imperium-tab-observation').inner_text()=='Observe'
        assert not errors,errors;print(f'{w}x{h}: DOM identity, panel navigation, privacy, focus, FR/EN PASS');page.close()
    browser.close()
