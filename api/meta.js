const fs=require('fs'),path=require('path');
const S=require('./_site5.js'),{E,NAME,PAGES}=S;
const AI=['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-User','Claude-SearchBot','PerplexityBot','Perplexity-User','Google-Extended','Applebot-Extended'];
const LAST='2026-12-24';
const SUM='Free browser-based tools to convert and compress images, work with PDFs, audit pages for SEO, AEO and GEO, and handle developer and business tasks. Image and PDF files are processed locally in the browser and are not uploaded. The site also lists digital marketing, SEO, web development, design, photography and videography services for clients worldwide.';
const md=h=>String(h).replace(/<h2>/g,'\n### ').replace(/<[/]h2>/g,'\n').replace(/<li>/g,'- ').replace(/<[/]li>/g,'\n').replace(/<[/]p>/g,'\n\n').replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'");
const TOKEN='Zq7mK2vP9xLd4RtW8nBe';
const crcT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=crcT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zip(files){
 const parts=[],cen=[];let off=0;
 for(const f of files){
  const nb=Buffer.from(f[0]),buf=f[1],c=crc(buf);
  const h=Buffer.alloc(30);h.writeUInt32LE(0x04034b50,0);h.writeUInt16LE(20,4);h.writeUInt16LE(0x0800,6);h.writeUInt16LE(0,8);h.writeUInt16LE(0,10);h.writeUInt16LE(0x21,12);h.writeUInt32LE(c,14);h.writeUInt32LE(buf.length,18);h.writeUInt32LE(buf.length,22);h.writeUInt16LE(nb.length,26);h.writeUInt16LE(0,28);
  parts.push(h,nb,buf);
  const e=Buffer.alloc(46);e.writeUInt32LE(0x02014b50,0);e.writeUInt16LE(20,4);e.writeUInt16LE(20,6);e.writeUInt16LE(0x0800,8);e.writeUInt16LE(0,10);e.writeUInt16LE(0,12);e.writeUInt16LE(0x21,14);e.writeUInt32LE(c,16);e.writeUInt32LE(buf.length,20);e.writeUInt32LE(buf.length,24);e.writeUInt16LE(nb.length,28);e.writeUInt32LE(off,42);
  cen.push(e,nb);off+=30+nb.length+buf.length;
 }
 const cd=Buffer.concat(cen),end=Buffer.alloc(22);
 end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(files.length,8);end.writeUInt16LE(files.length,10);end.writeUInt32LE(cd.length,12);end.writeUInt32LE(off,16);
 return Buffer.concat([...parts,cd,end]);
}
const README=`FreeConvertSEO site source\n\nHow it is organised\n- vercel.json: routes, redirects and headers. Every page request is rewritten to /api/ready.\n- api/page.js: base page template (header, footer, tool and article pages).\n- api/_site.js to api/_site5.js: page registry and content (tools, services, guides and legal pages). api/editorial.js contains the long-form blog article bodies, and api/tool-guidance.js contains tool-specific examples and limitations.\n- api/seo-page.js, partner.js, app.js, svc.js, fx.js, ready.js: layers that wrap the page output (SEO tags, theme, services, icons and hero, extra content).\n- api/meta.js: robots.txt, sitemap.xml, llms.txt, llms-full.txt, ads.txt.\n- api/audit.js, suggest.js, compare.js, authority.js: server tools.\n- tools.js, tools2.js, tools3.js: browser tools. contact.js: contact form. site.js: cookie consent and analytics. fx.js and fx.css: menu, animation, hero and footer styles. style.css: base styles.\n\nSEO, editorial and AdSense notes\n- The 11 revised blog articles are in api/editorial.js. Original publication dates are retained and modified dates are set to 24 December 2026. Tool-specific examples and limitations are in api/tool-guidance.js.\n- Set SITE_NAME=FreeConvertSEO in Vercel. Set ADSENSE_CLIENT=ca-pub-8579722999632863 when ready to connect the site in AdSense.\n- /ads.txt is generated from ADSENSE_CLIENT. Verify it after configuration.\n- The bundled cookie banner uses Google Consent Mode defaults but is not a Google-certified IAB TCF CMP. Before serving personalized ads to EEA, UK or Swiss visitors, configure a Google-certified CMP integrated with IAB TCF or Google's certified Privacy & messaging option.\n- Keep existing GA_MEASUREMENT_ID, GSC_VERIFICATION and contact-form environment variables intact. Verify values and privacy disclosures before deployment.\n- This is a prepared source revision, not a live deployment. Run tests before production.\n\nEnvironment variables (Vercel project settings): SITE_NAME, CONTACT_EMAIL, GSC_VERIFICATION, GA_MEASUREMENT_ID, ADSENSE_CLIENT, WEB3FORMS_KEY, SAME_AS, MOZ_ACCESS_ID, MOZ_SECRET_KEY, OPR_API_KEY.\n`;
function sources(){
 return [
  ['README.txt',Buffer.from(README)],
  ['REVIEW-REPORT.txt',fs.readFileSync(path.join(__dirname,'..','REVIEW-REPORT.txt'))],
  ['vercel.json',fs.readFileSync(path.join(__dirname,'..','vercel.json'))],
  ['api/_site.js',fs.readFileSync(path.join(__dirname,'_site.js'))],
  ['api/_site2.js',fs.readFileSync(path.join(__dirname,'_site2.js'))],
  ['api/_site3.js',fs.readFileSync(path.join(__dirname,'_site3.js'))],
  ['api/_site4.js',fs.readFileSync(path.join(__dirname,'_site4.js'))],
  ['api/_site5.js',fs.readFileSync(path.join(__dirname,'_site5.js'))],
  ['api/editorial.js',fs.readFileSync(path.join(__dirname,'editorial.js'))],
  ['api/tool-guidance.js',fs.readFileSync(path.join(__dirname,'tool-guidance.js'))],
  ['api/app.js',fs.readFileSync(path.join(__dirname,'app.js'))],
  ['api/audit.js',fs.readFileSync(path.join(__dirname,'audit.js'))],
  ['api/authority.js',fs.readFileSync(path.join(__dirname,'authority.js'))],
  ['api/compare.js',fs.readFileSync(path.join(__dirname,'compare.js'))],
  ['api/fx.js',fs.readFileSync(path.join(__dirname,'fx.js'))],
  ['api/meta.js',fs.readFileSync(path.join(__dirname,'meta.js'))],
  ['api/page.js',fs.readFileSync(path.join(__dirname,'page.js'))],
  ['api/partner.js',fs.readFileSync(path.join(__dirname,'partner.js'))],
  ['api/ready.js',fs.readFileSync(path.join(__dirname,'ready.js'))],
  ['api/seo-page.js',fs.readFileSync(path.join(__dirname,'seo-page.js'))],
  ['api/suggest.js',fs.readFileSync(path.join(__dirname,'suggest.js'))],
  ['api/svc.js',fs.readFileSync(path.join(__dirname,'svc.js'))],
  ['contact.js',fs.readFileSync(path.join(__dirname,'..','contact.js'))],
  ['fx.css',fs.readFileSync(path.join(__dirname,'..','fx.css'))],
  ['fx.js',fs.readFileSync(path.join(__dirname,'..','fx.js'))],
  ['site.js',fs.readFileSync(path.join(__dirname,'..','site.js'))],
  ['style.css',fs.readFileSync(path.join(__dirname,'..','style.css'))],
  ['tools.js',fs.readFileSync(path.join(__dirname,'..','tools.js'))],
  ['tools2.js',fs.readFileSync(path.join(__dirname,'..','tools2.js'))],
  ['tools3.js',fs.readFileSync(path.join(__dirname,'..','tools3.js'))]
 ];
}
module.exports=(req,res)=>{
 const f=String(req.query.f||''),host=S.hostOf(req),o='https://'+host;
 if(f=='src'){
  if(req.query.t!==TOKEN){res.statusCode=404;return res.end('Not found')}
  try{
   const z=zip(sources());
   res.setHeader('Content-Type','application/zip');
   res.setHeader('Content-Disposition','attachment; filename=freeconvert-source.zip');
   res.setHeader('Cache-Control','no-store');
   return res.end(z);
  }catch(e){res.statusCode=500;return res.end('Could not build the archive: '+e.message)}
 }
 res.setHeader('Cache-Control','public, s-maxage=3600');
 const txt=s=>{res.setHeader('Content-Type','text/plain; charset=utf-8');return res.end(s)};
 if(f=='robots'){
  return txt('# '+NAME+' robots.txt\nUser-agent: *\nAllow: /\nDisallow: /api/\n\n# AI search and assistant crawlers are welcome\n'+AI.map(b=>'User-agent: '+b).join('\n')+'\nAllow: /\nDisallow: /api/\n\nSitemap: '+o+'/sitemap.xml\n');
 }
 if(f=='sitemap'){
  res.setHeader('Content-Type','application/xml; charset=utf-8');
  return res.end(`<?xml version='1.0' encoding='UTF-8'?>\n<urlset xmlns='http://www.sitemaps.org/schemas/sitemap/0.9'>\n${S.slugs().map(s=>`<url><loc>${o}${S.path(s)}</loc><lastmod>${PAGES[s].modified||PAGES[s].date||LAST}</lastmod></url>`).join('\n')}\n</urlset>\n`);
 }
 if(f=='llms'){
  const ok=s=>PAGES[s]&&!S.hidden(s),line=s=>`- [${PAGES[s].h}](${o}${S.path(s)}): ${PAGES[s].d}`;
  const secs=S.CATS.map(c=>`## ${PAGES[c[0]].h}\n${c[1].filter(ok).map(line).join('\n')}`).join('\n\n');
  const keys=Object.keys(PAGES),blog=keys.filter(s=>s.startsWith('blog/')),svc=keys.filter(s=>s.startsWith('services')),info=['about','support','contact','privacy-policy','terms'];
  return txt(`# ${NAME}\n\n> ${SUM}\n\n${secs}\n\n## Services\n${svc.map(line).join('\n')}\n\n## Guides\n${blog.map(line).join('\n')}\n\n## Optional\n- [Full content of tools, guides and services](${o}/llms-full.txt): one long text file with the key content of the site\n${info.map(line).join('\n')}\n`);
 }
 if(f=='llmsfull'){
  const out=['# '+NAME+' (full content)','','> '+SUM,''];
  for(const s of S.slugs()){
   const p=PAGES[s];
   if(!p||!(p.kind=='tool'||p.kind=='guide'))continue;
   out.push('## '+p.h,'URL: '+o+S.path(s),'',p.d,'');
   if(p.kind=='tool')out.push(...p.i,'','How to use:',...p.s.map((x,i)=>(i+1)+'. '+x),'','Tips:',...p.tips.map(x=>'- '+x),'','FAQ:',...p.f.map(x=>'Q: '+x[0]+'\nA: '+x[1]),'');
   else out.push(md(p.body).trim(),'');
  }
  for(const k of Object.keys(S.SV)){
   const v=S.SV[k];
   out.push('## '+v.h,'URL: '+o+'/services/'+k,'',v.d,'',...v.i,'','What you get:',...v.g.map(x=>'- '+x),'','FAQ:',...v.f.map(x=>'Q: '+x[0]+'\nA: '+x[1]),'');
  }
  return txt(out.join('\n'));
 }
 if(f=='ads'){
  const c=E.ADSENSE_CLIENT||'';
  if(!c){res.statusCode=404;return res.end('Not found')}
  return txt('google.com, '+c.replace('ca-','')+', DIRECT, f08c47fec0942fa0\n');
 }
 res.statusCode=404;res.end('Not found');
};
