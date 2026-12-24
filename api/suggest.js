const UA='Mozilla/5.0 (compatible; FreeConvertBot/1.0)';
const L='abcdefghijklmnopqrstuvwxyz'.split('');
const Q=['what','how','why','when','where','who','which','can','is','are','does','should'];
const M=['best','vs','for','near me','free','online','cost','alternative'];
async function sg(q,gl,hl){
 const r=await fetch('https://suggestqueries.google.com/complete/search?client=firefox&hl='+hl+'&gl='+gl+'&q='+encodeURIComponent(q),{headers:{'User-Agent':UA}});
 if(!r.ok)throw new Error('HTTP '+r.status);
 const j=JSON.parse(await r.text());
 return Array.isArray(j[1])?j[1]:[];
}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','s-maxage=3600');
 const q=String(req.query.q||'').trim().slice(0,80),gl=String(req.query.gl||'us').slice(0,2).toLowerCase(),hl=String(req.query.hl||'en').slice(0,5);
 if(!q)return res.status(400).json({error:'Enter a seed keyword.'});
 const jobs=[['core',q],...Q.map(w=>['questions',w+' '+q]),...M.map(w=>['modifiers',q+' '+w]),...L.map(c=>['alphabet',q+' '+c])];
 const out={core:[],questions:[],modifiers:[],alphabet:[]},seen=new Set([q.toLowerCase()]);
 let fail=0;
 for(let i=0;i<jobs.length;i+=10){
  const part=jobs.slice(i,i+10),rs=await Promise.allSettled(part.map(j=>sg(j[1],gl,hl)));
  rs.forEach((r,k)=>{
   if(r.status!='fulfilled'){fail++;return}
   for(const s of r.value){const t=String(s).trim(),key=t.toLowerCase();if(!t||seen.has(key))continue;seen.add(key);out[part[k][0]].push(t)}
  });
 }
 if(fail==jobs.length)return res.status(502).json({error:'Google suggestions are unavailable right now. Try again shortly.'});
 res.json({seed:q,groups:out,total:seen.size-1});
};
