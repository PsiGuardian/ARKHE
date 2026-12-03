"""PORTALIS DOM contract; injected callbacks are fixtures, not a native game or WebGL."""
from pathlib import Path
import os,re,json
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
js=(web/'js/imperium.js').read_text().replace('export const ','const ').replace('export function ','function ')
langs={k:json.loads((web/f'locales/{k}.json').read_text()) for k in ['fr','en']}
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text())
        page.add_script_tag(content=js+'\nwindow.langs='+json.dumps(langs)+''';window.calls=[];window.pending=null;window.quality='medium';window.lang='fr';window.portalis=mountPortalis(document,{translate:k=>langs[lang][k]??k,enter:intent=>{calls.push(intent.kind==='import'?{kind:intent.kind,name:intent.file.name}:intent);return new Promise((resolve,reject)=>pending={resolve,reject});},onLanguage:async value=>{lang=value;document.documentElement.lang=value;for(const n of document.querySelectorAll('[data-i]'))n.textContent=langs[lang][n.dataset.i];portalis.localized();},onQuality:value=>quality=value});window.group={worldId:'world-a',name:'Valley',points:[{id:'p1',worldId:'world-a',name:'First',automatic:false,tick:4,population:24,profile:'1.18.0',updatedAt:0},{id:'p2',worldId:'world-a',automatic:true,tick:5,population:23,profile:'1.18.0',updatedAt:1}]};''')
        assert page.locator('#portal').is_visible() and page.locator('#portalNew').is_disabled();assert page.evaluate("document.querySelector('#game').inert && calls.length===0")
        page.evaluate('portalis.setLibrary([group],true);portalis.setReady()');assert page.locator('#portalNew').is_enabled() and page.locator('#portalResume').is_disabled()
        assert page.evaluate("document.querySelector('#portal').scrollWidth<=innerWidth && document.querySelector('.portal-shell').getBoundingClientRect().top>=0")
        page.locator('#portalLang').select_option('en');page.wait_for_function("document.documentElement.lang==='en'");assert page.locator('#portalNew').inner_text()=='Create world';page.locator('#portalQuality').select_option('low');assert page.evaluate("quality==='low'")
        page.locator('#portalGuide summary').click();assert page.locator('#portalGuide').get_attribute('open') is not None
        page.locator('#portalSeed').fill('4294967296');page.locator('#portalNew').click();assert page.evaluate('calls.length===0');assert 'Invalid seed' in page.locator('#portalStatus').inner_text()
        page.locator('#portalSeed').fill('42');page.locator('#portalNew').click();assert page.evaluate("calls.length===1 && calls[0].seed===42 && document.querySelector('#game').inert");assert page.locator('#portalNew').is_disabled();page.evaluate("document.querySelector('#portalCreate').dispatchEvent(new Event('submit',{cancelable:true}));pending.reject(Error('native refused'))");page.wait_for_function("!document.querySelector('#portalNew').disabled");assert page.evaluate('calls.length===1');assert page.locator('#portal').is_visible();assert 'native refused' in page.locator('#portalStatus').inner_text()
        page.locator('#portalSaved').select_option('p2');assert '23' in page.locator('#portalSaveInfo').inner_text();page.evaluate('portalis.setLibrary([{...group,points:[group.points[0]]}],true)');assert page.locator('#portalResume').is_disabled();assert page.locator('#portalSaved').input_value()==''
        page.locator('#portalSaved').select_option('p1');page.locator('#portalResume').click();assert page.evaluate("calls.length===2 && calls[1].id==='p1'");page.evaluate("pending.reject(Error('checksum'))");page.wait_for_function("!document.querySelector('#portalNew').disabled")
        page.evaluate('portalis.setLibrary([],false)');assert page.locator('#portalResume').is_disabled();assert page.locator('#portalImport').is_enabled();page.locator('#portalImport').set_input_files({'name':'test.json','mimeType':'application/json','buffer':b'{}'});assert page.evaluate("calls.length===3 && calls[2].name==='test.json'");page.evaluate('pending.resolve()');page.wait_for_function("document.querySelector('#portal').hidden");assert page.evaluate("!document.querySelector('#game').inert && document.activeElement.id==='viewport' && portalis.closed && document.querySelector('#game').classList.contains('portal-entered')");assert not errors,errors
        print(f'{w}x{h}: startup gate, FR/EN, options, guide, invalid seed, refusal, stale checkpoint, import and native-confirmed transition PASS');page.close()
    browser.close()
