(function(){
const $=(s,r=document)=>r.querySelector(s),root=$('#tool');
if(!root)return;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ui=h=>{root.innerHTML=h+`<p class='msg' aria-live='polite'></p>`};
const msg=t=>{const m=$('.msg',root);if(m)m.textContent=t||''};
const save=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
const copy=t=>{if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>msg('Copied to clipboard.'),()=>msg('Copy failed. Select the text and copy it manually.'))};
const CD='https://cdnjs.cloudflare.com/ajax/libs/';
const lib=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Could not load a required component. Check your connection and try again.'));document.head.appendChild(s)});
const btn=(c,t,k)=>`<button class='${k||'alt'} ${c}'>${t}</button>`;
const TA=(c,l,r,ro)=>`<label>${l}<textarea class='${c}' rows='${r||8}' spellcheck='false'${ro?' readonly':''}></textarea></label>`;
const IN=(c,l,ph,v)=>`<label>${l}<input type='text' class='${c}' placeholder='${ph||''}' value='${v||''}'></label>`;
const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'};
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.round(n/1024)+' KB';
const base=n=>{const i=n.lastIndexOf('.');return i>0?n.slice(0,i):n};
const imgs=fl=>[...fl].filter(f=>f.type.startsWith('image/'));
const DZ=t=>`<div class='drop' role='button' tabindex='0'><b>${t}</b></div>`;
function load(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>res({img:i,url:u});i.onerror=()=>rej(new Error('Could not read '+file.name));i.src=u})}
const toBlob=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));
function wire(drop,inp,cb){drop.onclick=()=>inp.click();drop.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();inp.click()}};drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');cb([...e.dataTransfer.files])};inp.onchange=()=>{cb([...inp.files]);inp.value=''}}
async function zipOf(items,name){try{await lib(CD+'jszip/3.10.1/jszip.min.js');const z=new JSZip();items.forEach(o=>z.file(o.name,o.blob));save(await z.generateAsync({type:'blob'}),name)}catch(e){msg(e.message)}}

