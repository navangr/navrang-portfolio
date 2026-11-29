(()=>{const progress=document.querySelector('.micro-progress');const update=()=>{if(!progress)return;const d=document.documentElement;const max=d.scrollHeight-d.clientHeight;progress.style.width=(max>0?(d.scrollTop/max)*100:0)+'%'};window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -30px 0px'});revealItems.forEach((el,i)=>{el.style.setProperty('--delay',Math.min(i%4,3)*70+'ms');observer.observe(el)})}else revealItems.forEach(el=>el.classList.add('visible'));
const fine=window.matchMedia('(pointer:fine)').matches&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches;const ring=document.querySelector('.ref-cursor');const dot=document.querySelector('.ref-cursor-dot');let tx=0,ty=0,rx=0,ry=0,raf=0;
if(fine&&ring&&dot){document.body.classList.add('ref-cursor-on');document.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;dot.style.transform='translate3d('+tx+'px,'+ty+'px,0)';document.body.classList.add('ref-cursor-visible');if(!raf)raf=requestAnimationFrame(move)},{passive:true});function move(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';if(Math.abs(tx-rx)+Math.abs(ty-ry)>.2)raf=requestAnimationFrame(move);else raf=0}
document.addEventListener('pointerover',e=>{const el=e.target.closest('a,button,.gallery figure,[data-cursor]');ring.classList.remove('link','lbl','hide');if(el){const label=el.getAttribute('data-cursor');if(label){ring.classList.add('lbl');const span=ring.querySelector('span');if(span)span.textContent=label}else ring.classList.add('link')}else ring.classList.add('hide')});
document.addEventListener('pointerdown',()=>ring.classList.add('down'));document.addEventListener('pointerup',()=>ring.classList.remove('down'));document.addEventListener('pointerleave',()=>document.body.classList.remove('ref-cursor-visible'))}
if(fine){document.querySelectorAll('[data-magnetic]').forEach(el=>{el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect();const x=(e.clientX-b.left-b.width/2)*.12;const y=(e.clientY-b.top-b.height/2)*.12;el.style.translate=x+'px '+y+'px'});el.addEventListener('pointerleave',()=>{el.style.translate='0 0'})})}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}}));
})();
/* Shared primary navigation behaviour. */
(()=>{
 const menu=document.getElementById('menu');
 const nav=document.getElementById('navlinks');
 if(!menu||!nav)return;
 menu.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.textContent='☰';
 }));
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   nav.classList.remove('open');
   menu.setAttribute('aria-expanded','false');
   menu.textContent='☰';
  }
 });
})();
