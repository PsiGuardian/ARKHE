import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {COMMAND_SPACES,allowedSpaces} from '../web/js/imperium.js';
const read=p=>readFileSync(new URL('../web/'+p,import.meta.url),'utf8');
test('six distinct command spaces in non-subjective view',()=>{assert.equal(COMMAND_SPACES.length,6);assert.equal(new Set(COMMAND_SPACES).size,6);assert.deepEqual(allowedSpaces(false,false),COMMAND_SPACES);});
test('subjective observation keeps camera and archives; incarnation only when active',()=>{assert.deepEqual(allowedSpaces(true,false),['observation','archives']);assert.deepEqual(allowedSpaces(true,true),['observation','incarnation','archives']);});
test('all new navigation labels translated in FR and EN',()=>{for(const lang of ['fr','en']){const d=JSON.parse(read('locales/'+lang+'.json'));for(const id of COMMAND_SPACES)assert.ok(d['command-'+id]);assert.ok(d.commandCentre&&d.commandTarget);}});
test('command centre has no host, tick or simulation authority',()=>{const source=read('js/imperium.js');assert.doesNotMatch(source,/host\.(command|step|init|restore)|createWorld|physicsPort|connection\./);assert.match(read('js/main.js'),/imperium\.sync\(/);assert.match(read('index.html'),/css\/imperium\.css/);});
