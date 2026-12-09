(() => {
    if (!window.gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const reveal = (selector, options={}) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        gsap.from(el, {
          y: options.y ?? 18,
          opacity: 0,
          duration: options.duration ?? .62,
          delay: (i % 4) * .035,
          ease: "power3.out",
          scrollTrigger: {trigger: el, start: "top 90%", once: true}
        });
      });
    };
    reveal("#why .run_step, #benefits .run_step, #usecases .run_step");
    reveal("#capabilities .cap");
    document.querySelectorAll(".metric-bar-fill").forEach(el => {
      gsap.fromTo(el,{scaleX:0,transformOrigin:"left center"},{scaleX:1,duration:1,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 92%",once:true}});
    });
    document.querySelectorAll("#ecosystem .box").forEach((el,i) => {
      gsap.from(el,{y:14,opacity:0,duration:.55,delay:i*.06,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%",once:true}});
    });
    ScrollTrigger.refresh();
  })();