/* V10 synthetic state machine. NO provider, Wallet or network I/O. */
const STATES=Object.freeze({INITIAL:"INITIAL",SELECTED:"SELECTED",REVIEWED:"REVIEWED",QUOTE:"MOCK_QUOTE_READY",OWNER_REVIEW:"MOCK_OWNER_REVIEW",OWNER_APPROVED:"MOCK_OWNER_APPROVED",UNKNOWN:"MOCK_UNKNOWN",COMPLETED:"MOCK_COMPLETED",CANCELLED:"MOCK_CANCELLED"});
const KNOWN=new Set(Object.values(STATES));
const SAMPLE=Object.freeze({id:"FICTIONAL_COFFEE_SAMPLE",title:"Sample espresso · fictional café",amountIrr:120000,currency:"IRR"});
export {STATES,SAMPLE};
export class FlowError extends Error{constructor(code){super(code);this.code=code;this.name="FlowError"}}
const guard=(s,...allowed)=>{if(!allowed.includes(s.phase))throw new FlowError("wrong_phase")};
const immutable=(s,patch,event,detail)=>Object.freeze({...s,...patch,audit:Object.freeze([...s.audit,{event,detail}].slice(-30))});
export function initialState(){return Object.freeze({phase:STATES.INITIAL,mode:"SIMULATION_ONLY",selected:null,review:null,quote:null,originalIntent:null,result:null,ownerConfirmed:false,realOrder:false,realPayment:false,audit:Object.freeze([])})}
export function transition(s,e){
 if(!s||!KNOWN.has(s.phase)||s.mode!=="SIMULATION_ONLY"||s.realPayment!==false||s.realOrder!==false)throw new FlowError("not_a_simulation");
 if(!e||typeof e.type!=="string")throw new FlowError("invalid_event");
 if(e.type==="RESET")return initialState();
 switch(e.type){
 case "SELECT":
  guard(s,STATES.INITIAL);
  if(e.sampleId!==SAMPLE.id)throw new FlowError("unknown_sample");
  return immutable(s,{phase:STATES.SELECTED,selected:SAMPLE},"SELECT","Fictional provider selected");
 case "REVIEW":{
  guard(s,STATES.SELECTED);
  const qty=e.quantity,cap=e.maxAmountIrr;
  if(e.explicitReview!==true||!Number.isSafeInteger(qty)||qty<1||qty>20||!Number.isSafeInteger(cap)||cap<1||SAMPLE.amountIrr*qty>cap)throw new FlowError("invalid_amount_or_cap");
  return immutable(s,{phase:STATES.REVIEWED,review:Object.freeze({quantity:qty,maxAmountIrr:cap,amountIrr:SAMPLE.amountIrr*qty,currency:"IRR",purpose:"FICTIONAL espresso"})},"REVIEW","Illustrative amount and cap reviewed");
 }
 case "MOCK_QUOTE":
  guard(s,STATES.REVIEWED);
  return immutable(s,{phase:STATES.QUOTE,quote:Object.freeze({id:"MOCK_QUOTE_NOT_SIGNED",amountIrr:s.review.amountIrr,signed:false,verified:false,validForPayment:false})},"MOCK_QUOTE","UNSIGNED quote; cannot authorize money");
 case "WALLET_REVIEW":
  guard(s,STATES.QUOTE);
  return immutable(s,{phase:STATES.OWNER_REVIEW,originalIntent:"MOCK_INTENT_FIXED_"+s.review.amountIrr},"WALLET_REVIEW","Independent Wallet owner review illustrated");
 case "MOCK_OWNER_APPROVE":
  guard(s,STATES.OWNER_REVIEW);
  if(e.confirmMockOnly!==true)throw new FlowError("owner_confirmation_missing");
  return immutable(s,{phase:STATES.OWNER_APPROVED,ownerConfirmed:true},"MOCK_APPROVE","Owner mock approval only; zero money moved");
 case "MOCK_OWNER_DECLINE":
  guard(s,STATES.OWNER_REVIEW);
  return immutable(s,{phase:STATES.CANCELLED,result:"MOCK_DECLINED"},"DECLINE","Mock owner declined, no payment");
 case "MOCK_UNKNOWN":
  guard(s,STATES.OWNER_APPROVED);
  return immutable(s,{phase:STATES.UNKNOWN},"UNKNOWN","Mock state unknown: do not create a replacement intent");
 case "OBSERVE_SAME_INTENT":
  guard(s,STATES.UNKNOWN);
  if(e.intentRef!==s.originalIntent)throw new FlowError("intent_mismatch");
  if(e.outcome==="STILL_UNKNOWN")return immutable(s,{},"RECHECK","Same mock intent remains UNKNOWN");
  if(e.outcome==="MOCK_DECLINED")return immutable(s,{phase:STATES.CANCELLED,result:"MOCK_DECLINED"},"DECLINE","Same mock intent declined");
  if(e.outcome==="MOCK_POSTED"){if(s.ownerConfirmed!==true)throw new FlowError("owner_confirmation_missing");return immutable(s,{phase:STATES.COMPLETED,result:"MOCK_POSTED_NOT_VALID_PROOF"},"MOCK_POSTED","Fictional receipt. NOT signed posted proof")}
  throw new FlowError("invalid_mock_outcome");
 default:throw new FlowError("unsupported_transition");
 }
}
export function describe(s){
 const labels={[STATES.INITIAL]:"No selection. No action.",[STATES.SELECTED]:"Sample chosen. No approval.",[STATES.REVIEWED]:"Mock amount reviewed; nothing purchased.",[STATES.QUOTE]:"Unsigned mock quote; cannot pay.",[STATES.OWNER_REVIEW]:"Separate mock Wallet owner decision required.",[STATES.OWNER_APPROVED]:"Owner illustrated approval only; NO MONEY.",[STATES.UNKNOWN]:"UNKNOWN: observe the SAME mock intent. Never make a new charge.",[STATES.COMPLETED]:"MOCK receipt ONLY. No purchase or transfer took place.",[STATES.CANCELLED]:"Cancelled/declined. No funds moved."};
 return labels[s.phase]||"Invalid state";
}