module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','s-maxage=3600');
 try{
  let u=String(req.query.url||'').trim();
  if(!u)return res.status(400).json({error:'Enter a domain or URL.'});
  if(!u.includes('://'))u='https://'+u;
  const url=new URL(u);
  const id=process.env.MOZ_ACCESS_ID,sec=process.env.MOZ_SECRET_KEY,opr=process.env.OPR_API_KEY;
  if(id&&sec){
   const r=await fetch('https://lsapi.seomoz.com/v2/url_metrics',{method:'POST',headers:{'Authorization':'Basic '+Buffer.from(id+':'+sec).toString('base64'),'Content-Type':'application/json'},body:JSON.stringify({targets:[url.href]})});
   const j=await r.json().catch(()=>({}));
   if(!r.ok)return res.status(502).json({error:'Moz API error: '+(j.message||r.status)});
   const m=(j.results||[])[0]||{};
   return res.json({configured:true,provider:'Moz',target:url.href,metrics:[
    {label:'Domain Authority (DA)',value:m.domain_authority},
    {label:'Page Authority (PA)',value:m.page_authority},
    {label:'Spam Score',value:m.spam_score},
    {label:'Linking root domains (to site)',value:m.root_domains_to_root_domain},
    {label:'Linking root domains (to page)',value:m.root_domains_to_page}
   ]});
  }
  if(opr){
   const r=await fetch('https://openpagerank.com/api/v1.0/getPageRank?domains%5B0%5D='+encodeURIComponent(url.hostname),{headers:{'API-OPR':opr}});
   const j=await r.json().catch(()=>({}));
   if(!r.ok)return res.status(502).json({error:'Open PageRank error: '+r.status});
   const m=((j.response||[])[0])||{};
   return res.json({configured:true,provider:'Open PageRank',target:url.hostname,metrics:[
    {label:'Open PageRank (0-10)',value:m.page_rank_decimal},
    {label:'Global rank',value:m.rank}
   ]});
  }
  res.json({configured:false});
 }catch(e){res.status(500).json({error:e.message=='Invalid URL'?'That does not look like a valid domain or URL.':e.message})}
};
