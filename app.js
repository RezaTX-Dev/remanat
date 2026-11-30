(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      nav.classList.remove('is-open');
      document.body.classList.remove('menu-open');
    };
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => { if (window.innerWidth > 680) closeMenu(); });
  }

  const progress = document.querySelector('#scroll-progress-fill');
  let scrollQueued = false;
  const updateScroll = () => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${range > 0 ? (window.scrollY / range) * 100 : 0}%`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) { requestAnimationFrame(updateScroll); scrollQueued = true; }
  }, { passive: true });
  updateScroll();

  const workflow = [
    { eyebrow: 'THE WORKING SET', title: 'Start by asking what the task needs.', body: 'Map the request, its relevant model components and useful context. Before optimizing memory, make the workload visible and repeatable.' },
    { eyebrow: 'CONTEXT RETRIEVAL', title: 'Find what matters; leave room to test.', body: 'Explore how stored knowledge could be organized and retrieved on demand. Measure the retrieval cost as well as the memory behavior.' },
    { eyebrow: 'SELECTIVE STAGING', title: 'Consider what should be active—and when.', body: 'Investigate staged access to model components and context. Any reduction must be weighed against latency, complexity and output quality.' },
    { eyebrow: 'EVIDENCE LOOP', title: 'Publish the trade-offs, not just the headline.', body: 'Repeat the same workload, disclose device and baseline, and report outcomes that another team can reproduce.' }
  ];
  const stepButtons = [...document.querySelectorAll('.flow-step')];
  const panel = document.querySelector('#step-panel');
  const title = document.querySelector('#workflow-title');
  const description = document.querySelector('#workflow-description');
  const eyebrow = document.querySelector('.flow-panel__eyebrow');
  const count = document.querySelector('#workflow-count');
  const fill = document.querySelector('#workflow-fill');
  let activeStep = 0;
  let stepTimer;
  const setStep = (index, focus = false) => {
    activeStep = index;
    stepButtons.forEach((button, i) => {
      const selected = i === index;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && focus) button.focus();
    });
    if (panel && title && description && count) {
      panel.setAttribute('aria-labelledby', `step-tab-${index}`);
      title.textContent = workflow[index].title;
      description.textContent = workflow[index].body;
      count.textContent = `0${index + 1}`;
      if (eyebrow) eyebrow.textContent = workflow[index].eyebrow;
    }
    if (fill) fill.style.width = `${index * (100 / Math.max(workflow.length - 1, 1))}%`;
  };
  const cycleSteps = () => {
    window.clearInterval(stepTimer);
    if (!reduceMotion && !window.matchMedia('(max-width: 680px)').matches) {
      stepTimer = window.setInterval(() => setStep((activeStep + 1) % workflow.length), 5900);
    }
  };
  stepButtons.forEach((button, index) => {
    button.addEventListener('click', () => { setStep(index); cycleSteps(); });
    button.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? workflow.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : workflow.length - 1)) % workflow.length;
      setStep(next, true);
      cycleSteps();
    });
    button.addEventListener('focus', () => window.clearInterval(stepTimer));
    button.addEventListener('blur', cycleSteps);
  });
  const systemFlow = document.querySelector('.system-flow');
  systemFlow?.addEventListener('mouseenter', () => window.clearInterval(stepTimer));
  systemFlow?.addEventListener('mouseleave', cycleSteps);
  setStep(0);
  cycleSteps();

  const revealItems = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
      revealObserver.observe(item);
    });
  }

  const year = document.querySelector('#current-year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Pointer-reactive art uses visual metaphor only; it does not plot measurements.
  const heroArt = document.querySelector('.hero-art');
  if (heroArt && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    heroArt.addEventListener('pointermove', (event) => {
      const rect = heroArt.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
      heroArt.style.setProperty('--mx', `${x}px`);
      heroArt.style.setProperty('--my', `${y}px`);
    });
    heroArt.addEventListener('pointerleave', () => {
      heroArt.style.setProperty('--mx', '0px');
      heroArt.style.setProperty('--my', '0px');
    });
  }

  // Decorative particle network, kept small and disabled for reduced-motion users.
  const canvas = document.querySelector('#memory-field');
  const context = canvas?.getContext('2d');
  if (canvas && context && !reduceMotion) {
    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let animationId;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const amount = Math.min(width < 680 ? 42 : 84, Math.max(24, Math.floor(width / 15)));
      particles = Array.from({ length: amount }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.28,
        size: index % 9 === 0 ? 1.8 : 0.8 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        hue: ['129,240,236', '166,138,255', '255,130,159'][index % 3]
      }));
    };
    const draw = () => {
      frame += 1;
      context.clearRect(0, 0, width, height);
      const mobile = width < 680;
      const limit = mobile ? 90 : 128;
      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        particle.x += particle.vx + Math.sin(frame * 0.008 + particle.phase) * 0.13;
        particle.y += particle.vy + Math.cos(frame * 0.007 + particle.phase) * 0.12;
        if (particle.x < -5) particle.x = width + 5;
        if (particle.x > width + 5) particle.x = -5;
        if (particle.y < -5) particle.y = height + 5;
        if (particle.y > height + 5) particle.y = -5;
        const opacity = 0.17 + (Math.sin(frame * 0.018 + particle.phase) + 1) * 0.12;
        context.fillStyle = `rgba(${particle.hue},${opacity})`;
        context.shadowBlur = particle.size > 1.5 ? 9 : 0;
        context.shadowColor = `rgba(${particle.hue},0.55)`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance < limit) {
            const alpha = (1 - distance / limit) * 0.13;
            context.strokeStyle = `rgba(157,160,242,${alpha})`;
            context.lineWidth = 0.55;
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(draw);
    };
    resize();
    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(animationId);
      else animationId = requestAnimationFrame(draw);
    });
    animationId = requestAnimationFrame(draw);
  }
})();
