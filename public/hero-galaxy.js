/** Landing hero: blue dust that turns slowly like a spiral galaxy seen at an angle.
 *  Points near the pointer get darker. Reduced motion draws one still frame. */
(function () {
  const canvas = document.querySelector(".hx .gx");
  if (!canvas || !canvas.getContext) return;
  const hero = canvas.closest(".hx");
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ARMS = 2;
  const TILT = 0.36;        // vertical squash of the disk
  const TURNS = 1.15;       // how far each arm winds from core to rim
  const SPIN = 0.018;       // radians per second at the rim
  const COUNT = 10000;
  const INK = [67, 83, 255]; // landing blue
  const HOT = [30, 40, 190];  // deeper blue under the pointer

  // Deterministic random so the galaxy looks the same on every load
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const gauss = () => {
    let u = 0, v = 0;
    while (!u) u = rnd();
    while (!v) v = rnd();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  // Points in unit disk space: radius 0..1, angle, size, alpha
  const pts = [];
  for (let i = 0; i < COUNT; i += 1) {
    const kind = rnd();
    let r, a;
    if (kind < 0.14) {
      // core bulge
      r = Math.abs(gauss()) * 0.08;
      a = rnd() * Math.PI * 2;
    } else if (kind < 0.84) {
      // spiral arms
      r = 0.06 + Math.pow(rnd(), 0.75) * 0.94;
      const arm = Math.floor(rnd() * ARMS);
      a = (arm * 2 * Math.PI) / ARMS + r * TURNS * 2 * Math.PI + gauss() * (0.12 + 0.16 * r);
    } else {
      // loose dust across the disk
      r = Math.sqrt(rnd());
      a = rnd() * Math.PI * 2;
    }
    const near = rnd() < 0.35;
    const o = (near ? 0.55 : 0.35) + rnd() * 0.35 * (1 - r * 0.5);
    pts.push({
      r,
      c: `rgba(${INK[0]},${INK[1]},${INK[2]},${Math.min(1, o).toFixed(2)})`,
      a,
      s: near ? 0.7 + rnd() * 1.1 : 0.35 + rnd() * 0.55,
      o,
      w: SPIN * (0.85 + 0.35 * (1 - r)), // inner points turn a little faster
    });
  }

  let W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0;
  let px = -1e4, py = -1e4, heat = 0, heatTarget = 0;

  function size() {
    const box = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = box.width;
    H = box.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = Math.max(W * 0.6, 640);
    cx = W * 0.5;
    cy = H * 0.82;
  }

  const project = (p, t) => {
    const ang = p.a + p.w * t;
    return [cx + Math.cos(ang) * p.r * R, cy + Math.sin(ang) * p.r * R * TILT];
  };

  // Pills sit on a real point of the galaxy and ride along with it.
  // A pill picks a new point each time its animation starts again.
  const pops = Array.from(hero.querySelectorAll(".pop"));
  const anchors = new Map();
  const narrow = window.matchMedia("(max-width: 640px)");
  let now = 0;

  function pickPoint(pop) {
    const note = hero.querySelector(".hn");
    const heroTop = hero.getBoundingClientRect().top;
    const minY = note ? note.getBoundingClientRect().bottom - heroTop + 110 : H * 0.6;
    const maxY = H - 120;
    const taken = [...anchors.entries()].filter(([el]) => el !== pop).map(([, p]) => project(p, now));
    const options = [];
    for (let i = 0; i < pts.length; i += 7) {
      const p = pts[i];
      if (p.r < 0.12 || p.s < 0.7) continue;
      const [x, y] = project(p, now);
      if (x < W * 0.14 || x > W * 0.86 || y < minY || y > maxY) continue;
      if (taken.some(([tx, ty]) => Math.abs(tx - x) < 280 && Math.abs(ty - y) < 90)) continue;
      options.push(p);
    }
    if (options.length) anchors.set(pop, options[Math.floor(Math.random() * options.length)]);
  }

  function placePops() {
    if (narrow.matches) return;
    for (const pop of pops) {
      const p = anchors.get(pop);
      if (!p) continue;
      const mark = pop.querySelector(".pm");
      const lift = mark ? mark.offsetTop + mark.offsetHeight / 2 : pop.offsetHeight;
      const [x, y] = project(p, now);
      pop.style.left = `${x.toFixed(1)}px`;
      pop.style.top = `${(y - lift).toFixed(1)}px`;
    }
  }

  pops.forEach((pop) => {
    // Only the pill's own show cycle moves it; the spinner inside also fires these events
    const repick = (e) => {
      if (e.target !== pop) return;
      pickPoint(pop);
      placePops();
    };
    pop.addEventListener("animationstart", repick);
    pop.addEventListener("animationiteration", repick);
  });

  function draw(t) {
    now = t;
    ctx.clearRect(0, 0, W, H);
    heat += (heatTarget - heat) * 0.08;
    const reach = 150;
    for (let i = 0; i < pts.length; i += 1) {
      const p = pts[i];
      const ang = p.a + p.w * t;
      const x = cx + Math.cos(ang) * p.r * R;
      const y = cy + Math.sin(ang) * p.r * R * TILT;
      if (x < -4 || x > W + 4 || y < -4 || y > H + 4) continue;
      // points on the far side of the tilted disk look a little smaller
      const depth = 0.8 + 0.2 * Math.sin(ang);
      let k = 0;
      if (heat > 0.01) {
        const dx = x - px, dy = y - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach * reach) k = heat * (1 - Math.sqrt(d2) / reach);
      }
      if (k > 0) {
        const c0 = INK[0] + (HOT[0] - INK[0]) * k;
        const c1 = INK[1] + (HOT[1] - INK[1]) * k;
        const c2 = INK[2] + (HOT[2] - INK[2]) * k;
        ctx.fillStyle = `rgba(${c0 | 0},${c1 | 0},${c2 | 0},${Math.min(1, p.o + k * 0.5)})`;
      } else ctx.fillStyle = p.c;
      const s = p.s * depth * (1 + k * 0.6);
      if (s < 0.9) ctx.fillRect(x - s / 2, y - s / 2, s, s);
      else {
        ctx.beginPath();
        ctx.arc(x, y, s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    placePops();
  }

  // Time only runs while the hero is drawn, so the galaxy resumes where it stopped
  let raf = 0, running = false, visible = true, t0 = 0, offset = 40;
  function frame(now) {
    draw(offset + (now - t0) / 1000);
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (still || running || !visible || document.hidden) return;
    running = true;
    t0 = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    offset += (performance.now() - t0) / 1000;
  }

  size();
  pops.forEach(pickPoint);
  draw(offset);
  if (still) {
    window.addEventListener("resize", () => { size(); draw(offset); });
    return;
  }

  window.addEventListener("resize", size);
  hero.addEventListener("pointermove", (e) => {
    const box = canvas.getBoundingClientRect();
    px = e.clientX - box.left;
    py = e.clientY - box.top;
    heatTarget = 1;
  });
  hero.addEventListener("pointerleave", () => { heatTarget = 0; });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? start() : stop();
    }).observe(hero);
  }
  start();
})();
