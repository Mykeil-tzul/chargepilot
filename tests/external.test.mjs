import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {chargeMinutes} from '../site/engine.mjs';
test('external session report preserves observations and reproduces estimates',()=>{
 const r=JSON.parse(readFileSync(new URL('../research/external-charging.json',import.meta.url)));
 assert.deepEqual(r.comparisons.map(x=>x.observed_minutes),[32,70]);
 for(const c of r.comparisons){
  const predicted=chargeMinutes(c.start_soc/100*r.assumptions.capacity,c.end_soc/100*r.assumptions.capacity,r.assumptions.capacity,r.assumptions.peak);
  assert.ok(Math.abs(predicted-c.estimated_minutes)<1e-9);assert.ok(Math.abs(c.error_minutes-(predicted-c.observed_minutes))<1e-9);
 }
 assert.ok(r.unavailable.includes('Session price and total charge cost'));
});
