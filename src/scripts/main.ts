import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

// ── Smooth scroll ──
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // in-page anchors
  $$<HTMLAnchorElement>('a[href*="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const url = new URL(a.href);
    if (url.pathname.replace(/\/$/, '') !== location.pathname.replace(/\/$/, '') || !url.hash) return;
    const t = document.querySelector(url.hash);
    if (t) { e.preventDefault(); lenis!.scrollTo(t as HTMLElement, { offset: -100 }); }
  }));
  if (location.hash) setTimeout(() => { const t = document.querySelector(location.hash); if (t) lenis!.scrollTo(t as HTMLElement, { offset: -100, immediate: true }); }, 50);
}

// ── Header + progress bar ──
const bar = $('[data-header-bar]');
const progress = $('#progress');
const onScroll = () => {
  const y = window.scrollY;
  bar?.classList.toggle('glass', y > 40);
  bar?.classList.toggle('!bg-ink-900/80', y > 40);
  bar?.classList.toggle('shadow-2xl', y > 40);
  const h = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
};
onScroll();
addEventListener('scroll', onScroll, { passive: true });

// ── Mobile menu ──
const menu = $('#mobileMenu'), openBtn = $('#menuBtn'), closeBtn = $('#menuClose');
const setMenu = (open: boolean) => {
  if (!menu) return;
  menu.classList.toggle('hidden', !open);
  openBtn?.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  open ? lenis?.stop() : lenis?.start();
  if (open && !reduce) gsap.from('[data-menu-item]', { y: 30, opacity: 0, stagger: 0.06, duration: 0.5, ease: 'power3.out' });
};
openBtn?.addEventListener('click', () => setMenu(true));
closeBtn?.addEventListener('click', () => setMenu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

// ── Reveal on scroll ──
const reveals = $$('[data-reveal]');
if (reduce) reveals.forEach((el) => gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 }));
else {
  ScrollTrigger.batch(reveals, {
    start: 'top 88%',
    onEnter: (els) => gsap.to(els, { opacity: 1, x: 0, y: 0, scale: 1, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: true }),
  });
}

// ── Hero intro ──
// ── Hero background video: 720p on phones, 1080p/1440p on bigger screens by pixel density; never on data-saver or reduced motion ──
const heroVideo = $<HTMLVideoElement>('[data-hero-video]');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
if (heroVideo && !reduce && !saveData) {
  const d = heroVideo.dataset;
  const px = innerWidth * Math.min(devicePixelRatio || 1, 2); // physical pixels, so high-DPI screens get a sharp file
  heroVideo.src = (innerWidth < 768 ? d.srcSm : px > 2200 ? d.srcLg : d.srcMd) as string;
  heroVideo.addEventListener('playing', () => heroVideo.classList.replace('opacity-0', 'opacity-100'), { once: true });
  heroVideo.play().catch(() => {});
  document.addEventListener('visibilitychange', () => (document.hidden ? heroVideo.pause() : heroVideo.play().catch(() => {})));
}

const hero = $('[data-hero]');
if (hero && !reduce) {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('[data-hero-bg]', { scale: 1.18, duration: 2.2, ease: 'power2.out' }, 0)
    .from('[data-hero-line] > span', { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.2)
    .from('[data-hero-fade]', { y: 30, opacity: 0, duration: 1, stagger: 0.1 }, 0.7);
  gsap.to('[data-hero-bg]', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('[data-hero-content]', { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
}

// ── Parallax images ──
if (!reduce) $$('[data-parallax]').forEach((el) => {
  gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
});

// ── Counters ──
$$('[data-count]').forEach((el) => {
  const end = Number(el.dataset.count);
  if (reduce || !end) return;
  const obj = { v: 0 };
  el.textContent = '0';
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => gsap.to(obj, { v: end, duration: 2, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('en-IN')) }),
  });
});

// ── Horizontal draw lines (process) ──
if (!reduce) $$('[data-draw]').forEach((el) => gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 40%', scrub: true } }));

// ── Magnetic buttons (desktop) ──
if (!reduce && matchMedia('(pointer:fine)').matches) $$('.btn-brand').forEach((b) => {
  b.addEventListener('mousemove', (e: MouseEvent) => {
    const r = b.getBoundingClientRect();
    gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.15, y: (e.clientY - r.top - r.height / 2) * 0.25, duration: 0.4 });
  });
  b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,.4)' }));
});

