/* V10 browser UI. Educational simulation only. */
import {STATES,SAMPLE,FlowError,initialState,transition,describe} from "./v10-flow.mjs";
const root=document.querySelector("#wallet-journey-simulation");
if(root){
 let state=initialState();
 const pick=s=>root.querySelector(s), actions=pick("[data-v10-actions]"),status=pick("[data-v10-status]"),badge=pick("[data-v10-phase]"),audit=pick("[data-v10-audit]"),amount=pick("[data-v10-amount]"),summary=pick("[data-v10-summary]");
 function advance(event){try{state=transition(state,typeof event==="function"?event():event);render()}catch(e){status.textContent="Blocked: "+(e instanceof FlowError?e.code:"invalid_mock_action")}}
 function button(label,event,primary=false){const b=document.createElement("button");b.type="button";b.className="v10-action"+(primary?" v10-primary":"");b.textContent=label;b.addEventListener("click",()=>advance(event));return b}
 function render(){
  badge.textContent=state.phase.replaceAll("_"," ");
  status.textContent=describe(state);
  amount.textContent=(state.review?.amountIrr||SAMPLE.amountIrr).toLocaleString()+" IRR · SIMULATED, NOT PAID";
  summary.textContent=state.quote?"UNSIGNED MOCK QUOTE · signed=false · verified=false · validForPayment=false":"Fictional provider and espresso. No live order or Wallet account.";
  actions.replaceChildren();
  const b={
   [STATES.INITIAL]:()=>[button("Select fictional espresso",{type:"SELECT",sampleId:SAMPLE.id},true)],
   [STATES.SELECTED]:()=>[button("Review amount and 120,000 IRR cap",{type:"REVIEW",quantity:1,maxAmountIrr:120000,explicitReview:true},true)],
   [STATES.REVIEWED]:()=>[button("Prepare UNSIGNED mock quote",{type:"MOCK_QUOTE"},true)],
   [STATES.QUOTE]:()=>[button("Simulate Wallet owner review",{type:"WALLET_REVIEW"},true)],
   [STATES.OWNER_REVIEW]:()=>[button("Simulate owner's approval (NO MONEY)",{type:"MOCK_OWNER_APPROVE",confirmMockOnly:true},true),button("Simulate decline",{type:"MOCK_OWNER_DECLINE"})],
   [STATES.OWNER_APPROVED]:()=>[button("Simulate UNKNOWN result",{type:"MOCK_UNKNOWN"},true)],
   [STATES.UNKNOWN]:()=>[
     button("Observe SAME intent: still UNKNOWN",()=>({type:"OBSERVE_SAME_INTENT",intentRef:state.originalIntent,outcome:"STILL_UNKNOWN"})),
     button("Observe SAME intent: mock posted",()=>({type:"OBSERVE_SAME_INTENT",intentRef:state.originalIntent,outcome:"MOCK_POSTED"}),true),
     button("Observe SAME intent: mock declined",()=>({type:"OBSERVE_SAME_INTENT",intentRef:state.originalIntent,outcome:"MOCK_DECLINED"}))],
   [STATES.COMPLETED]:()=>[],[STATES.CANCELLED]:()=>[]
  };
  for(const x of (b[state.phase]?.()||[]))actions.append(x);
  if(state.phase!==STATES.INITIAL)actions.append(button("Reset simulation",{type:"RESET"}));
  audit.replaceChildren();
  const entries=state.audit.slice(-8);
  if(!entries.length){const li=document.createElement("li");li.textContent="No mock events yet";audit.append(li)}
  for(const entry of entries){const li=document.createElement("li");li.textContent=entry.detail;audit.append(li)}
  root.dataset.v10Phase=state.phase;
 }
 render();
}