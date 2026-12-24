const dns=require('dns').promises,net=require('net');
const UA='Mozilla/5.0 (compatible; FreeConvertAudit/1.0)';
const priv=ip=>{
 if(net.isIPv6(ip)){const s=ip.toLowerCase();return s=='::1'||s=='::'||s.startsWith('fc')||s.startsWith('fd')||s.startsWith('fe80')||(s.startsWith('::ffff:')&&priv(s.slice(7)))}
 const p=ip.split('.').map(Number);
 return p[0]==10||p[0]==127||p[0]==0||(p[0]==169&&p[1]==254)||(p[0]==172&&p[1]>=16&&p[1]<=31)||(p[0]==192&&p[1]==168)||(p[0]==100&&p[1]>=64&&p[1]<=127);
};
async function safe(u){
 const x=new URL(u);
 if(x.protocol!='http:'&&x.protocol!='https:')throw new Error('Only http and https URLs can be audited.');
 const h=x.hostname.replaceAll('[','').replaceAll(']','');
 const ips=net.isIP(h)?[h]:(await dns.lookup(h,{all:true})).map(a=>a.address);
 if(!ips.length||ips.some(priv))throw new Error('That address cannot be audited.');
}
async function get(u,max){
 for(let i=0;i<6;i++){
  await safe(u);
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);
  try{
   const r=await fetch(u,{redirect:'manual',signal:ac.signal,headers:{'User-Agent':UA,'Accept':'text/html,text/plain,application/xml;q=0.9,*/*;q=0.8'}});
   const loc=r.headers.get('location');
   if(r.status>=300&&r.status<400&&loc){u=new URL(loc,u).href;continue}
   let s='',n=0;
   if(r.body){const rd=r.body.getReader(),d=new TextDecoder();for(;;){const a=await rd.read();if(a.done)break;n+=a.value.length;s+=d.decode(a.value,{stream:true});if(n>max){await rd.cancel();break}}}
   return {r,u,text:s};
  }finally{clearTimeout(t)}
 }
 throw new Error('Too many redirects.');
}
const opt=async u=>{
 try{const g=await get(u,300000),t=g.text.trimStart().toLowerCase();return {ok:g.r.status==200&&!t.startsWith('<!doctype')&&!t.startsWith('<html'),text:g.text}}
 catch(e){return {ok:false,text:''}}
};
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const attrs=t=>{const o={};for(const m of t.matchAll(/([a-zA-Z:_-]+)\s*=\s*("([^"]*)"|'([^']*)'|[^ >]+)/g))o[m[1].toLowerCase()]=m[3]??m[4]??m[2];return o};
function groups(txt){
 const g=[];let cur=null,ua=false;
 for(const raw of txt.split('\n')){
  const line=raw.split('#')[0].trim(),i=line.indexOf(':');
  if(i<0)continue;
  const k=line.slice(0,i).trim().toLowerCase(),v=line.slice(i+1).trim();
  if(k=='user-agent'){if(!cur||!ua){cur={ua:[],rules:[]};g.push(cur)}cur.ua.push(v.toLowerCase());ua=true}
  else{ua=false;if(cur&&(k=='disallow'||k=='allow'))cur.rules.push([k,v])}
 }
 return g;
}
const botStatus=(g,bot)=>{
 const b=bot.toLowerCase(),grp=g.find(x=>x.ua.includes(b))||g.find(x=>x.ua.includes('*'));
 if(!grp)return 'allowed';
 const dis=grp.rules.some(r=>r[0]=='disallow'&&r[1]=='/'),al=grp.rules.some(r=>r[0]=='allow'&&r[1]=='/');
 return dis&&!al?'blocked':'allowed';
};
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 try{
  let u=String(req.query.url||'').trim();
  if(!u)return res.status(400).json({error:'Enter a page URL.'});
  if(!u.includes('://'))u='https://'+u;
  new URL(u);
  const t0=Date.now(),g=await get(u,1500000),ms=Date.now()-t0,r=g.r,fu=g.u,html=g.text,o=new URL(fu);
  if(r.status>=400)return res.status(502).json({error:'The page returned HTTP '+r.status+'.'});
  if(!(r.headers.get('content-type')||'').includes('html'))return res.status(400).json({error:'That URL is not an HTML page.'});
  const [rob,llms,sm]=await Promise.all([opt(o.origin+'/robots.txt'),opt(o.origin+'/llms.txt'),opt(o.origin+'/sitemap.xml')]);
  const metas=[...html.matchAll(/<meta\s[^>]*>/gi)].map(m=>attrs(m[0]));
  const mv=(k,a='name')=>{const m=metas.find(x=>(x[a]||'').toLowerCase()==k);return m&&m.content?m.content.trim():''};
  const links=[...html.matchAll(/<link\s[^>]*>/gi)].map(m=>attrs(m[0]));
  const canon=(links.find(x=>(x.rel||'').toLowerCase().split(' ').includes('canonical'))||{}).href||'';
  const tm=html.match(/<title[^>]*>([^]*?)<[/]title>/i),title=tm?strip(tm[1]):'',desc=mv('description');
  const hs=[...html.matchAll(/<h([1-6])[^>]*>([^]*?)<[/]h\1>/gi)].map(m=>({l:+m[1],t:strip(m[2])}));
  const imgs=[...html.matchAll(/<img\s[^>]*>/gi)].map(m=>attrs(m[0])),alt=imgs.filter(i=>(i.alt||'').trim()).length;
  const types=new Set(),ld=[];
  for(const m of html.matchAll(/<script[^>]*ld[+]json[^>]*>([^]*?)<[/]script>/gi)){
   try{const walk=n=>{if(Array.isArray(n))n.forEach(walk);else if(n&&typeof n=='object'){[].concat(n['@type']||[]).forEach(t=>types.add(String(t)));ld.push(n);Object.values(n).forEach(walk)}};walk(JSON.parse(m[1]))}catch(e){}
  }
  const hasKey=k=>ld.some(n=>n[k]);
  const body=html.replace(/<script[^>]*>[^]*?<[/]script>/gi,' ').replace(/<style[^>]*>[^]*?<[/]style>/gi,' ').replace(/<noscript[^>]*>[^]*?<[/]noscript>/gi,' ');
  const text=strip(body),words=text?text.split(' ').length:0;
  const paras=[...body.matchAll(/<p(?:\s[^>]*)?>([^]*?)<[/]p>/gi)].map(m=>strip(m[1]).split(' ').filter(Boolean).length);
  const concise=paras.filter(n=>n>=20&&n<=60).length;
  const lists=(body.match(/<(ul|ol|table)[ >]/gi)||[]).length,nScripts=(html.match(/<script[ >]/gi)||[]).length;
  const qh=hs.filter(h=>h.l>=2&&(h.t.endsWith('?')||/^(what|how|why|when|where|who|which|can|is|are|does|do|should|will)\b/i.test(h.t))).length;
  let inn=0,out=0;
  for(const m of html.matchAll(/<a\s[^>]*>/gi)){const h=attrs(m[0]).href;if(!h)continue;try{const x=new URL(h,fu);if(x.protocol!='http:'&&x.protocol!='https:')continue;x.hostname==o.hostname?inn++:out++}catch(e){}}
  const smOk=(sm.ok&&(sm.text.includes('<urlset')||sm.text.includes('<sitemapindex')))||/^sitemap:/im.test(rob.text);
  const grp=rob.ok?groups(rob.text):[],BOTS=['GPTBot','OAI-SearchBot','ClaudeBot','PerplexityBot','Google-Extended','CCBot'],bots={};
  BOTS.forEach(b=>bots[b]=botStatus(grp,b));
  const blocked=BOTS.filter(b=>bots[b]=='blocked');
  const C=[],add=(cat,title,v,w=1)=>C.push({cat,title,status:v[0],detail:v[1],w});
  add('SEO','HTTPS',o.protocol=='https:'?['pass','The page is served over HTTPS.']:['fail','Serve the page over HTTPS, which is a ranking and trust signal.']);
  add('SEO','Title tag',!title?['fail','No title tag found. Add a unique, descriptive title that accurately represents the page.']:title.length<15||title.length>70?['warn','Title is '+title.length+' characters. Review whether it is clear and concise; search displays can truncate titles and there is no strict character limit: '+title]:['pass','A descriptive title is present ('+title.length+' characters): '+title],2);
  add('SEO','Meta description',!desc?['warn','No meta description found. Consider writing an accurate summary; Google may also generate a snippet from page content.']:desc.length<40||desc.length>200?['warn','Description is '+desc.length+' characters. Check that it is useful and concise; there is no strict character limit.']:['pass','A concise description is present ('+desc.length+' characters).']);
  add('SEO','Canonical URL',canon?['pass','Canonical: '+canon]:['warn','No canonical link. Add one to avoid duplicate-content issues.']);
  const h1=hs.filter(h=>h.l==1);
  add('SEO','Main heading',h1.length==1?['pass','One clear H1 found: '+h1[0].t]:h1.length?['warn','Found '+h1.length+' H1 elements. Review the heading hierarchy for clarity; multiple H1s are not automatically a Google penalty.']:['warn','No H1 found. Add a clear main heading so visitors can understand the page topic.'],2);
  add('SEO','Subheadings (H2)',hs.some(h=>h.l==2)?['pass',hs.filter(h=>h.l==2).length+' H2 headings structure the page.']:['warn','No H2 headings. Break the content into sections.']);
  add('SEO','Image alt text',!imgs.length?['pass','No images found.']:alt/imgs.length>=.9?['pass',alt+' of '+imgs.length+' images have alt text.']:alt/imgs.length>=.6?['warn',alt+' of '+imgs.length+' images have alt text. Add the rest.']:['fail','Only '+alt+' of '+imgs.length+' images have alt text.']);
  add('SEO','Mobile viewport',mv('viewport')?['pass','Viewport meta tag present.']:['fail','Add a viewport meta tag for mobile-friendly rendering.']);
  add('SEO','Language attribute',/<html[^>]*\slang=/i.test(html)?['pass','The html lang attribute is set.']:['warn','Add a lang attribute to the html tag.'],0.5);
  add('SEO','Open Graph tags',mv('og:title','property')&&mv('og:description','property')?['pass','Open Graph title and description found.']:['warn','Add og:title and og:description for better link previews.'],0.5);
  add('SEO','Indexable',mv('robots').toLowerCase().includes('noindex')?['fail','A robots meta tag says noindex, so search engines will skip this page.']:['pass','No noindex directive found.'],2);
  add('SEO','Content availability',words>=150?['pass',words+' words of text detected in the raw HTML. There is no Google-preferred word count; assess whether the page fully serves its purpose.']:['warn',words+' words detected. Review whether visitors get enough useful information for this page type. Google does not prescribe a minimum word count.']);
  add('SEO','Internal links',inn>=3?['pass',inn+' internal links.']:['warn','Only '+inn+' internal links. Link to related pages.'],0.5);
  add('SEO','robots.txt and sitemap',rob.ok&&smOk?['pass','robots.txt and a sitemap were found.']:['warn',(rob.ok?'':'robots.txt not found. ')+(smOk?'':'No sitemap found at /sitemap.xml or in robots.txt.')]);
  add('SEO','Fetch response time',ms<1500?['pass','Our audit server fetched the page in '+ms+' ms. This is one measurement, not a Core Web Vitals result.']:ms<3000?['warn','Our audit server took '+ms+' ms to fetch the page. This single test is not a substitute for real-user performance data.']:['warn','Our audit server took '+ms+' ms to fetch the page. Investigate server response and confirm with field performance data.']);
  
  add('AEO','Structured data',types.size?['pass','Schema types found: '+[...types].slice(0,8).join(', ')+'. Confirm they match visible page content; markup does not guarantee a rich result or ranking.']:['warn','No JSON-LD structured data found. Add it only when a supported type accurately describes visible page content; it is not a ranking requirement.'],2);
  add('AEO','Question-style headings',qh>=2?['pass',qh+' question-style headings help organize the page.']:qh==1?['warn','One question-style heading found. Use question headings where they help visitors scan the page; they are optional.']:['warn','No question-style headings found. Add them only where they make the content easier to navigate; they are not required.']);
  add('AEO','Direct explanations',concise>=3?['pass',concise+' concise paragraphs detected. Short, direct explanations can improve clarity, but no fixed paragraph length is required.']:concise>=1?['warn',concise+' concise paragraph(s) detected. Consider answering important questions directly where useful; there is no required word range.']:['warn','No short explanatory paragraphs detected. Consider adding direct explanations where they help readers; no fixed answer length is required.']);
  add('AEO','Scannable formatting',lists?['pass',lists+' lists or tables found. Use them when they make information easier to understand.']:['warn','No lists or tables found. Add them only when they improve clarity; they are not required for rankings.'],0.5);
  add('AEO','Breadcrumb schema',types.has('BreadcrumbList')?['pass','BreadcrumbList schema found.']:['warn','Add BreadcrumbList schema to clarify page hierarchy.'],0.5);
  add('GEO','AI crawler access',!blocked.length?['pass','robots.txt does not block major AI crawlers ('+BOTS.join(', ')+').']:[blocked.length>2?'fail':'warn','Blocked in robots.txt: '+blocked.join(', ')+'. If intentional, ignore this; otherwise AI assistants may be unable to use or cite your pages.'],2);
  add('GEO','Server-rendered content',words>=150?['pass','Substantial text is in the raw HTML, which AI crawlers can read.']:nScripts>=5?['fail','Very little text in the raw HTML and many scripts. Most AI crawlers do not run JavaScript, so render key content on the server.']:['warn','Little text in the raw HTML ('+words+' words).'],2);
  add('GEO','Entity schema',['Organization','Person','LocalBusiness','WebSite','Product','SoftwareApplication','Article','BlogPosting'].some(t=>types.has(t))?['pass','Entity schema found.']:['warn','Add Organization, Person or Article schema so AI systems can identify who is behind the content.']);
  add('GEO','sameAs profile links',hasKey('sameAs')?['pass','sameAs links connect the entity to other profiles.']:['warn','Add sameAs links (LinkedIn, X, Wikipedia...) in schema to disambiguate your brand.'],0.5);
  const by=!!(mv('author')||hasKey('author')),dt=!!(hasKey('datePublished')||hasKey('dateModified')||mv('article:published_time','property')||mv('article:modified_time','property')||/<time[ >]/i.test(html));
  add('GEO','Author and freshness signals',by&&dt?['pass','Author and date signals found.']:by||dt?['warn',(by?'Author found but no publish or update date.':'Date found but no author.')+' Add both to show expertise and freshness.']:['warn','No author or date signals. Add a byline and publish or update dates.']);
  add('GEO','External references',out>=1?['pass',out+' external links found. Use references when they substantiate claims; no fixed number is required.']:['warn','No external references found. Cite reliable sources when they support factual claims; links are not a ranking requirement.'],0.5);
  add('GEO','Content completeness',words>=400?['pass',words+' words detected. Review whether the content is original, accurate and complete for its purpose; there is no preferred word count.']:['warn',words+' words detected. Check whether important context, examples and limitations are missing. Google does not prescribe a word count.']);
  add('GEO','llms.txt (experimental)',llms.ok?['pass','llms.txt found.']:['warn','No llms.txt. It is an emerging convention and no major AI provider has confirmed using it, so treat it as optional.'],0.5);
  const sc={};
  for(const c of ['SEO','AEO','GEO']){const a=C.filter(k=>k.cat==c);sc[c]=Math.round(100*a.reduce((s,k)=>s+k.w*(k.status=='pass'?1:k.status=='warn'?.5:0),0)/a.reduce((s,k)=>s+k.w,0))}
  res.json({finalUrl:fu,status:r.status,ms,words,scores:sc,bots,checks:C.map(k=>({cat:k.cat,status:k.status,title:k.title,detail:k.detail}))});
 }catch(e){
  res.status(500).json({error:e.name=='AbortError'?'The page took too long to respond.':e.message=='fetch failed'?'Could not reach that site.':e.message=='Invalid URL'?'That does not look like a valid URL.':e.message});
 }
};
