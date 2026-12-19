const cakePath = new URL('assets/cake', document.currentScript.src).href
const $=s=>document.querySelector(s)
const torontoDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Toronto'})
const view=$('#viewer'), request=$('#request'), form=$('form'), result=$('#result')
let current=0
function show(index){
 current=(index+4)%4
 view.querySelector('img').src=cakePath+current+'.webp'
 view.querySelector('img').alt=view.querySelector('b').textContent=cakes[current]
 if(!view.open)view.showModal()
}
for(const i of [0,2,1,3]){
 const card=document.createElement('button')
 card.innerHTML='<img src="'+cakePath+i+'.webp" alt="">'+cakes[i]
 card.onclick=()=>show(i)
 $('.grid').append(card)
 form.design.add(new Option(cakes[i]))
}
$('.controls button').onclick=()=>show(current-1)
$('.controls button:last-child').onclick=()=>show(current+1)
view.onkeydown=e=>{
 if(e.key==='ArrowRight')show(current+1)
 if(e.key==='ArrowLeft')show(current-1)
}
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
function toggleMenu(open){
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
}
$('#menu').onclick=()=>toggleMenu(!$('nav').classList.contains('open'))
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
function edit(){form.hidden=false;result.hidden=true}
$('#edit').onclick=edit
document.querySelectorAll('.order').forEach(b=>b.onclick=()=>{
 toggleMenu(false)
 if(view.open){form.design.value=cakes[current];view.close()}
 edit()
 form.date.min=torontoDate.format(new Date())
 request.showModal()
})
form.onsubmit=e=>{
 e.preventDefault()
 $('#message').value=orderText(Object.fromEntries(new FormData(form)))
 form.hidden=true
 result.hidden=false
 $('#copy').textContent=labels.copy
}
$('#copy').onclick=async()=>{
 const message=$('#message')
 try{await navigator.clipboard.writeText(message.value)}
 catch{message.select();if(!document.execCommand('copy')){$('#copy').textContent=labels.manual;return}}
 $('#copy').textContent=labels.done
}
