import fs from 'node:fs';import assert from 'node:assert/strict';
const jf='public/agentic-contact.js',cf='public/agentic-contact.css';
let js=fs.readFileSync(jf,'utf8'),css=fs.readFileSync(cf,'utf8');
function replace(a,b){assert(js.includes(a),'Missing expected original: '+a);js=js.replace(a,()=>b)}
replace("note:'ارسال از طریق برنامه ایمیل شما انجام می‌شود.',done:'پیش‌نویس درخواست آماده است. ارسال را در برنامه ایمیل خود تأیید کنید.'","note:'',done:'درخواست شما با موفقیت ارسال شد.',sending:'در حال ارسال…',failure:'ارسال درخواست انجام نشد. دوباره تلاش کنید یا از طریق ایمیل با ما در ارتباط باشید.',limit:'لطفاً کمی بعد دوباره تلاش کنید.'");
replace("note:'Your email app will open to send your request.',done:'Your request draft is ready. Confirm sending in your email app.'","note:'',done:'Your request has been sent.',sending:'Sending…',failure:'Your request could not be sent. Please try again or email us directly.',limit:'Please try again a little later.'");
replace('<p class="as-contact-note" data-as-t="note"></p>','<div class="as-trap" aria-hidden="true"><label>Website<input name="website" type="text" tabindex="-1" autocomplete="off"></label></div>');
replace("if(status.classList.contains('as-show'))status.textContent=t[l].done;","if(status.classList.contains('as-show'))status.textContent=t[l][status.dataset.message||'done'];");
const re=/form\.addEventListener\('submit',e=>\{e\.preventDefault\(\);if\(!form\.reportValidity\(\)\)return;[\s\S]*?window\.location\.href=url;\s*\}\);/;
assert(re.test(js),'Legacy email handler not found');
const submit="let busy=false,requestId='',lastPayload='';form.addEventListener('submit',async e=>{e.preventDefault();if(busy||!form.reportValidity())return;const values=new FormData(form),l=lang(),selected=root.querySelector('.as-topic[aria-pressed=\"true\"]').dataset.topic;const payload={name:String(values.get('name')||''),email:String(values.get('email')||''),phone:String(values.get('phone')||''),message:String(values.get('message')||''),website:String(values.get('website')||''),topic:selected,lang:l};const fingerprint=JSON.stringify(payload);if(lastPayload!==fingerprint||!requestId){requestId=crypto.randomUUID();lastPayload=fingerprint}const status=root.querySelector('.as-status'),button=root.querySelector('.as-send'),label=button.querySelector('span');function show(type){status.dataset.message=type;status.textContent=t[lang()][type];status.classList.add('as-show');status.classList.toggle('as-error',type==='failure'||type==='limit')}busy=true;button.disabled=true;label.textContent=t[l].sending;status.classList.remove('as-show');try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...payload,requestId}),signal:AbortSignal.timeout(30000)});const result=await r.json().catch(()=>({}));if(!r.ok||result.ok!==true){show(r.status===429?'limit':'failure');return}show('done');form.reset();lastPayload='';requestId=''}catch{show('failure')}finally{busy=false;button.disabled=false;label.textContent=t[lang()].send}});";
js=js.replace(re,()=>submit);
fs.writeFileSync(jf,js);
css+='\n#app .as-trap{position:absolute!important;left:-10000px!important;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}\n#app .as-send:disabled{opacity:.7;cursor:wait}\n#app .as-status.as-error{background:#fff4f3;color:#9d2c2a;border-color:#efc5c2}\n';
fs.writeFileSync(cf,css);
let smoke=fs.readFileSync('browser-smoke.mjs','utf8');
smoke=smoke.replace("form.querySelectorAll('input,textarea').length","form.querySelectorAll('.as-control').length");
const needle="await page.removeScriptToEvaluateOnNewDocument(setup.identifier);";
assert(smoke.includes(needle));
const extra=[
"await page.evaluate(()=>{window.__contactTest=[];const original=window.fetch;window.fetch=async (url,options)=>{if(url==='/api/contact'){window.__contactTest.push(JSON.parse(options.body));return new Response(JSON.stringify(window.__contactTest.length===1?{ok:false,error:'send_failed'}:{ok:true,reference:'mock-check'}),{status:window.__contactTest.length===1?502:200,headers:{'Content-Type':'application/json'}})}return original(url,options)};const f=document.querySelector('#as-request');f.querySelector('#as-name').value='QA';f.querySelector('#as-email').value='qa@example.com';f.querySelector('#as-message').value='Form flow validation';f.requestSubmit()});",
"await page.waitForFunction(()=>document.querySelector('.as-status').dataset.message==='failure');",
"assert(await page.$eval('#as-message',x=>x.value)==='Form flow validation','Failed request lost form input');",
"await page.evaluate(()=>document.querySelector('#as-request').requestSubmit());await page.waitForFunction(()=>document.querySelector('.as-status').dataset.message==='done');",
"const submitted=await page.evaluate(()=>({calls:window.__contactTest,empty:!document.querySelector('#as-message').value}));",
"assert(submitted.calls.length===2&&submitted.calls[0].requestId===submitted.calls[1].requestId&&submitted.calls[0].email==='qa@example.com'&&submitted.calls[0].topic==='partnership'&&submitted.empty,'Contact submit or idempotent retry failed');",
"console.log('[contact-api-smoke] '+c.lang+' request failure, retained fields, idempotent retry, success reset PASS (mock transport only)');",
"assert.deepEqual(errors,[],'Contact API UI browser errors');",
needle].join('\n  ');
smoke=smoke.replace(needle,()=>extra);
fs.writeFileSync('browser-smoke.mjs',smoke);
console.log('[contact-api-patch] Direct JSON submission, no email-client redirect, localized honest status, request deduplication.');
