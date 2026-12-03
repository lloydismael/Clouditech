// Clouditech motion system (no libraries).
// Re-initialises on every client-side navigation (astro:page-load); listeners are cleaned up on astro:before-swap.
//
//  nav/dock state · nav + dock indicators · word-split reveals · scroll reveals · counters
//  scroll-scrubbed statement · velocity marquee · hero drift + glow · terminal typing · live clock
//  sticky card stack · process rail · floating hover card · magnetic buttons · parallax · custom cursor
export {};

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

let cleanups: (() => void)[] = [];
const on = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, opts: AddEventListenerOptions = { passive: true }) => {
  window.addEventListener(type, fn, opts);
  cleanups.push(() => window.removeEventListener(type, fn));
};

/** One shared rAF-throttled scroll loop for all scroll-linked effects on the page */
const scrollJobs: (() => void)[] = [];
function onScrollFrame(job: () => void) {
  scrollJobs.push(job);
}
function startScrollLoop() {
  if (!scrollJobs.length) return;
  let ticking = false;
  const run = () => {
    scrollJobs.forEach((j) => j());
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(run);
    }
  };
  on('scroll', onScroll);
  on('resize', onScroll);
  run();
}

/* ---------- Nav + dock ---------- */
function initNav() {
  const header = document.getElementById('site-nav');
  const dock = document.querySelector<HTMLElement>('.dock');
  if (!header) return;
  let lastY = window.scrollY;
  onScrollFrame(() => {
    const y = window.scrollY;
    const down = y > lastY + 2;
    const up = y < lastY - 2;
    header.dataset.scrolled = String(y > 24);
    if (down && y > 200) header.dataset.hidden = 'true';
    if (up || y < 200) header.dataset.hidden = 'false';
    if (dock) {
      if (down && y > 200) dock.dataset.compact = 'true';
      if (up) dock.dataset.compact = 'false';
    }
    lastY = y;
  });
}

function slideIndicator(track: HTMLElement, pill: HTMLElement, links: HTMLElement[], key: string, follow: boolean) {
  const current = links.find((l) => l.getAttribute('aria-current') === 'page');
  const moveTo = (el: HTMLElement | undefined, instant = false) => {
    if (!el) return pill.style.setProperty('--o', '0');
    if (instant) pill.style.transition = 'none';
    pill.style.setProperty('--x', `${el.offsetLeft}px`);
    pill.style.setProperty('--w', `${el.offsetWidth}px`);
    pill.style.setProperty('--o', '1');
    if (instant) requestAnimationFrame(() => pill.style.removeProperty('transition'));
  };
  // Continue from the previous page's position so the pill glides across client-side navigations
  const prev = sessionStorage.getItem(key);
  if (prev && current && !reduceMotion()) {
    const [x, w] = prev.split(',');
    pill.style.transition = 'none';
    pill.style.setProperty('--x', `${x}px`);
    pill.style.setProperty('--w', `${w}px`);
    pill.style.setProperty('--o', '1');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      pill.style.removeProperty('transition');
      moveTo(current);
    }));
  } else moveTo(current, true);

  const offs: (() => void)[] = [];
  if (follow) {
    links.forEach((l) => {
      const enter = () => moveTo(l);
      l.addEventListener('pointerenter', enter);
      l.addEventListener('focus', enter);
      offs.push(() => {
        l.removeEventListener('pointerenter', enter);
        l.removeEventListener('focus', enter);
      });
    });
    const leave = () => moveTo(current);
    track.addEventListener('pointerleave', leave);
    offs.push(() => track.removeEventListener('pointerleave', leave));
  }
  on('resize', () => moveTo(current, true));
  cleanups.push(() => {
    if (current) sessionStorage.setItem(key, `${current.offsetLeft},${current.offsetWidth}`);
    else sessionStorage.removeItem(key);
    offs.forEach((f) => f());
  });
}

function initIndicators() {
  const track = document.querySelector<HTMLElement>('[data-nav-track]');
  const pill = document.querySelector<HTMLElement>('[data-nav-indicator]');
  if (track && pill) slideIndicator(track, pill, Array.from(track.querySelectorAll<HTMLElement>('.nav-link')), 'ct-nav', true);
  const dock = document.querySelector<HTMLElement>('.dock');
  const dockPill = document.querySelector<HTMLElement>('[data-dock-indicator]');
  if (dock && dockPill) slideIndicator(dock, dockPill, Array.from(dock.querySelectorAll<HTMLElement>('[data-dock-item]')), 'ct-dock', false);
}

