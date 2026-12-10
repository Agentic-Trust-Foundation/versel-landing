
/* Agentic Hub V3 — GO storytelling. All examples illustrative; no live service calls. */
(() => {
  "use strict";
  const scenarios = [
    {key:"coffee", label:"Coffee", icon:"☕", title:"Get coffee.", prompt:"Find an espresso near me.", discovery:"Compare nearby cafés, menus, hours and service conditions.", approval:"Review the options before any order.", target:"coffee"},
    {key:"tickets", label:"Tickets", icon:"🎟️", title:"Get tickets.", prompt:"Find two tickets for Friday.", discovery:"Discover ticket providers, dates, seat options and total prices.", approval:"You choose the event and confirm before booking.", target:""},
    {key:"travel", label:"Travel", icon:"✈️", title:"Plan a trip.", prompt:"Plan a weekend getaway.", discovery:"Bring travel, stay and activity options into one comparison.", approval:"Approve the itinerary and any reservations separately.", target:""},
    {key:"shopping", label:"Shopping", icon:"🛍️", title:"Get a deal.", prompt:"Compare products that match my needs.", discovery:"Gather structured prices, features, conditions and availability.", approval:"Review the product and cost before a purchase.", target:"product"},
    {key:"services", label:"Services", icon:"🔧", title:"Find a pro.", prompt:"Find a specialist to repair a leak.", discovery:"Discover providers, service areas, times and published terms.", approval:"Choose a provider before sending a request.", target:""},
    {key:"beyond", label:"More", icon:"✨", title:"Get it done.", prompt:"I need to get something done.", discovery:"Translate intent into relevant participants and coordinated next steps.", approval:"You remain in control of consequential actions.", target:""}
  ];
  const byKey = Object.fromEntries(scenarios.map(s=>[s.key,s]));
  const buttons = Array.from(document.querySelectorAll("[data-go-tab]"));
  const word = document.getElementById("v3-go-word");
  const title = document.getElementById("v3-go-outcome");
  const p1 = document.getElementById("v3-go-request");
  const p2 = document.getElementById("v3-go-discovery");
  const p3 = document.getElementById("v3-go-approval");
  const link = document.getElementById("v3-go-target");
  if (!word || !title || !p1 || !p2 || !p3 || !buttons.length) return;
  let index = 0;
  let selectedByUser = false;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const live = document.getElementById("v3-go-announcement");
  function setScenario(next, userTriggered = false) {
    index = (next + scenarios.length) % scenarios.length;
    const s = scenarios[index];
    if (userTriggered) selectedByUser = true;
    word.classList.remove("is-switching");
    word.textContent = s.title.toUpperCase();
    if (!reduced && !userTriggered) { void word.offsetWidth; word.classList.add("is-switching"); }
    title.textContent = s.title;
    p1.textContent = s.prompt;
    p2.textContent = s.discovery;
    p3.textContent = s.approval;
    buttons.forEach((b,i) => {b.setAttribute("aria-selected",String(index===i)); b.tabIndex=index===i?0:-1;});
    if (link) {
      link.href = s.target ? "#explorer" : "#usecases";
      link.textContent = s.target ? "Explore the sample demo ↗" : "Explore related use cases ↗";
      link.dataset.targetDemo = s.target;
    }
    const panel = document.getElementById("v3-go-panel"); if (panel) panel.setAttribute("aria-labelledby","v3-tab-"+s.key);
    if (live && userTriggered) live.textContent = s.title + " " + s.discovery;
  }
  buttons.forEach((b,i)=>{
    b.addEventListener("click",()=>setScenario(i,true));
    b.addEventListener("keydown",ev=>{
      if(!["ArrowRight","ArrowLeft","ArrowDown","ArrowUp","Home","End"].includes(ev.key))return;
      ev.preventDefault();
      let next = ev.key==="Home"?0:ev.key==="End"?scenarios.length-1:(i+((ev.key==="ArrowRight"||ev.key==="ArrowDown")?1:-1)+scenarios.length)%scenarios.length;
      buttons[next].focus();setScenario(next,true);
    });
  });
  link?.addEventListener("click",()=>{
    const target = byKey[scenarios[index].key].target;
    if(target) document.querySelector('[data-demo="'+target+'"]')?.click();
  });
  setScenario(0);
  // Rotate only the short hero phrase. The reading panel never changes automatically.
  if (!reduced) {
    const hero = document.querySelector(".hero");
    let visible = true;
    if ("IntersectionObserver" in window) {
      const o = new IntersectionObserver(entries => {visible = Boolean(entries[0]?.isIntersecting);}, {threshold:0.1});
      if (hero) o.observe(hero);
    }
    let phraseIndex = 0;
    window.setInterval(()=>{
      if (!visible || document.hidden || selectedByUser || document.documentElement.classList.contains("v4-motion-off")) return;
      phraseIndex = (phraseIndex+1)%scenarios.length;
      word.classList.remove("is-switching");
      word.textContent = scenarios[phraseIndex].title.toUpperCase();
      void word.offsetWidth;
      word.classList.add("is-switching");
    },5200);
  }
})();