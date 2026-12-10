
/* Agentic Hub — V3 Engagement. All sample data is illustrative and local. */
(() => {
  "use strict";
  const $ = (s,root=document) => root.querySelector(s);
  const $$ = (s,root=document) => Array.from(root.querySelectorAll(s));
  const motionKey = "agentichub-motion-preference";
  const motionToggle = $("#v4-motion-toggle");
  const inMemoryCounts = {};
  const reached = new Set();
  function note(name,properties={}) {
    inMemoryCounts[name]=(inMemoryCounts[name]||0)+1;
    // Local event contract only: no network request or third-party analytics.
    window.dispatchEvent(new CustomEvent("agentichub:engagement",{detail:{name,properties}}));
  }
  window.agenticHubEngagement = Object.freeze({getCounts:()=>({...inMemoryCounts})});
  function setMotion(off) {
    document.documentElement.classList.toggle("v4-motion-off",off);
    if(motionToggle) {
      motionToggle.setAttribute("aria-pressed",String(off));
      motionToggle.textContent=off?"Enable motion":"Pause motion";
    }
    try{localStorage.setItem(motionKey,off?"off":"on")}catch(e){}
    const ST=window.ScrollTrigger;
    if(ST && ST.getAll) {
      ST.getAll().forEach(st=>{if(off)st.disable(false);else st.enable(false);});
      if(!off)ST.refresh();
    }
    note("motion_preference",{off});
  }
  const motionOff=()=>document.documentElement.classList.contains("v4-motion-off");
  motionToggle?.addEventListener("click",()=>setMotion(!motionOff()));
  if(motionToggle){motionToggle.textContent=motionOff()?"Enable motion":"Pause motion";motionToggle.setAttribute("aria-pressed",String(motionOff()));}

  // Early guided sample: no live data, no actual orders, and no payment processing.
  const quick=$("#quick-demo"), quickTitle=$("#v4-mini-title"), quickDesc=$("#v4-mini-desc"),
  quickChoices=$("#v4-mini-choices"), quickNext=$("#v4-mini-next"), quickPrev=$("#v4-mini-prev"),
  quickStatus=$("#v4-mini-status"), quickAnnounce=$("#v4-mini-announce");
  const miniCopy=[
    ["Describe the outcome","“Find a nearby café where I can get an espresso to go.” The assistant interprets the goal and your preferences."],
    ["Discover matching services","The Hub is designed to discover relevant participants through structured provider information, maps and connected tools."],
    ["Compare clear options","Choose a fictional café below to see how comparable provider information can support a decision."],
    ["Approve the next step","Review the fictional choice. A real request would need provider integration and explicit permission before acting."],
    ["A clear outcome","This journey has finished as a demonstration. Nothing was ordered, reserved or paid for."]
  ];
  const sampleCafes=[
    ["Café North","0.4 km · espresso €2.80"],
    ["Café Central","0.7 km · espresso €3.20"],
    ["Café Corner","1.1 km · espresso €2.60"]
  ];
  let stage=0, cafe=-1, approved=false, cancelled=false, demoStarted=false;
  function announce(s){if(quickAnnounce)quickAnnounce.textContent=s}
  function renderMini() {
    if(!quick)return;
    const [title,desc]=miniCopy[stage];
    quickTitle.textContent=title;
    quickDesc.textContent=desc;
    quickStatus.textContent="STEP "+(stage+1)+" / 5 · FICTIONAL JOURNEY";
    $$("[data-v4-stage]").forEach((b,i)=>{b.setAttribute("aria-current",String(i===stage?"step":"false"));b.setAttribute("aria-label","Step "+(i+1)+": "+miniCopy[i][0])});
    quickChoices.replaceChildren();
    if(stage===2) {
      sampleCafes.forEach(([name,detail],i)=>{
        const b=document.createElement("button");
        b.type="button";b.setAttribute("aria-pressed",String(i===cafe));
        b.textContent=name+" — "+detail;
        b.addEventListener("click",()=>{cafe=i;renderMini();announce(name+" selected. You can continue to approval.");note("sample_option_selected",{option:i+1})});
        quickChoices.append(b);
      });
    }
    if(stage===3) {
      const summary=document.createElement("p");
      summary.textContent=cafe>=0?"Selection: "+sampleCafes[cafe].join(" — ")+". No real order will be placed.":"Select a provider in the previous step first.";
      quickChoices.append(summary);
      if(cafe>=0 && !approved && !cancelled) {
        const approve=document.createElement("button");
        approve.type="button";approve.textContent="Confirm simulated step";
        approve.addEventListener("click",()=>{approved=true;note("sample_approved");renderMini();announce("Demo approval recorded locally; no transaction occurred.")});
        const cancel=document.createElement("button");
        cancel.type="button";cancel.textContent="Cancel";
        cancel.addEventListener("click",()=>{cancelled=true;note("sample_cancelled");renderMini();announce("Simulated action cancelled.")});
        quickChoices.append(approve,cancel);
      }
      if(approved||cancelled) {
        const status=document.createElement("p");
        status.textContent=approved?"Demo approval recorded. No payment or order was made.":"Demo cancelled. No transaction occurred.";
        quickChoices.append(status);
      }
    }
    if(stage===4) {
      const receipt=document.createElement("div");
      receipt.className="v4-journey-takeaway";
      receipt.textContent=approved?"Illustrative receipt • "+sampleCafes[cafe][0]+" • Approved locally • No order or payment placed.":"Illustrative outcome • Cancelled • No order or payment placed.";
      quickChoices.append(receipt);
    }
    if(quickNext) {
      quickNext.textContent=stage===4?"Restart journey":stage===3?"Show result":"Next step →";
      quickNext.disabled=(stage===2&&cafe<0)||(stage===3&&!approved&&!cancelled);
    }
    if(quickPrev)quickPrev.disabled=stage===0;
    announce(miniCopy[stage][0]+". "+miniCopy[stage][1]);
  }
  function setMini(target) {
    if(target>2 && cafe<0){stage=2;renderMini();announce("Choose a sample café before continuing.");return;}
    if(target>3 && !approved && !cancelled){stage=3;renderMini();announce("Confirm or cancel the illustrative action first.");return;}
    stage=Math.max(0,Math.min(4,target));
    if(stage>0&&!demoStarted){demoStarted=true;note("guided_demo_started")}
    if(stage===4)note("guided_demo_completed",{result:approved?"approved":"cancelled"});
    renderMini();
  }
  $$("[data-v4-stage]").forEach(b=>b.addEventListener("click",()=>setMini(Number(b.dataset.v4Stage))));
  quickNext?.addEventListener("click",()=>{
    if(stage===4){stage=0;cafe=-1;approved=false;cancelled=false;demoStarted=false;renderMini();note("guided_demo_restarted")}
    else setMini(stage+1);
  });
  quickPrev?.addEventListener("click",()=>setMini(stage-1));
  renderMini();

  // Scroll storytelling: change the graphic only; keep all educational text readable.
  const chapters=$$("[data-v4-chapter]"),storyNodes=$$(".v4-story-node"),storyCaption=$("#v4-story-caption"),activePath=$("#v4-story-active");
  const storyNames=["Intent","Discovery","Comparison","Approval","Result"];
  let activeStory=-1;
  function activateStory(i) {
    if(i===activeStory||!chapters[i])return;
    activeStory=i;
    chapters.forEach((c,j)=>c.classList.toggle("is-active",i===j));
    storyNodes.forEach((n,j)=>n.classList.toggle("is-current",i===j));
    if(storyCaption)storyCaption.textContent=storyNames[i]+" • "+(i+1)+" of 5";
    if(activePath)activePath.style.strokeDashoffset=String(540-(540*i/4));
    note("story_stage_viewed",{stage:i+1});
  }
  if(chapters.length) {
    activateStory(0);
    let queued=false;
    const updateStory=()=>{
      queued=false;
      const section=$("#story"),area=section?.getBoundingClientRect();
      if(!area||area.bottom<90||area.top>window.innerHeight*0.9)return;
      const threshold=window.innerHeight*0.62;
      let index=0;
      chapters.forEach((c,i)=>{if(c.getBoundingClientRect().top<=threshold)index=i});
      activateStory(index);
    };
    window.addEventListener("scroll",()=>{if(!queued){queued=true;requestAnimationFrame(updateStory)}},{passive:true});
    window.addEventListener("resize",updateStory,{passive:true});
    updateStory();
  }

  // Audience pathways: no fake account/signup flows.
  $$("[data-v4-audience]").forEach(a=>a.addEventListener("click",()=>note("audience_path_selected",{audience:a.dataset.v4Audience})));

  // Replace unexplained terms with role-specific input/output descriptions.
  const ecosystem={
    people:[["INPUT","Goal, preferences and permission boundaries"],["HUB ROLE","Turn an intention into structured needs"],["OUTPUT","Options presented to the person for review"]],
    providers:[["INPUT","Service profile, published conditions and capacity"],["HUB ROLE","Make independent provider information discoverable"],["OUTPUT","Comparable offerings and next-step requirements"]],
    agents:[["INPUT","Declared capabilities, tools and task constraints"],["HUB ROLE","Coordinate structured requests between participants"],["OUTPUT","Authorized handoffs and responses"]],
    trust:[["INPUT","Participant identity, policy and permission context"],["HUB ROLE","Support transparent verification and approvals"],["OUTPUT","Decisions and traceable confirmation checkpoints"]],
    wallet:[["INPUT","User-approved payment instruction, when supported"],["HUB ROLE","Coordinate with a permitted payment integration"],["OUTPUT","Payment status and receipt, when implemented"]]
  };
  const flow=$("#v4-dataflow");
  $$("[data-v2-eco]").forEach(b=>b.addEventListener("click",()=>{
    const entries=ecosystem[b.dataset.v2Eco]||ecosystem.people;
    if(flow)$$(".v4-dataflow-item",flow).forEach((box,i)=>{const label=$("b",box),value=$("span",box);if(label)label.textContent=entries[i][0];if(value)value.textContent=entries[i][1]});
    note("ecosystem_node_selected",{node:b.dataset.v2Eco});
  }));

  // Explicit before/after is an explanatory journey, not a measured benchmark.
  const compareBody=$("#v4-compare-body"),compareResult=$("#v4-compare-result");
  const workflows={
    without:{steps:["Search websites, maps and marketplaces separately","Re-enter preferences and collect dissimilar details","Compare options manually and open a separate action flow"],result:"Fragmented sources require repeated searches and context gathering."},
    with:{steps:["Express the outcome once","Discover structured participating services and compare them","Review recommendations and authorize consequential next steps"],result:"A shared layer could reduce repeated work when integrations and providers are available."}
  };
  $$("[data-v4-compare]").forEach(b=>b.addEventListener("click",()=>{
    const key=b.dataset.v4Compare,w=workflows[key];
    $$("[data-v4-compare]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
    if(compareBody){compareBody.replaceChildren();const ul=document.createElement("ul");w.steps.forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.append(li)});compareBody.append(ul)}
    if(compareResult)compareResult.textContent=w.result;
    note("before_after_selected",{mode:key});
  }));
  $('[data-v4-compare="without"]')?.click();

  // Real-world use cases point to an existing example, rather than a dead CTA.
  $$("[data-v4-case]").forEach(b=>b.addEventListener("click",()=>{
    const key=b.dataset.v4Case;
    const tab=$('[data-go-tab="'+key+'"]');
    tab?.click();
    $("#go-explore")?.scrollIntoView({behavior:motionOff()?"auto":"smooth",block:"start"});
    note("use_case_selected",{scenario:key});
  }));

  // Read progress: in-memory event hooks only. No external analytics configured.
  const nav=$$("[data-v4-nav]"),bar=$("#v4-scroll-progress");
  let ticking=false;
  function updateProgress() {
    const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    const pct=Math.min(100,Math.max(0,Math.round((window.scrollY/max)*100)));
    if(bar)bar.style.width=pct+"%";
    for(const n of [25,50,75,100]){
      if(pct>=n&&!reached.has(n)){reached.add(n);note("read_depth",{percent:n})}
    }
    ticking=false;
  }
  window.addEventListener("scroll",()=>{if(!ticking){ticking=true;window.requestAnimationFrame(updateProgress)}},{passive:true});
  window.addEventListener("resize",updateProgress,{passive:true});
  updateProgress();
  if("IntersectionObserver" in window){
    const headings=nav.map(a=>document.getElementById(a.dataset.v4Nav)).filter(Boolean);
    const io=new IntersectionObserver(entries=>{
      entries.filter(e=>e.isIntersecting).forEach(e=>{
        nav.forEach(a=>{if(a.dataset.v4Nav===e.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")});
      });
    },{rootMargin:"-25% 0px -65% 0px",threshold:0});
    headings.forEach(h=>io.observe(h));
  }
  $$("a[data-v4-cta]").forEach(a=>a.addEventListener("click",()=>note("cta_selected",{cta:a.dataset.v4Cta})));
})();