/* ---------- Word split for [data-split] headings ---------- */
function splitWords(root: HTMLElement) {
  if (root.dataset.splitDone) return;
  root.dataset.splitDone = '1';
  let i = 0;
  const wrap = (content: Node) => {
    const outer = document.createElement('span');
    outer.className = 'wm';
    const inner = document.createElement('span');
    inner.style.setProperty('--wi', String(i++));
    inner.appendChild(content);
    outer.appendChild(inner);
    return outer;
  };
  Array.from(root.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent ?? '').split(/(\s+)/);
      const frag = document.createDocumentFragment();
      parts.forEach((p) => {
        if (!p) return;
        frag.appendChild(/^\s+$/.test(p) ? document.createTextNode(' ') : wrap(document.createTextNode(p)));
      });
      node.replaceWith(frag);
    } else if (node instanceof HTMLElement && node.tagName !== 'BR') {
      const placeholder = document.createComment('');
      node.replaceWith(placeholder);
      placeholder.replaceWith(wrap(node));
    }
  });
  // Screen readers keep reading the original sentence
  root.setAttribute('aria-label', root.textContent?.replace(/\s+/g, ' ').trim() ?? '');
  root.querySelectorAll('.wm').forEach((w) => w.setAttribute('aria-hidden', 'true'));
}

/* ---------- Reveals + counters ---------- */
function animateCount(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const render = (v: number) => (el.textContent = `${prefix}${Math.round(v)}${suffix}`);
  if (reduceMotion()) return render(target);
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / 1600);
    render(target * easeOutExpo(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initReveal() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach(splitWords);
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-self], [data-split], [data-count]'));
  items.forEach((el) => {
    const i = el.dataset.reveal;
    if (i && /^\d+$/.test(i)) el.style.setProperty('--i', i);
    if (el.dataset.count && !reduceMotion()) el.textContent = `${el.dataset.prefix ?? ''}0${el.dataset.suffix ?? ''}`;
  });
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-visible');
        if (el.dataset.count) animateCount(el);
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );
  items.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());
}

/* ---------- Scroll-scrubbed statement: words light up as you scroll ---------- */
function initScrub() {
  document.querySelectorAll<HTMLElement>('.scrub').forEach((el) => {
    if (!el.dataset.scrubDone) {
      el.dataset.scrubDone = '1';
      const text = el.textContent ?? '';
      el.setAttribute('aria-label', text.replace(/\s+/g, ' ').trim());
      el.innerHTML = text
        .trim()
        .split(/\s+/)
        .map((w) => `<span class="w" aria-hidden="true">${w.replace(/</g, '&lt;')}</span>`)
        .join(' ');
    }
    const words = Array.from(el.querySelectorAll<HTMLElement>('.w'));
    if (reduceMotion()) return words.forEach((w) => w.classList.add('on'));
    let lit = -1;
    onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      const n = Math.round(p * words.length);
      if (n === lit) return;
      lit = n;
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    });
  });
}

/* ---------- Velocity marquee ---------- */
function initTicker() {
  document.querySelectorAll<HTMLElement>('[data-ticker]').forEach((track) => {
    if (reduceMotion()) return;
    let x = 0;
    let dir = -1;
    let boost = 0;
    let lastY = window.scrollY;
    let raf = 0;
    let visible = true;
    const half = () => track.scrollWidth / 2;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (Math.abs(dy) > 0.5) dir = dy > 0 ? -1 : 1;
      boost = lerp(boost, Math.min(Math.abs(dy) * 0.6, 28), 0.12);
      x += dir * (0.7 + boost);
      const h = half();
      if (x <= -h) x += h;
      if (x > 0) x -= h;
      track.style.transform = `translate3d(${x}px,0,0)`;
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(track);
    raf = requestAnimationFrame(frame);
    cleanups.push(() => {
      cancelAnimationFrame(raf);
      io.disconnect();
    });
  });
}

