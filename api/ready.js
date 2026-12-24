require('./_site5.js');
const h=require('./fx.js'),S=require('./_site5.js'),EX=S.EX,NEWP=S.NEWPOSTS;
module.exports=(req,res)=>{
 const end=res.end.bind(res);
 res.end=chunk=>{
  if(typeof chunk!='string'||res.statusCode!=200||!chunk.startsWith('<!DOCTYPE'))return end(chunk);
  const slug=String(req.query.slug||'home');
  let html=chunk;
  if(EX[slug])html=html.replace('<h2>Tips</h2>',()=>`<h2>Worked example</h2>${EX[slug][0]}<h2>How to read the results</h2>${EX[slug][1]}<h2>Tips</h2>`);
  if(NEWP.includes(slug))html=html.replace('Published 22 November 2026','Published 9 December 2026');
  if(slug=='about')html=html.replace('<h2>Our principles</h2>',()=>S.ABOUT+'<h2>Our principles</h2>');
  if(slug=='privacy-policy')html=html.replace('<h2>Your rights</h2>',()=>S.PRIV+'<h2>Your rights</h2>').replace('Last updated: 22 November 2026','Last updated: 24 December 2026');
  html=html.replace(/href='[/]contact[?]service=([^'#]*)#inquiry'/g,(m,s)=>"href='/contact#inquiry-"+s+"'");
  html=html.replace(/<h4>/g,"<div class='fh' style='font-weight:700;margin:0 0 8px'>").replace(/<[/]h4>/g,'</div>');
  end(html);
 };
 return h(req,res);
};
