// Sky Pastel Daylight WebGPU shader background (npm `shaders`) + silky 2D Canvas ambient fallback
const TERMINAL_GPU_REASONS = new Set([
  "unsupported",
  "no-adapter",
  "no-device",
  "init-failed",
  "out-of-memory",
  "gpu-error",
  "render-failed",
  "limit-exceeded",
  "unrecoverable",
  "rebuild_failed"
]);

function isDarkTheme() {
  const root = document.documentElement;
  const body = document.body;
  return root?.dataset?.theme === "dark" || body?.dataset?.theme === "dark";
}

function prefersReducedMotion() {
  return typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getShaderThemeProps(dark, reducedMotion) {
  const motionScale = reducedMotion ? 0 : 1;
  if (dark) {
    return {
      skyMesh: {
        colorA: "#0B1224",
        colorB: "#1A193A",
        stops: [
          { color: "#0B1224", position: 0 },
          { color: "#12203E", position: 0.28 },
          { color: "#1A193A", position: 0.56 },
          { color: "#12263C", position: 0.8 },
          { color: "#0D1528", position: 1 }
        ],
        speed: 0.3 * motionScale
      },
      skyAurora: {
        colorA: "#38BDF8",
        colorB: "#818CF8",
        colorC: "#C084FC",
        intensity: 34,
        speed: 1.1 * motionScale,
        opacity: 0.22
      },
      skyMist: {
        colorA: "#93C5FD",
        colorB: "#0B1224",
        speed: 0.18 * motionScale,
        opacity: 0.08
      },
      skyTrail: {
        colorA: "#7DD3FC",
        colorB: "#C4B5FD",
        stops: [
          { color: "#E0F2FE", position: 0 },
          { color: "#7DD3FC", position: 0.48 },
          { color: "#C4B5FD", position: 1 }
        ],
        opacity: reducedMotion ? 0 : 0.36
      }
    };
  }

  return {
    skyMesh: {
      colorA: "#CBE6FF",
      colorB: "#FFF6EC",
      stops: [
        { color: "#CBE6FF", position: 0 },
        { color: "#E6F3FF", position: 0.28 },
        { color: "#FFFFFF", position: 0.56 },
        { color: "#F5F0FF", position: 0.8 },
        { color: "#FFF6EC", position: 1 }
      ],
      speed: 0.36 * motionScale
    },
    skyAurora: {
      colorA: "#A8D8FF",
      colorB: "#E6F3FF",
      colorC: "#E9DFFF",
      intensity: 38,
      speed: 1.4 * motionScale,
      opacity: 0.24
    },
    skyMist: {
      colorA: "#FFFFFF",
      colorB: "#DCEEFF",
      speed: 0.22 * motionScale,
      opacity: 0.1
    },
    skyTrail: {
      colorA: "#8EC8FF",
      colorB: "#D6BCFF",
      stops: [
        { color: "#FFFFFF", position: 0 },
        { color: "#8EC8FF", position: 0.48 },
        { color: "#D6BCFF", position: 1 }
      ],
      opacity: reducedMotion ? 0 : 0.42
    }
  };
}

function buildSkyPreset(dark, reducedMotion) {
  const themed = getShaderThemeProps(dark, reducedMotion);
  return {
    components: [
      {
        id: "skyMesh",
        type: "MeshGradient",
        props: {
          ...themed.skyMesh,
          colorSpace: "oklab",
          count: 5,
          smoothness: 2.8,
          variation: 0.28,
          swirl: 0.2,
          drift: 0.45,
          wrapping: 0,
          seed: 7
        },
        children: []
      },
      {
        id: "skyAurora",
        type: "Aurora",
        props: {
          ...themed.skyAurora,
          colorSpace: "oklab",
          balance: 52,
          curtainCount: 2,
          waviness: 36,
          rayDensity: 12,
          height: 115,
          center: { x: 0.52, y: 0.06 },
          seed: 4,
          blendMode: "screen"
        },
        children: []
      },
      {
        id: "skyMist",
        type: "SimplexNoise",
        props: {
          ...themed.skyMist,
          colorSpace: "oklab",
          scale: 2.4,
          balance: 0.3,
          contrast: 0,
          seed: 12,
          blendMode: "softLight"
        },
        children: []
      },
      {
        id: "skyTrail",
        type: "CursorTrail",
        props: {
          ...themed.skyTrail,
          colorSpace: "oklab",
          radius: 0.65,
          length: 0.55,
          shrink: 0.88,
          softness: 0.85,
          blendMode: "screen"
        },
        children: []
      }
    ]
  };
}

function observeThemeAndMotion(onChange) {
  const observer = new MutationObserver(() => onChange());
  if (document.documentElement) {
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }
  if (document.body) {
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
  }
  const mq = typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;
  if (mq && typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onChange);
  }
  return () => {
    observer.disconnect();
    if (mq && typeof mq.removeEventListener === "function") {
      mq.removeEventListener("change", onChange);
    }
  };
}

