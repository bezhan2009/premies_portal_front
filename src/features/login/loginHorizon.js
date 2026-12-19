// Star horizon of the login page, ported from SmartVision (views/LoginParticles.tsx).
// Hold the mouse button to gather the stars into a ring.
const tau = 2 * Math.PI;
const clamp = (v) => Math.max(0, Math.min(1, v));
const smooth = (v) => v * v * (3 - 2 * v);

// Cache the soft points. A few bright stars have wider halos, like the entrance film.
function makePoint(halo, color) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 48;
  const pen = sprite.getContext("2d");
  const glow = pen.createRadialGradient(24, 24, 0, 24, 24, 24);
  glow.addColorStop(0, color);
  glow.addColorStop(halo ? 0.09 : 0.28, color + "ea");
  glow.addColorStop(halo ? 0.18 : 0.55, color + "48");
  glow.addColorStop(1, color + "00");
  pen.fillStyle = glow;
  pen.fillRect(0, 0, 48, 48);
  return sprite;
}

function makeField(count) {
  let seed = 1214;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  return Array.from({ length: count }, (_, i) => {
    const u = random() - 0.5, v = random(), power = random();
    const angle = Math.floor(random() * 380) / 380 * tau;
    const spoke = 0.5 + 0.5 * Math.sin(33 * angle + 5 * Math.sin(13 * angle));
    return {
      u, v, depth: v * v, phase: tau * random(), strand: i % 5, dust: i % 11 === 0,
      spread: (random() - 0.5) * (0.055 + 0.28 * random() ** 4),
      size: 1.4 + random() * 1.9 + 3 * power ** 13 + 16 * power ** 100,
      light: 0.24 + random() * 0.51 + 0.7 * power ** 9,
      angle: angle + 0.28 * v,
      radius: i % 8 === 0 ? 0.365 + 0.005 * random() : 0.13 + v * (0.16 + 0.068 * spoke),
    };
  });
}

