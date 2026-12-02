"""Chromium DOM-only test; does not launch the simulation or WebGL."""
from pathlib import Path
import json,re,os
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
css=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text()
modules='\n'.join((web/'js'/p).read_text().replace('export const ','const ').replace('export function ','function ').replace('export class ','class ') for p in ['imperium.js','resonance-console.js'])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=css)
        page.add_script_tag(content=modules+"\nwindow.ui=mountImperium(document);window.calls=0;window.consoleUI=mountResonance(document,()=>calls++);ui.show('influence');")
        page.evaluate('(d)=>{window.dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;}',json.loads((web/'locales/fr.json').read_text()))
        page.locator('#resonanceSearch').fill('Impulsion');page.locator('#resonanceAvailable').check();assert page.evaluate('consoleUI.filters()')=={'query':'Impulsion','availableOnly':True};assert page.evaluate('calls')==2
        assert page.locator('#waveFamily option[value=""]').inner_text()=='Toutes les familles'
        page.evaluate("consoleUI.count(1,120,19,k=>dict[k]);consoleUI.record('wave',{view:{tick:4},receipt:{version:2,cost:8,components:['Ω02'],targetIds:[1]}});consoleUI.render({actors:[{id:1,x:0,z:0,target:true,selected:true}],shapes:[{origin:{x:0,z:0},radius:5,direction:0,aperture:90,kind:'draft'}]},k=>dict[k],false)")
        assert page.locator('.resonance-plot svg path').count()==1;assert page.locator('#resonanceJournal li').count()==1;assert '8 E' in page.locator('#resonanceJournal li').inner_text();assert '1/120' in page.locator('#resonanceCount').inner_text()
        page.evaluate("consoleUI.render({actors:[],shapes:[]},k=>dict[k],true);ui.sync({subjective:true})");assert page.locator('.resonance-plot svg *').count()==0;assert page.locator('#resonanceJournal li').count()==0;assert page.locator('#imperium-tab-influence').is_disabled()
        page.evaluate("ui.sync({subjective:false});ui.show('influence');consoleUI.reset();consoleUI.render({actors:[],shapes:[]},k=>dict[k],false)");assert page.locator('#resonanceJournal li').count()==0
        assert page.locator('#viewport').bounding_box()['height']>0;assert not errors,errors;print(f'{w}x{h}: search, filters, map, journal, privacy PASS');page.close()
    browser.close()