function startCanvasFallback(host) {
  if (host.dataset.fallbackReady === "1") return;
  host.dataset.fallbackReady = "1";
  host.classList.remove("shader-active");
  host.classList.add("shader-fallback");
  host.replaceChildren();

  const canvas = document.createElement("canvas");
  canvas.className = "shader-fallback-canvas";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.position = "absolute";
  canvas.style.inset = "0";
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  canvas.style.pointerEvents = "none";
  host.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 1;
  let height = 1;
  let dpr = 1;
  let rafId = 0;
  let lastFrame = 0;
  let elapsed = 0;
  let dark = isDarkTheme();
  let reduced = prefersReducedMotion();
  let lastMoveRippleAt = 0;

  const clouds = [
    { x: 0.2, y: 0.16, r: 0.62, sx: 0.17, sy: 0.13, ax: 0.08, ay: 0.05, ph: 0.4, light: "rgba(203, 230, 255, 0.72)", dark: "rgba(56, 189, 248, 0.18)" },
    { x: 0.82, y: 0.18, r: 0.58, sx: 0.14, sy: 0.19, ax: 0.09, ay: 0.06, ph: 1.9, light: "rgba(230, 243, 255, 0.78)", dark: "rgba(99, 102, 241, 0.2)" },
    { x: 0.55, y: 0.46, r: 0.68, sx: 0.12, sy: 0.15, ax: 0.07, ay: 0.06, ph: 3.1, light: "rgba(255, 255, 255, 0.86)", dark: "rgba(30, 58, 138, 0.22)" },
    { x: 0.18, y: 0.76, r: 0.6, sx: 0.16, sy: 0.11, ax: 0.08, ay: 0.05, ph: 4.5, light: "rgba(245, 240, 255, 0.76)", dark: "rgba(139, 92, 246, 0.16)" },
    { x: 0.84, y: 0.82, r: 0.56, sx: 0.13, sy: 0.16, ax: 0.07, ay: 0.06, ph: 5.6, light: "rgba(255, 246, 236, 0.72)", dark: "rgba(59, 130, 246, 0.14)" }
  ];

  // Deterministic pseudo-random sparkles so initial paint is balanced across phones
  const sparkles = Array.from({ length: 20 }, (_, i) => {
    const seed = (i + 1) * 1.6180339;
    return {
      x: (seed * 37.3) % 1,
      y: (seed * 19.7) % 1,
      size: 2.8 + ((i * 7) % 5) * 0.9,
      vy: 0.008 + ((i * 3) % 5) * 0.0025,
      sway: 0.012 + ((i * 5) % 4) * 0.004,
      phase: i * 0.95,
      speed: 1.1 + ((i * 11) % 6) * 0.22,
      tint: i % 4
    };
  });

  const ripples = [];

  function syncSize() {
    const rect = host.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width || window.innerWidth || 390));
    height = Math.max(1, Math.round(rect.height || window.innerHeight || 844));
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFourPointStar(x, y, radius, alpha, color) {
    if (alpha <= 0.01) return;
    const inner = radius * 0.24;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - radius);
    ctx.quadraticCurveTo(x + inner * 0.45, y - inner * 0.45, x + radius, y);
    ctx.quadraticCurveTo(x + inner * 0.45, y + inner * 0.45, x, y + radius);
    ctx.quadraticCurveTo(x - inner * 0.45, y + inner * 0.45, x - radius, y);
    ctx.quadraticCurveTo(x - inner * 0.45, y - inner * 0.45, x, y - radius);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnRipple(clientX, clientY, isTap) {
    if (reduced) return;
    const rect = host.getBoundingClientRect();
    if (
      clientX < rect.left ||
      clientX > rect.right ||
      clientY < rect.top ||
      clientY > rect.bottom
    ) {
      return;
    }
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    ripples.push({
      x,
      y,
      age: 0,
      life: isTap ? 0.95 : 0.65,
      maxRadius: isTap ? 92 : 48,
      isTap
    });
    if (ripples.length > 14) ripples.shift();
  }

  function renderFrame(dt) {
    elapsed += dt;

    // 1. Airy sky base gradient
    const base = ctx.createLinearGradient(0, 0, 0, height);
    if (dark) {
      base.addColorStop(0, "#0B1224");
      base.addColorStop(0.45, "#111B33");
      base.addColorStop(1, "#15152C");
    } else {
      base.addColorStop(0, "#D5ECFF");
      base.addColorStop(0.32, "#EDF6FF");
      base.addColorStop(0.68, "#FAF8FF");
      base.addColorStop(1, "#FFFDF9");
    }
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);

    // 2. Soft drifting pastel clouds
    const maxDim = Math.max(width, height);
    for (const c of clouds) {
      const cx = (c.x + Math.sin(elapsed * c.sx + c.ph) * c.ax) * width;
      const cy = (c.y + Math.cos(elapsed * c.sy + c.ph) * c.ay) * height;
      const rad = c.r * maxDim;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, dark ? c.dark : c.light);
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
    }

    // Subtle sunlit sky beam from top-right
    const sun = ctx.createRadialGradient(width * 0.85, height * 0.04, 0, width * 0.85, height * 0.04, maxDim * 0.55);
    sun.addColorStop(0, dark ? "rgba(125, 211, 252, 0.14)" : "rgba(255, 255, 255, 0.72)");
    sun.addColorStop(0.55, dark ? "rgba(167, 139, 250, 0.06)" : "rgba(255, 246, 236, 0.28)");
    sun.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, width, height);

    // 3. Floating twinkling 4-point sparkles
    const sparklePalette = dark
      ? ["#E0F2FE", "#93C5FD", "#DDD6FE", "#FDE68A"]
      : ["#FFFFFF", "#7CC0FF", "#C4B0FF", "#FCD38D"];

    for (const s of sparkles) {
      if (!reduced) {
        s.y -= s.vy * dt;
        if (s.y < -0.04) {
          s.y = 1.04;
          s.x = (s.x + 0.37) % 1;
        }
      }
      const wave = 0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase);
      const sx = (s.x + Math.sin(elapsed * 0.5 + s.phase) * s.sway) * width;
      const sy = s.y * height;
      const alpha = reduced ? 0.38 : 0.12 + wave * (dark ? 0.52 : 0.58);
      const radius = s.size * (0.78 + wave * 0.35);
      drawFourPointStar(sx, sy, radius, alpha, sparklePalette[s.tint]);
    }

    // 4. Gentle interactive pastel touch/click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.age += dt;
      if (r.age >= r.life) {
        ripples.splice(i, 1);
        continue;
      }
      const t = r.age / r.life;
      const ease = 1 - Math.pow(1 - t, 3);
      const radius = 10 + ease * r.maxRadius;
      const fade = Math.pow(1 - t, 1.6);

      const glow = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, radius);
      if (dark) {
        glow.addColorStop(0, `rgba(125, 211, 252, ${0.22 * fade})`);
        glow.addColorStop(0.6, `rgba(196, 181, 253, ${0.14 * fade})`);
      } else {
        glow.addColorStop(0, `rgba(255, 255, 255, ${0.42 * fade})`);
        glow.addColorStop(0.55, `rgba(142, 200, 255, ${0.26 * fade})`);
        glow.addColorStop(0.85, `rgba(214, 188, 255, ${0.14 * fade})`);
      }
      glow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
      ctx.fill();

      if (r.isTap) {
        ctx.save();
        ctx.strokeStyle = dark
          ? `rgba(196, 181, 253, ${0.32 * fade})`
          : `rgba(124, 192, 255, ${0.34 * fade})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        drawFourPointStar(
          r.x + Math.cos(r.x) * radius * 0.45,
          r.y - radius * 0.35,
          4.2 * fade + 1,
          0.65 * fade,
          dark ? "#E0F2FE" : "#FFFFFF"
        );
      }
    }
  }

  function loop(ts) {
    if (document.visibilityState === "hidden" || reduced) {
      rafId = 0;
      return;
    }
    if (!lastFrame) lastFrame = ts;
    const rawDt = (ts - lastFrame) / 1000;
    // Cap redraw rate subtly around ~45-60fps while keeping smooth dt on high-refresh phones
    if (rawDt >= 0.016) {
      lastFrame = ts;
      renderFrame(Math.min(rawDt, 0.05));
    }
    rafId = window.requestAnimationFrame(loop);
  }

  function startLoop() {
    if (reduced) {
      renderFrame(0);
      return;
    }
    if (!rafId && document.visibilityState !== "hidden") {
      lastFrame = 0;
      rafId = window.requestAnimationFrame(loop);
    }
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  syncSize();
  renderFrame(0);
  startLoop();

  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(() => {
      syncSize();
      if (reduced) renderFrame(0);
    });
    ro.observe(host);
  } else {
    window.addEventListener("resize", () => {
      syncSize();
      if (reduced) renderFrame(0);
    }, { passive: true });
  }

  window.addEventListener("pointerdown", (e) => {
    spawnRipple(e.clientX, e.clientY, true);
  }, { passive: true });

  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastMoveRippleAt < 85) return;
    lastMoveRippleAt = now;
    spawnRipple(e.clientX, e.clientY, false);
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stopLoop();
    else startLoop();
  });

  observeThemeAndMotion(() => {
    dark = isDarkTheme();
    reduced = prefersReducedMotion();
    if (reduced) {
      ripples.length = 0;
      stopLoop();
      renderFrame(0);
    } else {
      startLoop();
    }
  });
}

async function initSkyPastelShader() {
  const host = document.getElementById("shaderBgHost");
  if (!host) return;

  // Skip downloading the 2.5MB WebGPU bundle on phones/browsers without navigator.gpu
  if (typeof navigator === "undefined" || !navigator.gpu) {
    startCanvasFallback(host);
    return;
  }

  let shader = null;
  let unwatch = null;

  const activateFallback = () => {
    if (unwatch) {
      unwatch();
      unwatch = null;
    }
    if (shader) {
      try { shader.destroy(); } catch {}
      shader = null;
    }
    startCanvasFallback(host);
  };

  try {
    const { createShader, isWebGPUSupported, getWebGPUSupport } = await import("./lib/shaders-bundle.js");
    if (!isWebGPUSupported()) {
      activateFallback();
      return;
    }

    if (typeof getWebGPUSupport === "function") {
      const support = await getWebGPUSupport();
      if (!support || !support.supported) {
        activateFallback();
        return;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    host.appendChild(canvas);

    shader = await createShader(canvas, buildSkyPreset(isDarkTheme(), prefersReducedMotion()), {
      disableTelemetry: true,
      onError(reason) {
        if ((shader && shader.getFailureReason()) || TERMINAL_GPU_REASONS.has(reason)) {
          activateFallback();
        }
      }
    });

    if (shader.getFailureReason()) {
      activateFallback();
      return;
    }

    host.classList.remove("shader-fallback");
    host.classList.add("shader-active");

    const syncShaderState = () => {
      if (!shader || shader.getFailureReason()) return;
      const themed = getShaderThemeProps(isDarkTheme(), prefersReducedMotion());
      shader.update("skyMesh", themed.skyMesh);
      shader.update("skyAurora", themed.skyAurora);
      shader.update("skyMist", themed.skyMist);
      shader.update("skyTrail", themed.skyTrail);
    };

    unwatch = observeThemeAndMotion(syncShaderState);

    document.addEventListener("visibilitychange", () => {
      if (!shader || shader.getFailureReason()) return;
      if (document.visibilityState === "hidden") shader.pause();
      else shader.resume();
    });
  } catch {
    activateFallback();
  }
}

initSkyPastelShader();
