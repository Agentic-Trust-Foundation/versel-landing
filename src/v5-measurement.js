/* Agentic Hub — transparent comprehension check and privacy-first measurement.
 * No external requests before explicit opt-in. No identifying data, free text,
 * session IDs, localStorage answers, or cross-site attribution are collected here.
 * Vercel dashboard features must be enabled separately by the site owner.
 */
(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const consentKey = "agentichub_optional_analytics";
  const liveHost = "agentic-hub-website.vercel.app";
  const status = $("#v5-telemetry-status");
  const checkButton = $("#v5-check-answers");
  const resetButton = $("#v5-reset-answers");
  const feedback = $("#v5-quiz-feedback");
  const quiz = $("#v5-quiz");
  const optin = $("#v5-optin");
  const optout = $("#v5-optout");
  let analyticsReady = false, speedReady = false, telemetryLoading = false;
  let consent = "unset";
  try { consent = localStorage.getItem(consentKey) || "unset"; } catch(e) { consent="unset"; }

  const allowedEvents = new Set([
    "read_depth","guided_demo_started","guided_demo_completed",
    "audience_path_selected","story_stage_viewed","ecosystem_node_selected",
    "before_after_selected","use_case_selected","cta_selected",
    "sample_option_selected","sample_approved","sample_cancelled",
    "motion_preference","comprehension_checked"
  ]);
  const allowedProps = new Set(["percent","result","audience","stage","node","mode","scenario","cta","option","off","score"]);
  function cleanProps(data) {
    const cleaned={};
    if(!data || typeof data!=="object")return cleaned;
    for(const [key,value] of Object.entries(data)) {
      if(!allowedProps.has(key))continue;
      if(typeof value==="number"&&Number.isFinite(value))cleaned[key]=Math.max(0,Math.min(100,Math.round(value)));
      else if(typeof value==="boolean")cleaned[key]=value;
      else if(typeof value==="string"&&/^[a-zA-Z0-9_-]{1,35}$/.test(value))cleaned[key]=value;
    }
    return cleaned;
  }
  function showStatus(message) {
    if(status) status.textContent=message;
  }
  function loadScript(src) {
    return new Promise(resolve=>{
      const tag=document.createElement("script");tag.defer=true;tag.src=src;
      tag.onload=()=>resolve(true);tag.onerror=()=>resolve(false);
      document.head.append(tag);
    });
  }
  async function startAnalytics() {
    if(telemetryLoading || analyticsReady || consent!=="yes")return;
    if(location.hostname!==liveHost) {
      showStatus("Preview mode: optional measurement is disabled outside the canonical production domain.");
      return;
    }
    telemetryLoading=true;
    showStatus("Checking optional measurement availability…");
    // Classic HTML-compatible Vercel instrumentation, loaded only after opt-in.
    window.va=window.va || function(){(window.vaq=window.vaq||[]).push(arguments);};
    window.va("beforeSend",event=>{
      if(consent!=="yes")return null;
      try{
        const safeUrl=new URL(event.url);
        safeUrl.search="";safeUrl.hash="";
        return {...event,url:safeUrl.toString()};
      }catch(e){return null}
    });
    window.si=window.si || function(){(window.siq=window.siq||[]).push(arguments);};
    const results=await Promise.all([
      loadScript("/_vercel/insights/script.js"),
      loadScript("/_vercel/speed-insights/script.js")
    ]);
    analyticsReady=results[0];speedReady=results[1];telemetryLoading=false;
    if(!analyticsReady && !speedReady){
      showStatus("Opt-in saved, but Vercel Analytics and Speed Insights are not active on this project. No measurement scripts could be loaded.");
    } else {
      showStatus("Optional measurement enabled: "+(analyticsReady?"Web Analytics ready. ":"Web Analytics unavailable. ")+(speedReady?"Speed Insights ready.":"Speed Insights unavailable.")+" Report availability depends on the Vercel dashboard configuration.");
    }
  }
  function setConsent(next) {
    const prior=consent;
    consent=next;
    try{localStorage.setItem(consentKey,next)}catch(e){}
    if(next==="no") {
      showStatus("Optional measurement is off. This visit's quiz answers remain private.");
      // Already loaded scripts cannot safely be unloaded. Reload to end their session.
      if(prior==="yes" && (analyticsReady||speedReady||telemetryLoading))location.reload();
    } else {
      showStatus("You opted in to optional anonymous measurement. Checking availability…");
      startAnalytics();
    }
  }
  optin?.addEventListener("click",()=>setConsent("yes"));
  optout?.addEventListener("click",()=>setConsent("no"));
  if(consent==="no") showStatus("Optional analytics: off. Your quiz answers stay in this browser.");
  if(consent==="yes")startAnalytics();
  if(consent==="unset")showStatus("Optional analytics: off by default. You can choose whether to enable it.");

  // Listen to the previous client-side event contract. Ignore before consent.
  // Never replay previously generated events after someone opts in.
  window.addEventListener("agentichub:engagement",event=>{
    if(consent!=="yes"||!analyticsReady||location.hostname!==liveHost)return;
    const name=event.detail?.name;
    if(!allowedEvents.has(name))return;
    try{window.va("event","Agentic Hub — "+name,cleanProps(event.detail?.properties));}catch(e){}
  });

  // Short comprehension check. Answers are not saved and no free text is collected.
  function selected(name){return quiz?.querySelector('input[name="'+name+'"]:checked')?.value || null;}
  function updateCheckState(){
    if(checkButton)checkButton.disabled=!(selected("hub-role") && selected("approval-role"));
  }
  quiz?.addEventListener("change",updateCheckState);
  checkButton?.addEventListener("click",()=>{
    if(!selected("hub-role") || !selected("approval-role"))return;
    const score=Number(selected("hub-role")==="connection")+Number(selected("approval-role")==="person");
    if(feedback){
      feedback.hidden=false;
      feedback.textContent=(score===2?
        "2/2 — Exactly. Agentic Hub connects participants and helps coordinate services, while people approve consequential actions.":
        score+"/2 — The key ideas: Hub is a connective layer (not a marketplace or wallet), and people stay responsible for approving consequential actions.")+
        " This check runs in your browser; no individual answers are stored.";
    }
    window.dispatchEvent(new CustomEvent("agentichub:engagement",{detail:{name:"comprehension_checked",properties:{score}}}));
  });
  resetButton?.addEventListener("click",()=>{
    quiz?.reset();
    if(feedback){feedback.hidden=true;feedback.textContent="";}
    updateCheckState();
  });
  updateCheckState();

  // A/B plan is intentionally not active without consent, baseline and analytics.
  window.agenticHubExperiment = Object.freeze({
    status:"prepared-not-running",
    fixedHeadline:"No Pain. All Gain.",
    proposedSublineVariants:["Less effort. More done.","One request. Clear choices. You approve."]
  });
})();
