// Every page: the menu hides going down and returns going up, and turns white over sections
// marked data-light. Photos marked data-y drift slowly; words marked data-x slide in.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const nav = document.getElementById('nav')!;
const open = document.getElementById('open');
const light = [...document.querySelectorAll<HTMLElement>('[data-light]')];
const ys = [...document.querySelectorAll<HTMLElement>('[data-y]')];
const xs = [...document.querySelectorAll<HTMLElement>('[data-x]')];
const keep = document.body.hasAttribute('data-keepnav');
let last = 0, tick = false;

const move = () => {
  tick = false;
  const y = scrollY, h = innerHeight;
  nav.classList.toggle('hide', y > last && y > h * 0.4 && !(keep && innerWidth > 760));
  last = y;
  nav.classList.toggle('on', y > 8);
  nav.classList.toggle('lt', light.some((e) => { const r = e.getBoundingClientRect(); return r.top < 46 && r.bottom > 46; }));
  if (calm.matches) return;
  if (open && y < h * 1.2 && !open.closest('.ab')) open.style.transform = `translateY(${y * 0.05}px)`;
  ys.forEach((e) => {
    const r = e.parentElement!.getBoundingClientRect();
    if (r.bottom > 0 && r.top < h) e.style.transform = `translateY(${(((r.top + r.height / 2 - h / 2) / h) * -5).toFixed(2)}%)`;
  });
  xs.forEach((e) => {
    const r = e.parentElement!.getBoundingClientRect();
    if (r.bottom > -h && r.top < h) {
      const p = innerWidth > 760 ? Math.max(0, r.top / h) : 0;
      e.style.transform = `translateX(${(p * Number(e.dataset.x) * innerWidth * 3).toFixed(1)}px)`;
    }
  });
};
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true });
nav.addEventListener('focusin', () => nav.classList.remove('hide'));
move();
