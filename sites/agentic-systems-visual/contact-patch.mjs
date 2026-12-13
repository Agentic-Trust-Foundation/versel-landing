import fs from 'node:fs';import assert from 'node:assert/strict';
let app=fs.readFileSync('app.js','utf8');
const footerText='<span>Product concepts, prototypes &amp; agentic infrastructure.</span>';
assert(app.includes(footerText),'Existing footer copy not found');
app=app.replace(footerText,'<a href="mailto:info@agentichub.ir">info@agentichub.ir</a>');
fs.writeFileSync('app.js',app);
let html=fs.readFileSync('index.html','utf8');assert(html.includes('</head>'));
html=html.replace('</head>','<link rel="stylesheet" href="/agentic-contact.css"><script defer src="/agentic-contact.js"></script></head>');
fs.writeFileSync('index.html',html);
let smoke=fs.readFileSync('browser-smoke.mjs','utf8');
const needle="await page.removeScriptToEvaluateOnNewDocument(setup.identifier);";
assert(smoke.includes(needle),'Existing browser test insertion point not found');
const extra=[
"await page.waitForSelector('#app .as-contact #as-request',{visible:true,timeout:10000});",
"await page.evaluate(()=>document.querySelector('.as-contact').scrollIntoView({behavior:'instant'}));",
"const contact=await page.evaluate(()=>{const root=document.querySelector('.as-contact');const form=root.querySelector('form');const phone=form.querySelector('#as-phone');const r=root.getBoundingClientRect();return {background:getComputedStyle(root).backgroundColor,visible:r.width>0&&r.height>0,headline:root.querySelector('.as-contact-headline').textContent,send:root.querySelector('.as-send').textContent,mail:root.querySelector('.as-mail-text a').getAttribute('href'),phoneOptional:!phone.required,fields:form.querySelectorAll('input,textarea').length,topics:form.querySelectorAll('.as-topic').length,overflow:root.scrollWidth>root.clientWidth+3,footer:!!document.querySelector('footer a[href=\"mailto:info@agentichub.ir\"]')}});",
"console.log('[contact-smoke] '+JSON.stringify({case:c,contact}));",
"assert(contact.visible&&contact.background==='rgb(31, 44, 61)'&&contact.mail==='mailto:info@agentichub.ir'&&contact.phoneOptional&&contact.fields===4&&contact.topics===4&&contact.footer&&!contact.overflow,'Contact layout invalid');",
"assert(contact.send.trim()===(c.lang==='fa'?'ارسال درخواست':'Send request'),'Wrong submit text');",
"assert(!/preview|demo|آزمایشی|پیش‌نمایش/i.test(contact.headline+' '+contact.send),'Preview copy leaked');",
"await page.evaluate(()=>document.querySelector('.as-topic[data-topic=\"partnership\"]').click());",
"assert(await page.$eval('.as-topic[data-topic=\"partnership\"]',el=>el.getAttribute('aria-pressed'))==='true','Topic selection failed');",
"assert.deepEqual(errors,[],'Contact caused browser errors');assert.deepEqual(failed,[],'Contact assets failed');",
needle].join('\n  ');
smoke=smoke.replace(needle,()=>extra);fs.writeFileSync('browser-smoke.mjs',smoke);
console.log('[contact-patch] Approved bilingual contact design added; single mailbox, optional phone, honest mailto delivery, footer updated.');
