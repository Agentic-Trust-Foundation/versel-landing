/* V7 read-only search metadata; no automatic search or third-party calls. */
(()=>{"use strict";const root=document.querySelector("#connected-experience");if(!root)return;
const counter=root.querySelector("[data-cx-count]");const panel=document.createElement("div");panel.className="v7-discovery-meta";panel.hidden=true;panel.setAttribute("aria-live","polite");counter?.after(panel);
const clear=()=>{panel.replaceChildren();panel.hidden=true},line=t=>{const p=document.createElement("p");p.textContent=t;panel.append(p)};
window.addEventListener("agentichub:provider-clear",clear);
window.addEventListener("agentichub:v7-search-state",e=>{clear();const d=e.detail||{};if(d.mode!=="connected_read_only")return;const c=d.returned_counts||{};panel.hidden=false;
line("Source coverage: "+(c.published_offers||0)+" published offers / "+(c.public_menus||0)+" public menus; all read-only.");
line("Location coverage: "+String(d.location_status||"unspecified")+". No distance/availability guarantee.");
if(d.observed_at){const t=new Date(d.observed_at);if(!isNaN(t.getTime()))line("Response observed: "+t.toLocaleString())}
if(d.partial)line("Partial result set: additional records might exist.");
const items=Array.isArray(d.items)?d.items:[];
line("Freshness: "+items.filter(x=>x.freshness==="recent_observation").length+" within 24h / "+items.filter(x=>x.freshness==="older_observation").length+" older / "+items.filter(x=>x.freshness==="unknown").length+" unknown. Observation is not inventory verification.");
});
})();