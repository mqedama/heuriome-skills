import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {discover} from './discover.mjs'
const {items}=JSON.parse(readFileSync(new URL('./catalog.json',import.meta.url)))
const [language,...words]=process.argv.slice(2)
if(!['en','ar'].includes(language)||!words.length){
 console.error('Usage: node find.mjs en|ar "short, anonymous problem"')
 process.exitCode=2
}else{
 const answer=discover(items.filter(i=>i.language===language),words.join(' '))
 const results=answer.results.map(({id,title,root,version,hashes,source})=>{
  if(!/^qedama-[a-z-]+$/.test(id)||root!=='skills/'+language+'/'+id+'/')throw Error('Unexpected path')
  for(const name of ['SKILL.md','references/cases.md','references/heuriome.json']){
   const bytes=readFileSync(new URL(root+name,import.meta.url))
   if(createHash('sha256').update(bytes).digest('hex')!==hashes[name])throw Error('Digest mismatch for '+id)
  }
  return {id,title,version,skill:root+'SKILL.md',source:source.uri}
 })
 console.log(JSON.stringify({...answer,results},null,2))
}
