const main=document.querySelector('main')
const state=JSON.parse(localStorage.getItem('english-community-v1')||'null')||{history:[],errors:[],stars:[],dark:false,run:null}
const names=['首页','词汇填空','语法辨错','完形填空',null,'词汇库','错题本','学习统计','我的收藏']
const paths=['M3 10 12 3 21 10V21H15V14H9V21H3Z','M3 20 10 4H13L20 20M6 14H17','M4 4H15M4 10H11M4 16H8M11 17 14 20 22 10','M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20','M5 3H15L20 8V21H5ZM9 11H16M9 15H16','M4 4V20M9 4V20M14 5L20 20','M4 3H20V21H4ZM9 9L15 15M9 15L15 9','M4 20V12M12 20V4M20 20V8','M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z']
const letters='ABCD'
const save=()=>localStorage.setItem('english-community-v1',JSON.stringify(state))
const icon=(i,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[i]}"/></svg>`
const button=(label,action,cls='')=>`<button class="${cls}" onclick="${action}">${label}</button>`
function shuffle(items){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
const {bank,readings,words}=makePractice()
const wordIds=words.map(([term])=>'v:'+term)
// Retired preview questions used numeric w IDs. Never attach their progress to another word.
const valid=id=>Object.hasOwn(bank,id)
const compatible=r=>r.items.every(item=>valid(item.id))
state.errors=state.errors.filter(valid)
state.stars=state.stars.filter(valid)
if(state.run&&!compatible(state.run))state.run=null
for(const [key,r] of Object.entries(state.paused||{}))if(!compatible(r))delete state.paused[key]
state.seen??={}
const ids=t=>Object.keys(bank).filter(id=>bank[id].type===t)
function ordered(items){
 const counts=new Map(),rank=new Map()
 const byPractice=(a,b)=>(state.seen[a]||0)-(state.seen[b]||0)
 const list=shuffle(items).sort(byPractice)
 for(const id of list){
  const group=bank[id].group??id
  const n=counts.get(group)||0
  rank.set(id,n)
  counts.set(group,n+1)
 }
 return list.sort((a,b)=>rank.get(a)-rank.get(b)||byPractice(a,b))
}
const wordOrder=()=>ordered(wordIds)
const grammarOrder=topic=>ordered(ids(2).filter(id=>!topic||bank[id].topic===topic))
function updateGrammarCount(){
 const max=grammarOrder(document.querySelector('#topic').value).length
 const input=document.querySelector('#count')
 input.max=max
 input.value=Math.min(max,Number(input.value)||15)
 document.querySelector('#available').textContent='可选 '+max+' 题'
 for(const b of document.querySelectorAll('form nav button')){
  if(b.textContent==='全部')b.onclick=()=>{input.value=max;syncCount()}
  else b.disabled=Number(b.textContent)>max
 }
 syncCount()
}
let page=0
function frame(n,title,body){
 page=n
 document.body.classList.toggle('dark',state.dark)
 document.querySelector('aside').innerHTML='<strong><img width="38" src="brand.png" alt="">EnglishOS</strong>'+names.map((s,i)=>!s?'':(i===1?'<small>专项训练</small>':i===5?'<small>我的学习</small>':'')+button(icon(i)+s,'home('+i+')',n===i?'active':'')).join('')+button(state.dark?'☀　日间模式':'☾　夜间模式','theme()')
 main.innerHTML='<header><h1>'+title+'</h1><time>'+new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'})+'</time></header>'+body
 window.scrollTo(0,0)
 syncCount()
}
function theme(){state.dark=!state.dark;save();document.body.classList.toggle('dark',state.dark);document.querySelector('aside button:last-child').innerText=state.dark?'☀　日间模式':'☾　夜间模式'}
function historyView(){
 return state.history.slice().reverse().map(h=>`<tr><td>${h.name}</td><td>${h.date}</td><td>${h.score} / ${h.total}</td><td>${Math.round(100*h.score/h.total)}%</td></tr>`).join('')
}
function home(n=0){
 const run=state.run
 const total=state.history.reduce((a,h)=>a+h.total,0)
 const correct=state.history.reduce((a,h)=>a+h.score,0)
 const rate=total?Math.round(correct/total*100):0
 let html=''
 if(n===0){
 html=`<section class="hero"><div><h2>${run?.done?'回顾上次练习':run?'继续上次的练习':'今天，从一组词汇开始'}</h2><p>${run?run.name+'　已作答 '+run.items.filter(x=>x.choice).length+' / '+run.items.length:'自由选择题量或篇目，逐题查看解析。'}</p>${button(run?.done?'查看解析':run?'继续练习':'开始练习',run?'show()':'home(1)','primary')}　${button('模拟考试 · 45 分钟','begin(9)')}</div><div class="ring" style="--rate:${rate}%"><div>${total?rate+'%':'—'}<span>累计正确率</span></div></div></section>
 <div class="grid">${[1,2,3].map(i=>`<article>${icon(i,50)}<h2>${names[i]}</h2><p>${['','语境选词 · '+ids(1).length+' 题','四处辨错 · '+ids(2).length+' 题','原创短文 · '+readings.length+' 篇'][i]}</p>${button('进入专项','home('+i+')')+(pending(i)?button('继续答题','resume('+i+')','primary'):'')}</article>`).join('')}</div>
 <section class="row"><h3>学习记录</h3><span>完成 ${total} 题　 · 　待复习 ${state.errors.length} 题</span>${button('查看统计','home(7)')}</section>`
 }else if(n===1||n===2){
 const max=ids(n).length
 const last=state.counts?.[n]||15
 html=`<section><h2>${n===1?'三句语境选词填空':'四处标记，找出错误'}</h2>
 <p>题库共 ${max} 道，每轮随机抽取，题目不重复。</p>
 ${n===1?`<p>词表已练 ${wordIds.filter(id=>state.seen[id]).length} / ${max}　·　每题三句一空，优先抽取不同语境，同一语境优先练新词。</p>`:''}
 ${n===2?`<p>已练 ${ids(2).filter(id=>state.seen[id]).length} / ${max}　·　同一句可考查不同位置，优先抽取不同句子。每题只有一处错误。</p>
 <nav><label for="topic">专项考点</label><select id="topic" onchange="updateGrammarCount()"><option value="">全部考点</option>${[...new Set(ids(2).map(id=>bank[id].topic))].map(topic=>'<option>'+topic+'</option>').join('')}</select><span id="available">可选 ${max} 题</span></nav>`:''}
 <form onsubmit="event.preventDefault();begin(${n})">
 <nav><label for="count">本轮题量</label><input style="width:105px" id="count" type="number" required min="1" max="${max}" value="${last}"><span>题</span>
 ${[5,10,15,20,30].filter(v=>v<max).concat(max).filter(i=>i<=max).map(i=>`<button type="button" onclick="document.querySelector('#count').value=${i}">${i===max?'全部':i}</button>`).join('')}</nav>
 <button style="margin-top:24px" class="primary">开始练习</button></form></section>`
 }else if(n===3){
 html='<section><h2>原创短文</h2><p>每篇 15 空。选择答案后查看解析，也可以点击文中的空格跳转。</p>'+readings.map((a,i)=>`<div class="row"><div><b>${a.title}</b><p>${a.subtitle}</p></div><small>约 ${a.wordCount} 词</small>${button('练习这篇','begin(3,'+i+')','primary')}</div>`).join('')+'</section>'
 }else if(n===5){
 html='<section><input placeholder="搜索英文或中文释义" oninput="lookup(this.value)"><p id="matches"></p><table><thead><tr><th aria-sort="ascending">英文 · A–Z</th><th>释义</th><th>单题练习</th></tr></thead><tbody></tbody></table></section>'
 }else if(n===7){
 html='<section><h2>已完成 '+state.history.length+' 组 · '+total+' 题</h2><table><tr><th>练习</th><th>时间</th><th>得分</th><th>正确率</th></tr>'+historyView()+'</table></section>'
 }else{
 const list=n===6?state.errors:state.stars
 html='<section><div class="row"><h2>'+list.length+' 道题</h2>'+(list.length?button('重新练习','begin('+n+')','primary'):'')+'</div>'+list.map(id=>'<p>'+bank[id].text.replace('_','______')+'</p>').join('')+'</section>'
 }
 frame(n,n===0?'学习概览':names[n],([1,2,3].includes(n)?resumeCard(n):'')+html)
 if(n===5)lookup('')
}
// Sort a view only. Original indices identify questions, saved progress and distractors.
const alphabeticalWords=words.map(([term,meaning],i)=>({term,meaning,i}))
 .sort((a,b)=>a.term.localeCompare(b.term,'en',{sensitivity:'base',ignorePunctuation:true}))
function lookup(q){
 const key=q.trim().toLowerCase()
 const rows=alphabeticalWords.filter(({term,meaning})=>(term+' '+meaning).toLowerCase().includes(key))
 document.querySelector('#matches').textContent=rows.length+' 条词汇及搭配'
 document.querySelector('tbody').innerHTML=rows.map(({term,meaning,i})=>'<tr><td>'+term+'</td><td>'+meaning+'</td><td>'+practiceLink(i)+'</td></tr>').join('')
}
function practiceLink(i){
 return button(state.seen[wordIds[i]]?'再练':'练习','begin(11,'+i+')')
}
function begin(n,k=0,confirmed=false){
 const previous=pending(n)
 if(!confirmed&&(previous||state.run?.end&&!state.run.done)){
  const warning=state.run?.end&&!state.run.done?'计时中的模拟考试将被放弃。':''
  const detail=previous&&!previous.end?previous.name+' 已答 '+previous.items.filter(x=>x.choice).length+' / '+previous.items.length+' 题，重新开始将替换这份进度。':''
  return ask('开始新练习？',warning+detail,'重新开始',()=>begin(n,k,true))
 }
 let list
 if(n===11)list=[wordIds[k]]
 else if(n===9)list=[...wordOrder().slice(0,15),...grammarOrder().slice(0,15),...shuffle(readings)[0].ids]
 else if(n===3)list=readings[k].ids
 else if(n>4)list=shuffle(n===6?state.errors:state.stars)
 else {
  const count=document.querySelector('#count').valueAsNumber
  state.counts??={}
  state.counts[n]=count
  list=n===2?grammarOrder(document.querySelector('#topic').value):wordOrder()

  list=list.slice(0,count)
 }
 if(!list.length)return
 const items=list.map(id=>({id,opts:bank[id].type===2?bank[id].opts:shuffle(bank[id].opts)}))
 park()
 delete state.paused[n]
 state.run={items,n,name:n===3?readings[k].title:n===9?'模拟考试':n===11?'单词练习':names[n],pos:0,exam:n===9,end:n===9?Date.now()+2700000:null}
 save();show()
}
function jump(i){state.run.pos=i;save();show()}
function select(i){
 const r=state.run,x=r.items[r.pos]
 if(r.done||(!r.exam&&x.choice))return
 if(!x.choice&&(bank[x.id].term||bank[x.id].type===2))state.seen[x.id]=(state.seen[x.id]||0)+1
 x.choice=x.opts[i];save();show()
}
function star(){
 const id=state.run.items[state.run.pos].id
 state.stars=state.stars.includes(id)?state.stars.filter(a=>a!==id):[...state.stars,id]
 save();show()
}
function show(){
 const r=state.run
 if(!r)return home()
 const x=r.items[r.pos],q=bank[x.id],review=r.done||(!r.exam&&x.choice)
 const old=main.querySelector('.passage')
 const scroll=old?.scrollTop||0
 const done=r.items.filter(a=>a.choice).length
 let text=q.text.replace('_','______')
 let j=0
 if(q.type===2)text=text.replace(/\[(.*?)\]/g,(_,s)=>'<b>'+s+'<sup> ['+letters[j++]+']</sup></b>')
 if(q.type===3)text='<div class="passage">'+readings[q.chapter].passage.replace(/\{(\d+)\}/g,(_,num)=>{
 const at=r.items.findIndex(a=>a.id===readings[q.chapter].ids[num])
 const word=at<0?bank[readings[q.chapter].ids[num]].answer:r.items[at].choice
 return at<0?word:button((1+Number(num))+' '+(word||'____'),'jump('+at+')',at===r.pos?'primary':'')
 })+'</div>'+q.text
 const original=q.type===1?q.text.replace('_',q.answer).replace(/(^|[.!?] )[a-z]/g,s=>s.toUpperCase()):q.type===2?q.text.replace('['+q.answer+']',q.fix).replace(/[\[\]]/g,''):''
 const feedback=review?`<section><h3 class="${x.choice===q.answer?'ok':'err'}">${x.choice===q.answer?'回答正确':x.choice?'回答错误':'未作答'}　${letters[x.opts.indexOf(q.answer)]}　${q.answer}${q.fix?' → '+q.fix:''}</h3>${original?'<div class="english">'+original.replace(/^./,c=>c.toUpperCase())+'</div>':''}${translationFor(q)}<p>${q.why}</p>${q.defs?'<p>'+x.opts.map(s=>s+' · '+q.defs[s]).join('　')+'</p>':''}</section>`:''
 frame(r.n===9?0:r.n===11?5:r.n,r.name,`<section><div class="row"><b>${r.pos+1} / ${r.items.length}　${names[q.type]}</b><span id="clock"></span>${button(state.stars.includes(x.id)?'★ 已收藏':'☆ 收藏','star()')}</div><progress value="${done}" max="${r.items.length}"></progress><div class="english">${text}</div><div class="options">${x.opts.map((o,i)=>button('<b>'+letters[i]+'</b>'+ o,'select('+i+')',review&&o===q.answer?'right':o===x.choice?review?'wrong':'picked':'')).join('')}</div><div class="row">${r.pos?button('上一题','jump('+(r.pos-1)+')'):'<span></span>'}<nav>${r.exam&&!r.done?button('交卷','submitRun()'):''}${r.pos<r.items.length-1?button('下一题','jump('+(r.pos+1)+')','primary'):button('查看成绩','submitRun()','primary')}</nav></div></section>${feedback}`)
 const pane=main.querySelector('.passage')
 if(pane){pane.scrollTop=scroll;if(q.type===3)pane.querySelector('.primary')?.scrollIntoView({block:'nearest'})}
 tick()
}
function submitRun(auto=false){
 const r=state.run
 if(!r)return
 if(auto&&modal.open)modal.close()
 if(!auto&&!r.done&&r.items.some(x=>!x.choice))return ask('确认交卷？','还有 '+r.items.filter(x=>!x.choice).length+' 道题未作答，交卷后将按错误计分。','确认交卷',()=>submitRun(true))
 const wrong=r.items.filter(x=>x.choice!==bank[x.id].answer)
 const score=r.items.length-wrong.length
 if(!r.done){
 state.errors=[...new Set([...state.errors.filter(id=>!r.items.some(x=>x.id===id)),...wrong.map(x=>x.id)])]
 state.history.push({name:r.name,score,total:r.items.length,date:new Date().toLocaleString()})
 r.done=true;save()
 }
 frame(7,'练习结果',`<section><h2>${r.name}　${score} / ${r.items.length}</h2><p>正确率 ${Math.round(100*score/r.items.length)}%　·　${wrong.length} 道待复习</p><nav>${r.items.map((x,i)=>button(i+1,'jump('+i+')',wrong.includes(x)?'err':'ok')).join('')}</nav>${button('完成并返回首页','finish()','primary')}</section>`)
}
function finish(){state.run=null;save();home()}
function tick(){
 const r=state.run
 if(!r?.end||r.done)return
 const left=Math.ceil((r.end-Date.now())/1000)
 if(left<=0)return submitRun(true)
 const el=document.querySelector('#clock')
 if(el)el.innerText=Math.floor(left/60)+' 分 '+left%60+' 秒'
}
window.addEventListener('DOMContentLoaded',()=>{setInterval(tick,1000);home();tick()})
