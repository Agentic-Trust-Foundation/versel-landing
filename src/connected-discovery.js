/* Agentic Hub V5 - distinguish real observed snapshots, optional live search and fictional demo. */
(()=>{
"use strict";
const root=document.querySelector("#connected-experience");if(!root)return;
const $=(s)=>root.querySelector(s), $$=(s)=>Array.from(root.querySelectorAll(s));
const form=$("[data-cx-form]"), query=$("[data-cx-query]"), location=$("[data-cx-location]");
const liveButton=$("[data-cx-live]"), snapshotButton=$("[data-cx-snapshot]"), demoButton=$("[data-cx-demo]");
const resetButton=$("[data-cx-reset]"), status=$("[data-cx-status]"), mode=$("[data-cx-mode]");
const results=$("[data-cx-results]"),detail=$("[data-cx-detail]"),count=$("[data-cx-count]");
const steps=$$("[data-cx-stage]");
const sample=[
 {id:"demo-espresso-a",title:"Sample Café North",provider_name:"Fictional provider A",category:"Coffee",description:"Espresso to go",price_display:"€2.80 · fictional price",availability:"unknown",discovery_only:true,order_allowed:false,record_kind:"fictional_demo"},
 {id:"demo-espresso-b",title:"Sample Café Central",provider_name:"Fictional provider B",category:"Coffee",description:"Double espresso",price_display:"€3.20 · fictional price",availability:"unknown",discovery_only:true,order_allowed:false,record_kind:"fictional_demo"}
];
let activeController=null;
function setStatus(s){status.textContent=s}
function step(n){steps.forEach((s,i)=>s.classList.toggle("is-active",i===n))}
const limit=(v,n=250)=>String(v??"").slice(0,n);
const showDate=(v)=>{
 if(!v)return"Not provided";
 const d=new Date(v);
 return Number.isNaN(d.getTime())?"Not verified":d.toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"});
};
const titleFor=(m)=>m==="connected_read_only"?"CONNECTED SOURCE · PUBLISHED DATA":
 m==="observed_snapshot"?"PUBLIC MENU SNAPSHOT · OBSERVED EARLIER":
 m==="fictional_demo"?"FICTIONAL DEMO · NOT A PROVIDER":
 "NOT CONNECTED";
function safeUrl(v){
 try{const u=new URL(String(v));return u.protocol==="https:"?u.toString():null}catch(e){return null}
}
function p(parent,text,cls){
 const node=document.createElement("p");if(cls)node.className=cls;node.textContent=limit(text,420);parent.append(node);return node
}
function render(items,kind,observedAt){
 results.replaceChildren();results.hidden=false;detail.hidden=true;
 window.dispatchEvent(new CustomEvent("agentichub:provider-clear"));
 mode.textContent=titleFor(kind);mode.dataset.kind=kind;
 count.textContent=items.length+" record"+(items.length===1?"":"s");
 const noOffer=items.every(item=>item.order_allowed!==true);
 if(!items.length){p(results,"No matching published records were returned for this search. Try another query, or explore the saved published snapshot.","cx-no-results");step(1);return;}
 items.forEach(item=>{
   const card=document.createElement("article");card.className="cx-card";
   const badge=document.createElement("span");badge.className="cx-card-kicker";
   badge.textContent=kind==="fictional_demo"?"FICTIONAL":item.record_kind==="public_menu_item"?"PUBLIC MENU · DISCOVERY ONLY":"PUBLISHED OFFER";
   card.append(badge);
   const name=document.createElement("h3");name.textContent=limit(item.title||item.name,160);card.append(name);
   p(card,item.provider_name||"Provider not named","cx-provider");
   if(item.description)p(card,item.description,"cx-description");
   const price=item.price_amount!=null && item.price_unit ?item.price_amount+" "+item.price_unit:item.price_display||"Price not verified";
   p(card,price,"cx-price");
   const age=item.last_seen?"Last observed: "+showDate(item.last_seen):kind==="connected_read_only"?"Freshness unspecified":"Observation date not available";
   p(card,age,"cx-freshness");
   const action=document.createElement("button");action.type="button";action.className="cx-review";action.textContent="Review published details";
   action.addEventListener("click",()=>{
     step(2);detail.replaceChildren();detail.hidden=false;
     const heading=document.createElement("h3");heading.textContent=item.title||item.name;detail.append(heading);
     p(detail,(item.provider_name||"Provider")+(item.address?" · "+item.address:""),"cx-provider");
     p(detail,item.description||"No details published.","cx-description");
     p(detail,"Price: "+price+". Availability: "+(item.availability||"unknown")+".","cx-detail-note");
     if(kind==="observed_snapshot"||kind==="connected_read_only"){
       p(detail,age+". This is published information, not a confirmed live inventory or order.","cx-detail-note");
       const url=safeUrl(item.source_url);
       if(url){const a=document.createElement("a");a.href=url;a.textContent="Open original published source ↗";a.target="_blank";a.rel="noopener noreferrer nofollow";a.referrerPolicy="no-referrer";detail.append(a)}
     }else p(detail,"This is fictional sample data for explaining the interface.","cx-detail-note");
     p(detail,"Approval and receipt are NOT available in this read-only experience. No reservation, order, payment or wallet action has happened.","cx-warning");
     window.dispatchEvent(new CustomEvent("agentichub:provider-review",{detail:{
       mode:kind,record:{
         id:limit(item.id,128),title:limit(item.title||item.name,160),provider_name:limit(item.provider_name,160),
         address:limit(item.address,180),price_amount:item.price_amount,price_unit:limit(item.price_unit,32),
         price_display:limit(item.price_display,80),source_url:safeUrl(item.source_url),
         last_seen:item.last_seen||null,availability:limit(item.availability||"unknown",60),
         discovery_only:true,order_allowed:false
       }
     }}));
     const next=document.createElement("a");next.href="#provider-readiness";next.className="cx-trust-link";
     next.textContent="Review provider and Trust readiness ↗";detail.append(next);
     detail.scrollIntoView({block:"nearest",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
     window.dispatchEvent(new CustomEvent("agentichub:engagement",{detail:{name:"connected_record_reviewed",properties:{mode:kind}}}));
   });
   card.append(action);results.append(card);
 });
 step(1);
 const disclaim=kind==="observed_snapshot"?
 "These are previously observed public merchant menu records. Some prices may be old; availability and ordering have not been verified.":
 kind==="connected_read_only"?
 "Read-only published records were returned; confirm any current price, availability and transaction eligibility with the original provider.":
 "Fictional demo; no live provider was queried.";
 setStatus(disclaim);
 window.dispatchEvent(new CustomEvent("agentichub:engagement",{detail:{name:"connected_results_viewed",properties:{mode:kind}}}));
}
function setLoading(loading){
 [liveButton,snapshotButton,demoButton].forEach(b=>b.disabled=loading);
}
function cancelInFlight(){if(activeController){activeController.abort();activeController=null}}
async function loadSnapshot(){
 window.dispatchEvent(new CustomEvent("agentichub:provider-clear"));
 cancelInFlight();const c=new AbortController();activeController=c;
 setLoading(true);step(0);
 mode.textContent="READING PUBLIC OBSERVATIONS";setStatus("Opening the recorded public-menu discovery snapshot…");
 try{
   const r=await fetch("./catalog-snapshot.json",{cache:"no-store",signal:c.signal});
   if(!r.ok)throw Error("snapshot_not_available");
   const body=await r.json();
   if(body.mode!=="observed_snapshot"||!Array.isArray(body.items))throw Error("invalid_snapshot");
   const q=query.value.trim().toLocaleLowerCase();
   const loc=location.value.trim().toLocaleLowerCase();
   const filtered=body.items.filter(x=>
     (!q||[x.title,x.description,x.category].join(" ").toLocaleLowerCase().includes(q))&&
     (!loc||[x.address,x.provider_name].join(" ").toLocaleLowerCase().includes(loc))
   );
   render(filtered.slice(0,12),"observed_snapshot",body.snapshot_generated_at);
   if(!filtered.length)setStatus("No matches in this limited historical snapshot. Its recorded scope is espresso; try clearing the location or changing the query. It is not a live search.");
 }catch(e){if(!c.signal.aborted){results.hidden=true;mode.textContent="SNAPSHOT UNAVAILABLE";setStatus("The saved public-menu snapshot could not be loaded. No fictional data has been substituted.");}}
 finally{if(activeController===c){activeController=null;setLoading(false);}}
}
async function liveSearch(){
 window.dispatchEvent(new CustomEvent("agentichub:provider-clear"));
 const q=query.value.trim(),loc=location.value.trim();
 if(q.length<2||q.length>160){query.focus();setStatus("Enter a search of 2–160 characters.");return;}
 if(loc.length>120){location.focus();setStatus("Location must be at most 120 characters.");return;}
 cancelInFlight();const c=new AbortController();activeController=c;
 setLoading(true);step(0);results.hidden=true;detail.hidden=true;
 mode.textContent="CHECKING CONNECTION";setStatus("Checking the configured read-only Hub endpoint; no order will be created.");
 const timeout=setTimeout(()=>c.abort(),8000);
 try{
   const params=new URLSearchParams({query:q,limit:"8"});if(loc)params.set("location",loc);
   const response=await fetch("/api/hub/offers?"+params.toString(),{credentials:"same-origin",cache:"no-store",headers:{"Accept":"application/json"},signal:c.signal});
   let body;
   try{body=await response.json()}catch(e){throw Error("The read-only API is unavailable. Use the public snapshot or fictional demo explicitly.");}
   if(!response.ok||body.mode!=="connected_read_only"||!Array.isArray(body.items))throw Error(
     body.mode==="unconfigured"?
      "A read-only Hub endpoint has not been configured for this website. The public snapshot is available separately.":
     "The Hub search connection is currently unavailable. No sample records were silently substituted.");
   render(body.items.slice(0,12),"connected_read_only",body.observed_at);
   window.dispatchEvent(new CustomEvent("agentichub:v7-search-state",{detail:body}));
   if(!body.items.length)setStatus("No matching published records from the connected source. No sample was substituted.");
 }catch(e){
   if(activeController!==c)return;
   if(!c.signal.aborted){
     mode.textContent="LIVE CONNECTION UNAVAILABLE";setStatus(e.message||"Live read-only search is unavailable.");
   }else{mode.textContent="SEARCH STOPPED";setStatus("Search cancelled or timed out. No provider action was attempted.");}
 }finally{clearTimeout(timeout);if(activeController===c){activeController=null;setLoading(false);}}
}
form.addEventListener("submit",event=>{event.preventDefault();liveSearch()});
snapshotButton.addEventListener("click",loadSnapshot);
demoButton.addEventListener("click",()=>{cancelInFlight();render(sample,"fictional_demo",null)});
resetButton.addEventListener("click",()=>{cancelInFlight();setLoading(false);window.dispatchEvent(new CustomEvent("agentichub:provider-clear"));results.replaceChildren();results.hidden=true;detail.hidden=true;count.textContent="";step(0);mode.dataset.kind="";mode.textContent="NO LIVE CONNECTION CONFIRMED";setStatus("Choose a read-only live search, a saved public snapshot or a fictional demo. They are never presented as the same thing.");});
mode.textContent="NO LIVE CONNECTION CONFIRMED";step(0);
})();