// ── Image fallback: if a remote photo fails, show a dark gradient ──
$$<HTMLImageElement>('img').forEach((im) => im.addEventListener('error', () => {
  im.style.opacity = '0';
  im.parentElement?.classList.add('bg-gradient-to-br', 'from-ink-700', 'to-ink-900');
}, { once: true }));

// ── Forms: file checks, inline errors next to each field, single submit ──
const MAX_FILE = 5 * 1024 * 1024;
const fileOk = (f?: File) => !f || (/\.(pdf|docx?)$/i.test(f.name) && f.size <= MAX_FILE);
$$<HTMLInputElement>('input[type=file][data-file-label]').forEach((inp) => inp.addEventListener('change', () => {
  const l = document.getElementById(inp.dataset.fileLabel!);
  const f = inp.files?.[0];
  if (l) l.textContent = f?.name ?? 'Click to upload (PDF, DOC, DOCX · max 5 MB)';
  inp.setCustomValidity(fileOk(f) ? '' : (f && f.size > MAX_FILE ? 'File must be 5 MB or smaller.' : 'Please upload a PDF, DOC or DOCX file.'));
  showError(inp);
}));
function message(f: HTMLInputElement) {
  const v = f.validity;
  if (v.customError) return f.validationMessage;
  if (v.valueMissing) return f.tagName === 'SELECT' ? 'Please choose an option.' : 'This field is required.';
  if (f.type === 'tel' && (v.patternMismatch || v.tooShort)) return 'Enter a valid 10-digit mobile number.';
  if (f.type === 'email' && v.typeMismatch) return 'Enter a valid email address.';
  if (v.tooShort) return `Please enter at least ${f.minLength} characters.`;
  return f.validationMessage;
}
function showError(f: HTMLInputElement) {
  const ok = f.checkValidity();
  const box = (f.closest('div') ?? f.parentElement)!;
  let el = box.querySelector<HTMLElement>(':scope > .field-error');
  f.classList.toggle('!border-red-400', !ok);
  f.setAttribute('aria-invalid', String(!ok));
  if (ok) { el?.remove(); return true; }
  if (!el) {
    el = document.createElement('p'); el.className = 'field-error'; el.id = f.id + '-err';
    el.setAttribute('role', 'alert'); box.appendChild(el); f.setAttribute('aria-describedby', el.id);
  }
  el.textContent = message(f);
  return false;
}
$$<HTMLFormElement>('form[data-validate]').forEach((form) => {
  const fields = $$<HTMLInputElement>('input,select,textarea', form).filter((f) => f.type !== 'hidden' && !f.closest('[hidden]'));
  fields.forEach((f) => f.addEventListener(f.tagName === 'SELECT' || f.type === 'file' ? 'change' : 'blur', () => { if (f.value || f.getAttribute('aria-invalid')) showError(f); }));
  form.addEventListener('submit', (e) => {
    if (form.dataset.sending) { e.preventDefault(); return; }
    const phone = $<HTMLInputElement>('input[type=tel]', form);
    if (phone) { const d = phone.value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''); phone.setCustomValidity(phone.value && d.length !== 10 ? 'Enter a valid 10-digit mobile number.' : ''); }
    let first: HTMLInputElement | null = null;
    fields.forEach((f) => { if (!showError(f) && !first) first = f; });
    if (first) { e.preventDefault(); (first as HTMLInputElement).focus(); return; }
    form.dataset.sending = '1';
    const btn = $<HTMLButtonElement>('button[type=submit]', form);
    if (btn) { btn.disabled = true; btn.classList.add('opacity-70'); const s = btn.querySelector('[data-label]'); if (s) s.textContent = 'Sending…'; }
  });
});
