
/* Agentic Hub V2 - no backend transactions or real provider data. */
(()=>{
"use strict";
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroDescriptions=[
"People set the goal, conditions and approval boundaries.",
"AI assistants represent intent and interpret the next step.",
"Independent services publish their capabilities and conditions.",
"Trust and permissions keep consequential decisions with the person.",
"Authorized providers can complete actions and return receipts."
];
const nodeButtons=$$(".v2-node-buttons button");
const heroNodes=$$(".hero-visual .diagram-node");
function selectHero(i){
 nodeButtons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
 heroNodes.forEach((n,j)=>n.classList.toggle("v2-selected",j===[0,1,3,-1,-1][i]));$(".hero-visual")?.classList.toggle("v2-focus-hub",i>2);
 const d=$("#v2-hero-description");if(d)d.textContent=heroDescriptions[i];
}
nodeButtons.forEach((b,i)=>b.addEventListener("click",()=>selectHero(i)));selectHero(0);
const stageNames=["Intent — goal expressed","Discovery — candidates identified","Providers — compare information","Trust — review permission","Delivery — authorized next step"];
const cards=$$("[data-run-stage]"),dots=$$(".v2-run-dot"),labels=$$(".v2-run-label");
let active=0,manual=false;
function setRunStep(i,fromUser=false){
 active=Math.min(4,Math.max(0,i));if(fromUser)manual=true;
 cards.forEach((c,j)=>{c.classList.toggle("is-active",j===active);c.setAttribute("aria-current",String(j===active?"step":"false"))});
 dots.forEach((d,j)=>{d.classList.toggle("is-active",j===active);d.setAttribute("r",j===active?"12":"8")});
 const caption=$("#v2-run-caption");if(caption)caption.textContent=stageNames[active]+" · Step "+(active+1)+" of 5";
 const fill=$(".run-track-fill");if(fill&&fromUser)fill.style.transform="scaleX("+((active+1)/5)+")";const runPath=$(".v2-run-activepath");if(runPath)runPath.style.strokeDashoffset=String(628-628*active/4);
}
window.agenticV2={setRunStep:(i,fromUser)=>{if(!manual||fromUser)setRunStep(i,fromUser)},getRunStep:()=>active};
cards.forEach((c,i)=>{c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label","Inspect "+stageNames[i]);c.addEventListener("click",()=>setRunStep(i,true));c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setRunStep(i,true)}})});
$("#v2-run-prev")?.addEventListener("click",()=>setRunStep((active+4)%5,true));
$("#v2-run-next")?.addEventListener("click",()=>setRunStep((active+1)%5,true));
setRunStep(0);
const eco={
people:["People & assistants","A person states a goal. Their assistant structures requirements and shares only task-appropriate context."],
providers:["Businesses & providers","Independent providers describe their services, conditions and fulfillment options in a comparable format."],
agents:["Specialist agents & platforms","External agents, tools and platforms contribute capabilities while keeping their own systems."],
trust:["Trust Foundation","Identity, scoped permissions and explicit approvals support accountability; some controls remain on the roadmap."],
wallet:["Agent Wallet","After approval, supported payment integrations may handle an authorized transfer and receipt. Not live in this demo."]
};
$$("[data-v2-eco]").forEach(b=>b.addEventListener("click",()=>{ $$("[data-v2-eco]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));const [title,detail]=eco[b.dataset.v2Eco];$("#v2-eco-detail").innerHTML="<strong>"+title+"</strong>"+detail;}));
const initialEco=$('[data-v2-eco="people"]');initialEco?.click();
const output=$("#v2-demo-output"),live=$("#v2-demo-live");
let demo="coffee",chosen=null,approved=false;
const samples={
 coffee:{title:"Local coffee — illustrative providers",choices:[["Café North","0.4 km · espresso €2.80"],["Café Central","0.7 km · espresso €3.20"],["Café Corner","1.1 km · espresso €2.60"]]},
 product:{title:"Product comparison — illustrative choices",choices:[["Option A","Fragrance-free · €12"],["Option B","Fragrance-free · €16"],["Option C","Fragrance-free · €9"]]},
 pharmacy:{title:"Pharmacy enquiry — sample sources",choices:[["Pharmacy A","Call to confirm stock"],["Pharmacy B","Website details only"],["Pharmacy C","Opening hours unverified"]]},
 discount:{title:"Price alert — illustrative settings",choices:[["Threshold A","Notify below €25"],["Threshold B","Notify below €20"],["Threshold C","Notify below €15"]]},
 repeat:{title:"Repeat order — illustrative products",choices:[["Previous item","Coffee beans 1 kg"],["Similar item","Coffee beans 500 g"],["Alternate item","Decaf beans 1 kg"]]}
};
const safe=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderDemo(){
 if(!output)return;const d=samples[demo];
 const choices=d.choices.map((c,i)=>'<button type="button" class="v2-choice" data-v2-choice="'+i+'" aria-pressed="'+(i===chosen)+'"><strong>'+safe(c[0])+'</strong><span>'+safe(c[1])+'</span></button>').join("");
 output.innerHTML='<div class="v2-demo-state">SIMULATION · SAMPLE DATA · NO LIVE SERVICES</div><h3>'+safe(d.title)+'</h3><div class="v2-choices">'+choices+'</div><div class="v2-actions"><button type="button" class="v2-action" id="v2-review" '+(chosen===null?'disabled':'')+'>Review selected option</button><button type="button" class="v2-action" id="v2-reset">Reset</button></div><div id="v2-approval" aria-live="polite"></div><p class="v2-notice">Example names, distances, prices and availability are fictional. No live search, provider connection, payment or order is performed.</p>';
 $$("[data-v2-choice]",output).forEach(b=>b.addEventListener("click",()=>{chosen=Number(b.dataset.v2Choice);approved=false;renderDemo();live.textContent="Option "+(chosen+1)+" selected for review."}));
 $("#v2-reset")?.addEventListener("click",()=>{chosen=null;approved=false;renderDemo();live.textContent="Demo reset."});
 $("#v2-review")?.addEventListener("click",()=>{
  if(chosen===null)return;
  const [name,info]=d.choices[chosen];
  const a=$("#v2-approval");a.innerHTML='<div class="v2-receipt"><strong>Approval required</strong><p>'+safe(name)+' · '+safe(info)+'</p><p>No action will be sent to a provider. You can confirm this simulated step or cancel.</p><div class="v2-actions"><button type="button" class="v2-action" id="v2-approve">Confirm demo step</button><button type="button" class="v2-action" id="v2-cancel">Cancel</button></div></div>';
  $("#v2-approve").addEventListener("click",()=>{approved=true;a.innerHTML='<div class="v2-receipt"><strong>Simulated receipt · Approved</strong><p>Selection: '+safe(name)+'</p><p>Status: Demo complete — no order placed, no payment made.</p><p>Trust checkpoint: human approval recorded locally for this demonstration.</p></div>';live.textContent="Illustrative journey complete. No transaction occurred."});
  $("#v2-cancel").addEventListener("click",()=>{a.innerHTML='<p class="v2-notice">Action cancelled. No transaction occurred.</p>';live.textContent="Illustrative action cancelled."});
 });
}
$$("[data-demo]").forEach(b=>b.addEventListener("click",()=>{demo=b.dataset.demo;chosen=null;approved=false;renderDemo();live.textContent="Showing "+demo+" scenario."}));
renderDemo();
if(!reduced&&window.gsap){window.gsap.fromTo(".v2-panel,.v2-run-graphic,.v2-ecosystem-controls",{opacity:0,y:14},{opacity:1,y:0,duration:.65,stagger:.15,ease:"power2.out"});}
})();