/* ---------- Hero: lines drift sideways on scroll, glow follows pointer ---------- */
function initHero() {
  const lines = Array.from(document.querySelectorAll<HTMLElement>('[data-drift]'));
  if (lines.length && !reduceMotion()) {
    onScrollFrame(() => {
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      lines.forEach((l) => l.style.setProperty('--drift', `${(Number(l.dataset.drift) * y * 0.18).toFixed(1)}px`));
    });
  }
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const glow = hero?.querySelector<HTMLElement>('.hero-glow');
  if (hero && glow && finePointer() && !reduceMotion()) {
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      glow.style.setProperty('--gx', `${((e.clientX - r.left) / r.width) * 100}%`);
      glow.style.setProperty('--gy', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    hero.addEventListener('pointermove', move);
    cleanups.push(() => hero.removeEventListener('pointermove', move));
  }
}

/* ---------- Terminal typing ---------- */
function initTerminal() {
  document.querySelectorAll<HTMLElement>('[data-terminal]').forEach((term) => {
    const lines = Array.from(term.querySelectorAll<HTMLElement>('[data-line]'));
    const caret = term.querySelector<HTMLElement>('.caret');
    if (reduceMotion()) return;
    const texts = lines.map((l) => l.innerHTML.replace(/<span class="caret"[^>]*><\/span>/, ''));
    lines.forEach((l) => (l.style.visibility = 'hidden'));
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) => new Promise<void>((res) => timers.push(window.setTimeout(res, ms)));
    (async () => {
      await wait(900);
      for (let i = 0; i < lines.length && !cancelled; i++) {
        const l = lines[i];
        l.style.visibility = 'visible';
        if (l.dataset.line === 'cmd') {
          const plain = l.textContent ?? '';
          l.textContent = '';
          if (caret) l.after(caret);
          for (let c = 1; c <= plain.length && !cancelled; c++) {
            l.textContent = plain.slice(0, c);
            await wait(38 + Math.random() * 40);
          }
          l.innerHTML = texts[i];
          await wait(350);
        } else {
          l.innerHTML = texts[i];
          await wait(230);
        }
      }
      if (caret && lines.length) lines[lines.length - 1].appendChild(caret);
    })();
    cleanups.push(() => {
      cancelled = true;
      timers.forEach(clearTimeout);
    });
  });
}

/* ---------- Live Manila clock ---------- */
function initClock() {
  const els = document.querySelectorAll<HTMLElement>('[data-clock]');
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat('en-PH', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: false });
  const tick = () => els.forEach((e) => (e.textContent = fmt.format(new Date())));
  tick();
  const id = window.setInterval(tick, 15000);
  cleanups.push(() => clearInterval(id));
}

/* ---------- Sticky stack: earlier cards recede as the next one slides over ---------- */
function initStack() {
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-stack-item]'));
  if (items.length < 2 || reduceMotion()) return;
  onScrollFrame(() => {
    items.forEach((item, i) => {
      const next = items[i + 1];
      const card = item.firstElementChild as HTMLElement | null;
      if (!card) return;
      if (!next) {
        card.style.setProperty('--s', '1');
        card.style.setProperty('--b', '1');
        return;
      }
      const a = item.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      const p = clamp(1 - (b.top - a.top) / a.height);
      card.style.setProperty('--s', (1 - p * 0.07).toFixed(4));
      card.style.setProperty('--b', (1 - p * 0.35).toFixed(3));
    });
  });
}

/* ---------- Process rail ---------- */
function initSteps() {
  document.querySelectorAll<HTMLElement>('[data-steps]').forEach((root) => {
    const fill = root.querySelector<HTMLElement>('.steps-rail > span');
    const steps = Array.from(root.querySelectorAll<HTMLElement>('.step'));
    onScrollFrame(() => {
      const r = root.getBoundingClientRect();
      const mid = window.innerHeight * 0.6;
      fill?.style.setProperty('--p', clamp((mid - r.top) / r.height).toFixed(3));
      steps.forEach((s) => s.classList.toggle('is-active', s.getBoundingClientRect().top < mid));
    });
  });
}