function resize(){
 ui(`${DZ('Drop images here or click to choose')}<input type='file' accept='image/*' multiple hidden aria-label='Choose images'><div class='opts'><label>Width (px)<input type='number' class='w' min='1' placeholder='Auto'></label><label>Height (px)<input type='number' class='h' min='1' placeholder='Auto'></label><label style='flex-direction:row;align-items:center;gap:8px'><input type='checkbox' class='kr' checked style='width:auto'> Keep aspect ratio</label><label>Quality <span class='qv'>85</span>%<input type='range' class='q' min='10' max='100' value='85'></label></div><div class='row'><button class='go' disabled>Resize images</button><button class='alt zip' hidden>Download all (ZIP)</button></div><div class='list'></div>`);
 const W=$('.w',root),H=$('.h',root),kr=$('.kr',root),q=$('.q',root),go=$('.go',root),zb=$('.zip',root),list=$('.list',root);
 let files=[],out=[];
 q.oninput=()=>$('.qv',root).textContent=q.value;
 const show=()=>{list.innerHTML=files.map((f,i)=>`<div class='item'><img src='${URL.createObjectURL(f)}' alt='Preview of ${esc(f.name)}'><div class='n'>${esc(f.name)}</div><div class='s'>${kb(f.size)}</div><button data-i='${i}'>Remove</button></div>`).join('');list.querySelectorAll('button').forEach(b=>b.onclick=()=>{files.splice(+b.dataset.i,1);show()});go.disabled=!files.length;zb.hidden=true};
 wire($('.drop',root),$('input',root),fl=>{files.push(...imgs(fl));show()});
 go.onclick=async()=>{
  msg('Resizing…');out=[];go.disabled=true;
  try{
   for(const f of files){
    const {img,url}=await load(f),iw=img.naturalWidth,ih=img.naturalHeight;let w=+W.value,h=+H.value;
    if(!w&&!h){w=iw;h=ih}else if(kr.checked){const s=Math.min(w?w/iw:Infinity,h?h/ih:Infinity);w=Math.round(iw*s);h=Math.round(ih*s)}else{w=w||iw;h=h||ih}
    w=Math.max(1,w);h=Math.max(1,h);
    const type=ext[f.type]?f.type:'image/png',c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
    if(type=='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}
    x.drawImage(img,0,0,w,h);URL.revokeObjectURL(url);
    const blob=await toBlob(c,type,q.value/100);
    out.push({name:base(f.name)+'-'+w+'x'+h+'.'+ext[type],blob});
   }
   list.innerHTML='';
   out.forEach(o=>{const d=document.createElement('div');d.className='item';d.innerHTML=`<img src='${URL.createObjectURL(o.blob)}' alt='Result: ${esc(o.name)}'><div class='n'>${esc(o.name)}</div><div class='s'>${kb(o.blob.size)}</div><button>Download</button>`;d.querySelector('button').onclick=()=>save(o.blob,o.name);list.appendChild(d)});
   zb.hidden=out.length<2;msg('Done. '+out.length+' image(s) resized.');
  }catch(e){msg(e.message)}
  go.disabled=!files.length;
 };
 zb.onclick=()=>zipOf(out,'resized-images.zip');
}

function ico(pngs){
 const n=pngs.length,head=6+16*n;let off=head;const dv=new DataView(new ArrayBuffer(head));
 dv.setUint16(0,0,true);dv.setUint16(2,1,true);dv.setUint16(4,n,true);
 pngs.forEach((p,i)=>{const b=6+16*i;dv.setUint8(b,p.size);dv.setUint8(b+1,p.size);dv.setUint8(b+2,0);dv.setUint8(b+3,0);dv.setUint16(b+4,1,true);dv.setUint16(b+6,32,true);dv.setUint32(b+8,p.buf.length,true);dv.setUint32(b+12,off,true);off+=p.buf.length});
 return new Blob([dv.buffer,...pngs.map(p=>p.buf)],{type:'image/x-icon'});
}
function favicon(){
 ui(`${DZ('Drop a square logo or image here or click to choose')}<input type='file' accept='image/*' hidden aria-label='Choose an image'><div class='row'><button class='go' disabled>Generate favicons</button><button class='alt zip' hidden>Download ZIP</button></div><div class='list'></div>${TA('sn','Paste this into the head of your pages',5,1)}`);
 let f=null,files=[];const go=$('.go',root),zb=$('.zip',root),list=$('.list',root);
 const SZ=[['favicon-16x16.png',16],['favicon-32x32.png',32],['favicon-48x48.png',48],['apple-touch-icon.png',180],['android-chrome-192x192.png',192],['android-chrome-512x512.png',512]];
 wire($('.drop',root),$('input',root),fl=>{f=imgs(fl)[0]||null;go.disabled=!f;if(f)msg('Ready: '+f.name)});
 go.onclick=async()=>{
  msg('Generating…');go.disabled=true;files=[];list.innerHTML='';
  try{
   const {img,url}=await load(f),s=Math.min(img.naturalWidth,img.naturalHeight),sx=(img.naturalWidth-s)/2,sy=(img.naturalHeight-s)/2,pngs=[];
   for(const [name,n] of SZ){
    const c=document.createElement('canvas');c.width=n;c.height=n;c.getContext('2d').drawImage(img,sx,sy,s,s,0,0,n,n);
    const b=await toBlob(c,'image/png');files.push({name,blob:b});
    if(n<=48)pngs.push({size:n,buf:new Uint8Array(await b.arrayBuffer())});
    const d=document.createElement('div');d.className='item';d.innerHTML=`<img src='${URL.createObjectURL(b)}' alt='${esc(name)} preview'><div class='n'>${esc(name)}</div><div class='s'>${n} x ${n}</div><button>Download</button>`;d.querySelector('button').onclick=()=>save(b,name);list.appendChild(d);
   }
   URL.revokeObjectURL(url);
   files.push({name:'favicon.ico',blob:ico(pngs)});
   $('.sn',root).value=`<link rel='icon' href='/favicon.ico' sizes='any'>\n<link rel='icon' type='image/png' sizes='32x32' href='/favicon-32x32.png'>\n<link rel='apple-touch-icon' href='/apple-touch-icon.png'>`;
   zb.hidden=false;msg('Done. Download the ZIP and upload the files to the root of your site.');
  }catch(e){msg(e.message)}
  go.disabled=!f;
 };
 zb.onclick=()=>zipOf(files,'favicons.zip');
}

function json(){
 ui(`${TA('in','Paste JSON',9)}<div class='opts'><label>Indent<select class='ind'><option value='2'>2 spaces</option><option value='4'>4 spaces</option><option value='tab'>Tab</option></select></label></div><div class='row'>${btn('fmt','Format','go')}${btn('min','Minify')}${btn('cp','Copy result')}${btn('dl','Download')}</div>${TA('out','Result',9,1)}`);
 const i=$('.in',root),o=$('.out',root);
 const go=m=>{try{const v=JSON.parse(i.value),ind=$('.ind',root).value;o.value=JSON.stringify(v,null,m?0:(ind=='tab'?'\t':+ind));msg(m?'Minified.':'Valid JSON, formatted.')}catch(e){o.value='';msg('Invalid JSON: '+e.message)}};
 $('.fmt',root).onclick=()=>go(false);$('.min',root).onclick=()=>go(true);
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
 $('.dl',root).onclick=()=>o.value&&save(new Blob([o.value],{type:'application/json'}),'data.json');
}

function base64(){
 ui(`${TA('in','Text or Base64',7)}<div class='row'>${btn('enc','Encode to Base64','go')}${btn('dec','Decode from Base64')}${btn('cp','Copy result')}</div>${TA('out','Result',7,1)}<label>Or encode a file<input type='file' class='file'></label>`);
 const i=$('.in',root),o=$('.out',root);
 const b64=bytes=>{let s='';for(let k=0;k<bytes.length;k+=8192)s+=String.fromCharCode.apply(null,bytes.subarray(k,k+8192));return btoa(s)};
 $('.enc',root).onclick=()=>{o.value=b64(new TextEncoder().encode(i.value));msg('Encoded.')};
 $('.dec',root).onclick=()=>{try{const s=atob(i.value.trim().replaceAll('-','+').replaceAll('_','/'));o.value=new TextDecoder().decode(Uint8Array.from(s,c=>c.charCodeAt(0)));msg('Decoded.')}catch(e){o.value='';msg('That does not look like valid Base64.')}};
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
 $('.file',root).onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{o.value=r.result;msg('File encoded as a data URI.')};r.readAsDataURL(f)};
}

