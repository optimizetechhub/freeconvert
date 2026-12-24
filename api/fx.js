require('./_site4.js');
const h=require('./svc.js'),S=require('./_site4.js'),P=S.PAGES,SV=S.SV,E=process.env;
const CC={image:'#0d9488',pdf:'#e11d48',seo:'#4f46e5',developer:'#0284c7',business:'#d97706'},SVC='#7c3aed',CATS=['image','pdf','seo','developer','business'];
const IC={'image-converter':'🔄','image-compressor':'🗜️','image-resizer':'📐','favicon-generator':'⭐','aspect-ratio-image-generator':'🎨','shorts-video-maker':'🎬','merge-pdf':'🧩','split-pdf':'✂️','images-to-pdf':'📄','pdf-to-images':'🖼️','seo-audit':'🔍','keyword-research':'🔑','da-pa-checker':'📈','robots-sitemap-generator':'🤖','llms-txt-generator':'🧠','schema-generator':'🧬','meta-tag-generator':'🏷️','utm-builder':'🔗','seo-content-brief':'📝','technical-seo-checklist':'✅','duplicate-content-checker':'🧾','json-formatter':'🧱','base64':'🔡','url-encoder':'🌐','hash-generator':'#️⃣','qr-generator':'🔳','color-picker':'🌈','whatsapp-link-generator':'💬','gst-calculator':'🧮','word-counter':'🔤','classified-ad-generator':'📢','business-listing-generator':'🏢','image':'🖼️','pdf':'📑','seo':'📊','developer':'💻','business':'💼'};
const IS={'digital-marketing':'🚀','seo':'🔎','aeo':'💡','geo':'✨','meta-ads':'📣','google-ads':'🎯','web-development':'🖥️','graphic-design':'🖌️','wedding-event-photography':'📸','videography':'🎥'};
const col=(k,s)=>k=='services'?SVC:(P[s]&&P[s].kind=='cat'?CC[s]:(P[s]&&CC[P[s].cat])||CC.image);
const ib=(e,c,x)=>`<span class='ic${x||''}' style='--ic:${c}' aria-hidden='true'>${e}</span>`;
const homeArt=`<svg viewBox='0 0 420 300' role='img' aria-label='Illustration of image, PDF and video tools on a dashboard' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='ha' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#14b8a6'/><stop offset='1' stop-color='#0f766e'/></linearGradient><linearGradient id='hb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fbbf24'/><stop offset='1' stop-color='#f97316'/></linearGradient><linearGradient id='hc' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#818cf8'/><stop offset='1' stop-color='#7c3aed'/></linearGradient></defs><rect x='18' y='34' width='296' height='214' rx='20' fill='var(--card)' stroke='var(--line)' stroke-width='2'/><circle cx='40' cy='56' r='5' fill='#fb7185'/><circle cx='58' cy='56' r='5' fill='#fbbf24'/><circle cx='76' cy='56' r='5' fill='#34d399'/><rect x='36' y='80' width='120' height='72' rx='14' fill='url(#ha)'/><path d='M48 140l26-28 20 20 14-14 24 22z' fill='#fff' opacity='.85'/><circle cx='128' cy='98' r='8' fill='#fff' opacity='.9'/><rect x='170' y='80' width='126' height='72' rx='14' fill='url(#hb)'/><text x='233' y='126' text-anchor='middle' font-size='28' font-weight='800' fill='#fff'>PDF</text><rect x='36' y='166' width='260' height='62' rx='14' fill='var(--soft)'/><rect x='54' y='196' width='18' height='22' rx='4' fill='#0f766e'/><rect x='82' y='186' width='18' height='32' rx='4' fill='#14b8a6'/><rect x='110' y='176' width='18' height='42' rx='4' fill='#f59e0b'/><rect x='138' y='190' width='18' height='28' rx='4' fill='#6366f1'/><path d='M170 206l30-18 28 10 40-26' stroke='#0f766e' stroke-width='4' fill='none' stroke-linecap='round' stroke-linejoin='round'/><rect x='312' y='64' width='96' height='196' rx='22' fill='var(--card)' stroke='var(--line)' stroke-width='2'/><rect x='324' y='92' width='72' height='108' rx='12' fill='url(#hc)'/><path d='M350 128l22 14-22 14z' fill='#fff'/><rect x='330' y='212' width='60' height='8' rx='4' fill='var(--line)'/><circle cx='392' cy='36' r='12' fill='#fbbf24'/><circle cx='22' cy='270' r='9' fill='#fb7185' opacity='.85'/><circle cx='300' cy='270' r='6' fill='#14b8a6'/></svg>`;
const servicesArt=`<svg viewBox='0 0 420 300' role='img' aria-label='Illustration of a growth chart and a camera representing marketing and creative services' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='sa' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#a78bfa'/><stop offset='1' stop-color='#6d28d9'/></linearGradient></defs><rect x='22' y='40' width='270' height='200' rx='20' fill='var(--card)' stroke='var(--line)' stroke-width='2'/><rect x='54' y='170' width='36' height='46' rx='8' fill='#c4b5fd'/><rect x='104' y='140' width='36' height='76' rx='8' fill='#a78bfa'/><rect x='154' y='108' width='36' height='108' rx='8' fill='#8b5cf6'/><rect x='204' y='76' width='36' height='140' rx='8' fill='#7c3aed'/><path d='M50 130l60-34 50 20 76-60' stroke='#f43f5e' stroke-width='5' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='M226 62l22-2-4 22' stroke='#f43f5e' stroke-width='5' fill='none' stroke-linecap='round' stroke-linejoin='round'/><rect x='250' y='150' width='150' height='104' rx='20' fill='url(#sa)'/><rect x='276' y='140' width='48' height='18' rx='6' fill='#6d28d9'/><circle cx='325' cy='202' r='34' fill='#fff' opacity='.95'/><circle cx='325' cy='202' r='22' fill='#4c1d95'/><circle cx='334' cy='194' r='6' fill='#fff' opacity='.8'/><circle cx='380' cy='170' r='6' fill='#fbbf24'/><circle cx='360' cy='60' r='16' fill='#fbbf24'/><circle cx='40' cy='270' r='9' fill='#14b8a6' opacity='.85'/></svg>`;
const contactArt=`<svg viewBox='0 0 380 280' role='img' aria-label='Illustration of an envelope and chat messages for contacting us' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='ca' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fbbf24'/><stop offset='1' stop-color='#f97316'/></linearGradient><linearGradient id='cb' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#2dd4bf'/><stop offset='1' stop-color='#0f766e'/></linearGradient></defs><rect x='40' y='90' width='230' height='150' rx='20' fill='var(--card)' stroke='var(--line)' stroke-width='2'/><path d='M44 106l111 72 111-72' stroke='#f59e0b' stroke-width='5' fill='none' stroke-linecap='round' stroke-linejoin='round'/><rect x='200' y='28' width='150' height='64' rx='20' fill='url(#ca)'/><circle cx='248' cy='60' r='6' fill='#fff'/><circle cx='275' cy='60' r='6' fill='#fff'/><circle cx='302' cy='60' r='6' fill='#fff'/><path d='M222 92l-8 22 28-14z' fill='#f97316'/><rect x='170' y='200' width='170' height='58' rx='20' fill='url(#cb)'/><rect x='194' y='220' width='90' height='8' rx='4' fill='#fff' opacity='.9'/><rect x='194' y='236' width='60' height='8' rx='4' fill='#fff' opacity='.6'/><circle cx='56' cy='54' r='14' fill='#ec4899' opacity='.85'/><circle cx='350' cy='150' r='9' fill='#fbbf24'/></svg>`;
const toolArt=(e,c,l)=>`<svg viewBox='0 0 320 260' role='img' aria-label='Illustration for ${String(l||'tool').replaceAll("'",'')}' xmlns='http://www.w3.org/2000/svg'><defs><linearGradient id='tg' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c}'/><stop offset='1' stop-color='${c}' stop-opacity='.55'/></linearGradient></defs><rect x='30' y='30' width='260' height='190' rx='24' fill='var(--card)' stroke='var(--line)' stroke-width='2'/><rect x='54' y='54' width='96' height='96' rx='22' fill='url(#tg)'/><text x='102' y='118' font-size='52' text-anchor='middle'>${e}</text><rect x='170' y='62' width='96' height='12' rx='6' fill='${c}' opacity='.35'/><rect x='170' y='86' width='70' height='12' rx='6' fill='${c}' opacity='.2'/><rect x='170' y='110' width='84' height='12' rx='6' fill='${c}' opacity='.2'/><rect x='54' y='170' width='212' height='30' rx='15' fill='${c}' opacity='.18'/><rect x='54' y='170' width='140' height='30' rx='15' fill='${c}' opacity='.5'/><circle cx='282' cy='46' r='14' fill='#fbbf24'/><circle cx='36' cy='214' r='10' fill='#fb7185' opacity='.8'/></svg>`;
const R1=/<span style='display:block;font-size:1\.7rem;font-weight:800;color:var\(--text\)'>From \$[\d,]+<\/span><span>[^<]*<\/span>/g;
const R2=/<p class='by'>Starting prices in US dollars\. The final quote depends on scope\.([^<]*)<\/p>/g;
const R3=/\. From \$[\d,]+\.<\/span>/g;
const R4=/<details><summary>Are the prices fixed\?<\/summary><p>[^<]*<\/p><\/details>/;
const BURGER=`<button class='burger' type='button' aria-label='Open menu' aria-expanded='false' aria-controls='mainnav'><span></span><span></span><span></span></button>`;
module.exports=(req,res)=>{
 const end=res.end.bind(res);
 res.end=chunk=>{
  if(typeof chunk!='string'||res.statusCode!=200||!chunk.startsWith('<!DOCTYPE'))return end(chunk);
  const slug=String(req.query.slug||'home'),host=S.hostOf(req),key=slug.startsWith('services/')?slug.slice(9):'';
  let html=chunk;
  html=html.replace(R1,'').replace(R2,(m,a)=>`<p class='by'>Every package is quoted to fit your goals and budget.${a}</p>`).replace(R3,'.</span>').replace(R4,()=>"<details><summary>How much does it cost?</summary><p>Every project is quoted to fit your scope and budget. Send us your requirements and we reply with a clear written quote.</p></details>");
  html=html.replace('Every service page shows clear starting prices and what each package includes.','Every service page shows what each package includes.').replace('<li>Transparent starting prices on every service</li>','<li>A clear written quote for every service</li>');
  const oi=html.indexOf(',"offers":{"@type":"AggregateOffer"');
  if(oi>0){const oj=html.indexOf('}',oi);html=html.slice(0,oi)+html.slice(oj+1)}
  const sname=SV[key]?SV[key].n:'';
  html=html.replace(/<a class='go' href='mailto:[^']*'>Request a quote<\/a>/g,()=>`<a class='go' href='/contact${sname?'?service='+encodeURIComponent(sname):''}#inquiry'>Request a quote</a>`);
  html=html.replace(/(<a class='tile'[^>]*href='\/(tools|services)\/([a-z0-9-]+)'[^>]*>)<b>/g,(m,a,k,s)=>{const e=k=='tools'?IC[s]:IS[s];return e?a+ib(e,col(k,s))+'<b>':m});
  const mg=html.match(/<details class='mega'>[^]*?<\/details>/);
  if(mg){const t=mg[0].replace(/<a (class='mh' )?href='\/tools\/([a-z0-9-]+)'>/g,(m,c,s)=>IC[s]?m+`<i class='mi'>${IC[s]}</i>`:m);html=html.replace(mg[0],()=>t)}
  html=html.replace("<nav aria-label='Main'>",()=>BURGER+"<nav aria-label='Main' id='mainnav'>");
  const mt=html.match(/<main class='wrap' id='main'>([^]*?)<\/main>/);
  if(mt){
   let inner=mt[1];
   const take=re=>{const m=inner.match(re);if(!m)return '';inner=inner.replace(m[0],()=>'');return m[0]};
   const crumbs=take(/<nav class='crumbs'[^>]*>[^]*?<\/nav>/),ticker=take(/<div class='ticker'[^>]*>[^]*?<\/div>/);
   let h1=take(/<h1>[^]*?<\/h1>/);
   if(h1){
    const lead=take(/<p class='lead'>[^]*?<\/p>/),search=(slug=='home'||slug=='tools')?take(/<p><input id='q'[^>]*><\/p>/):'';
    const p=P[slug]||{};
    let theme='page',art='',color=CC.image,ico='';
    if(slug=='home'){theme='home';art=homeArt}
    else if(slug=='tools'){theme='tools';art=toolArt('🧰','#0ea5e9','all tools')}
    else if(CATS.includes(slug)){theme=slug;color=CC[slug];art=toolArt(IC[slug],color,p.h)}
    else if(slug=='services'){theme='services';art=servicesArt}
    else if(SV[key]){theme='services';color=SVC;ico=IS[key];art=toolArt(IS[key],SVC,SV[key].n)}
    else if(slug=='contact'){theme='contact';art=contactArt}
    else if(p.kind=='tool'){theme=p.cat;color=CC[p.cat]||CC.image;ico=IC[slug];art=toolArt(IC[slug],color,p.h)}
    if(ico)h1=h1.replace('<h1>',()=>'<h1>'+ib(ico,color,' ic-h'));
    const hero=`<section class='hero hero-${theme}'><div class='hw${art?'':' solo'}'><div class='ht'>${crumbs}${ticker}${h1}${lead}${search}</div>${art?`<div class='hi'>${art}</div>`:''}</div></section>`;
    let main;
    if(slug=='home'||slug=='tools'||slug=='services'){
     inner=inner.replace(/<div style='margin:18px 0'><svg[^]*?<\/svg><\/div>/,'').replace(/<\/?article>/g,'').replace(/<section>(<h2>[^]*?)<\/section>/g,(m,a)=>a);
     const parts=inner.split('<h2>'),secs=[parts[0],...parts.slice(1).map(x=>'<h2>'+x)].filter(x=>x.trim());
     main=`<main id='main' class='bands'>${secs.map((x,i)=>`<section class='band b${i%5}'><div class='bin'>${x}</div></section>`).join('')}</main>`;
    }else main=`<main class='wrap' id='main' style='--cc:${color}'>${inner}</main>`;
    html=html.replace(mt[0],()=>hero+main);
   }
  }
  if(slug=='contact'){
   const wk=E.WEB3FORMS_KEY||'',mail=E.CONTACT_EMAIL||('contact@'+host.replace(/^www\./,''));
   const opts=['General question',...Object.keys(SV).map(k=>SV[k].n),'Free tools support'];
   const form=`<h2 id='inquiry'>Send us an inquiry</h2><form id='inq' class='inq' data-key='${wk}' data-mail='${mail}'><label>Your name<input type='text' name='name' required autocomplete='name'></label><label>Email address<input type='email' name='email' required autocomplete='email'></label><label>What do you need?<select name='service'>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label><label>Your message<textarea name='message' rows='6' required minlength='10' placeholder='Tell us about your goals and timeline'></textarea></label><input type='checkbox' name='botcheck' tabindex='-1' autocomplete='off' style='display:none'><label class='ck'><input type='checkbox' required> <span>I agree to the <a href='/privacy-policy'>Privacy Policy</a> and to being contacted about my inquiry.</span></label><button class='go' type='submit'>Send inquiry</button><p class='fm msg' aria-live='polite'></p></form>`;
   html=html.replace('<h2>Email</h2>',()=>form+'<h2>Email</h2>').replace('</body>',()=>"<script src='/contact.js' defer></script></body>");
  }
  if(slug=='privacy-policy'&&E.WEB3FORMS_KEY)html=html.replace('<h2>Your rights</h2>',()=>'<h2>Contact form</h2><p>If you send us an inquiry through the contact form, your name, email address and message are passed to our form processing provider, Web3Forms, which delivers them to us by email. We use them only to reply to you.</p><h2>Your rights</h2>');
  html=html.replace('</head>',()=>"<link rel='stylesheet' href='/fx.css'></head>").replace('</body>',()=>"<script src='/fx.js' defer></script></body>");
  end(html);
 };
 return h(req,res);
};
