"""DOM-only test of real MEMORIA grouping and metadata UI; no IndexedDB or WebGL."""
from pathlib import Path
import json,re,os
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
css=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text()
modules='\n'.join((web/'js'/p).read_text().replace('export const ','const ').replace('export function ','function ').replace('export async function ','async function ').replace('export class ','class ') for p in ['imperium.js','save-library.js','performance.js'])
main=(web/'js/main.js').read_text()
functions='\n'.join(s for s in main.splitlines() if s.startswith(('function localControls()','function renderLibrary()')))
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=css)
        page.add_script_tag(content=modules+'\n'+functions+"\nconst $=id=>document.getElementById(id);let library={},gate={busy:false},failed=false,view={},uiBusy=()=>gate.busy,locale='fr',dict={},t=k=>dict[k]??k,libraryEntries=[{id:'p1',worldId:'a',name:'Valley',automatic:false,tick:9,updatedAt:10,bytes:1024,population:24,profile:'1.18.0',journalCount:2},{id:'auto:a',worldId:'a',name:'Auto',automatic:true,tick:8,updatedAt:8,bytes:1024,population:24,profile:'1.18.0',journalCount:1},{id:'auto:b',worldId:'b',name:'Auto',automatic:true,tick:7,updatedAt:7,bytes:1024,population:22,profile:'1.18.0',journalCount:0}];window.ui=mountImperium(document);ui.show('archives');$('savedWorld').onchange=localControls;")
        page.evaluate('(d)=>{dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;renderLibrary();}',json.loads((web/'locales/fr.json').read_text()))
        assert page.locator('#savedWorld optgroup').count()==2;assert page.locator('#savedWorld option').count()==3
        page.locator('#savedWorld').select_option('auto:b');assert 'Agents du checkpoint 22' in page.locator('#memoriaInfo').inner_text();assert '1.18.0' in page.locator('#memoriaInfo').inner_text();assert page.locator('#memoriaExport').is_enabled()
        page.evaluate('gate.busy=true;localControls()');assert page.locator('#loadNamed').is_disabled();assert page.locator('#memoriaExport').is_disabled()
        page.evaluate('gate.busy=false;libraryEntries=[];renderLibrary()');assert page.locator('#savedWorld option').count()==1;assert page.locator('#memoriaInfo').inner_text()=='';assert page.locator('#memoriaExport').is_disabled()
        page.evaluate('(d)=>{dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;renderLibrary();}',json.loads((web/'locales/en.json').read_text()));assert page.locator('#memoriaExport').inner_text()=='Export checkpoint'
        assert page.locator('#viewport').bounding_box()['height']>0;assert not errors,errors;print(f'{w}x{h}: grouped worlds, metadata, unavailable and busy states, FR/EN PASS');page.close()
    browser.close()
