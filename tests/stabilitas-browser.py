"""DOM-only Chromium regression: native selects, input focus, and tick/command admission."""
from pathlib import Path
import os,re
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
modules='\n'.join((web/'js'/p).read_text().replace("import {TIME_RATES,timePlan} from './observation.js';\n",'').replace('export const ','const ').replace('export function ','function ').replace('export class ','class ') for p in ['imperium.js','performance.js','tempus.js'])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text())
        page.add_script_tag(content=modules+"\nwindow.ui=mountImperium(document);ui.show('observation');window.sel=document.getElementById('individual');window.gate=new CommandGate();window.lane=new ClientCommandLane(gate);sel.disabled=false;syncChildren(sel,new Option('None',''),new Option('#1','1'),new Option('#2','2'));window.first=sel.options[1];sel.value='1';window.reconcile=()=>{syncChildren(sel,new Option('None',''),new Option('#1','1'),new Option('#2','2'));sel.disabled=lane.uiBusy;syncSelectValue(sel,'1');};")
        page.locator('#individual').focus();page.evaluate("window.finish=null;window.tick=lane.runBackground(()=>new Promise(r=>finish=r));for(let i=0;i<30;i++)reconcile();")
        assert page.evaluate('gate.busy && !lane.uiBusy && document.activeElement===sel && sel.options[1]===first && !sel.disabled')
        page.evaluate("syncChildren(sel,new Option('None',''),new Option('#1','1'),new Option('#2','2'),new Option('#3','3'))")
        assert page.locator('#individual option').count()==3
        page.keyboard.press('ArrowDown');assert page.evaluate('document.activeElement===sel')
        page.evaluate('finish();');page.evaluate('tick');assert page.evaluate('sel.options[1]===first')
        page.locator('#individual').blur();assert page.locator('#individual option').count()==4;assert page.locator('#individual').is_enabled()
        page.evaluate("window.display=document.createElement('div');const a=document.createElement('progress');a.value=.3;syncChildren(display,a);window.bar=display.firstChild;const b=document.createElement('progress');b.value=.8;syncChildren(display,b);");assert page.evaluate('display.firstChild===bar && bar.value===.8');assert not errors,errors;print(f'{w}x{h}: 30 tick refreshes, focus, option identity, deferred birth and unlock PASS');page.close()
    browser.close()
