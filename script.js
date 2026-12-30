// Birthday experience — edit the letter in index.html to personalise it.
const WHATSAPP_NUMBER = '60178372306'; // Malaysia country code + number, no leading zero.
const STORAGE_KEY = 'birthday-surprise-choice-v2';

const screens = [...document.querySelectorAll('.screen')];
const envelopeButton = document.getElementById('openLetter');
function showScreen(id){
  screens.forEach(s=>s.classList.toggle('active',s.id===id));
  window.scrollTo({top:0,behavior:'smooth'});
}
envelopeButton.addEventListener('click',()=>{
  envelopeButton.classList.add('opened');
  setTimeout(()=>showScreen('letter'),420);
});
document.querySelectorAll('[data-next]').forEach(button=>button.addEventListener('click',()=>showScreen(button.dataset.next)));

let selections={};
try{selections=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')||{};}catch{selections={};}
const toast=document.getElementById('toast');
let toastTimer;
function notify(message){
  toast.textContent=message;toast.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600);
}
function celebrate(){
  const canvas=document.getElementById('particles');
  const rect=canvas.getBoundingClientRect();
  const ctx=canvas.getContext('2d');
  const bits=Array.from({length:55},()=>({x:rect.width*.5,y:rect.height*.55,vx:(Math.random()-.5)*7,vy:(Math.random()-.8)*7,life:1,size:Math.random()*3+1}));
  function burst(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    bits.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.life-=.012;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle='#d9bd83';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});
    if(bits.some(p=>p.life>0))requestAnimationFrame(burst);else ctx.globalAlpha=1;
  }
  burst();
}
function updateChoiceUI(){
  for(const category of ['food','shopping']){
    const selected=selections[category];
    document.querySelectorAll(`.choice-card[data-category="${category}"]`).forEach(card=>{
      const isSelected=card.dataset.choice===selected;
      card.classList.toggle('selected',isSelected);
      card.classList.toggle('revealed',isSelected);
      card.disabled=Boolean(selected);
      card.setAttribute('aria-pressed',String(isSelected));
      card.setAttribute('aria-label',isSelected
        ? `${card.dataset.choice}, revealed and locked`
        : selected ? 'A surprise card, already locked in this category' : 'Tap to reveal your surprise card');
    });
    document.getElementById(category==='food'?'foodStatus':'shopStatus').textContent=selected?'1 / 1 · LOCKED':'0 / 1 SELECTED';
  }
  const complete=Boolean(selections.food&&selections.shopping);
  const panel=document.getElementById('finalPanel');
  panel.hidden=!complete;
  if(complete){
    document.getElementById('foodResult').textContent=selections.food;
    document.getElementById('shopResult').textContent=selections.shopping;
    const message=`A BIRTHDAY SURPRISE ♡\n\nI've made my choices!\n\n🍽️ Food date: ${selections.food}\n🛍️ Shopping date: ${selections.shopping}\n\nCan't wait to celebrate with you. Thank you for this little surprise! ♡`;
    document.getElementById('shareWhatsApp').href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
}
document.querySelectorAll('.choice-card').forEach(card=>card.addEventListener('click',()=>{
  const category=card.dataset.category;
  if(selections[category]){notify('Your choice for this category is already locked. ♡');return;}
  selections[category]=card.dataset.choice;
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(selections));}
  catch{notify('Please enable browser storage to save your choice.');}
  updateChoiceUI();celebrate();
  notify(`${card.dataset.choice} — a lovely choice. Locked with love!`);
}));
updateChoiceUI();

// Floating gold dust. A subtle ambient detail that stays behind the content.
const particleCanvas=document.getElementById('particles');
const pctx=particleCanvas.getContext('2d');
let dust=[];
function resizeParticles(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  particleCanvas.width=innerWidth*dpr;particleCanvas.height=innerHeight*dpr;
  pctx.setTransform(dpr,0,0,dpr,0,0);
  dust=Array.from({length:55},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.4+.3,s:Math.random()*.22+.06,a:Math.random()*.45+.12}));
}
function drawDust(){
  pctx.clearRect(0,0,innerWidth,innerHeight);
  for(const p of dust){p.y-=p.s;p.x+=Math.sin(p.y*.008)*.12;if(p.y<-5){p.y=innerHeight+5;p.x=Math.random()*innerWidth;}pctx.globalAlpha=p.a;pctx.fillStyle='#dfc58e';pctx.beginPath();pctx.arc(p.x,p.y,p.r,0,Math.PI*2);pctx.fill();}
  pctx.globalAlpha=1;requestAnimationFrame(drawDust);
}
resizeParticles();window.addEventListener('resize',resizeParticles);drawDust();

// The realistic lily bouquet is supplied as lily-bouquet.jpg.
