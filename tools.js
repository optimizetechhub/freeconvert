(function(){
const $=(s,r=document)=>r.querySelector(s),root=$('#tool');
if(!root)return;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'};
const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.round(n/1024)+' KB';
const base=n=>{const i=n.lastIndexOf('.');return i>0?n.slice(0,i):n};
const imgs=fl=>[...fl].filter(f=>f.type.startsWith('image/'));
const pdfs=fl=>[...fl].filter(f=>f.name.toLowerCase().endsWith('.pdf'));
const CD='https://cdnjs.cloudflare.com/ajax/libs/';
const LIBS={jszip:CD+'jszip/3.10.1/jszip.min.js',pdflib:CD+'pdf-lib/1.17.1/pdf-lib.min.js',jspdf:CD+'jspdf/2.5.1/jspdf.umd.min.js',pdfjs:CD+'pdf.js/3.11.174/pdf.min.js'};
const got={};
const lib=k=>got[k]||(got[k]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=LIBS[k];s.onload=ok;s.onerror=()=>{delete got[k];no(new Error('Could not load a required component. Check your connection and try again.'))};document.head.appendChild(s)}));
const ui=h=>{root.innerHTML=h+`<p class='msg' aria-live='polite'></p>`};
const msg=t=>{const m=$('.msg',root);if(m)m.textContent=t||''};
const dz=(a,b)=>`<div class='drop' role='button' tabindex='0'><b>${a}</b><br>${b||''}</div>`;
const save=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
async function zip(items,name){await lib('jszip');const z=new JSZip();items.forEach(o=>z.file(o.name,o.blob));save(await z.generateAsync({type:'blob'}),name)}
function load(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>res({img:i,url:u});i.onerror=()=>rej(new Error('Could not read '+file.name));i.src=u})}
const toBlob=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));
function wire(drop,inp,cb){drop.onclick=()=>inp.click();drop.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();inp.click()}};drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');cb([...e.dataTransfer.files])};inp.onchange=()=>{cb([...inp.files]);inp.value=''}}
function orderList(el,arr,thumb,after){
 el.innerHTML=arr.map((f,i)=>`<div class='item'>${thumb?`<img src='${URL.createObjectURL(f)}' alt='Preview of ${esc(f.name)}'>`:''}<div class='n'>${i+1}. ${esc(f.name)}</div><div class='s'>${kb(f.size)}</div><button aria-label='Move up' data-a='u${i}'>↑</button><button aria-label='Move down' data-a='d${i}'>↓</button><button data-a='r${i}'>Remove</button></div>`).join('');
 el.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=b.dataset.a,k=a[0],i=+a.slice(1);if(k=='r')arr.splice(i,1);else{const j=i+(k=='u'?-1:1);if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]]}orderList(el,arr,thumb,after)});
 after&&after();
}
function imgTool(cp){
 ui(`${dz('Drop images here or click to choose','PNG, JPG, WebP, GIF, BMP')}<input type='file' accept='image/*' multiple hidden aria-label='Choose images'><div class='opts'><label>Output format<select class='fmt'>${cp?`<option value='keep'>Keep original</option>`:''}<option value='image/png'>PNG</option><option value='image/jpeg'>JPG</option><option value='image/webp'>WebP</option></select></label><label>Quality <span class='qv'></span>%<input type='range' class='q' min='10' max='100'></label><label>Max width (px, optional)<input type='number' class='mw' min='16' placeholder='Original'></label></div><div class='row'><button class='go' disabled>${cp?'Compress images':'Convert images'}</button><button class='alt zip' hidden>Download all (ZIP)</button></div><div class='list'></div>`);
 const q=$('.q',root),qv=$('.qv',root),fmt=$('.fmt',root),mw=$('.mw',root),go=$('.go',root),zb=$('.zip',root),list=$('.list',root);
 q.value=cp?70:85;fmt.value=cp?'keep':'image/jpeg';qv.textContent=q.value;q.oninput=()=>qv.textContent=q.value;
 let files=[],out=[];
 const show=()=>{list.innerHTML=files.map((f,i)=>`<div class='item'><img src='${URL.createObjectURL(f)}' alt='Preview of ${esc(f.name)}'><div class='n'>${esc(f.name)}</div><div class='s'>${kb(f.size)}</div><button data-i='${i}'>Remove</button></div>`).join('');list.querySelectorAll('button').forEach(b=>b.onclick=()=>{files.splice(+b.dataset.i,1);show()});go.disabled=!files.length;zb.hidden=true};
 wire($('.drop',root),$('input',root),fl=>{files.push(...imgs(fl));show()});
 go.onclick=async()=>{
  msg(cp?'Compressing…':'Converting…');out=[];go.disabled=true;
  try{
   for(const f of files){
    const type=fmt.value=='keep'?(ext[f.type]?f.type:'image/png'):fmt.value,{img,url}=await load(f);
    let w=img.naturalWidth,h=img.naturalHeight;const m=+mw.value;
    if(m&&w>m){h=Math.round(h*m/w);w=m}
    const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
    if(type=='image/jpeg'){x.fillStyle='#fff';x.fillRect(0,0,w,h)}
    x.drawImage(img,0,0,w,h);URL.revokeObjectURL(url);
    let blob=await toBlob(c,type,q.value/100);
    if(!blob||blob.type!=type)throw new Error('Your browser can’t export '+ext[type].toUpperCase()+'. Try PNG or JPG.');
    let name=base(f.name)+'.'+ext[type];
    if(cp&&blob.size>=f.size&&!m&&fmt.value=='keep'){blob=f;name=f.name}
    out.push({name,blob,orig:f.size});
   }
   list.innerHTML='';
   out.forEach(o=>{const d=document.createElement('div');d.className='item';const pc=Math.round((1-o.blob.size/o.orig)*100);d.innerHTML=`<img src='${URL.createObjectURL(o.blob)}' alt='Result: ${esc(o.name)}'><div class='n'>${esc(o.name)}</div><div class='s'>${kb(o.orig)} → ${kb(o.blob.size)}${pc>0?' (−'+pc+'%)':''}</div><button>Download</button>`;d.querySelector('button').onclick=()=>save(o.blob,o.name);list.appendChild(d)});
   zb.hidden=out.length<2;
   const tot=out.reduce((a,o)=>a+o.orig,0),nw=out.reduce((a,o)=>a+o.blob.size,0);
   msg('Done. '+out.length+' file(s)'+(cp?', '+kb(tot)+' → '+kb(nw)+'. Tip: PNG is lossless, so choose WebP or JPG for bigger savings.':'.'));
  }catch(e){msg(e.message)}
  go.disabled=!files.length;
 };
 zb.onclick=()=>zip(out,cp?'compressed-images.zip':'converted-images.zip');
}
function i2p(){
 ui(`${dz('Drop images here or click to choose','They become pages in one PDF, in the order shown')}<input type='file' accept='image/*' multiple hidden aria-label='Choose images'><div class='opts'><label>Page size<select class='ps'><option value='a4'>A4</option><option value='letter'>US Letter</option><option value='fit'>Fit to image</option></select></label><label>Margin<select class='mg'><option value='0'>None</option><option value='10' selected>Small</option><option value='20'>Large</option></select></label></div><div class='row'><button class='go' disabled>Create PDF</button></div><div class='list'></div>`);
 const pi=[],go=$('.go',root),list=$('.list',root);
 const sh=()=>orderList(list,pi,true,()=>go.disabled=!pi.length);
 wire($('.drop',root),$('input',root),fl=>{pi.push(...imgs(fl));sh()});
 go.onclick=async()=>{
  msg('Building PDF…');go.disabled=true;
  try{
   await lib('jspdf');
   const {jsPDF}=window.jspdf,size=$('.ps',root).value,m=+$('.mg',root).value;let doc=null;
   for(const f of pi){
    const {img,url}=await load(f);
    const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0);
    const data=c.toDataURL('image/jpeg',.92);URL.revokeObjectURL(url);
    const iw=c.width,ih=c.height,o=iw>ih?'l':'p';
    if(size=='fit'){
     if(!doc)doc=new jsPDF({unit:'px',format:[iw,ih],orientation:o,hotfixes:['px_scaling']});else doc.addPage([iw,ih],o);
     doc.addImage(data,'JPEG',0,0,iw,ih);
    }else{
     if(!doc)doc=new jsPDF({unit:'mm',format:size,orientation:o});else doc.addPage(size,o);
     const pw=doc.internal.pageSize.getWidth(),ph=doc.internal.pageSize.getHeight();
     const s=Math.min((pw-2*m)/iw,(ph-2*m)/ih),w=iw*s,h=ih*s;
     doc.addImage(data,'JPEG',(pw-w)/2,(ph-h)/2,w,h);
    }
   }
   save(doc.output('blob'),'images.pdf');msg('Done. Your PDF has '+pi.length+' page(s).');
  }catch(e){msg('Something went wrong: '+e.message)}
  go.disabled=!pi.length;
 };
}
function p2i(){
 ui(`${dz('Drop a PDF here or click to choose')}<input type='file' accept='application/pdf' hidden aria-label='Choose a PDF'><div class='opts'><label>Format<select class='pf'><option value='image/png'>PNG</option><option value='image/jpeg'>JPG</option></select></label><label>Quality<select class='sc'><option value='1'>Standard</option><option value='2' selected>High</option><option value='3'>Very high</option></select></label></div><div class='row'><button class='go' disabled>Convert pages</button><button class='alt zip' hidden>Download all (ZIP)</button></div><div class='list'></div>`);
 let f=null,out=[];const go=$('.go',root),zb=$('.zip',root),list=$('.list',root);
 wire($('.drop',root),$('input',root),fl=>{f=pdfs(fl)[0]||null;out=[];list.innerHTML=f?`<div class='item'><div class='n'>${esc(f.name)}</div><div class='s'>${kb(f.size)}</div></div>`:'';go.disabled=!f;zb.hidden=true});
 go.onclick=async()=>{
  const type=$('.pf',root).value,scale=+$('.sc',root).value;out=[];list.innerHTML='';go.disabled=true;
  try{
   await lib('pdfjs');pdfjsLib.GlobalWorkerOptions.workerSrc=CD+'pdf.js/3.11.174/pdf.worker.min.js';
   const pdf=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;
   for(let p=1;p<=pdf.numPages;p++){
    msg('Rendering page '+p+' of '+pdf.numPages+'…');
    const page=await pdf.getPage(p),vp=page.getViewport({scale:scale*1.33});
    const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
    await page.render({canvasContext:x,viewport:vp}).promise;
    const blob=await toBlob(c,type,.92),o={name:base(f.name)+'-page-'+p+'.'+ext[type],blob};out.push(o);
    const d=document.createElement('div');d.className='item';
    d.innerHTML=`<img src='${URL.createObjectURL(blob)}' alt='Page ${p} of ${esc(f.name)}'><div class='n'>${esc(o.name)}</div><div class='s'>${kb(blob.size)}</div><button>Download</button>`;
    d.querySelector('button').onclick=()=>save(o.blob,o.name);list.appendChild(d);
   }
   zb.hidden=out.length<2;msg('Done. '+out.length+' page(s) converted.');
  }catch(e){msg('Could not read this PDF: '+e.message)}
  go.disabled=!f;
 };
 zb.onclick=()=>zip(out,base(f.name)+'-pages.zip');
}
function merge(){
 ui(`${dz('Drop PDFs here or click to choose','Add two or more, then reorder them')}<input type='file' accept='application/pdf' multiple hidden aria-label='Choose PDFs'><div class='row'><button class='go' disabled>Merge PDFs</button></div><div class='list'></div>`);
 const mf=[],go=$('.go',root);
 const sh=()=>orderList($('.list',root),mf,false,()=>go.disabled=mf.length<2);
 wire($('.drop',root),$('input',root),fl=>{mf.push(...pdfs(fl));sh()});
 go.onclick=async()=>{
  msg('Merging…');go.disabled=true;
  try{
   await lib('pdflib');
   const {PDFDocument}=PDFLib,d=await PDFDocument.create();
   for(const f of mf){const s=await PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});(await d.copyPages(s,s.getPageIndices())).forEach(pg=>d.addPage(pg))}
   save(new Blob([await d.save()],{type:'application/pdf'}),'merged.pdf');msg('Done. Merged '+mf.length+' PDFs.');
  }catch(e){msg('Could not merge: '+e.message)}
  go.disabled=mf.length<2;
 };
}
function split(){
 ui(`${dz('Drop a PDF here or click to choose')}<input type='file' accept='application/pdf' hidden aria-label='Choose a PDF'><div class='opts'><label>Mode<select class='sm'><option value='range'>Extract pages</option><option value='each'>Split every page (ZIP)</option></select></label><label>Pages (e.g. 1-3,5,8-)<input type='text' class='rg' value='1-3'></label></div><div class='row'><button class='go' disabled>Split PDF</button></div><div class='list'></div>`);
 let sf=null,sn=0;const go=$('.go',root),list=$('.list',root);
 wire($('.drop',root),$('input',root),async fl=>{
  sf=pdfs(fl)[0]||null;sn=0;go.disabled=!sf;list.innerHTML='';if(!sf)return;
  try{await lib('pdflib');const d=await PDFLib.PDFDocument.load(await sf.arrayBuffer(),{ignoreEncryption:true});sn=d.getPageCount();list.innerHTML=`<div class='item'><div class='n'>${esc(sf.name)}</div><div class='s'>${sn} pages · ${kb(sf.size)}</div></div>`}
  catch(e){msg('Could not read this PDF.');sf=null;go.disabled=true}
 });
 $('.sm',root).onchange=()=>$('.rg',root).parentElement.hidden=$('.sm',root).value!='range';
 go.onclick=async()=>{
  msg('Splitting…');go.disabled=true;
  try{
   const {PDFDocument}=PDFLib,src=await PDFDocument.load(await sf.arrayBuffer(),{ignoreEncryption:true});
   const mk=async idx=>{const d=await PDFDocument.create();(await d.copyPages(src,idx)).forEach(pg=>d.addPage(pg));return new Blob([await d.save()],{type:'application/pdf'})};
   if($('.sm',root).value=='each'){const o=[];for(let i=0;i<sn;i++)o.push({name:base(sf.name)+'-page-'+(i+1)+'.pdf',blob:await mk([i])});await zip(o,base(sf.name)+'-pages.zip');msg('Done. '+sn+' single-page PDFs in a ZIP.')}
   else{
    const idx=[];
    for(const part of $('.rg',root).value.split(',')){const s=part.split('-').map(t=>t.trim());const a=+s[0],b=s.length==1?a:(s[1]===''?sn:+s[1]);if(s.length>2||!Number.isInteger(a)||!Number.isInteger(b)||a<1||b>sn||a>b)throw new Error('Invalid range “'+part.trim()+'”. This PDF has '+sn+' pages.');for(let i=a;i<=b;i++)idx.push(i-1)}
    save(await mk(idx),base(sf.name)+'-extract.pdf');msg('Done. Extracted '+idx.length+' page(s).');
   }
  }catch(e){msg(e.message)}
  go.disabled=!sf;
 };
}
async function api(p,q){
 const r=await fetch('/api/'+p+'?'+new URLSearchParams(q));let j;
 try{j=await r.json()}catch(e){j={error:'The server sent an unexpected response.'}}
 if(!r.ok||j.error)throw new Error(j.error||'Request failed.');
 return j;
}
function run(btn,input,fn){
 const go=async()=>{const v=input.value.trim();if(!v)return;btn.disabled=true;msg('Working… this can take a few seconds.');try{await fn(v);msg('')}catch(e){msg(e.message)}btn.disabled=false};
 btn.onclick=go;input.onkeydown=e=>{if(e.key=='Enter')go()};
}
const cls=n=>n>=80?'good':n>=50?'mid':'bad';
function audit(){
 ui(`<div class='opts'><label style='flex:1;min-width:240px'>Page URL<input type='text' class='in' placeholder='https://example.com/page' inputmode='url'></label><button class='go'>Run audit</button></div><div class='res'></div>`);
 const ic={pass:'✅',warn:'⚠️',fail:'❌'},ord={fail:0,warn:1,pass:2},NM={SEO:'SEO',AEO:'AEO · Answer engines',GEO:'GEO · Generative AI search'};
 run($('.go',root),$('.in',root),async u=>{
  $('.res',root).innerHTML='';
  const r=await api('audit',{url:u}),cs=['SEO','AEO','GEO'];
  $('.res',root).innerHTML=`<h2>Audit report</h2><div class='msg'>${esc(r.finalUrl)} · HTTP ${r.status} · ${r.ms} ms · ${r.words} words</div><div class='scores'>${cs.map(c=>`<div class='score'><b class='${cls(r.scores[c])}'>${r.scores[c]}</b><span>${NM[c]}</span></div>`).join('')}</div>`+cs.map(c=>`<h3>${NM[c]}</h3>`+r.checks.filter(k=>k.cat==c).sort((a,b)=>ord[a.status]-ord[b.status]).map(k=>`<div class='chk'><span aria-label='${k.status}'>${ic[k.status]}</span><div><b>${esc(k.title)}</b><div class='d'>${esc(k.detail)}</div></div></div>`).join('')).join('')+`<div class='row'><button class='alt pr'>Save report as PDF</button></div>`;
  $('.pr',root).onclick=()=>window.print();
 });
}
function keywords(){
 ui(`<div class='opts'><label style='flex:1;min-width:200px'>Seed keyword<input type='text' class='in' placeholder='e.g. image compressor'></label><label>Country<select class='gl'><option value='us'>United States</option><option value='in'>India</option><option value='gb'>United Kingdom</option><option value='ca'>Canada</option><option value='au'>Australia</option></select></label><button class='go'>Find keywords</button></div><div class='res'></div>`);
 const has=(k,a)=>a.some(w=>(' '+k+' ').includes(' '+w+' '));
 const intent=k=>has(k,['buy','price','pricing','cost','cheap','discount','coupon','order','hire','near me','service','services'])?'Transactional':has(k,['best','top','vs','review','reviews','compare','comparison','alternative','alternatives'])?'Commercial':has(k,['what','how','why','when','who','which','guide','tutorial','meaning','example','examples','ideas','tips'])?'Informational':'General';
 const GN={core:'Top suggestions',questions:'Questions people ask',modifiers:'With modifiers',alphabet:'Alphabet expansion (a–z)'};
 let rows=[];
 run($('.go',root),$('.in',root),async q=>{
  const res=$('.res',root);res.innerHTML='';
  const j=await api('suggest',{q,gl:$('.gl',root).value});rows=[];
  let h=`<div class='row'><button class='alt csv'>Download CSV</button></div><p class='msg'>${j.total} ideas from Google autocomplete. Click a keyword to copy it. Hover to see its likely intent.</p>`;
  for(const g of Object.keys(GN)){
   const a=j.groups[g]||[];if(!a.length)continue;
   a.forEach(k=>rows.push([k,intent(k),GN[g]]));
   h+=`<details open><summary>${GN[g]} (${a.length})</summary><div class='chips'>${a.map(k=>`<span class='chip' title='${intent(k)}'>${esc(k)}</span>`).join('')}</div></details>`;
  }
  res.innerHTML=h;
  res.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(c.textContent);c.style.background='var(--soft)'});
  $('.csv',root).onclick=()=>{const q2=s=>'"'+s.replaceAll('"','""')+'"';save(new Blob([['Keyword,Intent,Group',...rows.map(r=>r.map(q2).join(','))].join('\n')],{type:'text/csv'}),'keywords.csv')};
 });
}
function authority(){
 ui(`<div class='opts'><label style='flex:1;min-width:240px'>Domain or URL<input type='text' class='in' placeholder='example.com' inputmode='url'></label><button class='go'>Check authority</button></div><div class='res'></div>`);
 run($('.go',root),$('.in',root),async q=>{
  const res=$('.res',root);res.innerHTML='';
  const j=await api('authority',{url:q});
  if(!j.configured){res.innerHTML=`<p class='msg'>This tool is not available right now. Please try again later.</p>`;return}
  res.innerHTML=`<p class='msg'>${esc(j.provider)} data for ${esc(j.target)}</p><div class='scores'>${j.metrics.filter(m=>m.value!=null).map(m=>`<div class='score'><b>${esc(m.value)}</b><span>${esc(m.label)}</span></div>`).join('')}</div>`;
 });
}
const T={convert:()=>imgTool(false),compress:()=>imgTool(true),i2p,p2i,merge,split,audit,keywords,authority};
(T[root.dataset.tool]||function(){})();
})();
