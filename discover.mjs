// Pure local hybrid matcher (Layer 1: general AR/EN morphology; Layer 2: bilingual concept expansion).
// No query persistence, model, network or execution.
function tokens(value){
 return value.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ]/gu,'')
  .replace(/[أإآ]/gu,'ا').replaceAll('ى','ي').replaceAll('ة','ه')
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w=>w.replace(/^[وفبكل]?ال(?=[\u0621-\u064a]{3})/u,''))
}
function forms(w){
 const out=new Set([w])
 const noAl=w.replace(/^[وفبكل]?ال(?=[\u0621-\u064a]{3})/u,'')
 out.add(noAl)
 if(/^[\u0621-\u064a]{4,}$/u.test(noAl)&&/^[وفب]/.test(noAl))out.add(noAl.slice(1))
 for(const base of [...out]){
  if(/^[\u0621-\u064a]{5,}$/u.test(base)){
   const stripped=base.replace(/(?:هم|هن|كم|كن|نا|ها|ني|[هك])$/u,'')
   if(stripped.length>=3)out.add(stripped)
  }
  if(/^[a-z]{5,}$/.test(base)){
   if(base.endsWith('ing')&&base.length>5)out.add(base.slice(0,-3))
   if(base.endsWith('ed')&&base.length>4)out.add(base.slice(0,-2))
   if(base.endsWith('s')&&!base.endsWith('ss'))out.add(base.slice(0,-1))
  }
 }
 return [...out]
}
// General bilingual concept bridges (colloquial/descriptive engineering terms -> canonical facets).
// Evaluated only after out-of-scope action rejection, never bypassing required facet checks.
const concepts=[
 [/\b(?:crawls?|crawling|freezes?|hanging|sluggish)\b|زمن استجابه|وقت استجابه|يعلق|بيعلق/u,['latency','بطء']],
 [/\b(?:app|application|service|endpoint|backend)\b/u,['requests']],
 [/(?:فلوس|مبلغ).{0,24}(?:اتسحبت|انسحبت|اتخصمت|انخصمت)|(?:اتسحبت|انسحبت).{0,24}(?:فلوس|مبلغ)/u,['خصم','دفع']],
 [/(?:مستني|منتظر).{0,18}(?:جواب|رد)/u,['رد','متابعه']],
 [/(?:مبرمج|مطور).{0,24}(?:غير|عدل).{0,16}(?:شرط|كود|داله|سطر)/u,['كود','تعديل','زميل']],
 [/(?:سالوني|سئلت).{0,28}(?:فشل|خلاف|مشكله|عملت|سويت)|asked me about a (?:failure|mistake|conflict|disagreement)/u,['مقابله','interview','فشل','failure']]
]
const outside=/\b(?:write (?:the )?code|is my invoice paid|has (?:the )?client paid|did (?:the )?payment go through|pay my invoice|issue (?:an? |the )?invoice|send (?:an? |the )?invoice|my balance|my payment status|check my payment|credit card number|buy now|execute code|deploy now)\b|(?:اصدر|اصدار|انشئ|انشاء|ارسل|ادفع) (?:لي )?فاتور|رصيدي|رقم بطاق|هل (?:انخصم|دفع|تم دفع)|تحقق من دفع|حاله دفعتي|نفذ كود/u

function signalMatches(phrase,wordForms,signal){
 const sigTokens=tokens(signal)
 if(sigTokens.length>1)return phrase.includes(' '+sigTokens.join(' ')+' ')
 const target=sigTokens[0]
 if(!target)return false
 return wordForms.has(target)
}

export function discover(items,query){
 const none=reason=>({status:'no_match',reason,results:[]})
 if(typeof query!=='string'||query.length>300)return none('invalid_query')
 const words=tokens(query)
 if(!words.length)return none('empty')
 const normalized=words.join(' ')
 if(outside.test(normalized))return none('outside_scope')
 const phrase=' '+normalized+' '
 const wordForms=new Set()
 for(const w of words)for(const f of forms(w))wordForms.add(f)
 for(const [re,adds] of concepts){
  if(re.test(normalized))for(const a of adds)for(const f of forms(a))wordForms.add(f)
 }
 const ranked=[]
 for(const item of items){
  const facets=Object.entries(item.signals).filter(([,signals])=>signals.some(s=>signalMatches(phrase,wordForms,s))).map(([k])=>k)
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
