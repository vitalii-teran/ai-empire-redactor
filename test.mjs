import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { performance } from 'node:perf_hooks';
const key=/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const email=/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const card=/\b(?:\d{4}[- ]?){3}\d{4}\b/g;
const expected=s=>s.replace(key,'[KEY]').replace(email,'[EMAIL]').replace(card,'[CARD]');
const examples=['user=alice@example.com token=sk_live_AbCd1234EfGh card=4532-1111-2222-3333 ok=200','é\r\nhello@domain.com\t1234567890123456','pk_abcdefghijkl@example.com 1234 5678 9012 3456','x1234567890123456x test@x.c x+y@a.example.net','mfk_abcdefghijkl+++ test@example.com. 1234-5678 9012-3456','','no secrets here'];
let seed=12345;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0);
let lines=[];for(let i=0;i<10000;i++) lines.push(examples[rnd()%examples.length]+' '+rnd());
examples.push(lines.join('\n'));
for(const file of ['main.ts','main.mjs']){
 const start=performance.now();
 for (const s of examples) { const result=spawnSync(process.execPath,[file],{input:s,encoding:'utf8',maxBuffer:16*1024*1024});assert.equal(result.status,0,result.stderr);assert.equal(result.stdout,expected(s)); }
 console.log(file+': 8 cases passed, including 10,000 randomized lines, '+(performance.now()-start).toFixed(1)+' ms total wall time incl. startup');
}