function urlenc(){
 ui(`${TA('in','Text or URL',6)}<div class='opts'><label>Mode<select class='md'><option value='c'>Encode component</option><option value='f'>Encode full URL</option><option value='d'>Decode</option></select></label></div><div class='row'>${btn('go1','Convert','go')}${btn('cp','Copy result')}</div>${TA('out','Result',6,1)}`);
 const o=$('.out',root);
 $('.go1',root).onclick=()=>{const v=$('.in',root).value,m=$('.md',root).value;try{o.value=m=='c'?encodeURIComponent(v):m=='f'?encodeURI(v):decodeURIComponent(v);msg('Done.')}catch(e){o.value='';msg('Could not decode. The text has an invalid percent sequence.')}};
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
}

function hash(){
 ui(`${TA('in','Text to hash',6)}<div class='list hs'></div>`);
 const i=$('.in',root),l=$('.hs',root),A=['SHA-1','SHA-256','SHA-384','SHA-512'];
 const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
 const up=async()=>{
  try{const d=new TextEncoder().encode(i.value),r=await Promise.all(A.map(a=>crypto.subtle.digest(a,d)));
  l.innerHTML=A.map((a,k)=>`<div class='item'><b>${a}</b><div class='n' style='white-space:normal;word-break:break-all;font-family:monospace;font-size:.8rem'>${hex(r[k])}</div><button data-k='${k}'>Copy</button></div>`).join('');
  l.querySelectorAll('button').forEach(b=>b.onclick=()=>copy(hex(r[+b.dataset.k])))}
  catch(e){msg('Hashing is not available in this browser.')}
 };
 i.oninput=up;up();
}

function qr(){
 ui(`${TA('in','Text or URL',3)}<div class='opts'><label>Size<select class='sz'><option value='256'>256 px</option><option value='512' selected>512 px</option><option value='1024'>1024 px</option></select></label><label>Error correction<select class='lv'><option value='L'>Low</option><option value='M' selected>Medium</option><option value='Q'>Quartile</option><option value='H'>High</option></select></label></div><div class='row'>${btn('mk','Generate QR code','go')}${btn('dl','Download PNG')}</div><div style='margin-top:14px'><canvas class='cv' width='256' height='256' role='img' aria-label='Generated QR code' style='max-width:100%;height:auto;background:#fff;border-radius:8px'></canvas></div>`);
 const c=$('.cv',root);
 $('.mk',root).onclick=async()=>{const v=$('.in',root).value.trim();if(!v){msg('Enter some text or a URL first.');return}try{await lib(CD+'qrious/4.0.2/qrious.min.js');new QRious({element:c,value:v,size:+$('.sz',root).value,level:$('.lv',root).value,padding:16});msg('QR code ready.')}catch(e){msg(e.message)}};
 $('.dl',root).onclick=()=>c.toBlob(b=>b&&save(b,'qr-code.png'));
}

