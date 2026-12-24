(function(){
 const m=document.querySelector('meta[name=ga-id]'),ga=m&&m.content;
 window.dataLayer=window.dataLayer||[];
 function gtag(){dataLayer.push(arguments)}
 gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
 const upd=v=>{const g=v=='granted'?'granted':'denied';gtag('consent','update',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g})};
 if(ga){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ga);document.head.appendChild(s);gtag('js',new Date());gtag('config',ga)}
 let c=null;try{c=localStorage.getItem('consent')}catch(e){}
 if(c)upd(c);
 function banner(){
  if(document.querySelector('.cookie'))return;
  const d=document.createElement('div');d.className='cookie';d.setAttribute('role','region');d.setAttribute('aria-label','Cookie consent');
  d.innerHTML=`<b>Your privacy choices</b><p style='margin:6px 0 0'>We use cookies for analytics and, where ads are shown, for advertising. You can accept all or reject non-essential cookies. See our <a href='/privacy-policy'>Privacy Policy</a>.</p><div class='row'><button class='go' data-v='granted'>Accept all</button><button class='alt' data-v='denied'>Reject non-essential</button></div>`;
  d.querySelectorAll('button').forEach(b=>b.onclick=()=>{const v=b.dataset.v;try{localStorage.setItem('consent',v)}catch(e){}upd(v);d.remove()});
  document.body.appendChild(d);
 }
 if(!c)banner();
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-cookie]'))banner()});
})();
