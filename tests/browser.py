"""Actual browser smoke. Missing Three.js or Chromium restrictions are blockers.
Run from ARKHE: python tests/browser.py (requires playwright and chromium).
"""
from pathlib import Path
import subprocess,time,os,socket
from urllib.request import urlopen
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
with socket.socket() as sock:
    sock.bind(('127.0.0.1',0)); PORT=sock.getsockname()[1]
BASE=f'http://127.0.0.1:{PORT}'
server=subprocess.Popen(['node',str(ROOT/'tools/lab-server.mjs'),'game'],env={**os.environ,'PORT':str(PORT)},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try:
            with urlopen(BASE,timeout=1):break
        except OSError:time.sleep(.1)
    else:raise RuntimeError('server did not start')
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        for width,height in [(1080,620),(390,844),(844,390),(320,568)]:
            page=browser.new_page(viewport={'width':width,'height':height});errors=[];remote=[]
            page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r: remote.append(r.url) if not r.url.startswith(BASE) and not r.url.startswith('blob:') else None)
            page.goto(BASE);page.wait_for_function("!document.querySelector('#portalNew').disabled",timeout=30000)
            assert page.locator('#portal').is_visible();assert page.locator('canvas').count()==0
            page.locator('#portalNew').click();page.wait_for_function("document.querySelector('#portal').hidden && document.querySelector('#notice').hidden",timeout=30000)
            assert page.locator('canvas').count()==1
            page.locator('#imperium-tab-observation').click()
            page.locator('#individual').select_option(index=1);assert page.locator('[data-mode=follow]').get_attribute('aria-pressed')=='true'
            page.locator('#inspect').click();assert page.locator('#inspector').is_visible();page.locator('#archive').click();page.wait_for_function("!document.querySelector('#report').hidden")
            page.locator('[data-mode=eyes]').click();assert page.locator('#potestasBar').is_hidden();assert page.locator('#selection').is_hidden();assert page.locator('#inspector').is_hidden();assert page.locator('#influence').is_hidden()
            page.locator('#step').click();page.wait_for_function("!document.querySelector('#step').disabled")
            page.locator('[data-mode=shoulder]').click();page.locator('[data-mode=free]').click();assert page.locator('#individual').is_visible()
            assert page.locator('#potestasBar').is_visible();page.locator('#potestasFavorites [data-power="Χ05"]').click();assert page.locator('#custosPanel').is_visible();assert page.locator('#custosRadius').input_value()=='0';assert page.locator('#resonancePanel').is_hidden()
            page.locator('#custosPower').select_option('Χ05');assert ' E' in page.locator('#custosQuote').inner_text();assert page.locator('#custosEmit').is_enabled()
            page.locator('#custosPreview summary').click();assert page.locator('#custosPreview svg circle').count()>0
            page.locator('#custosEmit').click();page.wait_for_function("document.querySelector('#custosReceipt').textContent.includes('Χ05')");assert page.locator('#potestasActive').inner_text();assert page.locator('#potestasResistance').inner_text()
            page.locator('#vigilance summary').click();assert '#' in page.locator('#vigilanceReceipts').inner_text()
            page.locator('#imperium-tab-observation').click();page.locator('[data-mode=eyes]').click();assert page.locator('#vigilanceReceipts').text_content()=='';page.locator('[data-mode=free]').click();page.locator('#imperium-tab-influence').click()
            page.locator('#custosLab').click();assert page.locator('#resonancePanel').is_visible();assert page.locator('#custosQuick').is_hidden()
            page.locator('#custosGame').click();assert page.locator('#custosQuick').is_visible()
            page.locator('#imperium-tab-world').click();page.locator('#lang').select_option('en');page.wait_for_function("document.documentElement.lang === 'en'")
            assert page.locator('#individual').get_attribute('aria-label')=='Individual';page.locator('#imperium-tab-archives').click();assert page.locator('#reset').inner_text()=='New world'
            assert page.locator('#viewport').bounding_box()['height']>0
            prior=page.locator('#state').inner_text();page.on('dialog',lambda dialog:dialog.accept())
            page.locator('#portalReturn').click();page.wait_for_function("!document.querySelector('#portal').hidden && !document.querySelector('#portalLatest').disabled",timeout=30000)
            assert page.evaluate("document.querySelector('#game').inert")
            page.locator('#portalLatest').click();assert page.locator('#portalSaved').input_value()
            page.locator('#portalResume').click();page.wait_for_function("document.querySelector('#portal').hidden && document.querySelector('#notice').hidden",timeout=30000)
            assert page.locator('#state').inner_text()==prior and page.locator('canvas').count()==1
            page.reload();page.wait_for_function("!document.querySelector('#portalNew').disabled",timeout=30000)
            assert page.locator('#portalLang').input_value()=='en';assert page.locator('canvas').count()==0
            assert page.locator('#portalLatest').is_enabled()
            assert not errors,errors;assert not remote,remote
            print(f'{width}x{height}: real rendering and OCULUS controls PASS');page.close()
        browser.close()
finally:
    server.terminate();server.wait(timeout=5)
