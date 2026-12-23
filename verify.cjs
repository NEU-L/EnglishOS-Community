const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const js = ['vocabulary','syntax','practice'].map(n=>fs.readFileSync(__dirname+'/'+n+'.js','utf8')).join('\n')
const {bank,words,readings} = vm.runInNewContext(js+'\nmakePractice()')
const all = Object.values(bank)
assert.deepEqual([1,2,3].map(t=>all.filter(q=>q.type===t).length),[886,437,30])
assert.equal(new Set(words.map(w=>w[0])).size,886)
assert.equal(readings.length,2)
for(const [term,meaning] of words){
 const q=bank['v:'+term]
 assert.equal(q.term,term)
 assert.equal(q.defs[q.answer],meaning)
}
for(const q of all){
 assert.equal(q.opts.length,4,q.id)
 assert.equal(new Set(q.opts.map(x=>x.toLowerCase())).size,4,q.id)
 assert(q.opts.includes(q.answer)&&q.why&&q.answer,q.id)
 if(q.type===1){
  assert.equal(q.text.split('_').length,2,q.id)
  assert.equal(q.text.split(/[.!?](?: |$)/).length,4,q.id)
  for(const opt of q.opts){
   assert(q.defs[opt],q.id)
   assert(!new RegExp('\\b'+opt+'\\b','i').test(q.text),q.id)
  }
 }
 if(q.type===2){
  assert(q.fix&&!q.opts.includes(q.fix)&&q.topic,q.id)
  assert.deepEqual(Array.from(q.text.matchAll(/\[(.*?)\]/g),m=>m[1]),Array.from(q.opts))
 }
}
for(const r of readings){
 assert.equal(r.ids.length,15)
 assert.deepEqual(Array.from(r.passage.matchAll(/\{(\d+)\}/g),m=>+m[1]),Array.from({length:15},(_,i)=>i))
}
console.log('Verified',all.length,'questions')
