// Theme controller: Light / Dark / System with a circular View Transition reveal.
// First paint is handled by the inline script in Layout.astro (no flash of the wrong theme).
export {};

type Pref = 'light' | 'dark' | 'system';
type Theme = 'light' | 'dark';

const KEY = 'ct-theme';
const COLORS: Record<Theme, string> = { light: '#f1efe8', dark: '#0d0d0c' };
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function getPref(): Pref {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

const resolve = (p: Pref): Theme => (p === 'system' ? (darkQuery.matches ? 'dark' : 'light') : p);

function syncControls() {
  const pref = getPref();
  const theme = resolve(pref);
  document.getElementById('theme-toggle')?.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  document.querySelectorAll<HTMLElement>('[data-theme-switch]').forEach((group) => {
    const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-theme-value]'));
    buttons.forEach((b, i) => {
      const on = b.dataset.themeValue === pref;
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
      if (on) group.style.setProperty('--idx', String(i));
    });
  });
}

function paint(pref: Pref) {
  const theme = resolve(pref);
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.themePref = pref;
  root.style.colorScheme = theme;
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', COLORS[theme]));
  syncControls();
  window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
}

function setPref(pref: Pref, origin?: HTMLElement) {
  try {
    if (pref === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {
    /* storage unavailable: theme still applies for this page view */
  }
  const root = document.documentElement;
  const changes = root.dataset.theme !== resolve(pref);
  if (!changes || !origin || reduceMotion() || !('startViewTransition' in document)) {
    paint(pref);
    return;
  }
  const r = origin.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  root.style.setProperty('--tx', `${x}px`);
  root.style.setProperty('--ty', `${y}px`);
  root.style.setProperty('--tr', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
  root.classList.add('theme-vt');
  const vt = document.startViewTransition(() => paint(pref));
  vt.finished.finally(() => root.classList.remove('theme-vt'));
}

function bindControls() {
  const toggle = document.getElementById('theme-toggle');
  toggle?.addEventListener('click', () => setPref(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', toggle));
  document.querySelectorAll<HTMLElement>('[data-theme-switch]').forEach((group) => {
    const buttons = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-theme-value]'));
    buttons.forEach((b, i) => {
      b.addEventListener('click', () => setPref(b.dataset.themeValue as Pref, b));
      b.addEventListener('keydown', (e) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = buttons[(i + step + buttons.length) % buttons.length];
        next.focus();
        setPref(next.dataset.themeValue as Pref, next);
      });
    });
  });
  syncControls();
}

darkQuery.addEventListener('change', () => getPref() === 'system' && paint('system'));
document.addEventListener('astro:page-load', bindControls);
