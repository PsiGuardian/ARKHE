"""DOM-only Chromium benchmark. Pass a MEMORIA 0.0.45 ARKHE path as baseline.
No native worker, GPU measurement or WebGL. Each trial changes only busy state on one projection.
"""
from pathlib import Path
import json,os,re,sys,statistics
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
base=Path(sys.argv[1]) if len(sys.argv)>1 else None

def run(browser,source,optimized):
    web=source/'web'
    html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
    html=re.sub(r'<link\b[^>]*>','',html)
    modules='\n'.join((web/'js'/p).read_text().replace("import {syncChildren} from './performance.js';\n",'').replace('export const ','const ').replace('export function ','function ').replace('export class ','class ') for p in ['imperium.js','performance.js','oculus-console.js'])
    page=browser.new_page(viewport={'width':1080,'height':620});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html)
    page.add_script_tag(content=modules+"\nwindow.ui=mountImperium(document);window.atlas=mountOculus(document,{focus:()=>{},fronts:()=>{}});ui.show('observation');window.t=k=>k;")
    results=[]
    for n in [100,500,2000]:
        samples=[];replaced=None
        for trial in range(6):
            value=page.evaluate('''n=>{const v={actors:Array.from({length:n},(_,i)=>({key:'h'+i,agentId:i,x:i%100,z:Math.floor(i/100),action:'rest'}))};atlas.sync(v,t,false,false,'en');const first=document.querySelector('.oculus-map circle');const start=performance.now();for(let k=0;k<20;k++)atlas.sync(v,t,false,k%2===0,'en');const ms=performance.now()-start;return {ms,count:document.querySelectorAll('.oculus-map circle').length,replaced:first!==document.querySelector('.oculus-map circle')};}''',n)
            assert value['count']==n and value['replaced']!=optimized,value
            if trial:samples.append(value['ms'])
            replaced=value['replaced']
        results.append({'actors':n,'refreshes':20,'median_ms':round(statistics.median(samples),3),'replaced':replaced})
    if optimized:
        page.evaluate('''()=>{const v={actors:[{key:'h1',agentId:1,x:4,z:2}],biology:{natura:{sites:[{id:'w',kind:'water',x:1,z:2,availableG:0}]}}};window.v=v;atlas.sync(v,t,false,false,'en');window.first=document.querySelector('.oculus-map circle');atlas.sync(v,t,false,true,'en');}''')
        assert page.evaluate("first===document.querySelector('.oculus-map circle')")
        assert page.locator('[data-i=oculusFrameGroup]').is_disabled()
        page.evaluate("atlas.sync({...v,actors:[{...v.actors[0],x:8}]},t,false,false,'en')")
        assert page.locator('.oculus-map circle').last.get_attribute('cx')=='8'
        page.evaluate("atlas.sync(v,t,true,false,'en')");assert page.locator('.oculus-map circle').count()==0
        page.evaluate("atlas.sync(v,t,false,false,'fr')");assert page.locator('.oculus-map circle').count()==2
    assert not errors,errors;page.close();return results

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    result={'chromium':browser.version,'baseline':run(browser,base,False) if base else None,'optimized':run(browser,root,True)}
    print(json.dumps(result,indent=2));browser.close()
