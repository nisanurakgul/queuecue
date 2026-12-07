import test from 'node:test';
import assert from 'node:assert/strict';
import { CANDIDATES, chooseVideo } from './public/decision.js';
test('only chooses from the fixed candidate pool',()=>{assert.ok(CANDIDATES.includes(chooseVideo({intent:'relax'})))});
test('quick intent selects a short candidate',()=>{assert.ok(chooseVideo({intent:'quick'}).tags.includes('short'))});
test('learn intent ranks learning content first',()=>{assert.ok(chooseVideo({intent:'learn'}).tags.includes('learn')||chooseVideo({intent:'learn'}).tags.includes('science'))});
test('an explicit interest signal can steer a surprise pick',()=>{assert.equal(chooseVideo({intent:'surprise',interests:{jazz:2}}).id,'jazz')});
test('dismissed options are never returned',()=>{const dismissed=CANDIDATES.map(x=>x.id).slice(0,-1);assert.equal(chooseVideo({dismissed}).id,CANDIDATES.at(-1).id)});
test('returns null when the whole pool is dismissed',()=>{assert.equal(chooseVideo({dismissed:CANDIDATES.map(x=>x.id)}),null)});
