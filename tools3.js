(function(){
const $=(s,r=document)=>r.querySelector(s),root=$('#tool');
if(!root)return;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ui=h=>{root.innerHTML=h+`<p class='msg' aria-live='polite'></p>`};
const msg=t=>{const m=$('.msg',root);if(m)m.textContent=t||''};
const save=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const copy=t=>{if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>msg('Copied to clipboard.'),()=>msg('Copy failed. Select the text and copy it manually.'))};
const btn=(c,t,k)=>`<button class='${k||'alt'} ${c}'>${t}</button>`;
const TA=(c,l,r,ro)=>`<label>${l}<textarea class='${c}' rows='${r||8}' spellcheck='false'${ro?' readonly':''}></textarea></label>`;
const IN=(c,l,ph,v)=>`<label>${l}<input type='text' class='${c}' placeholder='${ph||''}' value='${v||''}'></label>`;
const SEL=(c,l,o,v)=>`<label>${l}<select class='${c}'>${o.map(x=>`<option${x==v?' selected':''}>${x}</option>`).join('')}</select></label>`;
const g=c=>$('.'+c,root).value.trim();
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
function load(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>res({img:i,url:u});i.onerror=()=>rej(new Error('Could not read '+file.name));i.src=u})}
function wire(drop,inp,cb){drop.onclick=()=>inp.click();drop.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();inp.click()}};drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');cb([...e.dataTransfer.files])};inp.onchange=()=>{cb([...inp.files]);inp.value=''}}

