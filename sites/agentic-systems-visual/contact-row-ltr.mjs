import fs from 'node:fs';import assert from 'node:assert/strict';
const jf='public/agentic-contact.js',cf='public/agentic-contact.css';
let js=fs.readFileSync(jf,'utf8'),css=fs.readFileSync(cf,'utf8');
assert(js.includes("info:'ارتباط با ما'"));js=js.replace("info:'ارتباط با ما'","info:'تماس با ما'");
fs.writeFileSync(jf,js);
css+='\n/* Keep the email contact row physically LTR in both languages. The rest of the Persian section stays RTL. */\nhtml[lang=fa] #app .as-mail-line{direction:ltr;flex-direction:row;justify-content:space-between;align-items:center;width:100%;gap:12px}\nhtml[lang=fa] #app .as-mail-text{flex:1 1 0;min-width:0;direction:ltr;text-align:left}\nhtml[lang=fa] #app .as-mail-text small{direction:rtl;text-align:left;unicode-bidi:isolate;margin:0}\nhtml[lang=fa] #app .as-mail-text a{direction:ltr;text-align:left;unicode-bidi:isolate;white-space:nowrap}\nhtml[lang=fa] #app .as-copy{margin:0;direction:rtl;align-self:center;flex:none}\n@media(max-width:680px){html[lang=fa] #app .as-mail-line{gap:9px}}\n';
fs.writeFileSync(cf,css);
let smoke=fs.readFileSync('browser-smoke.mjs','utf8');
function change(a,b){assert(smoke.includes(a),'Missing test expression: '+a);smoke=smoke.replace(a,()=>b)}
change('copyGap:ar.left-cr.right,iconGap:ir.left-ar.right','copyGap:cr.left-ar.right,iconGap:ar.left-ir.right');
change("assert.equal(rtl.alignment,'right');assert.equal(rtl.direction,'rtl')","assert.equal(rtl.alignment,'left');assert.equal(rtl.direction,'ltr')");
change('iconInset:rtl?a.right-i.right:i.left-a.left,copyInset:rtl?b.left-a.left:a.right-b.right','iconInset:i.left-a.left,copyInset:a.right-b.right');
const needle="await page.removeScriptToEvaluateOnNewDocument(setup.identifier);";
assert(smoke.includes(needle));
const tests=[
"const rowTest=await page.evaluate(()=>{const row=document.querySelector('.as-mail-line'),icon=row.querySelector('.as-mail-icon'),text=row.querySelector('.as-mail-text'),copy=row.querySelector('.as-copy'),r=e=>e.getBoundingClientRect();return {direction:getComputedStyle(row).direction,label:text.querySelector('small').textContent,align:getComputedStyle(text.querySelector('a')).textAlign,order:r(icon).right<=r(text).left&&r(text).right<=r(copy).left,iconAtLeft:Math.abs(r(icon).left-r(row).left)<2,copyAtRight:Math.abs(r(copy).right-r(row).right)<2}});",
"console.log('[contact-row-smoke] '+JSON.stringify({case:c,row:rowTest}));",
"assert(rowTest.direction==='ltr'&&rowTest.order&&rowTest.iconAtLeft&&rowTest.copyAtRight,'Email row not LTR in both languages');",
"assert.equal(rowTest.label,c.lang==='fa'?'تماس با ما':'Contact us');",
"assert(['left','start'].includes(rowTest.align),'Email text is not left-aligned');",
needle].join('\n  ');
smoke=smoke.replace(needle,()=>tests);fs.writeFileSync('browser-smoke.mjs',smoke);
console.log('[contact-row-ltr] Physical LTR email row in Persian, translated label, unchanged English and API.');
