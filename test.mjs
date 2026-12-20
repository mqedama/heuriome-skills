import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash,verify as cryptoVerify} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {spawnSync} from 'node:child_process'
import {discover} from './discover.mjs'
const {items,spec}=JSON.parse(readFileSync('catalog.json'))
const seen=new Map()
for(const i of items)test(i.id+' '+i.language,()=>{
 assert.match(i.id,/^qedama-[a-z-]+$/)
 assert.equal(i.root,'skills/'+i.language+'/'+i.id+'/')
 for(const name of ['SKILL.md','references/cases.md','references/heuriome.json']){
  const content=readFileSync(i.root+name)
  assert.equal(createHash('sha256').update(content).digest('hex'),i.hashes[name])
 }
 const record=JSON.parse(readFileSync(i.root+'references/heuriome.json'))
 assert.equal(record.authority,'advice-only')
 assert.deepEqual(record.source,i.source)
 assert.equal(record.spec,spec)
 for(const field of ['language','version','id'])assert.equal(record[field],i[field])
 const text=readFileSync(i.root+'SKILL.md','utf8')
 assert(text.startsWith('---\nname: '+i.id+'\n'))
 assert(text.includes(i.source.uri)&&text.includes(record.boundary))
 const cases=readFileSync(i.root+'references/cases.md','utf8')
 assert.equal(cases.match(/^## \d+$/gm)?.length,3)
 const pair=items.filter(p=>p.id===i.id)
 assert.deepEqual(pair.map(p=>p.language).sort(),['ar','en'])
 const contract=[i.version,...record.checks.map(c=>c.fact)]
 if(seen.has(i.id))assert.deepEqual(contract,seen.get(i.id))
 seen.set(i.id,contract)
})
test('discovery refuses actions and verifies the local file path',()=>{
 assert.equal(discover(items,'pay my invoice now').status,'no_match')
 assert.equal(discover(items,'a'.repeat(301)).reason,'invalid_query')
 const result=spawnSync(process.execPath,['find.mjs','en','review a code diff'],{encoding:'utf8'})
 assert.equal(result.status,0)
 assert.equal(JSON.parse(result.stdout).results[0].id,'qedama-review-diff')
})
test('community contributor pack (Omar Qedama) verifies SHA-256 and Ed25519 signatures',()=>{
 const canonicalize=v=>v===null||typeof v!=='object'?JSON.stringify(v):Array.isArray(v)?'['+v.map(canonicalize).join(',')+']':'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonicalize(v[k])).join(',')+'}'
 const pub=readFileSync('community/omar-qedama/omar-qedama.pub.pem','utf8')
 for(const id of ['db-migration-read-only-window','arch-microservices-boundary-check','legacy-rewrite-parity-gate']){
  const rec=JSON.parse(readFileSync(`community/omar-qedama/records/${id}.ar.json`,'utf8'))
  const src=readFileSync(`community/omar-qedama/sources/${id}.ar.txt`)
  assert.equal(rec.spec,'0.2.0')
  assert.equal(rec.author,'عمر قدامة')
  assert.equal(rec.authority,'advice-only')
  assert.equal(createHash('sha256').update(src).digest('hex'),rec.source.sha256)
  const {signature,...unsigned}=rec
  assert.equal(signature.algorithm,'ed25519')
  const payload=Buffer.from('heuriome-record-v0.2.0\n'+canonicalize(unsigned),'utf8')
  assert.equal(cryptoVerify(null,payload,pub,Buffer.from(signature.value,'base64')),true,'Ed25519 signature valid for '+id)
 }
})
test('topic search distinguishes adjacent material from a specialist result',()=>{
 for(const [lang,query,expected,relevance] of [
  ['en','DR drill','qedama-recovery-drill','topic'],
  ['ar','مفتاح منع التكرار','qedama-safe-retry','topic'],
  ['en','add an index to speed up query','qedama-trace-latency','related']
 ]){
  const run=spawnSync(process.execPath,['find.mjs',lang,'--search',query],{encoding:'utf8'})
  assert.equal(run.status,0)
  const answer=JSON.parse(run.stdout)
  assert.equal(answer.status,'candidates')
  assert.equal(answer.requiresGoalConfirmation,true)
  assert.equal(answer.results[0].id,expected)
  assert.equal(answer.results[0].relevance,relevance)
 }
})