function brief(){
 ui(`${IN('kw','Target keyword','e.g. image compressor')}<div class='opts'>${SEL('it','Search intent',['Informational','Commercial','Transactional'])}<label>Country<select class='gl'><option value='us'>United States</option><option value='in'>India</option><option value='gb'>United Kingdom</option><option value='ca'>Canada</option><option value='au'>Australia</option></select></label></div>${IN('au','Audience (optional)','e.g. small business owners')}${TA('il','Your pages to link to (one per line, optional)',3)}<div class='row'>${btn('mk','Build brief','go')}${btn('cp','Copy')}${btn('dl','Download .md')}</div>${TA('out','Content brief',16,1)}`);
 const o=$('.out',root);
 $('.mk',root).onclick=async()=>{
  const k=g('kw').toLowerCase();if(!k){msg('Enter a target keyword.');return}
  msg('Researching autocomplete questions…');
  let G={core:[],questions:[],modifiers:[],alphabet:[]};
  try{const r=await fetch('/api/suggest?'+new URLSearchParams({q:k,gl:$('.gl',root).value})),j=await r.json();if(r.ok&&j.groups)G=j.groups}catch(e){}
  const K=k.replace(/\b\w/g,c=>c.toUpperCase()),y=new Date().getFullYear(),it=$('.it',root).value,au=g('au');
  const T={Informational:[K+': A Complete Guide ('+y+')','What Is '+K+'? Explained Simply','How to Use '+K+': Step-by-Step'],Commercial:['Best '+K+' in '+y+': Compared','Top '+K+' Options and How to Choose','Is '+K+' Worth It? An Honest Review'],Transactional:['Buy '+K+' Online: Options and Prices','Get '+K+' Today: What to Know First','Where to Find '+K+' at a Fair Price']}[it];
  
  const cap=q=>q.charAt(0).toUpperCase()+q.slice(1);
  const Q=(G.questions||[]).slice(0,8),R=[...(G.core||[]),...(G.modifiers||[])].slice(0,12),links=g('il').split('\n').map(x=>x.trim()).filter(Boolean);
  const L=['# Content brief: '+k,'','**Search intent:** '+it,au?'**Audience:** '+au:'','**Suggested length:** Enough to satisfy the search intent; there is no fixed word-count target','**URL slug:** /'+slug(k),'','## Title options (clear and concise; Google may rewrite title links)',...T.map(t=>'- '+t),'','## Meta description (write an accurate, concise summary)','- Learn '+k+' with clear steps, examples and answers to common questions. Updated '+y+'.','','## Suggested outline','- H1: '+T[0],'- Intro: answer the main question directly, then explain what the page covers',...(Q.length?Q.map(q=>'- H2: '+cap(q)+'?'):['- H2: What is '+k+'?','- H2: How does '+k+' work?','- H2: Common mistakes to avoid']),'- H2: Tips and best practices','- H2: Frequently asked questions','- Conclusion with one clear next step','','## Related topics to cover naturally',...(R.length?R.map(x=>'- '+x):['- (no autocomplete data returned, add related terms manually)']),'','## FAQ block (answer each question clearly and completely; no fixed length)',...(Q.length?Q.slice(0,5).map(q=>'- '+cap(q)+'?'):['- Add 3 to 5 real questions from your customers']),'','## Internal links',...(links.length?links.map(x=>'- '+x):['- Add 3 to 5 relevant internal links']),'','## On-page checklist','- Use the main topic naturally in the title, main heading and relevant body text','- One H1, logical H2 and H3 headings','- Descriptive alt text on every meaningful image','- Author name, publish and update dates, and cited sources','- Use structured data only when it accurately describes visible page content','- Give direct answers where they help readers; no fixed answer length is required'];
  o.value=L.join('\n');msg('Brief ready. It is built from rules and Google autocomplete, so add your own expertise and examples.');
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
 $('.dl',root).onclick=()=>o.value&&save(new Blob([o.value],{type:'text/markdown'}),'content-brief.md');
}

function checklist(){
 const D=[
 ['Crawling and indexing',['robots.txt allows your important pages and links to the XML sitemap','XML sitemap is submitted in Google Search Console and lists only indexable URLs','No important page carries a noindex tag by mistake','Canonical signals consistently identify the preferred URL for each page','Redirects are 301s with no chains or loops','No broken internal links (4xx or 5xx)','www, non-www, http, https and trailing-slash versions all redirect to one preferred URL']],
 ['Site structure',['URLs are short, readable and lowercase','Important pages are easy to reach from the homepage; use three clicks as a navigation goal','Breadcrumbs are visible and marked up with BreadcrumbList','Internal links use descriptive anchor text','No orphan pages (pages with no internal links)']],
 ['On-page basics',['Every important page has a unique, descriptive title that accurately reflects its content','Important pages have useful descriptions; Google may generate snippets from page content','Each page has a clear main heading and logical section headings','Meaningful images have descriptive alt text','Open Graph and Twitter tags are set for sharing']],
 ['Performance',['Core Web Vitals (LCP, INP, CLS) pass in PageSpeed Insights','Images are compressed, sized correctly and use modern formats','Images below the first screen are lazy-loaded','Render-blocking CSS and JavaScript are minimised','Caching and a CDN are enabled for static files']],
 ['Mobile and security',['The page works on phones and tablets with readable text and usable controls','The whole site is served over HTTPS with no mixed content','Tap targets are large enough and text is readable without zooming','Security headers such as HSTS are reviewed as a site-hardening measure']],
 ['Structured data',['Organization (or Person) schema is on the homepage','Article, Product or LocalBusiness schema is used where it fits','Structured data matches visible content and is used only where it is appropriate','Eligible structured data is checked with the Google Rich Results Test where applicable']],
 ['AI search readiness',['Question headings and direct answers are used where they help readers; no fixed answer length is required','Main content is in the server-rendered HTML, not only added by JavaScript','robots.txt allows AI crawlers if you want assistants to cite you','Authors, publish dates and sources are visible on content pages','Brand profiles are linked with sameAs in your structured data']]
 ];
 let st={};try{st=JSON.parse(localStorage.getItem('tsc')||'{}')}catch(e){}
 const total=D.reduce((a,s)=>a+s[1].length,0);
 ui(`<div class='scores'><div class='score'><b class='pc'>0%</b><span>Complete</span></div><div class='score'><b class='ct'>0</b><span>Items done of ${total}</span></div></div><div class='row'>${btn('cp','Copy remaining tasks','go')}${btn('rs','Reset')}</div><div class='lst'></div>`);
 const lst=$('.lst',root);
 lst.innerHTML=D.map((s,i)=>`<h3>${esc(s[0])}</h3>`+s[1].map((t,j)=>`<label style='flex-direction:row;gap:10px;align-items:flex-start;color:var(--text);font-size:.95rem;padding:4px 0'><input type='checkbox' data-k='${i}-${j}'${st[i+'-'+j]?' checked':''} style='width:auto;margin-top:4px'><span>${esc(t)}</span></label>`).join('')).join('');
 const up=()=>{const n=Object.values(st).filter(Boolean).length;$('.pc',root).textContent=Math.round(100*n/total)+'%';$('.ct',root).textContent=n};
 lst.querySelectorAll('input').forEach(i=>i.onchange=()=>{st[i.dataset.k]=i.checked;try{localStorage.setItem('tsc',JSON.stringify(st))}catch(e){}up()});
 up();
 $('.cp',root).onclick=()=>copy(D.map((s,i)=>s[0]+'\n'+s[1].map((t,j)=>st[i+'-'+j]?'':'[ ] '+t).filter(Boolean).join('\n')).filter(x=>x.includes('[ ]')).join('\n\n'));
 $('.rs',root).onclick=()=>{st={};try{localStorage.removeItem('tsc')}catch(e){}lst.querySelectorAll('input').forEach(i=>i.checked=false);up()};
}

const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(Boolean);
const shing=w=>{const s=new Set();for(let i=0;i+5<=w.length;i++)s.add(w.slice(i,i+5).join(' '));return s};
const sents=t=>t.split(/[.!?\u0964\n]+/).map(x=>x.trim()).filter(x=>norm(x).length>=6);
function dup(){
 ui(`<div class='opts'><label>Compare<select class='md'><option value='t'>Two pieces of text</option><option value='u'>Two web pages (URLs)</option></select></label></div><div class='bt'>${TA('a','Text A',7)}${TA('b','Text B',7)}</div><div class='bu' hidden>${IN('ua','Page URL A','https://example.com/page-1')}${IN('ub','Page URL B','https://example.com/page-2')}</div><div class='row'>${btn('mk','Check similarity','go')}</div><div class='res'></div>`);
 const md=$('.md',root);
 md.onchange=()=>{$('.bt',root).hidden=md.value!='t';$('.bu',root).hidden=md.value!='u'};
 const show=(A,B,la,lb)=>{
  const wa=norm(A),wb=norm(B);
  if(wa.length<10||wb.length<10){msg('Each text needs at least 10 words.');return}
  const sa=shing(wa),sb=shing(wb);let c=0;sa.forEach(x=>{if(sb.has(x))c++});
  const ab=sa.size?Math.round(100*c/sa.size):0,ba=sb.size?Math.round(100*c/sb.size):0,un=sa.size+sb.size-c,jc=un?Math.round(100*c/un):0;
  const nb=new Set(sents(B).map(x=>norm(x).join(' '))),shared=sents(A).filter(x=>nb.has(norm(x).join(' '))).slice(0,10);
  const lv=Math.max(ab,ba),cl=n=>n>=60?'bad':n>=25?'mid':'good';
  const vd=lv>=60?'High overlap: likely duplicate content':lv>=25?'Moderate overlap: review the shared passages':'Low overlap: mostly unique';
  $('.res',root).innerHTML=`<div class='scores'><div class='score'><b class='${cl(ab)}'>${ab}%</b><span>of ${esc(la)} found in ${esc(lb)}</span></div><div class='score'><b class='${cl(ba)}'>${ba}%</b><span>of ${esc(lb)} found in ${esc(la)}</span></div><div class='score'><b>${jc}%</b><span>Overall similarity</span></div></div><p><b>${vd}</b></p>`+(shared.length?`<h3>Shared sentences</h3><ul>${shared.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:`<p class='msg'>No identical sentences found.</p>`);
  msg('');
 };
 $('.mk',root).onclick=async()=>{
  try{
   if(md.value=='t'){show($('.a',root).value,$('.b',root).value,'Text A','Text B')}
   else{
    const ua=g('ua'),ub=g('ub');if(!ua||!ub){msg('Enter both URLs.');return}
    msg('Fetching both pages…');
    const r=await fetch('/api/compare?'+new URLSearchParams({a:ua,b:ub})),j=await r.json();
    if(!r.ok||j.error)throw new Error(j.error||'Could not fetch the pages.');
    show(j.a.text,j.b.text,j.a.title||'Page A',j.b.title||'Page B');
   }
  }catch(e){msg(e.message)}
 };
}

function classified(){
 ui(`<div class='opts'>${SEL('cat','Category',['Vehicles','Property for sale or rent','Electronics','Furniture and home','Jobs and services','Fashion','Other'])}${SEL('cond','Condition',['New','Like new','Good','Fair','Not applicable'],'Good')}</div>${IN('ti','What are you selling or offering?','e.g. Honda City 2018 ZX')}<div class='opts'>${IN('pr','Price','e.g. 4,50,000')}<label style='flex-direction:row;align-items:center;gap:8px'><input type='checkbox' class='ng' style='width:auto'> Price is negotiable</label></div>${IN('lo','Location','e.g. Bhubaneswar, Odisha')}${TA('ft','Key features (one per line)',4)}${IN('ct','How should buyers contact you?','e.g. Call or WhatsApp')}<div class='row'>${btn('mk','Create ad','go')}${btn('cp','Copy all')}</div>${TA('out','Your ad copy',16,1)}`);
 const o=$('.out',root);
 $('.mk',root).onclick=()=>{
  const ti=g('ti');if(!ti){msg('Enter what you are selling or offering.');return}
  const cat=$('.cat',root).value,cond=$('.cond',root).value,pr=g('pr'),lo=g('lo'),ct=g('ct'),ng=$('.ng',root).checked,ft=g('ft').split('\n').map(x=>x.trim()).filter(Boolean);
  const na=cond=='Not applicable',cd=na?'':cond+' ',pz=pr?pr+(ng?' (negotiable)':' (fixed)'):'Contact for price',at=lo?' in '+lo:'';
  const kw=[...new Set([...ti.toLowerCase().split(' '),cat.toLowerCase(),...(lo?lo.toLowerCase().split(/[ ,]+/):[])].filter(x=>x.length>2))].slice(0,12);
  const L=['HEADLINE OPTIONS','1. '+ti+at,'2. '+cd+ti+(pr?' | '+pr:''),'3. '+ti+' available now'+at,'','SHORT VERSION (WhatsApp or SMS)',ti+(na?'':', '+cond.toLowerCase())+'. Price: '+pz+'.'+(lo?' Location: '+lo+'.':'')+(ct?' '+ct+'.':''),'','STANDARD AD',ti,'Category: '+cat,na?'':'Condition: '+cond,'Price: '+pz,lo?'Location: '+lo:'',ft.length?'Highlights:':'',...ft.map(x=>'- '+x),ct?'Contact: '+ct:'','Please message first before visiting.','','DETAILED AD',ti+' is available'+at+'. '+(na?'':'It is in '+cond.toLowerCase()+' condition. ')+(ft.length?'Key details: '+ft.join('; ')+'. ':'')+'The price is '+pz+'. '+(ct?ct+'. ':'')+'Genuine buyers are welcome, and I am happy to answer questions before you visit.','','KEYWORDS TO WORK INTO YOUR LISTING',kw.join(', '),'','POSTING TIPS','- Add at least five clear photos taken in daylight','- Mention exact model, size or age, and any defects','- Keep the price realistic and update the ad if it changes','- Meet in a public place and never share OTPs or pay in advance to strangers'];
  o.value=L.join('\n');msg('Ad copy ready. Check every detail before you post.');
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
}

function listing(){
 const DIR=[['Google Business Profile','https://business.google.com/'],['Bing Places','https://www.bingplaces.com/'],['Apple Business Connect','https://businessconnect.apple.com/'],['Facebook Page','https://www.facebook.com/pages/create'],['LinkedIn Company Page','https://www.linkedin.com/company/setup/new/'],['Justdial','https://www.justdial.com/'],['Sulekha','https://www.sulekha.com/'],['IndiaMART','https://www.indiamart.com/'],['Yelp for Business','https://business.yelp.com/'],['Foursquare','https://foursquare.com/']];
 ui(`${IN('nm','Business name')}${IN('cg','Main category','e.g. Digital marketing agency')}<div class='opts'>${IN('ph','Phone','+91 98765 43210')}${IN('em','Email')}</div>${IN('ws','Website','https://example.com')}${IN('a1','Street address')}<div class='opts'>${IN('ci','City')}${IN('rg','State or region')}${IN('pc','Postal code')}${IN('co','Country code','IN')}</div>${TA('hr','Opening hours (one per line, e.g. Mon-Fri 9:00-18:00)',3)}${TA('sv','Services (one per line)',4)}${IN('yr','Year established (optional)')}<div class='row'>${btn('mk','Generate listing','go')}${btn('cp','Copy')}</div>${TA('out','Your listing kit',18,1)}<div class='dir'></div>`);
 const o=$('.out',root);
 $('.mk',root).onclick=()=>{
  const nm=g('nm');if(!nm||!g('cg')){msg('Enter the business name and category.');return}
  const addr=[g('a1'),g('ci'),g('rg'),g('pc'),g('co')].filter(Boolean).join(', ');
  const sv=g('sv').split('\n').map(x=>x.trim()).filter(Boolean),hr=g('hr').split('\n').map(x=>x.trim()).filter(Boolean),wh=g('ci')?' in '+g('ci'):'';
  const sh=(nm+' is a '+g('cg').toLowerCase()+wh+(sv.length?' offering '+sv.slice(0,3).join(', ').toLowerCase():'')+'.').slice(0,150);
  const lg=nm+' is a '+g('cg').toLowerCase()+wh+(g('yr')?', serving customers since '+g('yr'):'')+'. '+(sv.length?'Our services include '+sv.join(', ').toLowerCase()+'. ':'')+'Contact us by phone'+(g('em')?' or email':'')+' to discuss your needs'+(g('ws')?', or visit our website for more details':'')+'.';
  const ld={'@context':'https://schema.org','@type':'LocalBusiness',name:nm,description:sh,url:g('ws'),telephone:g('ph'),email:g('em'),address:{'@type':'PostalAddress',streetAddress:g('a1'),addressLocality:g('ci'),addressRegion:g('rg'),postalCode:g('pc'),addressCountry:g('co')}};
  o.value=['NAP BLOCK (use exactly this everywhere)',nm,addr,g('ph'),g('em'),g('ws'),'','SHORT DESCRIPTION ('+sh.length+' characters)',sh,'','LONG DESCRIPTION',lg,'','SERVICES',...sv.map(x=>'- '+x),'','OPENING HOURS',...hr.map(x=>'- '+x),'','LOCALBUSINESS JSON-LD','<script type="application/ld+json">',JSON.stringify(ld,(k,v)=>v===''?undefined:v,2),'</scr'+'ipt>'].join('\n');
  $('.dir',root).innerHTML='<h3>Directories to submit to</h3><ul>'+DIR.map(d=>`<li><a href='${d[1]}' target='_blank' rel='noopener'>${esc(d[0])}</a></li>`).join('')+'</ul>';
  msg('Listing kit ready. Use the same details on every directory.');
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
}

function aspect(){
 const R=[['1:1 Square (1080 x 1080)',1080,1080],['4:5 Portrait (1080 x 1350)',1080,1350],['9:16 Story or Reel (1080 x 1920)',1080,1920],['16:9 Landscape (1920 x 1080)',1920,1080],['3:2 Photo (1800 x 1200)',1800,1200],['2:3 Pin (1000 x 1500)',1000,1500],['21:9 Banner (2100 x 900)',2100,900],['1.91:1 Link preview (1200 x 628)',1200,628]];
 ui(`<div class='opts'><label>Aspect ratio<select class='rt'>${R.map((r,i)=>`<option value='${i}'>${r[0]}</option>`).join('')}</select></label>${SEL('st','Style',['Gradient','Blobs','Dots','Stripes','Solid'])}<label>Colour 1<input type='color' class='c1' value='#0f766e' style='height:42px;padding:2px'></label><label>Colour 2<input type='color' class='c2' value='#f59e0b' style='height:42px;padding:2px'></label><label>Seed<input type='number' class='sd' value='7' min='1'></label></div>${IN('ti','Title','Your headline')}${IN('su','Subtitle (optional)')}<div class='row'>${btn('rn','Randomise')}${btn('png','Download PNG','go')}${btn('jpg','Download JPG')}</div><div style='margin-top:14px'><canvas class='cv' role='img' aria-label='Generated image preview' style='max-width:100%;max-height:520px;width:auto;height:auto;border-radius:10px;border:1px solid var(--line)'></canvas></div>`);
 const c=$('.cv',root),x=c.getContext('2d');
 const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const lum=h=>{const n=parseInt(h.slice(1),16);return(0.299*((n>>16)&255)+0.587*((n>>8)&255)+0.114*(n&255))/255};
 const draw=()=>{
  const [,w,h]=R[+$('.rt',root).value],r=rng(+$('.sd',root).value||1),a=$('.c1',root).value,b=$('.c2',root).value,s=$('.st',root).value;
  c.width=w;c.height=h;
  if(s=='Gradient'){const an=r()*Math.PI*2,gr=x.createLinearGradient(w/2-Math.cos(an)*w/2,h/2-Math.sin(an)*h/2,w/2+Math.cos(an)*w/2,h/2+Math.sin(an)*h/2);gr.addColorStop(0,a);gr.addColorStop(1,b);x.fillStyle=gr;x.fillRect(0,0,w,h)}
  else{x.fillStyle=a;x.fillRect(0,0,w,h)}
  if(s=='Blobs'){for(let i=0;i<7;i++){const cx=r()*w,cy=r()*h,rad=(0.25+r()*0.4)*Math.max(w,h),gr=x.createRadialGradient(cx,cy,0,cx,cy,rad);gr.addColorStop(0,b+'cc');gr.addColorStop(1,b+'00');x.fillStyle=gr;x.fillRect(0,0,w,h)}}
  if(s=='Dots'){x.fillStyle=b+'66';const st=Math.max(w,h)/22;for(let yy=st/2;yy<h;yy+=st)for(let xx=st/2;xx<w;xx+=st){x.beginPath();x.arc(xx,yy,st*(0.12+r()*0.1),0,7);x.fill()}}
  if(s=='Stripes'){x.fillStyle=b+'55';const st=Math.max(w,h)/16;x.save();x.translate(w/2,h/2);x.rotate(-0.5);for(let i=-30;i<30;i+=2)x.fillRect(i*st-st/2,-Math.max(w,h),st,Math.max(w,h)*2);x.restore()}
  const t=$('.ti',root).value.trim(),sub=$('.su',root).value.trim();
  if(t){
   const dark=(lum(a)+(s=='Gradient'?lum(b):lum(a)))/2<0.55,fs=Math.round(Math.min(w,h)*0.085);
   x.font='800 '+fs+'px system-ui,-apple-system,Segoe UI,sans-serif';x.textAlign='center';x.textBaseline='middle';
   let ln='';const ls=[],mx=w*0.8;
   t.split(' ').forEach(wd=>{const tt=ln?ln+' '+wd:wd;if(x.measureText(tt).width>mx&&ln){ls.push(ln);ln=wd}else ln=tt});ls.push(ln);
   const lh=fs*1.2,y0=h/2-(ls.length-1)*lh/2-(sub?fs*0.4:0);
   x.fillStyle=dark?'#ffffff':'#111111';ls.forEach((l,i)=>x.fillText(l,w/2,y0+i*lh));
   if(sub){x.font='500 '+Math.round(fs*0.45)+'px system-ui,sans-serif';x.globalAlpha=.85;x.fillText(sub,w/2,y0+ls.length*lh+fs*0.15);x.globalAlpha=1}
  }
 };
 root.querySelectorAll('input,select').forEach(e=>e.oninput=draw);
 root.querySelectorAll('select').forEach(e=>e.onchange=draw);
 $('.rn',root).onclick=()=>{$('.sd',root).value=Math.floor(Math.random()*9999)+1;draw()};
 $('.png',root).onclick=()=>c.toBlob(b=>b&&save(b,'image-'+c.width+'x'+c.height+'.png'));
 $('.jpg',root).onclick=()=>c.toBlob(b=>b&&save(b,'image-'+c.width+'x'+c.height+'.jpg'),'image/jpeg',.92);
 draw();
}

function shorts(){
 ui(`<div class='drop' role='button' tabindex='0'><b>Drop images here or click to choose</b><br>Two or more pictures, in the order you want them</div><input type='file' accept='image/*' multiple hidden aria-label='Choose images'><div class='opts'>${SEL('fm','Format',['9:16 Shorts (720 x 1280)','1:1 Square (720 x 720)','16:9 Landscape (1280 x 720)'])}<label>Seconds per slide<input type='number' class='dur' min='1' max='10' value='3'></label>${SEL('tr','Transition',['Fade','Slide','Zoom'])}</div><label>Music (optional, only files you have rights to use)<input type='file' class='mus' accept='audio/*'></label><div class='list sl'></div><div class='row'><button class='go mkv' disabled>Create video</button></div><div class='outv'></div>`);
 let files=[];const go=$('.mkv',root),list=$('.sl',root);
 const show=()=>{
  list.innerHTML=files.map((f,i)=>`<div class='item'><img src='${URL.createObjectURL(f)}' alt='Slide ${i+1}: ${esc(f.name)}'><input type='text' class='cap' placeholder='Caption for slide ${i+1} (optional)' style='flex:1;min-width:140px'><button data-i='${i}'>Remove</button></div>`).join('');
  list.querySelectorAll('button').forEach(b=>b.onclick=()=>{files.splice(+b.dataset.i,1);show()});
  go.disabled=files.length<2;
 };
 wire($('.drop',root),$('input',root),fl=>{files.push(...fl.filter(f=>f.type.startsWith('image/')));show()});
 go.onclick=async()=>{
  const caps=[...root.querySelectorAll('.cap')].map(i=>i.value.trim());
  const [W,H]=[[720,1280],[720,720],[1280,720]][$('.fm',root).selectedIndex];
  const D=Math.max(1,Math.min(10,+$('.dur',root).value||3))*1000,n=files.length,total=n*D,T=500,mode=$('.tr',root).value;
  go.disabled=true;msg('Preparing images…');$('.outv',root).innerHTML='';
  try{
   const ims=await Promise.all(files.map(f=>load(f).then(o=>o.img)));
   const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
   const cover=(im,ox,zoom)=>{const s=Math.max(W/im.width,H/im.height)*zoom,dw=im.width*s,dh=im.height*s;x.drawImage(im,ox+(W-dw)/2,(H-dh)/2,dw,dh)};
   const cap=t=>{
    if(!t)return;
    const fs=Math.round(Math.min(W,H)*0.058);x.font='700 '+fs+'px system-ui,-apple-system,Segoe UI,sans-serif';x.textAlign='center';x.textBaseline='middle';
    const mx=W*0.84;let ln='';const ls=[];
    t.split(' ').forEach(wd=>{const tt=ln?ln+' '+wd:wd;if(x.measureText(tt).width>mx&&ln){ls.push(ln);ln=wd}else ln=tt});ls.push(ln);
    const lh=fs*1.3,bh=ls.length*lh+fs*0.8,by=H*0.78-bh/2;
    x.fillStyle='rgba(0,0,0,.55)';x.fillRect(W*0.04,by,W*0.92,bh);x.fillStyle='#fff';
    ls.forEach((l,k)=>x.fillText(l,W/2,by+fs*0.4+lh*(k+0.5)));
   };
   const frame=ms=>{
    const i=Math.min(n-1,Math.floor(ms/D)),t=ms-i*D,k=Math.min(1,t/T),z=mode=='Zoom'?1+0.08*(t/D):1;
    x.fillStyle='#000';x.fillRect(0,0,W,H);
    if(i>0&&t<T)cover(ims[i-1],0,mode=='Zoom'?1.08:1);
    if(i==0)cover(ims[0],0,z);
    else if(mode=='Slide')cover(ims[i],(1-k)*W,1);
    else{x.globalAlpha=k;cover(ims[i],0,z);x.globalAlpha=1}
    cap(caps[i]);
   };
   frame(0);
   const stream=c.captureStream(30);
   let ac=null,au=null;
   const mf=$('.mus',root).files[0];
   if(mf){try{au=new Audio(URL.createObjectURL(mf));ac=new (window.AudioContext||window.webkitAudioContext)();const src=ac.createMediaElementSource(au),dest=ac.createMediaStreamDestination();src.connect(dest);stream.addTrack(dest.stream.getAudioTracks()[0])}catch(e){au=null}}
   const mime=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
   if(!mime){msg('Your browser cannot record video. Try a recent Chrome, Edge, Firefox or Safari.');go.disabled=false;return}
   const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:4000000}),ch=[];
   rec.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
   rec.onstop=()=>{
    if(au)au.pause();if(ac)ac.close();
    const blob=new Blob(ch,{type:mime.split(';')[0]}),ext=mime.startsWith('video/mp4')?'mp4':'webm',u=URL.createObjectURL(blob);
    $('.outv',root).innerHTML=`<video controls playsinline src='${u}' style='max-width:100%;max-height:560px;border-radius:10px;margin-top:14px'></video><div class='row'>${btn('dlv','Download .'+ext,'go')}</div>`;
    $('.dlv',root).onclick=()=>save(blob,'short-video.'+ext);
    msg('Done. Your video is ready.');go.disabled=files.length<2;
   };
   rec.start();
   if(au){au.currentTime=0;au.play().catch(()=>{})}
   const t0=performance.now();
   const tick=()=>{const ms=performance.now()-t0;if(ms>=total){frame(total-1);rec.stop();return}frame(ms);msg('Recording… '+Math.round(100*ms/total)+'%. Keep this tab open.');requestAnimationFrame(tick)};
   requestAnimationFrame(tick);
  }catch(e){msg(e.message);go.disabled=files.length<2}
 };
}

const T={brief,checklist,dup,classified,listing,aspect,shorts};
(T[root.dataset.tool]||function(){})();
})();
