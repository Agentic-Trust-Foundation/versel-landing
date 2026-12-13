
(()=>{
const address='info@agentichub.ir';
const t={fa:{headline:'درباره پروژه‌ات<span>صحبت کنیم.</span>',lead:'از یک ایده تازه تا پیاده‌سازی هوش مصنوعی در یک سازمان. بگو چه کاری می‌خواهی انجام بدهی؛ از همین‌جا شروع می‌کنیم.',info:'ارتباط با ما',copy:'کپی',copied:'کپی شد',formtitle:'از کجا شروع کنیم؟',formsub:'درخواستت را بفرست تا مسیر همکاری را با هم مشخص کنیم.',topiclabel:'موضوع درخواست',project:'درخواست پروژه',enterprise:'راهکار سازمانی',partnership:'همکاری تجاری',help:'پشتیبانی',name:'نام یا نام سازمان',nameph:'نام شما',email:'آدرس ایمیل',phone:'شماره تماس (اختیاری)',message:'درباره درخواستت بنویس',messageph:'چه کاری می‌خواهی انجام بدهی؟',send:'ارسال درخواست',note:'ارسال از طریق برنامه ایمیل شما انجام می‌شود.',done:'پیش‌نویس درخواست آماده شد. ارسال را در برنامه ایمیل خود تأیید کنید.'},en:{headline:'Let’s talk about<span>your project.</span>',lead:'From a new idea to enterprise AI deployment. Tell us what you want to make happen, and we’ll start from there.',info:'Contact us',copy:'Copy',copied:'Copied',formtitle:'Where should we start?',formsub:'Tell us what you need, and we can explore how to work together.',topiclabel:'What is your request about?',project:'New project',enterprise:'Enterprise AI',partnership:'Partnership',help:'Support',name:'Name or organization',nameph:'Your name',email:'Email address',phone:'Phone number (optional)',message:'Tell us about your request',messageph:'What would you like to achieve?',send:'Send request',note:'Your email app will open to send your request.',done:'Your request draft is ready. Confirm sending in your email app.'}};
const markup='<div class="as-contact"><div class="as-contact-shell"><div class="as-contact-intro"><div class="as-contact-kicker">CONTACT &amp; COLLABORATION</div><h2 class="as-contact-headline" data-as-t="headline"></h2><p class="as-contact-lead" data-as-t="lead"></p><div class="as-contact-lines"><div class="as-mail-line"><div class="as-mail-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg></div><div class="as-mail-text"><small data-as-t="info"></small><a href="mailto:info@agentichub.ir">info@agentichub.ir</a></div><button type="button" class="as-copy" data-as-t="copy"></button></div></div></div><form class="as-form-card" id="as-request"><h3 class="as-form-title" data-as-t="formtitle"></h3><p class="as-form-sub" data-as-t="formsub"></p><label class="as-form-label" data-as-t="topiclabel"></label><div class="as-topics" role="group"><button type="button" class="as-topic" aria-pressed="true" data-topic="project" data-as-t="project"></button><button type="button" class="as-topic" aria-pressed="false" data-topic="enterprise" data-as-t="enterprise"></button><button type="button" class="as-topic" aria-pressed="false" data-topic="partnership" data-as-t="partnership"></button><button type="button" class="as-topic" aria-pressed="false" data-topic="help" data-as-t="help"></button></div><div class="as-fields"><div class="as-field"><label class="as-form-label" for="as-name" data-as-t="name"></label><input id="as-name" name="name" class="as-control" required maxlength="160" data-as-p="nameph" autocomplete="name"></div><div class="as-field"><label class="as-form-label" for="as-email" data-as-t="email"></label><input id="as-email" name="email" class="as-control" required type="email" maxlength="254" placeholder="you@company.com" dir="ltr" autocomplete="email"></div></div><div class="as-field"><label class="as-form-label" for="as-phone" data-as-t="phone"></label><input id="as-phone" name="phone" class="as-control" type="tel" dir="ltr" autocomplete="tel" maxlength="40"></div><div class="as-field"><label class="as-form-label" for="as-message" data-as-t="message"></label><textarea id="as-message" name="message" class="as-control" required data-as-p="messageph" maxlength="3000"></textarea></div><button type="submit" class="as-send"><span data-as-t="send"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></button><p class="as-contact-note" data-as-t="note"></p><div class="as-status" role="status" aria-live="polite"></div></form></div></div>';
const lang=()=>document.documentElement.lang==='fa'?'fa':'en';
function translate(root){
 const l=lang();if(root.dataset.asLang===l)return;
 root.dataset.asLang=l;
 root.querySelectorAll('[data-as-t]').forEach(x=>{const key=x.dataset.asT;if(key==='headline')x.innerHTML=t[l][key];else x.textContent=t[l][key]});
 root.querySelectorAll('[data-as-p]').forEach(x=>x.placeholder=t[l][x.dataset.asP]);
 root.querySelector('.as-topics').setAttribute('aria-label',t[l].topiclabel);
 const status=root.querySelector('.as-status');if(status.classList.contains('as-show'))status.textContent=t[l].done;
}
function mount(){
 const host=document.querySelector('#app #contact')||document.querySelector('#app .contact-copy')?.closest('section');
 if(!host)return;
 let root=host.querySelector(':scope > .as-contact');
 if(root){translate(root);return;}
 const holder=document.createElement('div');holder.innerHTML=markup;
 root=holder.firstElementChild;
 host.classList.add('as-contact-host');host.append(root);
 translate(root);
 root.querySelectorAll('.as-topic').forEach(btn=>btn.addEventListener('click',()=>root.querySelectorAll('.as-topic').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))));
 root.querySelector('.as-copy').addEventListener('click',async(e)=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(address);b.textContent=t[lang()].copied;setTimeout(()=>{if(b.isConnected)b.textContent=t[lang()].copy},1200)}catch{const sel=window.getSelection();const range=document.createRange();range.selectNodeContents(root.querySelector('.as-mail-text a'));sel.removeAllRanges();sel.addRange(range)}});
 const form=root.querySelector('form');
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;
 const values=new FormData(form),l=lang(),selected=root.querySelector('.as-topic[aria-pressed="true"]').dataset.topic;
 const subject='Agentic Systems — '+t[l][selected];
 const body=[t[l].name+': '+values.get('name'),t[l].email+': '+values.get('email'),t[l].phone+': '+(values.get('phone')||'—'),'',t[l].message+':',values.get('message')].join('\n');
 const url='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 const status=root.querySelector('.as-status');status.textContent=t[l].done;status.classList.add('as-show');
 window.location.href=url;
 });
}
let scheduled=false;
function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;mount()})}
new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang'],subtree:true,childList:true});
mount();
})();
