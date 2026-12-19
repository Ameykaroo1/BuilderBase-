/* Pixel snow: one fixed canvas, square flakes, no shadows or blur.
   Cheap by design: ~30-90 flakes, 3 draw passes, paused when the tab is hidden. */
const KEY = 'bc-snow';
const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => innerWidth < 768;

let on = !reduced, canvas, ctx, W = 0, H = 0, flakes = [], raf = 0, last = 0, started = false, rt = 0;
try { const v = localStorage.getItem(KEY); if (v === 'off') on = false; else if (v === 'on') on = true; } catch (e) {}

const LAYERS = [
  { size: 2, color: 'rgba(207,233,255,.45)', v: [20, 32] },
  { size: 3, color: 'rgba(234,246,255,.72)', v: [34, 50] },
  { size: 4, color: 'rgba(255,255,255,.92)', v: [52, 76] },   // drawn as little plus-shaped crystals
];
const rnd = (a, b) => a + Math.random() * (b - a);

function target() { return Math.max(26, Math.min(small() ? 36 : 90, Math.round((W * H) / 20000))); }

function make(initial) {
  const l = Math.random() < .15 ? 2 : Math.random() < .55 ? 1 : 0;
  return { l, x: rnd(0, W), y: initial ? rnd(0, H) : rnd(-30, -4), vy: rnd(LAYERS[l].v[0], LAYERS[l].v[1]), ph: rnd(0, 6.28), amp: rnd(6, 18), f: rnd(.5, 1.2) };
}

function fit() {
  // only ever grow the bitmap, so the mobile address bar showing/hiding never re-allocates it mid-scroll
  const w = Math.max(W, innerWidth), h = Math.max(H, innerHeight);
  if (w === W && h === H) return;
  W = canvas.width = w; H = canvas.height = h;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  const n = target(); while (flakes.length < n) flakes.push(make(true)); flakes.length = Math.min(flakes.length, n);
}

function frame(t) {
  raf = requestAnimationFrame(frame);
  const gap = small() ? 33 : 16;                 // ~30fps on phones, ~60fps on desktop
  if (t - last < gap) return;
  const dt = Math.min(.05, (t - last) / 1000); last = t;
  const s = t / 1000;
  for (const f of flakes) {
    f.y += f.vy * dt; f.x += (Math.sin(s * f.f + f.ph) * f.amp + 8) * dt;
    if (f.y > H + 6) { f.y = -6; f.x = rnd(0, W); }
    if (f.x > W + 6) f.x = -6;
  }
  ctx.clearRect(0, 0, W, H);
  for (let l = 0; l < 3; l++) {
    ctx.fillStyle = LAYERS[l].color; const z = LAYERS[l].size;
    for (const f of flakes) {
      if (f.l !== l) continue;
      const x = f.x | 0, y = f.y | 0;
      if (l === 2) { ctx.fillRect(x + 1, y, 2, 4); ctx.fillRect(x, y + 1, 4, 2); } else ctx.fillRect(x, y, z, z);
    }
  }
}

function run() { if (!raf && on && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
function halt() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

export const snow = {
  get on() { return on; },
  start() {
    if (started) return; started = true;
    canvas = document.createElement('canvas'); canvas.id = 'snowCanvas'; canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;left:0;top:0;z-index:40;pointer-events:none';
    ctx = canvas.getContext('2d'); document.body.appendChild(canvas); fit();
    addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 200); });
    document.addEventListener('visibilitychange', () => (document.hidden ? halt() : run()));
    run();
  },
  toggle() {
    on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) {}
    if (on) run(); else { halt(); ctx && ctx.clearRect(0, 0, W, H); }
    return on;
  },
};
