/* Srinivas K M · Portfolio
   Every block checks that its element exists, so this one file works on every page. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Loader: greetings in a few languages, once per browser session */
  const loader = $('.loader');
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem('greeted') === '1'; } catch (e) {}
    if (reduce || seen) {
      loader.remove();
    } else {
      loader.classList.add('on');
      try { sessionStorage.setItem('greeted', '1'); } catch (e) {}
      const words = [['வணக்கம்', 'ta'], ['नमस्ते', ''], ['Hello', ''], ['Bonjour', ''], ['Hola', ''], ['مرحبا', 'ar'], ['Ciao', ''], ['வணக்கம்', 'ta']];
      const g = $('#greet');
      let i = 0;
      const t = setInterval(() => {
        i++;
        if (i >= words.length) {
          clearInterval(t);
          loader.classList.add('out');
          setTimeout(() => loader.remove(), 1000);
          return;
        }
        g.textContent = words[i][0];
        g.className = words[i][1];
      }, 210);
    }
  }

  /* Fade-in on scroll */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach((el) => io.observe(el));

  /* About paragraph lights up word by word, and the photo band drifts */
  const words = $$('#words .w');
  const wordsBox = $('#words');
  const band = $('.band');
  const bandImg = band && $('img', band);
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const vh = innerHeight;
    if (wordsBox) {
      const r = wordsBox.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
    if (bandImg) {
      const b = band.getBoundingClientRect();
      if (b.bottom > 0 && b.top < vh) bandImg.style.transform = `translateY(${(b.top / vh) * -60}px)`;
    }
  };
  if (!reduce && (wordsBox || band)) {
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  /* Cursor ring and magnetic buttons (mouse only) */
  const ring = $('.ring');
  if (ring && !reduce && finePointer) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('pointermove', (ev) => { x = ev.clientX; y = ev.clientY; ring.style.opacity = 1; });
    document.addEventListener('pointerleave', () => { ring.style.opacity = 0; });
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      ring.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$('a, button, .tile, .sc').forEach((el) => {
      el.addEventListener('pointerenter', () => ring.classList.add('big'));
      el.addEventListener('pointerleave', () => ring.classList.remove('big'));
    });
  }
  if (!reduce && finePointer) {
    $$('.magnetic').forEach((m) => {
      const base = getComputedStyle(m).transform === 'none' ? '' : 'translateY(-50%) ';
      m.addEventListener('pointermove', (ev) => {
        const r = m.getBoundingClientRect();
        m.style.transform = `${base}translate(${(ev.clientX - r.left - r.width / 2) * 0.25}px, ${(ev.clientY - r.top - r.height / 2) * 0.25}px)`;
      });
      m.addEventListener('pointerleave', () => { m.style.transform = ''; });
    });
  }

  /* Local time in Chennai */
  const clock = $('#clock');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }

  /* Copy email */
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      const label = b.textContent;
      b.textContent = 'Copied ✓';
      setTimeout(() => { b.textContent = label; }, 1600);
    } catch (e) {
      location.href = 'mailto:' + b.dataset.copy;
    }
  }));

  /* Footer year */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
