const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], root=document.documentElement;
const life=!!$('dialog');
let lang='ru',dark=false;
try{lang=localStorage.lang==='en'?'en':'ru';dark=localStorage.theme==='dark'}catch{}
function render(){
 root.lang=lang;root.classList.toggle('dark',dark);
 document.title=(lang==='ru'?'Ян Черепанов':'Yan Cherepanov')+' — '+(life?(lang==='ru'?'Увлечения':'Interests'):'1C & Go');
 all(".gallery article").forEach(a=>a.querySelector("img").alt=a.querySelector("h3").innerText);
 if(!life)$('#cv').href='documents/resume/Cherepanov_Yan_'+lang.toUpperCase()+'.pdf';
 $('#theme').setAttribute('aria-pressed',dark);
 $('#theme path').setAttribute('d',dark?'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2':'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z');
 try{localStorage.lang=lang;localStorage.theme=dark?'dark':'light'}catch{}
}
render();
$('#theme').onclick=()=>{dark=!dark;render()};
$('#lang').onclick=()=>{lang=lang==='ru'?'en':'ru';render()};
$('#menu').onclick=()=>$('nav').classList.toggle('open');
$('nav').onclick=()=>$('nav').classList.remove('open');
if(life){
 const d=$('dialog'),images=all('article img'),buttons=all('dialog button');let current;
 function show(n){
 current=(n+images.length)%images.length;
 $('dialog img').src=images[current].src;
 $('dialog img').alt=images[current].alt;
 $('dialog span').textContent=(current+1)+' / '+images.length;
 }
 images.forEach((img,i)=>img.parentElement.onclick=()=>{show(i);d.showModal()});
 buttons[0].onclick=()=>show(current-1);buttons[1].onclick=()=>show(current+1);buttons[2].onclick=()=>d.close();
 d.onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)};
}else{
 $('textarea').oninput=e=>e.target.setCustomValidity(e.target.value.trim()?'':lang==='ru'?'Введите сообщение':'Enter a message');
 $('form').onsubmit=e=>{
 e.preventDefault();
 const text=$('input').value.trim()+'\n'+$('textarea').value.trim();
 window.open('https://t.me/yaaaaanx?text='+encodeURIComponent(text),'_blank','noopener');
 };
}
