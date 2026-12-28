const byId=id=>document.getElementById(id);
let chinese=false;
const translations=[...document.querySelectorAll('[data-cn]')].map(el=>[el,el.innerHTML]);
byId('language').onclick=()=>{
  chinese=!chinese;
  document.documentElement.lang=chinese?'zh-CN':'en';
  for(const [el,english] of translations){
    if(chinese) el.textContent=el.dataset.cn;
    else el.innerHTML=english;
  }
  byId('language').textContent=chinese?'EN':'中文';
  byId('language').lang=chinese?'en':'zh-CN';
  byId('copy').ariaLabel=chinese?'复制邮箱':'Copy email';
  updateLabel();
};
byId('copy').onclick=async()=>{
  const link=document.querySelector('.contact a');
  try{
    await navigator.clipboard.writeText(link.textContent);
    byId('status').textContent=chinese?'邮箱已复制':'Email copied';
  }catch{
    const range=document.createRange();
    range.selectNodeContents(link);
    const selection=getSelection();
    selection.removeAllRanges();selection.addRange(range);
    byId('status').textContent=chinese?'邮箱已选中，请复制':'Email selected · Copy to clipboard';
  }
  setTimeout(()=>byId('status').textContent='',2400);
};
const ctx=document.querySelector('canvas').getContext('2d');
const particles=Array.from({length:4800},(_,i)=>{
  const t=Math.random(),cross=i<1750;
  const x=cross?230+345*t:564-244*t-26*Math.sin(Math.PI*t);
  const y=cross?175-24*Math.sin(t*3)+8*t:164+410*t;
  return [x,y,Math.random()*720+40,Math.random()*580+80,Math.random()*6.28,Math.random()*2.7+1.1];
});
let animating=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let phase=0,frame,visible=true;
function paint(){
  const v=Number(byId('noise').value)/100;
  ctx.clearRect(0,0,800,710);
  for(const [x,y,a,b,w,r] of particles){
    const k=Math.min(1,v*(.26+1.35*(r-1.1)/2.7));
    const spread=13+6*Math.cos(phase+w);
    ctx.fillStyle=r>3.2?'#4597ed99':'#163cbba6';
    ctx.beginPath();
    ctx.arc(x+(a-x)*k+spread*Math.sin(w+phase),y+(b-y)*k+spread*Math.cos(w+phase),r,0,2*Math.PI);
    ctx.fill();
  }
}
function loop(){
  cancelAnimationFrame(frame);
  paint();
  if(animating&&visible){phase+=.009;frame=requestAnimationFrame(loop)}
}
function updateLabel(){
  byId('motion').textContent=animating?'Ⅱ':'▶';
  byId('motion').ariaLabel=chinese?(animating?'暂停动画':'播放动画'):(animating?'Pause animation':'Play animation');
}
byId('motion').onclick=()=>{animating=!animating;updateLabel();loop()};
byId('noise').oninput=()=>{byId('level').textContent=byId('noise').value+'%';paint()};
updateLabel();loop();
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;loop()}).observe(ctx.canvas);
