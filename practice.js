function makePractice(){
 const bank={}, words=[], readings=[]
 const byTerm=new Map(lexicon.map(([term,meaning,form=term])=>[term,{term,meaning,form}]))
 const key=t=>'v:'+t
 for(const [term,meaning] of lexicon)words.push([term,meaning])
 for(const [template,sets] of passages){
  sets.forEach(([term,...others],index)=>{
   const id=key(term),answer=byTerm.get(term).form
   const choices=[term,...others].map(t=>byTerm.get(t))
   let pos=0
   const text=template.replace(/@/g,()=>{
    const current=pos++
    return current===index?'_':byTerm.get(sets[current][0]).form
   }).replace(/(^|[.!?] )[a-z]/g,s=>s.toUpperCase())
   const opts=choices.map(x=>x.form)
   const defs=Object.fromEntries(choices.map(x=>[x.form,x.meaning]))
   const why=term+' · '+defs[answer]+(term===answer?'':'　句中用法：'+answer)
   bank[id]={id,term,text,why,type:1,answer,opts,defs,group:template}
  })
 }
 // Each pattern yields one error at a time. The other three spans stay correct.
 patterns.forEach((line,row)=>{
  const [pattern,zh]=line.split('|')
  const spans=Array.from(pattern.matchAll(/\[([^\]]+)\]/g),m=>m[1].split('/'))
  spans.forEach(([fix,answer,rule],index)=>{
   const id='syntax'+row+'-'+index
   const opts=spans.map(([correct],i)=>i===index?answer:correct)
   let k=0
   const text=pattern.replace(/\[[^\]]+\]/g,()=> '['+opts[k++]+']')
   const why=rules[rule]
   bank[id]={id,type:2,group:row,topic:why.split('：')[0],text,opts,answer,fix,why,zh}
  })
 })
 const grammar=`
主谓一致|[Each] of [the drawers] [contain] a [spare key].|contains|Each 作主语时谓语用单数。
主谓一致|[The box] of [old letters] [were] [on my desk] yesterday.|was|主语中心词 box 是单数。
主谓一致|[Both] [of my cousins] [plays] tennis [on Sundays].|play|Both 指两人，谓语用复数形式。
主谓一致|[There] [is] [three benches] [beside the pond].|are|three benches 是复数。
主谓一致|[My parents] [usually] [takes] [the early train].|take|parents 为复数，一般现在时用动词原形。
动词形式|We [enjoy] [to paint] [outdoors] [in spring].|painting|enjoy 后接动名词。
动词形式|[Last night] we [decided] [walking] [home].|to walk|decide 后接不定式。
动词形式|[Please] [let] the paint [to dry] [overnight].|dry|let 后接宾语和动词原形。
动词形式|[She] [has] [wrote] two songs [this week].|written|现在完成时由 have 或 has 加过去分词构成。
动词形式|[They] [can] [built] a kite [in an hour].|build|情态动词后接动词原形。
词形与搭配|The soup [smells] [wonderfully] [after] an hour [on the stove].|wonderful|smell 在此为系动词，后接形容词。
词形与搭配|[My coat] [is] [warmest] than [yours].|warmer|than 表示两者比较，应使用比较级 warmer。
词形与搭配|[She] [explained] the rules [very] [clear].|clearly|修饰 explained 要用副词。
词形与搭配|[We] [arrived] [to] the station [at noon].|at|到达车站用 arrive at。
词形与搭配|[He] [gave] me [an advice] [before the interview].|a piece of advice|advice 不可数，表示一条建议用 a piece of advice。
从句|[I wonder] [where] [does the bus stop] [on Sundays].|the bus stops|间接问句保留陈述语序，主语 the bus 后接 stops。
倒装|[Never before] [I have seen] [such a] [quiet station].|have I seen|否定短语位于句首时，助动词 have 提至主语前。
`.trim().split('\n')
 grammar.forEach((row,i)=>{
  const [topic,text,fix,why]=row.split('|'),id='g'+i
  const opts=Array.from(text.matchAll(/\[(.*?)\]/g),m=>m[1])
  bank[id]={id,text,topic,fix,why,opts,answer:opts[[2,2,2,1,2,1,2,2,2,2,1,2,3,2,2,2,1][i]],type:2}
 })
 function story(title,subtitle,source,key){
  const chapter=readings.length, ids=[]
  const clues=key.trim().split('\n')
  const passage=source.replace(/\[(.*?)\]/g,(_,answer)=>{
   const i=ids.length,id='c'+chapter+'-'+i
   const fields=clues[i].split('|'),why=fields.pop()
   ids.push(id)
   bank[id]={id,type:3,chapter,answer,why,opts:[answer,...fields],text:title+' · 第 '+(i+1)+' 空'}
   return '{'+i+'}'
  })
  readings.push({title,subtitle,passage,ids,wordCount:source.split(/\s+/).length})
 }
 story('周四的修理铺','The Thursday Repair Shop',`The first thing anyone brought to our repair shop was a chair with three legs. It was Thursday evening, and the library had let us use a room free of [charge]. Six volunteers had arrived with boxes of tools, but for the first hour the chair was our only [customer]. Its owner, a woman named June, had stepped outside to take a phone call.

We turned the chair upside down and found a number painted on the [bottom] of the seat. It was the number of our old village school. When June came back, she [recognized] the handwriting at once. Her father had worked there for thirty years. He had written the same number on every piece of furniture in his [classroom].

Making a new leg was easy. The real [challenge] was finding a color that would match the other three. I opened a tin of brown paint, but June asked me to [wait]. She wanted the new leg to be bright yellow. That way, she said, nobody would ever [mistake] it for an old one.

By closing time we had a chair that stood [firmly] on the floor. June sat down and tested it by leaning from one side to the other. Then she asked if she could [join] us the following Thursday. We assumed she wanted to learn how to use a saw. In fact, she wanted to [teach] us something.

A week later she arrived carrying a basket of torn shirts. She showed us how to [mend] a hole with thread of a different color. Instead of hiding the damage, she turned each repair into a small [decoration], a red flower or a blue star.

Today our busiest table is the one by the window. People sit there sewing and [exchanging] stories about the things they bring. The yellow leg is still easy to spot. June gave us the chair as a [gift], and we keep it by the door.`,`
costume|duty|interest|free of charge 表示免费使用。
employee|competitor|neighbor|把椅子拟人化，主人离开后它成了唯一的顾客。
ceiling|edge|handle|把椅子翻过来才能看清座面底部。
invented|erased|copied|后文说明她认出了父亲的笔迹。
kitchen|garden|garage|学校里的桌椅属于教室。
reward|excuse|custom|与前一句 easy 对照，配色才是难题。
hurry|apologize|leave|她想改变颜色，所以叫对方先等一等。
trade|blame|prepare|mistake A for B 表示把甲误认为乙。
rarely|secretly|loosely|修好后四条腿稳稳落地。
avoid|replace|dismiss|下周回来参加活动用 join us。
sell|deny|owe|下文她给大家示范了缝补方法。
measure|enlarge|cut|用针线把破洞补好。
warning|receipt|accident|花朵和星星成了装饰。
forgetting|deleting|hiding|人们边缝边互相分享故事。
loan|fine|bill|gave us 和留在店里表明这是赠礼。`)
 story('城市的声音地图','A Map You Can Hear',`For my last design project I wanted to make a map that people could use with their eyes [closed]. My first plan was to record the names of every street in town. Then I walked to the station with my grandfather, who has lived here since he was six. He never mentioned a single street [name]. Instead he told me to turn left when I heard the bells above the bakery.

The next morning I took a small recorder and followed his [route]. The bells were easy to hear, but a delivery truck had parked beside the fountain. Its engine was so loud that it [drowned] out the sound of the water. I went back an hour later, after the truck had [left], and made a second recording.

At home I played the two clips to my sister. She thought they came from two [separate] places. That gave me an idea. Rather than choose the clearest recording, I would keep [both] and let listeners move between them.

I spent a month visiting the same eight corners at [various] times of day. At dawn, the market square was almost [silent]. By noon, dozens of traders were calling out prices. At night a violinist played under the railway bridge, where every note came back as an [echo].

For the exhibition I put a large sheet of wood on a table. I cut shallow lines into it so visitors could [trace] the streets with their fingers. At each corner I fitted a button. A short press played the morning sounds, while a longer press [switched] to the evening recording.

My grandfather was the first to [try] the map. Halfway to the station he stopped and pressed one button again and again. I thought the speaker was [broken], but he was smiling. The bakery had closed the week before. He had come back for one last [chance] to hear the bells.`,`
painted|washed|raised|声音地图让人闭上眼睛也能使用。
light|corner|sign|呼应开篇想录下每条街道的名称。
recipe|budget|signature|作者沿着前一天走过的路线录音。
carried|picked|pointed|drown out 指较大的声音盖过其他声音。
arrived|returned|stopped by|卡车离开后才能清楚录下水声。
empty|indoor|imaginary|同一地点听起来像两处，才启发了对比设计。
neither|one|none|between them 提示两段录音都保留。
impossible|identical|unknown|黎明、中午和夜间代表一天中的不同时段。
crowded|deafening|expensive|与中午的叫卖声相对，黎明几乎无声。
answer|order|invitation|桥下传回的声音是回声。
erase|block|repave|手指可以沿着浅槽描摹路线。
listened|belonged|objected|长按切换到晚间录音。
fold|sell|print|外公首先体验了这张地图。
valuable|portable|expensive|反复按键让作者以为扬声器出了故障。
promise|reason|request|one last chance to do 表示最后一次做某事的机会。`)
 return {bank,words,readings}
}
