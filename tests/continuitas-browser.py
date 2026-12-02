"""Real DOM select reconciliation. Does not require or emulate a physics engine."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
js=(Path(__file__).resolve().parents[1]/'web/js/performance.js').read_text().replace('export const ','const ').replace('export function ','function ').replace('export class ','class ')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    for w,h in [(1080,620),(390,844),(844,390),(320,568)]:
        page=browser.new_page(viewport={'width':w,'height':h});page.set_content('<select id="s"></select><input id="outside">');page.add_script_tag(content=js+'''\nwindow.s=document.querySelector('#s');window.opts=(...values)=>values.map(v=>new Option(v,v));window.update=(...values)=>syncChildren(s,...opts(...values));''')
        page.evaluate("update('one','two');s.value='two';window.one=s.options[0];window.two=s.options[1]");page.locator('#s').focus()
        page.evaluate("update('one','three');update('one','four')");assert page.evaluate("s.value==='two' && s.options[1]===two && document.activeElement===s")
        page.locator('#outside').focus();assert page.evaluate("s.selectedIndex===-1 && s.options[0]===one && s.options[1].value==='four'")
        page.evaluate("update();update('new')");assert page.evaluate("s.selectedIndex===-1")
        page.evaluate("s.value='new';const a=new Option('translated','new');a.disabled=true;syncChildren(s,a)");assert page.evaluate("s.options[0].disabled && s.options[0].textContent==='translated' && s.selectedIndex===-1")
        page.evaluate("update('','five');s.value='five';update('','six')");assert page.evaluate("s.value==='' && s.selectedIndex===0")
        page.close();print(f'{w}x{h}: focus, latest options, stable identity, removed/disabled targets PASS')
    browser.close()
