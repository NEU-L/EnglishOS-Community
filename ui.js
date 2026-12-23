
state.paused??={}
function pending(n){
 const r=state.run
 return r&&!r.done&&r.n===n?r:state.paused[n]
}
function park(){
 const r=state.run
 if(r&&!r.done&&!r.end)state.paused[r.n]=r
}
function resume(n,confirmed=false){
 const r=pending(n)
 if(!r)return home(n)
 if(state.run?.end&&!state.run.done&&!confirmed)
  return ask('退出模拟考试？','计时中的考试将被放弃，不会计入成绩。','退出并继续',()=>resume(n,true))
 if(r!==state.run)park()
 delete state.paused[n]
 state.run=r
 save()
 show()
}
function resumeCard(n){
 const r=pending(n)
 if(!r)return ''
 const count=r.items.filter(x=>x.choice).length
 return `<section class="resume"><div>${icon(n,26)}</div><div><b>${r.name}</b><p>上次停在第 ${r.pos+1} 题 · 已答 ${count} / ${r.items.length}</p><progress value="${count}" max="${r.items.length}"></progress></div>${button('继续答题','resume('+n+')','primary')}</section>`
}
const modal=document.querySelector('dialog')
function ask(title,detail,action,yes){
 modal.querySelector('h2').textContent=title
 modal.querySelector('p').textContent=detail
 const ok=modal.querySelector('.primary')
 ok.textContent=action
 ok.onclick=()=>{modal.close();yes()}
 modal.showModal()
}
function syncCount(){
 const input=document.querySelector('#count')
 if(!input)return
 for(const btn of input.parentElement.querySelectorAll('button')){
  const value=btn.textContent==='全部'?+input.max:+btn.textContent
  btn.setAttribute('aria-pressed',String(!btn.disabled&&value===input.valueAsNumber))
 }
}
document.addEventListener('click',syncCount)
document.addEventListener('input',syncCount)
document.addEventListener('change',syncCount)
setTimeout(()=>document.querySelector('.splash')?.remove(),1600)
