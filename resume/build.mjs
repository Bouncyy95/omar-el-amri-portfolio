// Rebuilds both CV PDFs in src/assets/ from the CONTENT objects in content.mjs.
// English -> EL_AMRI_OMAR_Resume.pdf, German -> EL_AMRI_OMAR_Lebenslauf.pdf.
// See resume/README.md. Edit CONTENT.en and CONTENT.de together.
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';
import {page,CONTENT} from './content.mjs';
const dir=path.dirname(fileURLToPath(import.meta.url));
const {chromium}=await import('playwright-core').catch(()=>import('playwright'));

const b=await chromium.launch({channel:'chrome'}).catch(()=>chromium.launch());
let ok=true;
for(const C of [CONTENT.en,CONTENT.de]){
  const p=await b.newPage();
  await p.setContent(page(C),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  await p.emulateMedia({media:'print'});await p.setViewportSize({width:Math.floor((595.3-65.5)*96/72),height:1000});
  const over=(await p.evaluate(()=>{const W=document.documentElement.clientWidth;return [...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<-0.5||r.right>W+0.5)}).map(e=>e.outerHTML.slice(0,60))})).filter(h=>!h.startsWith('<img'));
  if(over.length) console.log(`[${C.lang}] overflow`,over);
  const out=path.join(dir,'../src/assets/'+C.out);
  await p.pdf({path:out,preferCSSPageSize:true,printBackground:true,tagged:true});
  await p.close();
  const pages=(fs.readFileSync(out,'latin1').match(/\/Type[\s]*\/Page[^s]/g)||[]).length;
  if(pages!==1) ok=false;
  console.log(pages===1?`OK [${C.lang}]: 1 page → ${out}`:`WARNING [${C.lang}]: ${pages} pages — tighten spacing (C.squeeze) for this language`);
}
await b.close();
process.exit(ok?0:1);
