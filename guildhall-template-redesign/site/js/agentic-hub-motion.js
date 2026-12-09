(() => {
    if (!window.gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const q = (s, root=document) => root.querySelector(s);
    const qa = (s, root=document) => [...root.querySelectorAll(s)];
    const ease = "power3.out";

    const intro = gsap.timeline({defaults:{ease}});
    intro.from(".nav_component",{y:-18,opacity:0,duration:.65})
      .from("[data-hero=eyebrow]",{y:12,opacity:0,duration:.45},"-.25")
      .from("[data-hero=line]",{yPercent:115,opacity:0,duration:.85,stagger:.12},"-.12")
      .from("[data-hero=lead]",{y:18,opacity:0,duration:.6},"-.4")
      .from("[data-hero=actions] .button",{y:14,opacity:0,duration:.45,stagger:.1},"-.35")
      .from(".hero_visual",{y:24,opacity:0,duration:.8},"-.55");

    qa(".section_head,.metric-intro,.protocol-grid").forEach(el => {
      gsap.from(el,{y:28,opacity:0,duration:.75,ease,scrollTrigger:{trigger:el,start:"top 86%",once:true}});
    });
    qa("[data-hub-reveal]").forEach((el,i) => {
      gsap.from(el,{y:22,opacity:0,duration:.65,delay:(i%4)*.045,ease,scrollTrigger:{trigger:el,start:"top 91%",once:true}});
    });
    qa(".reduction-card .bar-fill,.reduction-card .metric-bar-fill").forEach(el => {
      const width = el.style.getPropertyValue("--bar") || getComputedStyle(el).width;
      gsap.fromTo(el,{scaleX:0,transformOrigin:"left center"},{scaleX:1,duration:1.05,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}});
    });
    qa(".signal-line").forEach(el => gsap.to(el,{strokeDashoffset:-220,duration:9,repeat:-1,ease:"none"}));
    ScrollTrigger.refresh();
  })();