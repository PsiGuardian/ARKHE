"""Chromium DOM and input events; no WebGL/native worker in this fixture."""
from pathlib import Path
import json,re,os
from playwright.sync_api import sync_playwright
web=Path(__file__).resolve().parents[1]/'web'
html=re.sub(r'<script\b[^>]*>.*?</script>','',(web/'index.html').read_text(),flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
css=(web/'css/main.css').read_text()+(web/'css/imperium.css').read_text()
modules='\n'.join((web/'js'/p).read_text().replace("import {syncChildren} from './performance.js';\n",'').replace('export const ','const ').replace('export function ','function ').replace('export class ','class ') for p in ['imperium.js','performance.js','dominium-console.js'])
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h},has_touch=True);errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(html);page.add_style_tag(content=css)
        page.add_script_tag(content=modules+"\nwindow.input=new MotorInput();window.ui=mountImperium(document,()=>input.clear());window.dom=mountDominium(document);window.moves=[];window.enabled=true;bindMotorInput(document,window,input,{enabled:()=>enabled,move:d=>moves.push(d)});ui.show('incarnation');document.querySelector('#dominium').hidden=false;document.querySelector('#domControls').hidden=false;for(const b of document.querySelectorAll('[data-direction]'))b.disabled=false;window.actor={agentId:2};window.v={psyche:{link:{agentId:2,phase:'possession',progress:100},profiles:[{agentId:2,will:81,resistance:65,coherence:0,autonomy:0,adaptation:3}],history:[]}};")
        page.evaluate('(d)=>{window.dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;dom.sync(v,actor,k=>dict[k],{});}',json.loads((web/'locales/fr.json').read_text()))
        assert page.locator('#domLinkMeters progress').count()==6;assert '81%' in page.locator('#domLinkMeters').inner_text()
        page.locator('#viewport').focus();page.keyboard.down('ArrowUp');assert page.evaluate('input.direction')=='north';page.keyboard.up('ArrowRight');assert page.evaluate('input.direction')=='north';page.keyboard.up('ArrowUp');assert page.evaluate('input.direction') is None;assert page.evaluate('moves')==['north']
        page.locator('#domAction').focus();page.keyboard.press('ArrowDown');assert page.evaluate('moves')==['north']
        page.locator('[data-direction=east]').dispatch_event('pointerdown',{'button':0,'pointerId':7,'pointerType':'touch'});assert page.evaluate('input.direction')=='east';page.evaluate("window.dispatchEvent(new PointerEvent('pointercancel',{pointerId:8}))");assert page.evaluate('input.direction')=='east';page.evaluate("window.dispatchEvent(new PointerEvent('pointercancel',{pointerId:7}))");assert page.evaluate('input.direction') is None
        page.locator('[data-direction=north]').tap();assert page.evaluate('input.direction') is None;assert page.evaluate('moves')[-1]=='north'
        page.locator('#viewport').focus();page.keyboard.down('KeyW');page.evaluate("window.dispatchEvent(new Event('blur'))");assert page.evaluate('input.direction') is None;page.keyboard.up('KeyW')
        page.evaluate("dom.outcome('domFailed','Movement refused: obstacle');dom.sync(v,actor,k=>dict[k],{});");assert 'obstacle' in page.locator('#domLinkOutcome').inner_text()
        page.evaluate("dom.sync(v,actor,k=>dict[k],{subjective:true,incarnating:true});ui.sync({subjective:true,incarnating:true})");assert page.locator('#domLinkMeters progress').count()==0;assert '#2' not in page.locator('#domLinkPhase').inner_text()
        page.evaluate("dom.sync(v,actor,k=>dict[k],{subjective:true,incarnating:false});ui.sync({subjective:true})");assert page.locator('#dominiumConsole').is_hidden();assert page.locator('#domLinkOutcome').inner_text()==''
        page.evaluate('(d)=>{window.dict=d;for(const n of document.querySelectorAll("[data-i]"))n.textContent=d[n.dataset.i]??n.dataset.i;ui.sync({subjective:false});ui.show("incarnation");dom.reset();dom.sync(v,actor,k=>dict[k],{});}',json.loads((web/'locales/en.json').read_text()));assert 'Native progress' in page.locator('#domLinkMeters').inner_text();assert page.locator('#domLinkOutcome').inner_text()==''
        assert page.locator('#viewport').bounding_box()['height']>0;assert not errors,errors;print(f'{w}x{h}: link, input ownership, touch, focus, privacy and locale PASS');page.close()
    browser.close()
