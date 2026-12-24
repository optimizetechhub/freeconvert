require('./_site4.js');
const h=require('./app.js'),S=require('./_site4.js'),SV=S.SV,KEYS=Object.keys(SV);
const band=`<div class='cta' style='text-align:left'><h2 style='margin-top:0'>Need help growing your business?</h2><p style='margin-left:0'>Beyond free tools, we offer affordable digital marketing, SEO, AEO, GEO, ads, web development, design, photography and videography for clients worldwide.</p><div class='row'><a class='go' href='/services'>View services and packages</a></div></div>`;
module.exports=(req,res)=>{
 const end=res.end.bind(res);
 res.end=chunk=>{
  if(typeof chunk!='string'||res.statusCode!=200||!chunk.startsWith('<!DOCTYPE'))return end(chunk);
  const slug=String(req.query.slug||'home'),o='https://'+S.hostOf(req);
  let html=chunk.replace("<a href='/blog'>Blog</a><a href='/support'>Support</a>",()=>"<a href='/services'>Services</a><a href='/blog'>Blog</a><a href='/support'>Support</a>");
  html=html.replace('<div><h4>Resources</h4>',()=>`<div><h4>Services</h4>${KEYS.map(k=>`<a href='/services/${k}'>${SV[k].n}</a>`).join('')}<a href='/services'>All services</a></div><div><h4>Resources</h4>`);
  let ld=null,kw='';
  const key=slug.startsWith('services/')?slug.slice(9):'';
  if(SV[key]){
   const s=SV[key],pr=s.p.map(x=>+x[1]),nl=s.n.toLowerCase();
   kw=nl+' services, affordable '+nl+', '+nl+' packages, hire '+nl+' expert, '+nl+' freelancer';
   ld={'@context':'https://schema.org','@graph':[{'@type':'Service','@id':o+'/services/'+key+'#service',name:s.n+' services',serviceType:s.n,description:s.d,areaServed:'Worldwide',url:o+'/services/'+key,provider:{'@type':'Organization',name:'OptimizeTechHub',url:o+'/'},offers:{'@type':'AggregateOffer',priceCurrency:'USD',lowPrice:Math.min(...pr),highPrice:Math.max(...pr),offerCount:pr.length}},{'@type':'FAQPage',mainEntity:s.f.map(x=>({'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}))}]};
  }else if(slug=='services'){
   kw='digital marketing services, seo services, aeo services, geo services, meta ads management, google ads management, web development, graphic design, wedding photography, videography';
   ld={'@context':'https://schema.org','@graph':[{'@type':'ItemList',itemListElement:KEYS.map((k,i)=>({'@type':'ListItem',position:i+1,url:o+'/services/'+k,name:SV[k].n}))}]};
  }
  if(ld)html=html.replace('</head>',()=>`<script type='application/ld+json'>${JSON.stringify(ld)}</script></head>`);
  if(kw&&!html.includes("name='keywords'"))html=html.replace("<link rel='stylesheet' href='/style.css'>",()=>`<meta name='keywords' content='${kw}'><link rel='stylesheet' href='/style.css'>`);
  if(slug=='home')html=html.replace('<h2>Why choose',()=>band+'<h2>Why choose');
  end(html);
 };
 return h(req,res);
};
