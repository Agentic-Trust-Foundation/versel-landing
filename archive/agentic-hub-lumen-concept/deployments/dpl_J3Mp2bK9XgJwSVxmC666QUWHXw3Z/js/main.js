/* Lumen landing: motion, scroll choreography, mini-UIs */
(() => {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const GL = () => window.LUMEN && window.LUMEN.S;
  const setS = (k, v) => { const S = GL(); if (S) S[k] = v; };

  /* ---------- Smooth scroll ---------- */
  /**
   * Initializes Lenis inertial scrolling engine synchronized with GSAP ScrollTrigger ticker.
   * lagSmoothing is disabled to avoid time-dilation jumps during intensive WebGL rendering frames.
   */
  // RequestAnimationFrame coupling: syncs Lenis wheel interpolation directly with GSAP's internal clock
  let lenis = null;
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  /**
   * Smooth anchor jump navigation:
   * Intercepts in-page hash links, applies a 20px offset to compensate for floating header clearance,
   * and drives a 1.6s Lenis smooth scroll easing animation with native fallback.
   */
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = $(id); if (!el) return;
    e.preventDefault();
    lenis ? lenis.scrollTo(el, { offset: id === '#top' ? 0 : -20, duration: 1.6 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  /* ---------- Nav: tint on scroll, hide on fast down-scroll ---------- */
  /**
   * Directional scroll listener for floating navigation header:
   * Applies backdrop blur styling past 40px scroll depth, hides on continuous downward scroll,
   * and immediately restores visibility upon upward user momentum.
   */
  const nav = $('#nav');
  const menuBtn = $('#menuBtn');
  menuBtn?.addEventListener('click', () => { const links = $('.nav-links'); const open = links?.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', String(!!open)); });
  $('.nav-links a').forEach(a => a.addEventListener('click', () => { $('.nav-links')?.classList.remove('open'); menuBtn?.setAttribute('aria-expanded','false'); }));
  let lastY = 0;
  // Directional delta thresholding (+/- 4px deadband) prevents micro-jitter toggling during momentum deceleration
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > 600 && y > lastY + 4);
    if (y < lastY - 4) nav.classList.remove('hide');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Render the WebGL scene only when a 3D section is on screen ---------- */
  /**
   * Energy-efficient WebGL visibility governor:
   * Monitors all sections marked with [data-gl]; when none intersect the expanded viewport margin,
   * the 60fps render loop pauses to eliminate GPU battery drain.
   */
  const glSections = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => en.isIntersecting ? glSections.add(en.target) : glSections.delete(en.target));
    window.LUMEN && window.LUMEN.setActive(glSections.size > 0);
  }, { rootMargin: '10% 0px' });
  $$('[data-gl]').forEach((s) => io.observe(s));

  /* ---------- Static hero context: no fabricated live telemetry ---------- */
  const reqEl = $('#reqs');
  if (reqEl) reqEl.textContent = 'EVERYDAY LOCAL DISCOVERY';

  /* ---------- Illustrative freshness-state chart ---------- */
  /**
   * Continuous rolling latency monitor:
   * Translates an array of historical response times into a smoothed SVG cubic Bézier spline (C cx, y0 cx, y1 x1, y1)
   * with a gradient fill underlay.
   */
  const latPts = Array.from({ length: 40 }, (_, i) => 38 + Math.sin(i * 0.42) * 7 + Math.cos(i * 0.18) * 3);
  const latLine = $('#latLine'), latArea = $('#latArea'), latNum = $('#latNum');
  const drawLat = () => {
    if (!latLine || !latArea) return;
    const max = 60, min = 20, w = 400, h = 120;
    const pts = latPts.map((v, i) => [i / (latPts.length - 1) * w, h - (v - min) / (max - min) * h]);
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], cx = (x0 + x1) / 2;
      d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
    }
    latLine.setAttribute('d', d);
    latArea.setAttribute('d', `${d} L${w},${h} L0,${h} Z`);
  };
  drawLat();
  if (latNum) latNum.innerHTML = '4<small>states</small>';

  /* ---------- Provider readiness bars: design model L0–L4 ---------- */
  // Dynamically generates 22 animated workload bars with staggered CSS keyframe delay intervals
  // Sinusoidal height variation with positive linear drift models fluctuating server cluster load
  const bars = $('#bars');
  if (bars && !bars.children.length) {
    [28, 42, 58, 76, 94].forEach((h, i) => {
      const b = document.createElement('i');
      b.style.setProperty('--h', h + '%');
      b.style.setProperty('--d', (i * 0.08).toFixed(2) + 's');
      if (i === 4) b.className = 'hot';
      bars.appendChild(b);
    });
  }

  /* ---------- Static authority states: no random live toggling ---------- */
  /**
   * Automated telemetry switch simulation:
   * Periodically toggles UI feature flag states every 1.8 seconds
   * to illustrate dynamic zero-downtime routing parameter updates.
   */
  const sws = $('#toggles .sw');
  // Illustrative policy states only. They do not execute or grant permissions.

  /* ---------- Illustrative request payload typing ---------- */
  /**
   * Simulates asynchronous CLI interactive model deployment typing:
   * Types visible terminal characters with realistic randomized delay intervals while
   * correctly skipping and auto-closing nested HTML syntax-highlighting tags via colorize().
   */
  const codeEl = $('#codeType');
  const codeLines = [
    '<span class="c"># illustrative request payload · not an API contract</span>',
    '<span class="k">{</span>',
    '  <span class="s">"intent"</span>: <span class="g">"find_item"</span>,',
    '  <span class="s">"item"</span>: <span class="g">"usual shampoo"</span>,',
    '  <span class="s">"variant"</span>: <span class="g">"500 ml"</span>,',
    '  <span class="s">"area"</span>: <span class="g">"user-selected"</span>,',
    '  <span class="s">"freshness"</span>: <span class="g">"require_confirmation"</span>',
    '<span class="k">}</span>',
  ];
  const typeCode = async () => {
    while (true) {
      codeEl.innerHTML = '';
      for (const line of codeLines) {
        const row = document.createElement('div');
        codeEl.appendChild(row);
        if (line.startsWith('<span class="g">') || line.startsWith('<span class="k">→')) {
          await new Promise((r) => setTimeout(r, 520));
          row.innerHTML = line;
          continue;
        }
        // type visible characters while preserving markup
        const tmp = document.createElement('div'); tmp.innerHTML = line;
        const text = tmp.textContent;
        for (let i = 0; i <= text.length; i++) {
          row.innerHTML = colorize(line, i) + '<span class="caret"></span>';
          await new Promise((r) => setTimeout(r, 26 + Math.random() * 30));
        }
        row.innerHTML = line;
      }
      codeEl.lastChild.innerHTML += ' <span class="caret"></span>';
      await new Promise((r) => setTimeout(r, 4200));
    }
  };
  // returns `line` markup truncated to n visible characters
  // HTML-aware substring slicer: preserves unopened or unclosed inline span elements during incremental typing
  function colorize(html, n) {
    let out = '', count = 0, i = 0;
    while (i < html.length && count < n) {
      if (html[i] === '<') { const j = html.indexOf('>', i); out += html.slice(i, j + 1); i = j + 1; continue; }
      if (html[i] === '&') { const j = html.indexOf(';', i); out += html.slice(i, j + 1); i = j + 1; count++; continue; }
      out += html[i]; i++; count++;
    }
    const opens = (out.match(/<span/g) || []).length, closes = (out.match(/<\/span>/g) || []).length;
    return out + '</span>'.repeat(Math.max(0, opens - closes));
  }
  if (codeEl) {
    if (reduce) codeEl.innerHTML = codeLines.map((l) => `<div>${l}</div>`).join('');
    else new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { typeCode(); o.disconnect(); } }).observe(codeEl);
  }

  /* ---------- Console chart ---------- */
  /**
   * Generates a multi-layer stacked SVG traffic telemetry area chart:
   * Accumulates successive trigonometric series with harmonic phase shifts (N=48 data points),
   * synthesizes dynamic linear gradient definitions, and computes bidirectional SVG polygon paths.
   */
  (() => {
    const svg = $('#trafficChart'); const W = 800, H = 170, N = 48;
    // Trigonometric baseline compounding: stacks multiple harmonic waves into cumulative area polygons
    const series = [
      { c: '#5b6270', base: 30, amp: 16, ph: 2.2 },
      { c: '#ffb487', base: 52, amp: 22, ph: 0.9 },
      { c: '#ff6a2b', base: 70, amp: 26, ph: 0 },
    ];
    let stack = new Array(N).fill(0), html = '<defs>';
    series.forEach((s, k) => html += `<linearGradient id="tc${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".55"/><stop offset="1" stop-color="${s.c}" stop-opacity=".04"/></linearGradient>`);
    html += '</defs>';
    for (let g = 1; g < 4; g++) html += `<line x1="0" x2="${W}" y1="${g * H / 4}" y2="${g * H / 4}" stroke="rgba(255,255,255,.05)"/>`;
    const layers = [];
    series.forEach((s, k) => {
      const prev = stack.slice();
      stack = stack.map((v, i) => v + Math.max(4, s.base * 0.5 + s.amp * (0.6 + 0.4 * Math.sin(i / N * Math.PI * 2 + s.ph)) * (0.55 + 0.45 * Math.sin(i / N * Math.PI)) + Math.random() * 5));
      layers.push({ s, k, top: stack.slice(), bot: prev });
    });
    const max = Math.max(...stack) * 1.08;
    const y = (v) => H - v / max * H, x = (i) => i / (N - 1) * W;
    layers.reverse().forEach(({ s, k, top, bot }) => {
      let d = `M0,${y(top[0])}`; top.forEach((v, i) => { if (i) d += ` L${x(i)},${y(v)}`; });
      for (let i = N - 1; i >= 0; i--) d += ` L${x(i)},${y(bot[i])}`;
      let l = `M0,${y(top[0])}`; top.forEach((v, i) => { if (i) l += ` L${x(i)},${y(v)}`; });
      html += `<path d="${d}Z" fill="url(#tc${k})"/><path d="${l}" fill="none" stroke="${s.c}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
    });
    svg.innerHTML = html;
  })();

  /* ---------- Illustrative local provider network map (not live locations) ---------- */
  (() => {
    const svg = $('#worldMap'); if (!svg) return;
    const roads = [];
    for (let x=55; x<=545; x+=82) roads.push(`<path d="M${x} 24V316" />`);
    for (let y=40; y<=300; y+=62) roads.push(`<path d="M28 ${y}H572" />`);
    const links = [[300,170,145,86],[300,170,470,82],[300,170,150,260],[300,170,468,258],[300,170,300,42]];
    const paths = links.map(([x1,y1,x2,y2])=>`<path class="local-link" d="M${x1} ${y1} Q ${(x1+x2)/2+18} ${(y1+y2)/2-12} ${x2} ${y2}" />`).join('');
    const pins = [[145,86,'PROVIDER A'],[470,82,'PROVIDER B'],[150,260,'LOCAL SERVICE'],[468,258,'DIGITAL SERVICE'],[300,42,'PUBLIC SOURCE']];
    const nodes = pins.map(([x,y,label])=>`<g><circle cx="${x}" cy="${y}" r="11" class="local-pin"/><circle cx="${x}" cy="${y}" r="3" fill="#ff6a2b"/><text x="${x}" y="${y+25}" text-anchor="middle" class="local-label">${label}</text></g>`).join('');
    svg.innerHTML = `<rect x="0" y="0" width="600" height="340" rx="12" fill="rgba(255,255,255,.015)"/><g class="local-roads">${roads.join('')}</g>${paths}<g><circle cx="300" cy="170" r="54" class="local-halo"/><circle cx="300" cy="170" r="29" class="local-hub"/><text x="300" y="174" text-anchor="middle" class="local-hub-label">HUB</text></g>${nodes}`;
  })();

  /* ---------- Product roles: explicitly not testimonials ---------- */
  (() => {
    const Q = [
      ['Describe the exact item, location and what must be confirmed — then compare like for like.', 'CONSUMER', 'Find useful options with less uncertainty', 'C'],
      ['Publish only the services and information you choose. Confirm time-sensitive details when asked.', 'PROVIDER', 'Stay in control of your offer', 'P'],
      ['Use a shared discovery layer instead of building a separate integration for every provider.', 'AGENT BUILDER', 'Connect through supported interfaces', 'A'],
      ['Review identity, source, contract, freshness and runtime evidence separately.', 'OPERATOR', 'Make the evidence visible', 'O'],
      ['A discovered service is not automatically trusted, and a trusted service is not automatically authorized.', 'VERIFIER', 'Keep evidence and permission distinct', 'V'],
      ['A physical or digital provider performs the service and confirms the outcome.', 'FULFILLER', 'Own the real-world result', 'F'],
      ['External agents are first-class consumers. The Personal Agent is optional.', 'EXTERNAL AGENT', 'No single client dependency', 'E'],
      ['Budgets, approval and settlement enter only when a workflow becomes financial.', 'WALLET', 'Optional financial control', 'W'],
      ['Selected skills may be offered only with explicit owner opt-in and revocable scope.', 'PERSONAL AGENT', 'Consent before participation', 'P'],
    ];
    const card = ([p, n, r, initials], big) => `<figure class="quote${big ? ' big' : ''}"><p>${p}</p><footer><span class="quote-avatar">${initials}</span><div>${n}<span>${r}</span></div></footer></figure>`;
    const cols = $('#cols'); if (!cols) return;
    [[0,3,6],[1,4,7],[2,5,8]].forEach((idx) => {
      const items = idx.map((i,j) => card(Q[i],j===0)).join('');
      cols.insertAdjacentHTML('beforeend', `<div class="col"><div class="col-track">${items}${items.replace(/<figure/g,'<figure aria-hidden="true"')}</div></div>`);
    });
  })();

  /* ---------- No fixed pricing toggle: Hub pricing is still a hypothesis ---------- */

  /* ---------- FAQ ---------- */
  /**
   * Accessible single-open accordion component:
   * Toggles aria-expanded attributes on click and triggers ScrollTrigger.refresh()
   * following CSS height transitions to maintain accurate page scroll markers.
   */
  // Layout reflow callback: triggers GSAP ScrollTrigger marker recalculation once CSS height transition settles
  $$('.qa button').forEach((b) => b.addEventListener('click', () => {
    const qa = b.parentElement, open = !qa.classList.contains('open');
    $$('.qa').forEach((q) => { q.classList.remove('open'); $('button', q).setAttribute('aria-expanded', 'false'); });
    if (open) { qa.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
    setTimeout(() => ScrollTrigger.refresh(), 600);
  }));

  /* ---------- Cursor spotlight on cells, magnetic buttons ---------- */
  /**
   * Pointer tracking micro-interactions:
   * - Injects relative cursor coordinates (--x, --y) into element styles to render radial glass spotlights.
   * - Implements spring-damped magnetic pull attraction on high-priority interactive buttons.
   */
  /**
   * Radial cursor spotlight tracking:
   * Calculates element-relative pointer coordinates and binds --x, --y CSS custom properties
   * to render interactive ambient specular glows across feature cards.
   */
  $$('.spot').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px');
  }));
  // Physics-based spring pull: scales translation proportional to pointer displacement from element centroid
  if (fine && !reduce) $$('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4, ease: 'power3.out' });
    });
    el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'power3.out' }));
  });

  /* ---------- One-shot "in view" classes (ring, meter, terminal) ---------- */
  const inIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); inIO.unobserve(e.target); } }), { threshold: 0.35 });
  $$('.cell, #term').forEach((el) => inIO.observe(el));
  $$('#term .ln').forEach((l, i) => l.style.transitionDelay = (0.3 + i * 0.45) + 's');

  /* ---------- Template credit badge ---------- */
  // Ephemeral dismissal state tracked via sessionStorage; dismissals persist across page navigations within session
  const promo = $('#promo');
  if (promo) promo.remove();

  /* ---------- Spend counter ---------- */
  const spend = $('#spend');

  /* ---------- Morph section stage logic (shared by motion + reduced) ---------- */
  /**
   * Coordinates UI transitions synchronized with WebGL morph states:
   * Manages active card stage classes, drives staggered entrance/exit blurs on copy blocks,
   * and scales floating telemetry HUD badges.
   * @param {number} i - Target stage index [0, 1, 2]
   */
  const stages = $$('.stage'), huds = $$('.hud .tag'), railNum = $('#railNum'), railBar = $('#railBar');
  let curStage = -1;
  const showStage = (i) => {
    if (i === curStage) return;
    const prev = curStage; curStage = i;
    railNum.textContent = String(i + 1).padStart(2, '0');
    stages.forEach((s, k) => {
      if (k === i) {
        s.classList.add('on');
        if (!reduce) gsap.fromTo(s.children, { y: 34, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'expo.out', stagger: 0.06, overwrite: true });
      } else if (k === prev && !reduce) {
        gsap.to(s.children, { y: -24, opacity: 0, filter: 'blur(6px)', duration: 0.35, ease: 'power2.in', stagger: 0.02, overwrite: true, onComplete: () => s.classList.remove('on') });
      } else s.classList.remove('on');
    });
    huds.forEach((h) => {
      const on = +h.dataset.hud === i;
      gsap.to(h, { opacity: on ? 1 : 0, y: on ? 0 : 10, scale: on ? 1 : 0.96, duration: on ? 0.7 : 0.3, delay: on ? 0.35 + Math.random() * 0.3 : 0, ease: 'power3.out', overwrite: true });
    });
  };

  /* =================== MOTION =================== */
  const init = () => {
    if (reduce) {
      $$('[data-hero-fade]').forEach((e) => e.style.opacity = 1);
      $$('[data-count]').forEach((el) => el.textContent = (+el.dataset.count).toLocaleString('en-US', { maximumFractionDigits: +(el.dataset.dec || 0) }));
      showStage(0);
      return;
    }

    /* Hero entrance */
    /**
     * Cinematic hero entrance choreography:
     * Deconstructs display headline into line-masked word spans with rotational rise easing,
     * staggered blur-removal on supporting copy, and initiation of WebGL core spin-up.
     */
    const h1 = $('.hero h1');
    SplitText.create(h1, {
      type: 'words,lines', mask: 'lines', autoSplit: true,
      onSplit(self) {
        return gsap.from(self.words, { yPercent: 115, rotate: 4, opacity: 0, duration: 1.25, ease: 'expo.out', stagger: 0.075, delay: 0.25 });
      },
    });
    gsap.fromTo('[data-hero-fade]', { y: 26, opacity: 0, filter: 'blur(6px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out', stagger: 0.09, delay: 0.55, clearProps: 'filter' });
    gsap.from('.nav', { y: -30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.2 });
    const startIntro = () => window.LUMEN && window.LUMEN.intro && window.LUMEN.intro();
    window.LUMEN ? startIntro() : addEventListener('lumen:ready', startIntro, { once: true });

    /* Hero content parallax out */
    gsap.to('.hero-copy', { yPercent: -18, opacity: 0.0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 15%', scrub: true } });
    gsap.to('.telemetry', { y: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '55% top', end: 'bottom top', scrub: true } });

    /* 3D choreography: write scroll progress into the scene */
    ScrollTrigger.create({ trigger: '.hero', start: 'top top', endTrigger: '.statement', end: 'bottom 70%', scrub: true, onUpdate: (s) => setS('hero', s.progress) });
    ScrollTrigger.create({ trigger: '.morph', start: 'top bottom', end: 'top top', onUpdate: (s) => setS('morphIn', s.progress) });
    ScrollTrigger.create({ trigger: '.cta', start: 'top bottom', end: 'top 15%', onUpdate: (s) => setS('cta', s.progress) });

    /* Pinned morph: halo -> globe -> fabric with holds between */
    /**
     * Piecewise progression curve for pinned 3D section:
     * Introduces deliberate dwell holds at key stages (0: Halo, 1: Global Grid, 2: Fabric)
     * connected by linear travel interpolation intervals across 3.2 viewports of scroll depth.
     */
    const map = (p) => {
      // hold 0 | travel to 1 | hold 1 | travel to 2 | hold 2
      if (p < 0.14) return 0;
      if (p < 0.42) return (p - 0.14) / 0.28;
      if (p < 0.58) return 1;
      if (p < 0.86) return 1 + (p - 0.58) / 0.28;
      return 2;
    };
    ScrollTrigger.create({
      trigger: '.morph', start: 'top top', end: () => '+=' + innerHeight * 3.2, pin: true, scrub: true,
      onUpdate: (s) => {
        const m = map(s.progress);
        setS('morph', m);
        railBar.style.transform = `scaleX(${s.progress})`;
        showStage(m < 0.5 ? 0 : m < 1.5 ? 1 : 2);
      },
    });
    showStage(0);

    /* Statement: scroll-fill per line */
    /**
     * Reading progress text illumination:
     * Uses SplitText to segment paragraph into distinct lines and scrubs the background-position
     * of a linear gradient mask from dim grey to brilliant white as each line traverses the viewport.
     */
    SplitText.create('.fill-text', {
      type: 'lines', linesClass: 'line', autoSplit: true,
      onSplit(self) {
        return self.lines.map((l) => gsap.to(l, { backgroundPosition: '0% 0', ease: 'none',
          scrollTrigger: { trigger: l, start: 'top 82%', end: 'bottom 42%', scrub: true } }));
      },
    });
    gsap.from('.statement-foot', { opacity: 0, y: 20, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.statement-foot', start: 'top 90%' } });

    /* Section headings: line mask rise */
    $$('[data-split]').forEach((el) => SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, { yPercent: 105, duration: 1.15, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 86%' } });
      },
    }));
    $$('[data-reveal-one]').forEach((el) => gsap.from(el, { y: 24, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.15, scrollTrigger: { trigger: el, start: 'top 88%' } }));
    $$('[data-reveal]').forEach((g) => gsap.fromTo(g.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity', scrollTrigger: { trigger: g, start: 'top 84%' } }));
    gsap.from('.logos', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 1.2 });

    /* Counters */
    /**
     * Numerical counter roll-up animations:
     * Triggers smooth power3.out numerical interpolation when stat cards enter the viewport,
     * applying locale-aware comma grouping and fixed decimal precision.
     */
    $$('[data-count]').forEach((el) => {
      const end = +el.dataset.count, dec = +(el.dataset.dec || 0), o = { v: 0 };
      gsap.to(o, { v: end, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' },
        onUpdate: () => el.textContent = o.v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) });
    });
    const so = { v: 0 };
    gsap.to(so, { v: 6412, duration: 2.4, ease: 'power3.out', scrollTrigger: { trigger: spend, start: 'top 90%' }, onUpdate: () => spend.textContent = '$' + Math.round(so.v).toLocaleString('en-US') });

    /* Console: 3D tilt into place */
    /**
     * 3D isometric perspective entrance:
     * Smoothly rotates mock console interface from a 32-degree pitch angle back to orthographic alignment,
     * complemented by staggered reveals on peripheral floating status badges.
     */
    gsap.fromTo('#mock', { rotateX: 32, scale: 0.86, y: 60 }, { rotateX: 0, scale: 1, y: 0, ease: 'none',
      scrollTrigger: { trigger: '.mock-stage', start: 'top 95%', end: 'top 25%', scrub: 0.6 } });
    gsap.from('.float', { opacity: 0, scale: 0.9, duration: 1, ease: 'power3.out', stagger: 0.2, scrollTrigger: { trigger: '.mock-stage', start: 'top 45%' } });

    /* Generic parallax */
    /**
     * Declarative parallax translation engine:
     * Inspects data-speed coefficients across background and foreground decor elements,
     * mapping vertical displacement scrub timelines relative to the parent section boundary.
     */
    $$('[data-speed]').forEach((el) => gsap.to(el, { y: () => -80 * +el.dataset.speed, ease: 'none',
      scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } }));

    /* Stacking cards */
    /**
     * Sticky card stacking deck effect:
     * Progressively scales down preceding cards (scale: 0.93) and applies brightness falloff (brightness: 0.5)
     * as subsequent cards scroll over them in the sticky stacking container.
     */
    const cards = $$('.stack-card');
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;
      gsap.to(card, { scale: 0.93, filter: 'brightness(0.5)', ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 120px', scrub: true } });
    });
    cards.forEach((card) => gsap.from(card.querySelector('.visual'), { clipPath: 'inset(12% 12% 12% 12% round 20px)', opacity: 0.2, duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: card, start: 'top 75%' } }));

    /* CTA headline grows slightly as the core rises */
    gsap.fromTo('.cta h2', { scale: 0.92 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'top 20%', scrub: true } });

    /* Footer wordmark rises */
    /**
     * Massive footer brand wordmark entrance:
     * Scrubs upward parallax translation from 40% vertical offset to flush alignment
     * as the footer landmark scrolls into view.
     */
    gsap.from('.wordmark', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true } });

    // Global layout recalculation: guarantees pinpoint ScrollTrigger marker accuracy once web fonts and images fully settle
    addEventListener('load', () => ScrollTrigger.refresh());
  };

  document.fonts.ready.then(init);
})();
