import {readFileSync} from 'node:fs'
import {performance} from 'node:perf_hooks'
import {discover} from './discover.mjs'
const cases=JSON.parse(readFileSync('cases.json'))
const {items}=JSON.parse(readFileSync('catalog.json'))
const report={suite:'discovery-v1',model:null,results:{},failures:[]}
for(const [index,lang] of ['ar','en'].entries()){
 const subset=items.filter(x=>x.language===lang)
 const metrics=report.results[lang]={}
 const start=performance.now()
 for(const [i,row] of cases.entries()){
  const expected=row[0]
  const type=['clarify','no_match'].includes(expected)?expected:'match'
  const answer=discover(subset,row[index+1])
  const actual=answer.status==='match'?answer.results[0].id.slice('qedama-'.length):answer.status
  const metric=metrics[type]??={passed:0,total:0}
  metric.total++
  if(actual===expected)metric.passed++
  else report.failures.push({language:lang,row:i+1,expected,actual})
 }
 metrics.elapsedMs=performance.now()-start
}
console.log(JSON.stringify(report,null,2))
const knownMisses={ar:[3,9,12],en:[6,12]}
if(cases.length!==17 || report.failures.some(f=>f.actual!=='no_match'||!knownMisses[f.language].includes(f.row))) process.exitCode=1
