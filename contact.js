(function(){
 const f=document.getElementById('inq');if(!f)return;
 const m=f.querySelector('.fm'),key=f.dataset.key,mail=f.dataset.mail,sel=f.elements['service'];
 const pick=v=>{if(!v||!sel)return;for(const o of sel.options){if(o.text.toLowerCase()===String(v).toLowerCase())o.selected=true}};
 const fromHash=()=>{let h='';try{h=decodeURIComponent(location.hash||'')}catch(e){}if(h.startsWith('#inquiry-')){pick(h.slice(9));const e=document.getElementById('inquiry');if(e)e.scrollIntoView()}};
 fromHash();addEventListener('hashchange',fromHash);
 pick(new URLSearchParams(location.search).get('service'));
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  const d=new FormData(f);
  if(d.get('botcheck'))return;
  const name=String(d.get('name')||'').trim(),email=String(d.get('email')||'').trim(),service=String(d.get('service')||''),msg=String(d.get('message')||'').trim();
  if(!name||!email||msg.length<10){m.textContent='Please enter your name, a valid email and a message of at least 10 characters.';return}
  const btn=f.querySelector('button[type=submit]');btn.disabled=true;m.textContent='Sending…';
  if(!key){
   location.href='mailto:'+mail+'?subject='+encodeURIComponent('Inquiry: '+service)+'&body='+encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+msg);
   m.textContent='Your email app should open with the message ready. If it does not, please email us at '+mail+'.';btn.disabled=false;return;
  }
  try{
   const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({access_key:key,subject:'New inquiry: '+service,from_name:'Website inquiry form',name,email,service,message:msg,botcheck:''})});
   const j=await r.json();
   if(j.success){f.reset();m.textContent='Thank you. Your inquiry has been sent and we will reply by email soon.'}else throw new Error(j.message||'failed');
  }catch(err){m.textContent='Sorry, the message could not be sent. Please email us at '+mail+'.'}
  btn.disabled=false;
 });
})();