function color(){
 ui(`<div class='opts'><label>Pick a colour<input type='color' class='pk' value='#4f46e5' style='height:56px;padding:2px'></label>${IN('hx','HEX','#4f46e5','#4f46e5')}</div><div class='sw' style='height:70px;border-radius:12px;border:1px solid var(--line)'></div><div class='list vals'></div>`);
 const pk=$('.pk',root),hx=$('.hx',root),sw=$('.sw',root),vals=$('.vals',root);
 const conv=h=>{const n=parseInt(h.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255,R=r/255,G=g/255,B=b/255,mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn,l=(mx+mn)/2;let hh=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));hh=mx==R?((G-B)/d)%6:mx==G?(B-R)/d+2:(R-G)/d+4;hh=Math.round(hh*60);if(hh<0)hh+=360}return [['HEX',h.toUpperCase()],['RGB','rgb('+r+', '+g+', '+b+')'],['HSL','hsl('+hh+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%)']]};
 const show=h=>{sw.style.background=h;vals.innerHTML=conv(h).map(t=>`<div class='item'><b>${t[0]}</b><div class='n'>${t[1]}</div><button data-v='${t[1]}'>Copy</button></div>`).join('');vals.querySelectorAll('button').forEach(b=>b.onclick=()=>copy(b.dataset.v))};
 pk.oninput=()=>{hx.value=pk.value;show(pk.value)};
 hx.oninput=()=>{let v=hx.value.trim();if(!v.startsWith('#'))v='#'+v;if(v.length==4)v='#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3];if(v.length==7&&!isNaN(parseInt(v.slice(1),16))){pk.value=v;show(v)}};
 show(pk.value);
}

function robots(){
 const BOTS=['GPTBot','OAI-SearchBot','ClaudeBot','PerplexityBot','Google-Extended','CCBot'];
 ui(`<h3>robots.txt</h3>${IN('sm','Sitemap URL','https://example.com/sitemap.xml')}${TA('dis','Paths to block for all crawlers (one per line, for example /admin/)',3)}<fieldset style='border:1px solid var(--line);border-radius:10px;margin:12px 0'><legend>Block these AI crawlers (optional)</legend>${BOTS.map(b=>`<label style='flex-direction:row;gap:8px;align-items:center'><input type='checkbox' value='${b}' style='width:auto'> ${b}</label>`).join('')}</fieldset><div class='row'>${btn('r1','Generate robots.txt','go')}${btn('r2','Copy')}${btn('r3','Download')}</div>${TA('ro','robots.txt',8,1)}<h3>sitemap.xml</h3>${TA('urls','Page URLs (one per line)',5)}<div class='row'>${btn('s1','Generate sitemap.xml','go')}${btn('s2','Copy')}${btn('s3','Download')}</div>${TA('so','sitemap.xml',8,1)}`);
 const ro=$('.ro',root),so=$('.so',root);
 $('.r1',root).onclick=()=>{
  let t='User-agent: *\n';const d=$('.dis',root).value.split('\n').map(x=>x.trim()).filter(Boolean);
  t+=d.length?d.map(x=>'Disallow: '+x).join('\n')+'\n':'Allow: /\n';
  BOTS.forEach(b=>{if($(`input[value='${b}']`,root).checked)t+='\nUser-agent: '+b+'\nDisallow: /\n'});
  const sm=$('.sm',root).value.trim();if(sm)t+='\nSitemap: '+sm+'\n';
  ro.value=t;msg('robots.txt generated.');
 };
 $('.r2',root).onclick=()=>ro.value&&copy(ro.value);
 $('.r3',root).onclick=()=>ro.value&&save(new Blob([ro.value],{type:'text/plain'}),'robots.txt');
 $('.s1',root).onclick=()=>{
  const U=$('.urls',root).value.split('\n').map(x=>x.trim()).filter(Boolean),d=new Date().toISOString().slice(0,10);
  if(!U.length){msg('Add at least one URL.');return}
  so.value=`<?xml version='1.0' encoding='UTF-8'?>\n<urlset xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>\n`+U.map(u=>`<url><loc>${u.replaceAll('&','&amp;')}</loc><lastmod>${d}</lastmod></url>`).join('\n')+`\n</urlset>\n`;msg('sitemap.xml generated.');
 };
 $('.s2',root).onclick=()=>so.value&&copy(so.value);
 $('.s3',root).onclick=()=>so.value&&save(new Blob([so.value],{type:'application/xml'}),'sitemap.xml');
}

function llms(){
 ui(`${IN('n','Site name')}${IN('s','One-sentence summary')}${IN('h','Section heading','Key pages','Key pages')}${TA('p','Pages: one per line as Title | URL | Description',8)}<div class='row'>${btn('mk','Generate llms.txt','go')}${btn('cp','Copy')}${btn('dl','Download')}</div>${TA('out','llms.txt',10,1)}`);
 const o=$('.out',root),g=c=>$('.'+c,root).value.trim();
 $('.mk',root).onclick=()=>{
  if(!g('n')){msg('Enter your site name.');return}
  const L=g('p').split('\n').map(x=>x.split('|').map(y=>y.trim())).filter(a=>a[0]&&a[1]).map(a=>'- ['+a[0]+']('+a[1]+')'+(a[2]?': '+a[2]:''));
  o.value='# '+g('n')+'\n\n'+(g('s')?'> '+g('s')+'\n\n':'')+'## '+(g('h')||'Key pages')+'\n'+L.join('\n')+'\n';msg('Generated.');
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
 $('.dl',root).onclick=()=>o.value&&save(new Blob([o.value],{type:'text/plain'}),'llms.txt');
}

function schema(){
 const F={
  FAQPage:()=>TA('faq','Questions and answers: first line of each block is the question, the lines below are the answer, and a blank line separates pairs',9),
  Article:()=>IN('a1','Headline')+IN('a2','Author name')+`<label>Date published<input type='date' class='a3'></label>`+IN('a4','Page URL')+IN('a5','Image URL'),
  LocalBusiness:()=>IN('b1','Business name')+IN('b2','Website URL')+IN('b3','Phone')+IN('b4','Street address')+IN('b5','City')+IN('b6','State or region')+IN('b7','Postal code')+IN('b8','Country code, for example IN')+IN('b9','Image URL'),
  Organization:()=>IN('o1','Organisation name')+IN('o2','Website URL')+IN('o3','Logo URL')+TA('o4','Profile links (one per line, for example LinkedIn or X)',4)
 };
 ui(`<div class='opts'><label>Schema type<select class='ty'>${Object.keys(F).map(k=>`<option>${k}</option>`).join('')}</select></label></div><div class='fm'></div><div class='row'>${btn('mk','Generate JSON-LD','go')}${btn('cp','Copy')}${btn('dl','Download')}</div>${TA('out','Your JSON-LD',12,1)}`);
 const ty=$('.ty',root),fm=$('.fm',root),o=$('.out',root),v=c=>($('.'+c,root)||{}).value||'';
 const draw=()=>{fm.innerHTML=F[ty.value]()};
 ty.onchange=draw;draw();
 const clean=x=>Array.isArray(x)?x.map(clean):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).map(([k,y])=>[k,clean(y)]).filter(([k,y])=>y!==''&&!(Array.isArray(y)&&!y.length)&&!(y&&typeof y=='object'&&!Array.isArray(y)&&Object.keys(y).length==0))):x;
 $('.mk',root).onclick=()=>{
  let j;const t=ty.value;
  if(t=='FAQPage'){const qa=v('faq').split('\n\n').map(b=>b.trim().split('\n')).filter(a=>a[0]&&a.length>1);if(!qa.length){msg('Add at least one question with an answer below it.');return}j={'@type':t,mainEntity:qa.map(a=>({'@type':'Question',name:a[0].trim(),acceptedAnswer:{'@type':'Answer',text:a.slice(1).join(' ').trim()}}))}}
  else if(t=='Article')j={'@type':t,headline:v('a1'),author:{'@type':'Person',name:v('a2')},datePublished:v('a3'),mainEntityOfPage:v('a4'),image:v('a5')};
  else if(t=='LocalBusiness')j={'@type':t,name:v('b1'),url:v('b2'),telephone:v('b3'),image:v('b9'),address:{'@type':'PostalAddress',streetAddress:v('b4'),addressLocality:v('b5'),addressRegion:v('b6'),postalCode:v('b7'),addressCountry:v('b8')}};
  else j={'@type':t,name:v('o1'),url:v('o2'),logo:v('o3'),sameAs:v('o4').split('\n').map(x=>x.trim()).filter(Boolean)};
  o.value='<script type="application/ld+json">\n'+JSON.stringify({'@context':'https://schema.org',...clean(j)},null,2)+'\n</scr'+'ipt>';msg('Generated. Paste it into the head or body of your page.');
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
 $('.dl',root).onclick=()=>o.value&&save(new Blob([o.value],{type:'application/ld+json'}),'schema.json');
}

function meta(){
 ui(`${IN('t','Page title')}<small class='tc' style='color:var(--muted)'></small>${TA('d','Meta description',3)}<small class='dc' style='color:var(--muted)'></small>${IN('u','Page URL','https://example.com/page')}${IN('im','Social image URL (about 1200 x 630)')}${IN('sn','Site name')}<h3>Search result preview</h3><div style='border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--bg)'><div class='su' style='font-size:.8rem;color:var(--muted)'></div><div class='st' style='color:var(--accent);font-size:1.1rem'></div><div class='sd' style='font-size:.88rem;color:var(--muted)'></div></div><div class='row'>${btn('cp','Copy tags','go')}${btn('dl','Download')}</div>${TA('out','HTML tags',11,1)}`);
 const g=c=>$('.'+c,root).value.trim(),o=$('.out',root);
 const a=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
 const up=()=>{
  const t=g('t'),d=g('d'),u=g('u'),im=g('im'),sn=g('sn'),L=[];
  $('.tc',root).textContent=t.length+' characters (preview only; Google may rewrite or truncate title links)';
  $('.dc',root).textContent=d.length+' characters (preview only; Google may generate a different snippet)';
  $('.su',root).textContent=u||'https://example.com';
  $('.st',root).textContent=t?(t.length>60?t.slice(0,57)+'...':t):'Your page title';
  $('.sd',root).textContent=d?(d.length>160?d.slice(0,157)+'...':d):'Your meta description appears here.';
  if(t)L.push('<title>'+a(t)+'</title>');
  if(d)L.push('<meta name="description" content="'+a(d)+'">');
  if(u)L.push('<link rel="canonical" href="'+a(u)+'">');
  L.push('<meta property="og:type" content="website">');
  if(sn)L.push('<meta property="og:site_name" content="'+a(sn)+'">');
  if(t)L.push('<meta property="og:title" content="'+a(t)+'">');
  if(d)L.push('<meta property="og:description" content="'+a(d)+'">');
  if(u)L.push('<meta property="og:url" content="'+a(u)+'">');
  if(im)L.push('<meta property="og:image" content="'+a(im)+'">');
  L.push('<meta name="twitter:card" content="'+(im?'summary_large_image':'summary')+'">');
  if(t)L.push('<meta name="twitter:title" content="'+a(t)+'">');
  if(d)L.push('<meta name="twitter:description" content="'+a(d)+'">');
  if(im)L.push('<meta name="twitter:image" content="'+a(im)+'">');
  o.value=L.join('\n');
 };
 root.querySelectorAll('input,textarea').forEach(e=>{if(!e.readOnly)e.oninput=up});up();
 $('.cp',root).onclick=()=>copy(o.value);
 $('.dl',root).onclick=()=>save(new Blob([o.value],{type:'text/html'}),'meta-tags.html');
}

function utm(){
 ui(`${IN('u','Website URL','https://example.com/page')}${IN('s','Campaign source (utm_source)','newsletter')}${IN('m','Campaign medium (utm_medium)','email')}${IN('c','Campaign name (utm_campaign)','spring_sale')}${IN('t','Campaign term (optional)')}${IN('n','Campaign content (optional)')}<div class='row'>${btn('mk','Build link','go')}${btn('cp','Copy link')}</div>${TA('out','Tagged URL',3,1)}`);
 const g=c=>$('.'+c,root).value.trim(),o=$('.out',root);
 $('.mk',root).onclick=()=>{
  const u=g('u');if(!u||!g('s')||!g('m')||!g('c')){msg('Enter the URL, source, medium and campaign.');return}
  try{const x=new URL(u.includes('://')?u:'https://'+u);[['utm_source','s'],['utm_medium','m'],['utm_campaign','c'],['utm_term','t'],['utm_content','n']].forEach(p=>{if(g(p[1]))x.searchParams.set(p[0],g(p[1]))});o.value=x.href;msg('Link ready.')}
  catch(e){msg('That URL does not look valid.')}
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
}

function words(){
 ui(`${TA('in','Type or paste your text',10)}<div class='scores st'></div><div class='tw'></div>`);
 const SW=new Set('the and for that this with are was from you your have has not but can will our its they them his her their about into more than then there when what which who how why'.split(' '));
 const up=()=>{
  const t=$('.in',root).value,w=t.trim()?t.trim().split(/\s+/):[];
  const S=[['Words',w.length],['Characters',t.length],['Without spaces',t.replace(/\s/g,'').length],['Sentences',t.split(/[.!?]+/).filter(x=>x.trim()).length],['Paragraphs',t.split(/\n\s*\n/).filter(x=>x.trim()).length],['Reading time',w.length?Math.max(1,Math.ceil(w.length/200))+' min':'0 min']];
  $('.st',root).innerHTML=S.map(x=>`<div class='score'><b>${x[1]}</b><span>${x[0]}</span></div>`).join('');
  const c={};w.forEach(x=>{x=x.toLowerCase().replace(/[^a-z0-9']/g,'');if(x.length>2&&!SW.has(x))c[x]=(c[x]||0)+1});
  const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,8);
  $('.tw',root).innerHTML=top.length?`<h3>Most used words</h3><div class='chips'>${top.map(x=>`<span class='chip'>${esc(x[0])} · ${x[1]}</span>`).join('')}</div>`:'';
 };
 $('.in',root).oninput=up;up();
}

function wa(){
 ui(`${IN('p','Phone number with country code (digits only)','919876543210')}${TA('m','Pre-filled message (optional)',3)}<div class='row'>${btn('mk','Generate link','go')}${btn('cp','Copy link')}${btn('op','Test link')}</div>${TA('out','Your link',2,1)}`);
 const o=$('.out',root);
 $('.mk',root).onclick=()=>{
  const p=$('.p',root).value.replace(/[^0-9]/g,'');
  if(p.length<8||p.length>15){msg('Enter 8 to 15 digits including the country code.');o.value='';return}
  const m=$('.m',root).value.trim();o.value='https://wa.me/'+p+(m?'?text='+encodeURIComponent(m):'');msg('Link ready.');
 };
 $('.cp',root).onclick=()=>o.value&&copy(o.value);
 $('.op',root).onclick=()=>o.value&&window.open(o.value,'_blank','noopener');
}

function gst(){
 ui(`<div class='opts'><label>Amount<input type='number' class='am' min='0' step='any' value='1000'></label><label>GST rate<select class='rt'>${[0,0.25,3,5,12,18,28,40].map(r=>`<option value='${r}'${r==18?' selected':''}>${r}%</option>`).join('')}</select></label><label>Mode<select class='md'><option value='add'>Add GST (amount is before tax)</option><option value='rem'>Remove GST (amount includes tax)</option></select></label><label>Supply<select class='sp'><option value='intra'>Within the state (CGST + SGST)</option><option value='inter'>Between states (IGST)</option></select></label></div><div class='list gr'></div><p style='color:var(--muted);font-size:.85rem'>GST rates differ by product and can change. Confirm the current rate for your goods or service on the official GST portal before filing.</p>`);
 const f=n=>n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
 const up=()=>{
  const a=+$('.am',root).value||0,r=+$('.rt',root).value,rem=$('.md',root).value=='rem',bs=rem?a/(1+r/100):a,tax=rem?a-bs:a*r/100;
  const rows=[['Base amount',bs],['Total GST ('+r+'%)',tax]].concat($('.sp',root).value=='intra'?[['CGST ('+r/2+'%)',tax/2],['SGST ('+r/2+'%)',tax/2]]:[['IGST ('+r+'%)',tax]]).concat([['Total amount',bs+tax]]);
  $('.gr',root).innerHTML=rows.map(x=>`<div class='item'><b class='n'>${x[0]}</b><div class='s' style='font-size:1rem;color:var(--text)'>₹ ${f(x[1])}</div></div>`).join('');
 };
 root.querySelectorAll('input,select').forEach(e=>e.oninput=up);up();
}

const T={resize,favicon,json,base64,urlenc,hash,qr,color,robots,llms,schema,meta,utm,words,wa,gst};
(T[root.dataset.tool]||function(){})();
})();
