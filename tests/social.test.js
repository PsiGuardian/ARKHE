import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {createWorld,tick,applyPower,release} from '../legacy/js/world.js';
import {affinity} from '../legacy/js/ai/social.js';
const p=JSON.parse(fs.readFileSync(new URL('../legacy/powers.json',import.meta.url)));
function setup(){const w=createWorld(27,3);Object.assign(w.agents[0],{x:22,z:14});Object.assign(w.agents[1],{x:10,z:0});Object.assign(w.agents[2],{x:11,z:0,loyalty:.3,curiosity:.9});return w;}
function advance(w,n){for(let i=0;i<n;i++)tick(w);}
test('nearby hunter, not only chief, can provoke laughter without controlling witness',()=>{const w=setup();applyPower(w,2,'chicken',p);tick(w);assert.equal(w.agents[2].action,'laugh');assert.equal(w.agents[2].reaction.targetId,2);assert.equal(w.agents[2].control,null);assert.equal(w.agents[0].reaction,null);});
test('release ends reactions and new control episode can be noticed',()=>{const w=setup();applyPower(w,2,'chicken',p);tick(w);release(w,2);tick(w);assert.equal(w.agents[2].reaction,null);assert.notEqual(w.agents[2].action,'laugh');applyPower(w,2,'chicken',p);w.agents[2].think=0;tick(w);assert.equal(w.agents[2].action,'laugh');assert.equal(w.agents[2].socialMemory.length,2);});
test('same incident is not replayed by observer after reaction expires',()=>{const w=setup();applyPower(w,2,'gait',p);advance(w,200);assert.equal(w.agents[2].reaction,null);assert.equal(w.agents[2].socialMemory.length,1);});
test('direct control takes priority over autonomous reaction',()=>{const w=setup();applyPower(w,2,'chicken',p);tick(w);applyPower(w,3,'gait',p);tick(w);assert.equal(w.agents[2].action,'gait');assert.equal(w.agents[2].reaction,null);});
test('personality changes autonomous reaction',()=>{const w=setup();Object.assign(w.agents[2],{loyalty:.9,curiosity:.1});Object.assign(w.agents[1],{curiosity:.1});assert.ok(affinity(w.agents[2],w.agents[1])>.68);applyPower(w,2,'gait',p);tick(w);assert.equal(w.agents[2].action,'concern');});
test('death of observed target clears reaction',()=>{const w=setup();applyPower(w,2,'chicken',p);tick(w);w.agents[1].hp=0;tick(w);assert.equal(w.agents[2].reaction,null);assert.notEqual(w.agents[2].action,'laugh');});
test('social memory remains bounded across repeated distinct episodes',()=>{const w=setup();for(let i=0;i<32;i++){w.energy=100;applyPower(w,2,'chicken',p);Object.assign(w.agents[1],{x:10,z:0});Object.assign(w.agents[2],{x:11,z:0,think:0});tick(w);release(w,2);tick(w);}assert.equal(w.agents[2].socialMemory.length,24);});
