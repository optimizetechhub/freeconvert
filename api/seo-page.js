const S=require('./_site2.js'),h=require('./page.js'),P=S.PAGES,E=process.env;
const MOD='2026-12-24';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll("'",'&#39;').replaceAll('"','&quot;');
const M='https://developer.mozilla.org/en-US/docs/',GS='https://developers.google.com/search/docs/';
const SRC={
 'image-converter':[['MDN: HTMLCanvasElement.toBlob',M+'Web/API/HTMLCanvasElement/toBlob'],['Google: WebP image format','https://developers.google.com/speed/webp']],
 'image-compressor':[['web.dev: Learn Images','https://web.dev/learn/images'],['Google: WebP image format','https://developers.google.com/speed/webp']],
 'image-resizer':[['MDN: CanvasRenderingContext2D.drawImage',M+'Web/API/CanvasRenderingContext2D/drawImage'],['web.dev: Learn Images','https://web.dev/learn/images']],
 'favicon-generator':[['Google Search Central: Favicon guidelines',GS+'appearance/favicon-in-search'],['MDN: rel icon',M+'Web/HTML/Attributes/rel/icon']],
 'images-to-pdf':[['jsPDF on GitHub','https://github.com/parallax/jsPDF'],['MDN: HTMLCanvasElement.toDataURL',M+'Web/API/HTMLCanvasElement/toDataURL']],
 'pdf-to-images':[['PDF.js by Mozilla','https://mozilla.github.io/pdf.js/'],['MDN: Canvas API',M+'Web/API/Canvas_API']],
 'merge-pdf':[['pdf-lib documentation','https://pdf-lib.js.org/'],['PDF.js by Mozilla','https://mozilla.github.io/pdf.js/']],
 'split-pdf':[['pdf-lib documentation','https://pdf-lib.js.org/'],['PDF.js by Mozilla','https://mozilla.github.io/pdf.js/']],
 'seo-audit':[['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide'],['Google Search Central: Structured data intro',GS+'appearance/structured-data/intro-structured-data']],
 'keyword-research':[['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide'],['Google Search Central: Creating helpful content',GS+'fundamentals/creating-helpful-content']],
 'da-pa-checker':[['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide'],['Moz: Domain Authority','https://moz.com/learn/seo/domain-authority']],
 'robots-sitemap-generator':[['Google Search Central: Robots.txt introduction',GS+'crawling-indexing/robots/intro'],['Sitemaps protocol','https://www.sitemaps.org/protocol.html']],
 'llms-txt-generator':[['llms.txt proposal','https://llmstxt.org/'],['Google Search Central: Creating helpful content',GS+'fundamentals/creating-helpful-content']],
 'schema-generator':[['Google Search Central: Structured data intro',GS+'appearance/structured-data/intro-structured-data'],['Schema.org','https://schema.org/']],
 'meta-tag-generator':[['Google Search Central: Snippets',GS+'appearance/snippet'],['The Open Graph protocol','https://ogp.me/']],
 'utm-builder':[['Google Campaign URL Builder','https://ga-dev-tools.google/ga4/campaign-url-builder/'],['Google Search Central: SEO Starter Guide',GS+'fundamentals/seo-starter-guide']],
 'json-formatter':[['JSON.org','https://www.json.org/'],['MDN: JSON',M+'Web/JavaScript/Reference/Global_Objects/JSON']],
 'base64':[['MDN: Base64 glossary',M+'Glossary/Base64'],['RFC 4648','https://datatracker.ietf.org/doc/html/rfc4648']],
 'url-encoder':[['MDN: encodeURIComponent',M+'Web/JavaScript/Reference/Global_Objects/encodeURIComponent'],['RFC 3986','https://datatracker.ietf.org/doc/html/rfc3986']],
 'hash-generator':[['MDN: SubtleCrypto.digest',M+'Web/API/SubtleCrypto/digest'],['NIST: Hash functions','https://csrc.nist.gov/projects/hash-functions']],
 'qr-generator':[['QR Code by Denso Wave','https://www.qrcode.com/en/'],['QRious library on GitHub','https://github.com/neocotic/qrious']],
 'color-picker':[['MDN: CSS color values',M+'Web/CSS/color_value'],['WCAG: Contrast minimum','https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html']],
 'whatsapp-link-generator':[['WhatsApp Business','https://www.whatsapp.com/business/'],['ITU E.164 numbering plan','https://www.itu.int/rec/T-REC-E.164']],
 'gst-calculator':[['GST Portal (India)','https://www.gst.gov.in/'],['CBIC GST','https://cbic-gst.gov.in/']],
 'word-counter':[['Plain Language guidelines','https://www.plainlanguage.gov/'],['Google Search Central: Creating helpful content',GS+'fundamentals/creating-helpful-content']]
};
module.exports=(req,res)=>{
 const end=res.end.bind(res);
 res.end=chunk=>{
  if(typeof chunk!='string'||res.statusCode!=200||!chunk.startsWith('<!DOCTYPE'))return end(chunk);
  const slug=String(req.query.slug||'home'),p=P[slug];
  if(!p)return end(chunk);
  let html=chunk;
  const add=(find,rep)=>{html=html.replace(find,()=>rep)};
  const pageAuthor=p.kind=='guide'?'Ananta Pradhan':S.NAME;
  add("<link rel='stylesheet' href='/style.css'>",`<meta name='author' content='${esc(pageAuthor)}'><link rel='stylesheet' href='/style.css'>`);
  add('max-image-preview:large','max-snippet:-1,max-image-preview:large,max-video-preview:-1');
  if(p.kind=='tool'){
   const src=SRC[slug]||[];
   add('<h2>Related</h2>',`${src.length?`<h2>Sources and further reading</h2><ul>${src.map(x=>`<li><a href='${x[1]}' rel='noopener'>${esc(x[0])}</a></li>`).join('')}</ul>`:''}<p class='by'>Last updated: <time datetime='${MOD}'>24 December 2026</time></p><h2>Related</h2>`);
   add('"@type":"WebApplication",','"@type":"WebApplication","dateModified":"'+MOD+'",');
  }
  if(E.SAME_AS){const l=E.SAME_AS.split(',').map(x=>x.trim()).filter(Boolean);if(l.length)add('"@type":"Organization",','"@type":"Organization","sameAs":'+JSON.stringify(l)+',')}
  end(html);
 };
 return h(req,res);
};
