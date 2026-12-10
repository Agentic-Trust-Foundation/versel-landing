/* V8: read-only provider menu. Never access Wallet or order APIs. */
(()=>{"use strict";
const root=document.querySelector("#provider-readiness");if(!root)return;
const panel=document.createElement("section");panel.className="v8-provider-menu";panel.setAttribute("aria-label","Read-only provider menu");
const heading=document.createElement("h3");heading.textContent="Provider service menu";panel.append(heading);
const status=document.createElement("p");status.setAttribute("role","status");panel.append(status);
const button=document.createElement("button");button.type="button";button.textContent="Read published service menu";panel.append(button);
const output=document.createElement("div");panel.append(output);root.querySelector(".v6-wrap")?.append(panel);
let refs=new Map(),selected=null,controller=null;
const valid=x=>typeof x==="string"&&/^[A-Za-z0-9][A-Za-z0-9_.:-]{0,127}$/.test(x);
function reset(){controller?.abort();controller=null;selected=null;output.replaceChildren();button.disabled=true;status.textContent="Select a connected published offer with valid provider and service IDs. Historic public menus and fictional examples do not qualify."}
window.addEventListener("agentichub:provider-clear",()=>{refs.clear();reset()});
window.addEventListener("agentichub:v7-search-state",e=>{refs.clear();if(e.detail?.mode!=="connected_read_only")return;for(const r of e.detail.items||[]){const x=r.provider_reference;if(r.record_kind==="published_offer"&&x&&valid(x.provider_id)&&valid(x.service_id)&&valid(x.offer_id))refs.set(r.id,x)}});
window.addEventListener("agentichub:provider-review",e=>{reset();if(e.detail?.mode!=="connected_read_only")return;const x=refs.get(e.detail.record?.id);if(!x)return;selected=x;button.disabled=false;status.textContent="Published provider identifiers found. Review the menu only; ordering remains disabled."});
const line=t=>{const p=document.createElement("p");p.textContent=t;output.append(p)};
button.addEventListener("click",async()=>{
 if(!selected)return;controller?.abort();const c=new AbortController();controller=c;const ref=selected;button.disabled=true;output.replaceChildren();
 status.textContent="Reading published service information from an approved source…";
 const timer=setTimeout(()=>c.abort(),8000);
 try{
  const args=new URLSearchParams({provider_id:ref.provider_id,service_id:ref.service_id});
  const response=await fetch("/api/hub/provider-menu?"+args,{signal:c.signal,cache:"no-store",credentials:"same-origin"});
  const data=await response.json();if(controller!==c)return;
  if(!response.ok||data.mode!=="connected_provider_read_only"||data.provider_id!==ref.provider_id||data.service_id!==ref.service_id||!Array.isArray(data.items))throw Error("unavailable");
  status.textContent="Published provider menu received. Availability and eligibility for ordering are NOT verified.";
  line((data.provider_name||"Provider")+" · "+(data.service_name||"Service")+" · catalog revision "+data.catalog_revision);
  if(data.terms)line("Published terms: "+data.terms);
  if(data.last_seen)line("Last observed: "+data.last_seen);
  for(const item of data.items)line(item.title+" — "+(item.price_amount!=null&&item.price_unit?item.price_amount+" "+item.price_unit:"Price unverified")+" · availability unknown");
  if(!data.items.length)line("No menu items returned.");if(data.partial)line("Partial menu. Confirm directly with the source.");
  line("READ-ONLY: No reservation, order, Wallet intent or payment created.");
 }catch{if(controller===c)status.textContent="Provider menu unavailable or unconfigured. No fictional example substituted."}
 finally{clearTimeout(timer);if(controller===c){controller=null;button.disabled=!selected}}
});
reset();
})();