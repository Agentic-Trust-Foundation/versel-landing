import fs from 'node:fs';import http from 'node:http';import path from 'node:path';import assert from 'node:assert/strict';import chromium from '@sparticuz/chromium';import puppeteer from 'puppeteer-core';
const root=path.resolve('dist');const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost');const p=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);res.end('Not found');return;}res.setHeader('content-type',mime[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;let browser;
try{
 browser=await puppeteer.launch({args:chromium.args,executablePath:await chromium.executablePath(),headless:true,defaultViewport:{width:1440,height:900}});
 const page=await browser.newPage();let errors=[],failed=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.url().startsWith(origin)&&r.status()>=400)failed.push(r.status()+' '+r.url().slice(origin.length))});
 for(const c of [{lang:'en',theme:'light',w:1440,h:900},{lang:'fa',theme:'light',w:390,h:844},{lang:'fa',theme:'dark',w:1440,h:900},{lang:'en',theme:'dark',w:390,h:844}]){
  await page.setViewport({width:c.w,height:c.h});
  const setup=await page.evaluateOnNewDocument(theme=>{localStorage.setItem('agentic-light-first-v18','1');localStorage.setItem('agentic-theme',theme)},c.theme);
  errors=[];failed=[];await page.goto(origin+'/?lang='+c.lang,{waitUntil:'domcontentloaded',timeout:30000});
  try{await page.waitForSelector('#app .brand',{visible:true,timeout:12000});await page.waitForSelector('#hub .section-head h2',{timeout:12000});}catch(e){console.error('[browser-failed] '+JSON.stringify({errors,failed,body:await page.evaluate(()=>document.body.innerText.slice(0,200))}));throw e}
  await new Promise(r=>setTimeout(r,450));
  const result=await page.evaluate(()=>{const b=document.querySelector('#app .brand>svg'),h=document.querySelector('#hub .section-head h2'),f=document.querySelector('footer .footer-brand-mark img');return {lang:document.documentElement.lang,theme:document.documentElement.dataset.theme,body:document.body.innerText.length,sections:document.querySelectorAll('#app section').length,header:b&&getComputedStyle(b).backgroundImage,headerVisible:!!(b&&b.getBoundingClientRect().width),hub:h&&getComputedStyle(h,'::before').maskImage,footer:!!(f&&f.complete&&f.naturalWidth),favicon:document.querySelector('link[rel=icon]')?.getAttribute('href'),graphs:document.querySelectorAll('.react-flow,[data-graph],.diagram').length}});
  console.log('[browser-smoke] '+JSON.stringify({case:c,result,errors,failed}));
  assert(result.body>500&&result.sections>=5,'Main application did not render');
  assert(result.lang===c.lang&&result.theme===c.theme,'Language/theme mismatch');
  assert(result.headerVisible&&result.header.includes('agentic-systems.svg'),'Systems logo not visible');
  assert(result.hub.includes('agentic-hub.svg'),'Hub mark absent');
  assert(result.footer,'Footer image not loaded');
  assert(result.favicon==='/agentic-systems.svg');
  await page.evaluate(()=>document.querySelector('#hub').scrollIntoView({behavior:'instant'}));
  await new Promise(r=>setTimeout(r,500));
  const graph=await page.evaluate(()=>({hubText:document.querySelector('#hub').innerText.length,graphContainers:document.querySelectorAll('#hub [data-graph],#hub .diagram,#hub .react-flow,#hub svg').length,scrollY:window.scrollY}));
  console.log('[hub-scroll] '+JSON.stringify(graph));assert(graph.hubText>30,'Hub disappeared after scroll');
  assert.deepEqual(errors,[],'Uncaught browser errors');assert.deepEqual(failed,[],'Local requests failed');
  await page.removeScriptToEvaluateOnNewDocument(setup.identifier);
 }
 console.log('[browser-smoke] PASS: Chromium actual rendering, four language/theme/viewport combinations.');
}finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
