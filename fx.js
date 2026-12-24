(function(){
 const t=document.querySelector('.top'),b=document.querySelector('.burger');
 if(t){const sc=()=>t.classList.toggle('scrolled',window.scrollY>8);sc();addEventListener('scroll',sc,{passive:true})}
 if(t&&b)b.addEventListener('click',()=>{const o=t.classList.toggle('open');b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu')});
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const d=document.querySelector('.mega');
  if(d&&d.open){d.open=false;const s=d.querySelector('summary');if(s)s.focus()}
  if(t&&t.classList.contains('open')){t.classList.remove('open');if(b){b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','Open menu');b.focus()}}
 });
 if(!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('rv-in');io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.tile,.band .bin>h2').forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(i%6)*50+'ms';io.observe(e)});
})();
