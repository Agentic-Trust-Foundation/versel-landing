/* V6 Provider Journey — interpretation-only Trust readiness.
 * It never requests quotes, places orders, calls Wallet, or sends provider data to a backend.
 */
(()=>{
"use strict";
const section=document.querySelector("#provider-readiness");
if(!section)return;
const $=s=>section.querySelector(s), $$=s=>Array.from(section.querySelectorAll(s));
const fields={
name:$("[data-v6-name]"),sourceKind:$("[data-v6-source-kind]"),
provider:$("[data-v6-provider]"),price:$("[data-v6-price]"),
observed:$("[data-v6-observed]"),availability:$("[data-v6-availability]"),
source:$("[data-v6-source-link]"),status:$("[data-v6-status]"),
context:$("[data-v6-context]"),recordStatus:$("[data-v6-record-status]")
};
const stages=$$("[data-v6-gate]");
const explain=$("[data-v6-explanation]");
const explainHeading=$("[data-v6-explanation-heading]");
const views=$$("[data-v6-view]");
const initial={
  provider:"No provider reviewed",
  price:"Not available",
  observed:"Not inspected",
  availability:"Unknown"
};
const notes={
 provider:{
  heading:"Provider verification · read before taking action",
  body:"A published name or menu is not evidence that a provider is onboarded, currently open, or willing to fulfill a request. Service IDs, offer revisions and terms must be confirmed from an authorized connected source."
 },
 trust:{
  heading:"Trust checkpoint · the person stays in control",
  body:"An agent may prepare information for review, but consequential actions need task-scoped permissions and explicit informed approval. The Hub cannot infer consent from browsing, reading a menu, or selecting a card."
 },
 wallet:{
  heading:"Independent Wallet · owner approval is mandatory",
  body:"Any future signed quote must be handed to the independent Agent Wallet. Wallet authorization and settlement are separate from discovery. Only a verified posted purchase proof could support final completion. This public site cannot approve, reserve or move funds."
 }
};
function text(el,value){if(el)el.textContent=String(value??"")}
function validHttps(url){
  try{const u=new URL(String(url));return u.protocol==="https:"?u.toString():null}catch(e){return null}
}
function validDate(value){
  if(typeof value!=="string"||!value)return null;
  const d=new Date(value);return Number.isNaN(d.getTime())?null:d.toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});
}
function setView(kind){
  const n=notes[kind];if(!n)return;
  views.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v6View===kind)));
  text(explainHeading,n.heading);text(explain,n.body);
}
views.forEach(b=>b.addEventListener("click",()=>setView(b.dataset.v6View)));
setView("provider");
function markStages(kind){
  // The provider discovery stage is informational; all consequential gates remain locked.
  stages.forEach((g,i)=>{
    const recorded=kind==="observed_snapshot"||kind==="connected_read_only";
    g.classList.toggle("v6-documented",recorded&&i===0);
    const status=g.querySelector("[data-v6-gate-status]");
    if(!status)return;
    const values=recorded?
      ["Published record inspected","Not verified","User has not approved","Wallet not connected","No receipt"]:
      kind==="fictional_demo"?
      ["Fictional example","Not a real provider","Not requested","Wallet not connected","No receipt"]:
      ["No source selected","Not verified","Not requested","Wallet not connected","No receipt"];
    status.textContent=values[i];
  });
}
function clear(){
  text(fields.name,"No provider selected yet");
  text(fields.sourceKind,"SELECT A PUBLISHED RECORD ABOVE");
  text(fields.provider,initial.provider);
  text(fields.price,initial.price);
  text(fields.observed,initial.observed);
  text(fields.availability,initial.availability);
  text(fields.status,"Read-only: no provider or payment authorization has been requested.");
  text(fields.context,"Choose a record in Connected Discovery and select “Review published details”. This panel will explain what is known and what still prevents an order.");
  text(fields.recordStatus,"NOT VERIFIED FOR ORDERING");
  if(fields.source){fields.source.hidden=true;fields.source.removeAttribute("href");}
  markStages(null);
}
function show(record,kind){
  if(!record||typeof record!=="object"){clear();return;}
  const published=kind==="observed_snapshot"||kind==="connected_read_only";
  const providerName=String(record.provider_name||"Provider not named").slice(0,160);
  const title=String(record.title||record.name||"Published item").slice(0,160);
  const price=record.price_amount!=null && record.price_unit?
     String(record.price_amount).slice(0,36)+" "+String(record.price_unit).slice(0,30):
     record.price_display||"Published price not verified";
  text(fields.name,title);
  text(fields.provider,published?providerName:"FICTIONAL · "+providerName);
  text(fields.price,price);
  text(fields.observed,published?(validDate(record.last_seen)||"No reliable observation timestamp"):"Not applicable (fictional)");
  text(fields.availability,"Unverified; no live inventory or reservation confirmation");
  text(fields.sourceKind,kind==="observed_snapshot"?"PUBLIC MENU SNAPSHOT · OBSERVED EARLIER":
   kind==="connected_read_only"?"CONNECTED READ-ONLY SOURCE · NOT ORDERABLE":"FICTIONAL UI EXAMPLE");
  text(fields.recordStatus,published?"DISCOVERY ONLY · NOT ORDER-READY":"NOT A REAL PROVIDER");
  text(fields.context,published?
    "This record documents what a published source stated. Provider identity, current service conditions, availability, accepted terms, task permission and independent payment approval remain unverified.":
    "This is a fictional example for understanding the journey. No real provider or catalog item is represented.");
  text(fields.status,"BLOCKED FOR ACTION · No order, reservation, Wallet intent or payment created.");
  if(fields.source){
    const safe=published?validHttps(record.source_url):null;
    fields.source.hidden=!safe;
    if(safe){fields.source.href=safe;fields.source.rel="noopener noreferrer nofollow";fields.source.target="_blank";fields.source.referrerPolicy="no-referrer"}
    else fields.source.removeAttribute("href");
  }
  markStages(kind);
  // No automatic scroll; the user can navigate directly via anchor, focus remains on their clicked card.
}
window.addEventListener("agentichub:provider-review",event=>{
 const d=event.detail||{};
 show(d.record,d.mode);
});
window.addEventListener("agentichub:provider-clear",clear);
clear();
})();