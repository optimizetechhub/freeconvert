require('./_site3.js');
const h=require('./partner.js'),S=require('./_site3.js'),P=S.PAGES;
const THEME=`:root{--bg:#f4f7f6;--card:#fff;--text:#0f2421;--muted:#4e635e;--line:#d9e4e0;--accent:#0f766e;--accent-t:#fff;--soft:#e4f3ef;--amber:#d97706}@media (prefers-color-scheme:dark){:root:not([data-theme='light']){--bg:#0a1412;--card:#11201d;--text:#e6f2ef;--muted:#93aea7;--line:#213632;--accent:#2dd4bf;--accent-t:#04201b;--soft:#13302a;--amber:#fbbf24}}body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}h1{font-weight:800;letter-spacing:-.02em;line-height:1.15}h1::after{content:'';display:block;width:56px;height:4px;border-radius:4px;background:linear-gradient(90deg,var(--accent),var(--amber));margin-top:10px}h2{letter-spacing:-.01em}.card,.tile,details{box-shadow:0 1px 2px rgba(15,36,33,.06)}.tile{transition:transform .15s,border-color .15s,box-shadow .15s}a.tile:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(15,118,110,.16)}.top{max-width:none;background:var(--card);border-bottom:1px solid var(--line);padding-left:max(16px,calc((100% - 960px)/2));padding-right:max(16px,calc((100% - 960px)/2))}.mega .mp{left:max(12px,calc((100% - 960px)/2));right:max(12px,calc((100% - 960px)/2))}.ticker span{background:var(--amber);color:#1b1200}.cta{background:linear-gradient(135deg,var(--soft),var(--card));border-color:var(--accent)}.drop:hover,.drop.over{background:var(--soft);border-color:var(--accent)}.foot{border-top:3px solid var(--accent)}`;
const KW={
 'seo-content-brief':'seo content brief generator, content brief template, seo outline generator, keyword to outline, content planning tool',
 'technical-seo-checklist':'technical seo checklist, seo checklist, site audit checklist, core web vitals checklist, ai search readiness checklist',
 'duplicate-content-checker':'duplicate content checker, plagiarism checker free, compare two texts, compare two urls, content similarity checker',
 'classified-ad-generator':'classified ad generator, olx ad writer, classified ad template, sell item ad text, free ad copy generator',
 'business-listing-generator':'business listing generator, nap generator, local citation checklist, localbusiness schema, business description generator',
 'aspect-ratio-image-generator':'aspect ratio image generator, social media image sizes, gradient background generator, 9:16 background, banner generator',
 'shorts-video-maker':'shorts video maker, free reels maker, vertical video maker, photo to video, youtube shorts maker'
};
const GS='https://developers.google.com/search/docs/',M='https://developer.mozilla.org/en-US/docs/';
const SRC={
 'seo-content-brief':[['Google Search Central: Creating helpful content',GS+'fundamentals/creating-helpful-content'],['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide']],
 'technical-seo-checklist':[['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide'],['web.dev: Core Web Vitals','https://web.dev/articles/vitals']],
 'duplicate-content-checker':[['Google Search Central: Consolidate duplicate URLs',GS+'crawling-indexing/consolidate-duplicate-urls'],['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide']],
 'classified-ad-generator':[['FTC: Advertising and marketing guidance','https://www.ftc.gov/business-guidance/advertising-marketing'],['National Cyber Crime Reporting Portal (India)','https://cybercrime.gov.in/']],
 'business-listing-generator':[['Google Business Profile Help','https://support.google.com/business/'],['Schema.org: LocalBusiness','https://schema.org/LocalBusiness']],
 'aspect-ratio-image-generator':[['MDN: Canvas API',M+'Web/API/Canvas_API'],['The Open Graph protocol','https://ogp.me/']],
 'shorts-video-maker':[['MDN: MediaRecorder',M+'Web/API/MediaRecorder'],['MDN: HTMLCanvasElement.captureStream',M+'Web/API/HTMLCanvasElement/captureStream']]
};
module.exports=(req,res)=>{
 const end=res.end.bind(res);
 res.end=chunk=>{
  if(typeof chunk!='string'||res.statusCode!=200||!chunk.startsWith('<!DOCTYPE'))return end(chunk);
  const slug=String(req.query.slug||'home'),p=P[slug];
  let html=chunk.replaceAll('#4f46e5','#0d9488').replaceAll('%234f46e5','%230d9488');
  html=html.replace('</head>',()=>'<style>'+THEME+'</style></head>');
  if(p&&p.js==3){
   html=html.replace("src='/tools.js'","src='/tools3.js'");
   if(KW[slug]&&!html.includes("name='keywords'"))html=html.replace("<link rel='stylesheet' href='/style.css'>",()=>`<meta name='keywords' content='${KW[slug]}'><link rel='stylesheet' href='/style.css'>`);
   if(SRC[slug])html=html.replace("<p class='by'>Last updated:",()=>`<h2>Sources and further reading</h2><ul>${SRC[slug].map(x=>`<li><a href='${x[1]}' rel='noopener'>${x[0]}</a></li>`).join('')}</ul><p class='by'>Last updated:`);
  }
  end(html);
 };
 return h(req,res);
};