export function animateHorizon(canvas) {
  const ctx = canvas.getContext("2d");
  const surface = canvas.closest("[data-login-surface]");
  if (!ctx || !surface) return undefined;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stop = new AbortController();
  const options = { signal: stop.signal, passive: true };
  // White stars on the dark theme, slate ones on the light theme.
  const root = document.documentElement;
  const isDark = () => root.classList.contains("dark") || root.dataset.theme === "dark";
  let dark, point, star;
  function paint() {
    if (dark === isDark()) return;
    dark = isDark();
    const color = dark ? "#ffffff" : "#41557a";
    point = makePoint(false, color);
    star = makePoint(true, color);
  }
  paint();
  const theme = new MutationObserver(() => { paint(); schedule(); });
  theme.observe(root, { attributes: true, attributeFilter: ["class", "data-theme"] });
  let field = [];
  let width = 0, height = 0, visible = false, frame = 0, last = 0, clock = 0;
  let aimX = 0, aimY = 0, x = 0, y = 0, focus = 0;
  let pointer = null;
  let press = null;
  let wave = null;

  function schedule() {
    if (!frame && visible && !document.hidden && width && height) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || !width || !height || !ctx) return;
    const elapsed = now - last;
    if (!reduced.matches && elapsed < (press || wave || pointer ? 15 : 31)) return schedule();
    const dt = Math.min(0.05, elapsed / 1000);
    last = now;
    if (!reduced.matches) clock += dt;
    const ease = 1 - Math.exp(-dt * 9);
    x += (aimX - x) * ease;
    y += (aimY - y) * ease;
    const held = press && now - press.time > 420;
    focus += ((held ? 1 : 0) - focus) * (1 - Math.exp(-dt * 5));
    const iris = smooth(focus);
    const age = wave ? clamp((now - wave.time) / 970) : 1;
    if (age === 1) wave = null;
    const side = Math.min(width, height);
    const reach = Math.min(100, Math.max(56, side * 0.4));
    const spin = clock * 0.14;
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = dark ? "lighter" : "source-over";
    for (const p of field) {
      const u = p.u * 1.3 + x * (0.06 + 0.1 * p.depth) + 0.018 * Math.sin(clock * 0.38 + p.phase);
      const sweep = 0.048 * Math.sin(u * 9 + clock * 0.64 + p.strand * 0.58)
        + 0.03 * Math.sin(u * 15 - clock * 0.48 + p.strand * 0.93);
      let px = (0.5 + u) * width;
      let py = height * (p.dust ? p.v + 0.05 * Math.sin(clock + p.phase)
        : 0.29 + 1.22 * u * u + 0.46 * p.depth + sweep + p.spread + y * (0.1 + p.v * 0.17));
      let light = p.light * (p.dust ? 0.36 : 1 - 0.83 * p.v);
      if (iris > 0.001 && !p.dust) {
        const radius = side * p.radius;
        px += (width * (0.5 + x * 0.08) + radius * Math.cos(p.angle + spin) - px) * iris;
        py += (height * (0.5 + y * 0.08) + radius * Math.sin(p.angle + spin) - py) * iris;
        light += (p.light * 0.8 - light) * iris;
      }
      if (pointer) {
        const dx = px - pointer.x, dy = py - pointer.y;
        const force = clamp(1 - (dx * dx + dy * dy) / (reach * reach)) ** 2;
        px += dx * force * 0.82;
        py += dy * force * 0.82;
        light *= 1 + 1.8 * force;
      }
      if (wave) {
        const dx = px - wave.x, dy = py - wave.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        const pulse = Math.max(0, 1 - Math.abs(distance - width * age * 0.95) / 44) ** 2 * (1 - age);
        px += 23 * pulse * dx / distance;
        py += 23 * pulse * dy / distance;
        light += pulse;
      }
      if (px < -12 || px > width + 12 || py < -12 || py > height + 12) continue;
      const size = p.size * (1 - 0.24 * iris);
      ctx.globalAlpha = clamp(light * (0.83 + 0.17 * Math.sin(clock * 1.3 + p.phase)));
      ctx.drawImage(p.size > 7 ? star : point, px - size / 2, py - size / 2, size, size);
    }
    if (!reduced.matches) schedule();
  }

  function track(e) {
    if (!e.isPrimary || reduced.matches || !visible || !width || !height) return;
    const rect = canvas.getBoundingClientRect();
    const px = e.clientX - rect.left, py = e.clientY - rect.top;
    aimX = clamp(px / width) - 0.5;
    aimY = clamp(py / height) - 0.5;
    pointer = px >= 0 && px <= width && py >= 0 && py <= height ? { x: px, y: py } : null;
    if (e.type === "pointerdown" && e.button === 0 && pointer) {
      press = { ...pointer, id: e.pointerId, time: performance.now() };
      wave = press;
    }
    if (press && Math.hypot(px - press.x, py - press.y) > 16) press = null;
  }
  function reset() {
    pointer = press = wave = null;
    x = y = aimX = aimY = focus = 0;
  }
  function release(e) {
    if (!e.isPrimary) return;
    if (press?.id === e.pointerId) press = null;
    if (e.type !== "pointerup" || e.pointerType !== "mouse") {
      pointer = null;
      aimX = aimY = 0;
    }
  }

  // Observe the login surface passively so the canvas never intercepts a form control or a scroll.
  surface.addEventListener("pointermove", track, options);
  surface.addEventListener("pointerdown", track, options);
  surface.addEventListener("pointerleave", release, options);
  window.addEventListener("pointerup", release, options);
  window.addEventListener("pointercancel", release, options);
  window.addEventListener("blur", reset, options);
  reduced.addEventListener("change", () => { reset(); schedule(); }, options);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) reset();
    else schedule();
  }, options);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) reset();
    schedule();
  });
  const resize = new ResizeObserver(([entry]) => {
    ({ width, height } = entry.contentRect);
    if (!width || !height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const weak = (navigator.hardwareConcurrency || 4) <= 4;
    const count = width < 700 ? 2300 : weak ? 4000 : 9000;
    if (field.length !== count) field = makeField(count);
    schedule();
  });
  visibility.observe(canvas);
  resize.observe(canvas);
  return () => {
    stop.abort();
    theme.disconnect();
    visibility.disconnect();
    resize.disconnect();
    cancelAnimationFrame(frame);
  };
}
