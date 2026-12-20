import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {discover,clarifyGoal,searchTopics} from './discover.mjs'
const {items}=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url)))
const [language,...words]=process.argv.slice(2)
const search=words[0]==='--search'
if(search)words.shift()
if(!['en','ar'].includes(language)||!words.length){
 console.error('Usage: node find.mjs en|ar [--search] "short, anonymous problem"')
 process.exitCode=2
}else{
 const answer=(search?searchTopics:discover)(items.filter(i=>i.language===language),words.join(' '))
 if(answer.status==='clarify')answer.question=clarifyGoal(answer.results,language)
 const results=answer.results.map(({id,title,root,version,hashes,source,relevance})=>{
  if(!/^qedama-[a-z-]+$/.test(id)||root!=='skills/'+language+'/'+id+'/')throw Error('Unexpected path')
  for(const name of ['SKILL.md','references/cases.md','references/heuriome.json']){
   const bytes=readFileSync(new URL(root+name,import.meta.url))
   if(createHash('sha256').update(bytes).digest('hex')!==hashes[name])throw Error('Digest mismatch for '+id)
  }
  return {id,title,version,relevance,skill:root+'SKILL.md',source:source.uri}
 })
 console.log(JSON.stringify({...answer,results},null,2))
}
