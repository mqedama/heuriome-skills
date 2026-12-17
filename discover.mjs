// Pure local selection. No query persistence, model, network or execution.
function tokens(value){
 return value.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ]/gu,'').replaceAll('ى','ي').replaceAll('ة','ه')
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w=>w.replace(/^[وفب]?ال(?=[\u0621-\u064a]{3})/u,''))
}
const outside=/\b(?:write (?:the )?code|is my invoice paid|has (?:the )?client paid|did (?:the )?payment go through|pay my invoice|issue (?:an? |the )?invoice|send (?:an? |the )?invoice|my balance|my payment status|check my payment|credit card number|buy now|execute code|deploy now)\b|(?:اصدر|اصدار|انشئ|انشاء|ارسل|ادفع) (?:لي )?فاتور|رصيدي|رقم بطاق|هل (?:انخصم|دفع|تم دفع)|تحقق من دفع|حاله دفعتي|نفذ كود/u
export function discover(items,query){
 const none=reason=>({status:'no_match',reason,results:[]})
 if(typeof query!=='string'||query.length>300)return none('invalid_query')
 const words=tokens(query)
 if(!words.length)return none('empty')
 const normalized=words.join(' ')
 if(outside.test(normalized))return none('outside_scope')
 const phrase=' '+normalized+' '
 const ranked=[]
 for(const item of items){
  const facets=Object.entries(item.signals).filter(([,signals])=>signals.some(s=>phrase.includes(' '+tokens(s).join(' ')+' '))).map(([k])=>k)
  if(!item.required.every(k=>facets.includes(k))||facets.length<2)continue
  const {signals,...profile}=item
  ranked.push({...profile,matched:facets})
 }
 ranked.sort((a,b)=>b.matched.length-a.matched.length||a.id.localeCompare(b.id))
 if(!ranked.length)return none('insufficient_signals')
 // Rank alternatives for display. A higher score cannot select the user’s goal.
 const results=ranked
 return {status:results.length===1?'match':'clarify',results}
}