/* ---------- Floating detail card following the cursor over a list ---------- */
function initFloatCard() {
  if (!finePointer() || reduceMotion()) return;
  document.querySelectorAll<HTMLElement>('[data-float-list]').forEach((list) => {
    const card = list.querySelector<HTMLElement>('[data-float-card]');
    if (!card) return;
    // Lift to <body> so position: fixed is relative to the viewport
    document.body.appendChild(card);
    const slots = Array.from(card.querySelectorAll<HTMLElement>('[data-fc-slot]'));
    let tx = 0, ty = 0, x = 0, y = 0, r = 0, raf = 0, active = false;
    const loop = () => {
      const px = x;
      x = lerp(x, tx, 0.14);
      y = lerp(y, ty, 0.14);
      r = lerp(r, clamp((x - px) * 0.35, -10, 10), 0.15);
      card.style.setProperty('--fx', `${x.toFixed(1)}px`);
      card.style.setProperty('--fy', `${y.toFixed(1)}px`);
      card.style.setProperty('--fr', `${r.toFixed(2)}deg`);
      raf = active || Math.abs(r) > 0.05 ? requestAnimationFrame(loop) : 0;
    };
    const rows = Array.from(list.querySelectorAll<HTMLElement>('[data-fc-key]'));
    const move = (e: PointerEvent) => {
      tx = e.clientX + 28;
      ty = e.clientY - card.offsetHeight / 2;
      if (tx + card.offsetWidth > innerWidth - 16) tx = e.clientX - card.offsetWidth - 28;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const offs = rows.map((row) => {
      const enter = (e: PointerEvent) => {
        if (!active) {
          x = tx = e.clientX + 28;
          y = ty = e.clientY - card.offsetHeight / 2;
        }
        active = true;
        slots.forEach((s) => s.classList.toggle('on', s.dataset.fcSlot === row.dataset.fcKey));
        card.classList.add('on');
        move(e);
      };
      row.addEventListener('pointerenter', enter);
      return () => row.removeEventListener('pointerenter', enter);
    });
    const leave = () => {
      active = false;
      card.classList.remove('on');
    };
    list.addEventListener('pointermove', move);
    list.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      offs.forEach((f) => f());
      list.removeEventListener('pointermove', move);
      list.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf);
      card.remove();
    });
  });
}

/* ---------- Magnetic elements ---------- */
function initMagnetic() {
  if (reduceMotion() || !finePointer()) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const k = Number(el.dataset.magneticStrength ?? 0.25);
    const max = 14;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${clamp((e.clientX - (r.left + r.width / 2)) * k, -max, max)}px`);
      el.style.setProperty('--my', `${clamp((e.clientY - (r.top + r.height / 2)) * k, -max, max)}px`);
    };
    const leave = () => {
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    cleanups.push(() => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    });
  });
}

/* ---------- Parallax: data-parallax="0.1" moves at 10% of the element's offset from viewport centre ---------- */
function initParallax() {
  if (reduceMotion()) return;
  const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
  if (!layers.length) return;
  onScrollFrame(() => {
    const vh = window.innerHeight;
    layers.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const offset = r.top + r.height / 2 - vh / 2;
      el.style.translate = `0 ${(offset * Number(el.dataset.parallax)).toFixed(1)}px`;
    });
  });
}

/* ---------- Custom cursor (persists across navigations, bound once) ---------- */
function initCursorOnce() {
  if ((window as unknown as { __ctCursor?: boolean }).__ctCursor || !finePointer() || reduceMotion()) return;
  (window as unknown as { __ctCursor?: boolean }).__ctCursor = true;
  let tx = -100, ty = -100, x = -100, y = -100;
  const el = () => document.querySelector<HTMLElement>('.cursor');
  const loop = () => {
    x = lerp(x, tx, 0.2);
    y = lerp(y, ty, 0.2);
    const c = el();
    if (c) {
      c.style.setProperty('--cx', `${x.toFixed(1)}px`);
      c.style.setProperty('--cy', `${y.toFixed(1)}px`);
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  window.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    const c = el();
    if (!c) return;
    c.classList.add('on');
    const t = e.target as HTMLElement;
    const view = t.closest('[data-cursor="view"], .p-card');
    c.classList.toggle('is-view', !!view);
    c.classList.toggle('is-link', !view && !!t.closest('a, button, [role="radio"], label, select, input[type="range"]'));
  }, { passive: true });
  document.addEventListener('pointerleave', () => el()?.classList.remove('on'));
}

/* ---------- Lifecycle ---------- */
document.addEventListener('astro:before-swap', () => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  scrollJobs.length = 0;
});
document.addEventListener('astro:page-load', () => {
  document.documentElement.classList.add('js');
  initNav();
  initIndicators();
  initReveal();
  initScrub();
  initTicker();
  initHero();
  initTerminal();
  initClock();
  initStack();
  initSteps();
  initFloatCard();
  initMagnetic();
  initParallax();
  initCursorOnce();
  startScrollLoop();
});
