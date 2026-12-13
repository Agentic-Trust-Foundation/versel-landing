import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
const hash=x=>createHash('sha1').update(x).digest('hex');
const j='public/agentic-contact.js',c='public/agentic-contact.css';
let js=fs.readFileSync(j,'utf8'),css=fs.readFileSync(c,'utf8');
assert.equal(hash(js),'abe734f9049f2ef90f86132067f10791b52e8b64','Unexpected contact JS');
assert.equal(hash(css),'c9a64f858c4179b74816136fafd74cd43a3afa0f','Unexpected contact CSS');
function replace(a,b){assert(js.includes(a),'Missing expected original: '+a);js=js.replace(a,()=>b);}
replace("fa:{headline:'درباره پروژه‌ات<span>صحبت کنیم.</span>',lead:'از یک ایده تازه تا پیاده‌سازی هوش مصنوعی در یک سازمان. بگو چه کاری می‌خواهی انجام بدهی؛ از همین‌جا شروع می‌کنیم.'","fa:{kicker:'ارتباط و همکاری',headline:'برای شروع <span>همکاری با ما</span>',lead:'در زمینه طراحی و پیاده‌سازی راهکارهای هوش مصنوعی با سازمان‌ها و کسب‌وکارها همکاری می‌کنیم. درخواست خود را ارسال کنید تا برای بررسی و هماهنگی بیشتر با شما تماس بگیریم.'");
replace("en:{headline:","en:{kicker:'CONTACT & COLLABORATION',headline:");
replace('<div class="as-contact-kicker">CONTACT &amp; COLLABORATION</div>','<div class="as-contact-kicker" data-as-t="kicker">CONTACT &amp; COLLABORATION</div>');
fs.writeFileSync(j,js);
css+='\n/* Persian contact intro only; preserve English and form styling. */\nhtml[lang=fa] #app .as-contact-kicker{direction:rtl;justify-content:flex-start;letter-spacing:0;font-size:12px}\nhtml[lang=fa] #app .as-contact h2.as-contact-headline{font-size:clamp(32px,3.8vw,48px)!important;line-height:1.55!important}\nhtml[lang=fa] #app .as-contact-lead{line-height:2;font-weight:400}\nhtml[lang=fa] #app .as-mail-line{direction:rtl;justify-content:flex-start;gap:12px;align-items:center}\nhtml[lang=fa] #app .as-mail-text{flex:0 1 auto;min-width:0;text-align:right}\nhtml[lang=fa] #app .as-mail-text small{margin-bottom:3px;text-align:right;line-height:1.6}\nhtml[lang=fa] #app .as-mail-text a{direction:ltr;unicode-bidi:isolate;text-align:right;white-space:nowrap;line-height:1.5}\nhtml[lang=fa] #app .as-copy{flex:none;margin-inline-start:4px;align-self:center;white-space:nowrap}\n@media(max-width:680px){html[lang=fa] #app .as-contact h2.as-contact-headline{font-size:34px!important}html[lang=fa] #app .as-mail-line{gap:9px}html[lang=fa] #app .as-mail-text a{font-size:14px}html[lang=fa] #app .as-copy{margin-inline-start:0}}\n';
fs.writeFileSync(c,css);
let smoke=fs.readFileSync('browser-smoke.mjs','utf8');
const needle="await page.removeScriptToEvaluateOnNewDocument(setup.identifier);";
assert(smoke.includes(needle));
const extra=[
"const rtl=await page.evaluate(()=>{const root=document.querySelector('.as-contact'),line=root.querySelector('.as-mail-line'),a=root.querySelector('.as-mail-text a'),copy=root.querySelector('.as-copy'),icon=root.querySelector('.as-mail-icon'),kicker=root.querySelector('.as-contact-kicker');const ar=a.getBoundingClientRect(),cr=copy.getBoundingClientRect(),ir=icon.getBoundingClientRect();return {kicker:kicker.textContent,heading:root.querySelector('.as-contact-headline').textContent,alignment:getComputedStyle(a).textAlign,direction:getComputedStyle(line).direction,copyGap:ar.left-cr.right,iconGap:ir.left-ar.right,copyWidth:cr.width,emailWidth:ar.width,lead:root.querySelector('.as-contact-lead').textContent}});",
"console.log('[contact-rtl-smoke] '+JSON.stringify({case:c,rtl}));",
"if(c.lang==='fa'){assert.equal(rtl.kicker,'ارتباط و همکاری');assert(rtl.heading.includes('برای شروع')&&rtl.heading.includes('همکاری با ما'));assert(rtl.lead.includes('سازمان‌ها و کسب‌وکارها'));assert.equal(rtl.alignment,'right');assert.equal(rtl.direction,'rtl');assert(rtl.copyGap>=-1&&rtl.copyGap<32&&rtl.iconGap>=-1&&rtl.iconGap<32,'Persian email row misaligned');}else{assert.equal(rtl.kicker,'CONTACT & COLLABORATION');assert(rtl.heading.includes('Let’s talk about'));}",
"assert.deepEqual(errors,[],'RTL contact caused browser errors');",
needle].join('\n  ');
smoke=smoke.replace(needle,()=>extra);
fs.writeFileSync('browser-smoke.mjs',smoke);
console.log('[contact-rtl-patch] Persian introduction, kicker and email/copy alignment only; English and form preserved.');
