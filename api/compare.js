const dns=require('dns').promises,net=require('net');
const UA='Mozilla/5.0 (compatible; FreeConvertCompare/1.0)';
const priv=ip=>{
 if(net.isIPv6(ip)){const s=ip.toLowerCase();return s=='::1'||s=='::'||s.startsWith('fc')||s.startsWith('fd')||s.startsWith('fe80')||(s.startsWith('::ffff:')&&priv(s.slice(7)))}
 const p=ip.split('.').map(Number);
 return p[0]==10||p[0]==127||p[0]==0||(p[0]==169&&p[1]==254)||(p[0]==172&&p[1]>=16&&p[1]<=31)||(p[0]==192&&p[1]==168)||(p[0]==100&&p[1]>=64&&p[1]<=127);
};
async function safe(u){
 const x=new URL(u);
 if(x.protocol!='http:'&&x.protocol!='https:')throw new Error('Only http and https URLs can be compared.');
 const h=x.hostname.replaceAll('[','').replaceAll(']','');
 const ips=net.isIP(h)?[h]:(await dns.lookup(h,{all:true})).map(a=>a.address);
 if(!ips.length||ips.some(priv))throw new Error('That address cannot be compared.');
}
async function get(u){
 for(let i=0;i<5;i++){
  await safe(u);
  const ac=new AbortController(),t=setTimeout(()=>ac.abort(),9000);
  try{
   const r=await fetch(u,{redirect:'manual',signal:ac.signal,headers:{'User-Agent':UA,'Accept':'text/html'}});
   const loc=r.headers.get('location');
   if(r.status>=300&&r.status<400&&loc){u=new URL(loc,u).href;continue}
   if(r.status>=400)throw new Error('A page returned HTTP '+r.status+'.');
   let s='',n=0;
   if(r.body){const rd=r.body.getReader(),d=new TextDecoder();for(;;){const a=await rd.read();if(a.done)break;n+=a.value.length;s+=d.decode(a.value,{stream:true});if(n>1500000){await rd.cancel();break}}}
   return {u,html:s};
  }finally{clearTimeout(t)}
 }
 throw new Error('Too many redirects.');
}
const strip=s=>s.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
async function page(u){
 u=String(u||'').trim();
 if(!u.includes('://'))u='https://'+u;
 new URL(u);
 const g=await get(u);
 const tm=g.html.match(/<title[^>]*>([^]*?)<[/]title>/i);
 const body=g.html.replace(/<(script|style|noscript|svg|nav|footer|header|form)[^>]*>[^]*?<[/]\1>/gi,' ');
 return {url:g.u,title:tm?strip(tm[1]).slice(0,120):'',text:strip(body).slice(0,60000)};
}
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 try{
  const [a,b]=await Promise.all([page(req.query.a),page(req.query.b)]);
  res.json({a,b});
 }catch(e){
  res.status(500).json({error:e.name=='AbortError'?'A page took too long to respond.':e.message=='fetch failed'?'Could not reach one of the sites.':e.message=='Invalid URL'?'One of the URLs does not look valid.':e.message});
 }
};
