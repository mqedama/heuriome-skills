// Pure local hybrid matcher (Layer 1: general AR/EN morphology; Layer 2: bilingual concept expansion).
// No query persistence, model, network or execution.
function tokens(value){
 return value.toLowerCase().normalize('NFKD').replace(/[\p{M}ـ]/gu,'')
  .replace(/[أإآ]/gu,'ا').replaceAll('ى','ي').replaceAll('ة','ه')
  .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(w=>w.replace(/^[وفبكل]?ال(?=[\u0621-\u064a]{3})/u,''))
}
function forms(w){
 const out=new Set([w])
 // Arabic preposition + definite article (للخادم) or an indefinite noun (لمقابلة).
 if(/^لل[ء-ي]{3,}$/u.test(w))out.add(w.slice(2))
 if(/^ل[ء-ي]{4,}$/u.test(w))out.add(w.slice(1))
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

// An explicit refusal applies to its own clause. Preserve constraints such as
// "without downtime", "not paid", "avoid duplicates" and "عدم التكرار".
function activeClauses(query){
 const clauses=query.normalize('NFKC').replace(/[’']/gu,'')
  .split(/[.!?؟،,;؛\n]|\b(?:but|instead|rather|and|then)\b|\s(?:لكن|بل|بس|ثم|وبعدها)\s/iu)
  .flatMap(part=>tokens(part).join(' ').split(/ و(?=لا اريد |لا ترسل|ارسل |اعد تشغيل |نفذ |اخصم |ادفع |ابعث )/u))
 return clauses.filter(Boolean).map(text=>{
  const words=text.split(' ')
  const refusal=/^(?:(?:please |i |we )*(?:do not|dont|never|no need to|not asking|not looking|this isnt|this is not) |(?:انا )?(?:لا (?:اريد|نريد|ت(?:صدر|نفذ|عد|دفع|رسل|راجع|خصم|شغل))|(?:مش|ما|مو) (?:عايز|بدي|بحاجه|محتاج|ابغي)|ليس المطلوب|لا يوجد|ليس هناك|مشكلتي ليست|مش (?:عاوز|موضوع))|no (?:outage|latency|delay|failure|slowdown)\b)/u
  // Keep the subject of a refusal only for an explicit drafting or prevention goal.
  if(refusal.test(text)){
   const positive=clauses.filter(c=>!refusal.test(c)).join(' ')
   if(/(?:دفع|خصم|فاتور|\b(?:charge|payment|invoice)\b)/u.test(text)){
    if(/(?:متابعه|تذكير|رساله|رد |\b(?:reply|draft|message|follow up|reminder)\b)/u.test(positive))return ['payment']
    if(/تكرار|مكرر|\bduplicate\b/u.test(text)&&/احمي|اتجنب|امنع|\b(?:avoid|prevent|guard)\b/u.test(positive))return ['duplicate','payment','prevent']
   }
   return []
  }
  if(/(?:\b(?:isnt|arent|not|never) (?:slow|sluggish|timing out|down)\b|(?:ليس[ت]?|مش|مو) (?:بطي|متاخر))/u.test(text))return []
  return words
 }).filter(words=>words.length)
}
// Read-only discovery cannot carry out an instruction, even if it also names a skill.
const action=/^(?:please |can you |could you |now )*(?:restart|deploy|execute|refund|charge|transfer|pay|send|schedule|log in|run (?:the |a )?(?:(?:database|schema) )?(?:migration|command|script))\b|^(?:من فضلك |لو سمحت )?(?:نفذ|ارسل|ابعث|ادفع|اخصم|احجز|حول مبلغ|استرجع مبلغ|اعد تشغيل|سجل دخول|ادخل علي حساب)(?: |$)/u
const tech=/\b(?:api|server|database|app|backend|code|diff|pr|patch|sql|schema|queue|deployment|cpu|http|latency)\b|خادم|شيفره|كود|قاعده بيانات|سيرفر|طابور|طلبات/u
const unrelated=/\b(?:sports?|football|radio|podcast|journalist|poem|book|poetry|word document|spreadsheet|timetable|bus|train|ticket|logo|template|color|music)\b|رياض[يه]|اذاعي|صحفي|(?:^| )شعر[يهن]|(?:^| )كتاب[ي ]|مستند|حافل|قطار|مواصلات|(?:^| )شعار(?: |$)|قالب|الوان|موسيقي/u
const recovery=/(?:\b(?:backup[s]?|snapshot[s]?)\b|نسخ\S* احتياطي)/u
const restore=/(?:\b(?:recover\w*|restor\w*|drill|failover)\b|استعاد|تعاف|استرجاع|تمرين)/u
export function discover(items,query){
 const none=reason=>({status:'no_match',reason,results:[]})
 if(typeof query!=='string'||query.length>300)return none('invalid_query')
 if(!tokens(query).length)return none('empty')
 const clauses=activeClauses(query)
 const words=clauses.flat()
 const normalized=words.join(' ')
 if(!words.length||outside.test(normalized))return none('outside_scope')
 if(clauses.some(c=>action.test(c.join(' ')))||
    (unrelated.test(normalized)&&!tech.test(normalized)))return none('outside_scope')
 const phrase=' '+normalized+' '
 const wordForms=new Set()
 for(const w of words)for(const f of forms(w))wordForms.add(f)
 for(const [re,adds] of concepts){
  if(adds[0]==='latency'&&/\bcrawls? (?:the|our|a|web|pages|sites|urls|through|documents)\b/u.test(normalized))continue
  if(re.test(normalized))for(const a of adds)for(const f of forms(a))wordForms.add(f)
 }
 // A backup is evidence of the recovery context only with a restore intent.
 if(recovery.test(normalized)&&restore.test(normalized))wordForms.add('نسخه')
 if(/(?:find|isolate|identify) (?:the )?(?:cause|source)|احدد سبب|تحديد سبب/u.test(normalized))wordForms.add('diagnose')
 if(/\b(?:avoid|prevent)\b|اتجنب|امنع|نمنع/u.test(normalized))wordForms.add('prevent')
 if(/\bfail over\b/u.test(normalized))wordForms.add('failover')
 const ranked=[]
 for(const item of items){
  // A behavioral change in code is not by itself a hiring interview.
  if(item.id==='qedama-star-story'&&tech.test(normalized)&&
    !/مقابل|توظيف|سوال سلوكي|وظيفه|\b(?:interviews?|interviewer|hiring|recruiter|star)\b/u.test(normalized))continue
  const hits=new Set(),facets=[]
  for(const [facet,signals] of Object.entries(item.signals)){
   const matches=signals.filter(s=>signalMatches(phrase,wordForms,s))
   if(matches.length)facets.push(facet)
   for(const s of matches)hits.add(tokens(s).join(' '))
  }
  if(!item.required.every(k=>facets.includes(k))||facets.length<2)continue
  const {signals,...profile}=item
  ranked.push({profile:{...profile,matched:facets},hits})
 }
 ranked.sort((a,b)=>b.profile.matched.length-a.profile.matched.length||b.hits.size-a.hits.size||a.profile.id.localeCompare(b.profile.id))
 if(!ranked.length)return none('insufficient_signals')
 // A broader topic can only yield to stronger evidence about the same goal.
 // Never use rank alone to discard a second independently stated goal.
 const distinct=/\b(?:or|also|as well as)\b|(?:^| )(?:او|ام|ولا|كمان)(?: |$)/u.test(normalized)
 const results=ranked.filter(({profile,hits})=>{
  if(distinct||profile.matched.includes('goal'))return true
  return !ranked.some(other=>other.profile.matched.includes('goal')&&other.hits.size>hits.size&&[...hits].every(h=>other.hits.has(h)))
 }).map(x=>x.profile)
 return {status:results.length===1?'match':'clarify',results}
}

// Only labels from the public catalog may appear in a question.
export function clarifyGoal(results,lang){
 const labels=results.map(item=>item.title||item.goal).filter(Boolean)
 if(labels.length<2)return lang==='ar'?'أي هدف تقصد؟':'Which goal do you mean?'
 return lang==='ar'?'بأي هدف نبدأ؟ '+labels.join(' أم '):'Which should we start with? '+labels.join(' or ')
}

// Search is opt-in. A topic can be useful without evidence for an intent.
// Each alias belongs to a public topic, never to a decision fact.
const topics=[
 ['safe-retry',/\b(?:retry|retries|idempotenc[ey]|idempotent)\b|اعاده محاوله|(?:عدم|منع) تكرار/u],
 ['recovery-drill',/\b(?:dr drill|disaster recovery|fail ?over|rpo|rto)\b|تمرين تعاف|تعافي? من كوارث|منطقه احتياطيه/u],
 ['trace-latency',/\b(?:p95|latency|bottleneck)\b|زمن استجابه|بطء طلبات/u],
 ['review-diff',/\b(?:diff|pr review|code review|pull request)\b|مراجعه (?:تغييرات|شيفره|كود)/u],
 ['invoice-followup',/\b(?:invoice reminder|invoice follow up|payment reminder)\b|تذكير (?:بسداد|سداد|فاتوره)/u],
 ['expand-contract',/\b(?:schema migration|expand contract|backfill)\b|ترحيل (?:مخطط|جدول|قاعده)/u],
 ['star-story',/\b(?:star interview|behavioral interview|interview story)\b|مقابله سلوكيه|قصه مقابله/u]
]
export function searchTopics(items,query){
 const intent=discover(items,query)
 if(intent.status==='no_match'&&intent.reason!=='insufficient_signals')return intent
 const text=activeClauses(query).flat().join(' ')
 const candidates=new Map(intent.results.map(x=>[x.id,{...x,relevance:'intent'}]))
 const add=(suffix,relevance)=>{
  const item=items.find(x=>x.id==='qedama-'+suffix)
  if(!item||candidates.has(item.id))return
  const {signals,...profile}=item
  candidates.set(item.id,{...profile,relevance})
 }
 for(const [suffix,re] of topics)if(re.test(text))add(suffix,'topic')
 // No database indexing skill exists. Expose only adjacent performance guidance.
 if(/\b(?:query|queries|sql)\b|استعلام/u.test(text)&&/\b(?:index|indexes|indexing|indices)\b|فهرس/u.test(text)){
  candidates.clear()
  add('trace-latency','related')
 }
 if(!candidates.size)return {status:'no_match',reason:'insufficient_signals',results:[]}
 return {status:'candidates',requiresGoalConfirmation:true,results:[...candidates.values()]}
}
