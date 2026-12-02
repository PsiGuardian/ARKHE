"""Real IndexedDB and Web Crypto in Chromium on an intercepted HTTPS test origin.
No external network, no native Worker or WebGL in this test."""
from pathlib import Path
import json,os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
module=(root/'ARKHE/web/js/save-library.js').read_text()
save=json.loads((root/'Coupling/tests/fixtures/w13c/arkhe-corpus-45.json').read_text())
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
    context=browser.new_context()
    context.route('https://memoria.test/**',lambda route:route.fulfill(status=200,content_type='text/javascript' if route.request.url.endswith('.js') else 'text/html',body=module if route.request.url.endswith('.js') else '<!doctype html><title>MEMORIA fixture</title>'))
    page=context.new_page();page.goto('https://memoria.test/')
    assert page.evaluate('isSecureContext && !!crypto.subtle && !!indexedDB')
    result=page.evaluate('''async save=>{const m=await import('/save-library.js'),lib=await m.openSaveLibrary(),b=structuredClone(save);b.psyche.zetaCheckpoint.worldId='world-b';const aId=await lib.put(m.AUTO_SLOT,'Automatic',save),bId=await lib.put(m.AUTO_SLOT,'Automatic',b),named=await lib.put('named','Valley',save);await lib.put(m.AUTO_SLOT,'Automatic',b);const list=await lib.list();lib.close();return {aId,bId,named,count:list.length,groups:m.worldGroups(list).length};}''',save)
    assert result['aId']!=result['bId'] and result['count']==3 and result['groups']==2,result
    page.reload();result2=page.evaluate('''async ids=>{const m=await import('/save-library.js'),lib=await m.openSaveLibrary(),a=await lib.get(ids.aId),b=await lib.get(ids.bId),e=await lib.export(ids.named);let rejected=false;try{await m.unpackSave({...e,digest:'0'.repeat(64)});}catch{rejected=true;}await lib.remove(ids.named);const count=(await lib.list()).length;lib.close();return {a:a.save.psyche.zetaCheckpoint.worldId,b:b.save.psyche.zetaCheckpoint.worldId,rejected,count};}''',result)
    assert result2=={'a':save['psyche']['zetaCheckpoint']['worldId'],'b':'world-b','rejected':True,'count':2},result2
    print('Chromium: secure-context SHA-256, IndexedDB two worlds, reload, export, rejection and deletion PASS')
    browser.close()
