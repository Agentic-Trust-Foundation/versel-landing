import fs from 'node:fs';import assert from 'node:assert/strict';
const re=/Illustrative data\s*(?:[·•;—–,-]|&middot;|&#183;)\s*no live actions|داده[\s\u200c]*نمونه\s*[؛،;·•—–,-]?\s*بدون عملیات واقعی/giu;
let count=0;
for(const f of fs.readdirSync('.').filter(x=>/^(app\.js|i18n\.js|index\.html|vite.*\.js)$/.test(x))){
 let s=fs.readFileSync(f,'utf8');
 s=s.replace(re,(m,offset,whole)=>{count++;console.log('[sidebar-source] '+f+' '+JSON.stringify(whole.slice(Math.max(0,offset-95),offset+m.length+95)));return ''});
 fs.writeFileSync(f,s);
}
console.log('[sidebar-source] matching strings removed: '+count);
const jf='public/agentic-contact.js';
let js=fs.readFileSync(jf,'utf8');
const cleanup=
"(()=>{const target=/(?:illustrative|sample|demo) data\\s*[·•;—–,-]?\\s*no live actions|داده[\\s\\u200c]*نمونه\\s*[·•؛،;—–,-]?\\s*بدون عملیات واقعی/giu;const norm=s=>s.replace(/[\\u200e\\u200f]/g,'');function clean(){const root=document.querySelector('#app');if(!root)return;for(const e of root.querySelectorAll('aside, .sidebar, [class*=rail-footer], [class*=rail-status], [class*=sidebar-footer], [class*=sidebar-status]')){const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode()){const n=walker.currentNode;const s=norm(n.textContent);const next=s.replace(target,'');if(s!==next)nodes.push([n,next])}for(const [n,next] of nodes){const p=n.parentElement;if(!p)continue;n.textContent=next;if(!p.textContent.trim()&&p!==e){p.style.setProperty('display','none','important');p.setAttribute('aria-hidden','true')}}}}let queued=false;const schedule=()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;clean()})};new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['lang']});schedule()})();";
js+='\n'+cleanup+'\n';fs.writeFileSync(jf,js);
let smoke=fs.readFileSync('browser-smoke.mjs','utf8');
const needle="await page.removeScriptToEvaluateOnNewDocument(setup.identifier);";
assert(smoke.includes(needle));
const extra=[
"const side=await page.evaluate(()=>{const a=[...document.querySelectorAll('#app aside,#app .sidebar,[class*=rail-footer],[class*=rail-status],[class*=sidebar-footer],[class*=sidebar-status]')];const txt=a.map(x=>x.innerText||'').join('\\n').replace(/\\s+/g,' ').replace(/[\\u200c\\u200e\\u200f]/g,'');return {hasTitle:/interactive product concepts|نمایش تعاملی محصولات/i.test(txt),hasDisclaimer:/illustrative data|no live actions|داده\\s*نمونه|بدون عملیات واقعی/i.test(txt),tail:txt.slice(-350)}});",
"console.log('[sidebar-smoke] '+JSON.stringify({case:c,side}));",
"assert(side.hasTitle&&!side.hasDisclaimer,'Sidebar line removal did not preserve the heading');",
"assert.deepEqual(errors,[],'Sidebar cleanup caused browser errors');",
needle].join('\n  ');
smoke=smoke.replace(needle,()=>extra);fs.writeFileSync('browser-smoke.mjs',smoke);
console.log('[sidebar-cleanup] Removed exact secondary sidebar caption from source; heading preserved.');
