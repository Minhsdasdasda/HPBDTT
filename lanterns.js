/**
 * lanterns.js — 3D floating lantern animation
 * Pure canvas: lanterns rise from bottom, glow, sway gently
 */

(function () {
  const canvas = document.getElementById('lantern-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H;
  let lanterns = [];
  let running  = false;
  let frame;

  /* ── Resize ── */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  /* ── Lantern factory ── */
  function makeLantern(immediate) {
    const baseY = immediate
      ? H * (0.1 + Math.random() * 0.9)
      : H + 80 + Math.random() * 200;

    const chars = ['壽', '福', '樂', '喜', '愛'];
    const scale  = 0.55 + Math.random() * 0.7;
    /* Pre-bake tassel offsets so they never re-randomise per frame */
    const tassels = Array.from({ length: 4 }, (_, i) => ({
      dx: (i - 1.5) * 5 * scale,
      end: (Math.random() - 0.5) * 6 * scale,
    }));
    return {
      x:        W * (0.05 + Math.random() * 0.9),
      y:        baseY,
      vy:       0.35 + Math.random() * 0.5,
      sway:     (Math.random() - 0.5) * 0.6,
      swayFreq: 0.008 + Math.random() * 0.012,
      swayPhase: Math.random() * Math.PI * 2,
      scale,
      alpha:    0,
      maxAlpha: 0.65 + Math.random() * 0.35,
      hue: Math.random() < 0.7
        ? `hsl(${5 + Math.random()*25}, 95%, 52%)`
        : `hsl(${42 + Math.random()*20}, 98%, 58%)`,
      glowColor: Math.random() < 0.7 ? 'rgba(255,80,30,' : 'rgba(255,210,50,',
      charIndex: Math.floor(Math.random() * chars.length), // fixed character
      tassels,
      tick: 0,
    };
  }

  /* ── Draw a single lantern ── */
  function drawLantern(l) {
    ctx.save();
    ctx.globalAlpha = l.alpha;

    const s = l.scale;
    const x = l.x;
    const y = l.y;

    /* glow */
    const g = ctx.createRadialGradient(x, y, 0, x, y, 55 * s);
    g.addColorStop(0,   l.glowColor + '0.55)');
    g.addColorStop(0.5, l.glowColor + '0.18)');
    g.addColorStop(1,   l.glowColor + '0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 55 * s, 0, Math.PI * 2);
    ctx.fill();

    /* body */
    const bw = 28 * s, bh = 40 * s;
    const bodyGrad = ctx.createLinearGradient(x - bw, y, x + bw, y);
    bodyGrad.addColorStop(0,   'rgba(0,0,0,0.35)');
    bodyGrad.addColorStop(0.3, l.hue);
    bodyGrad.addColorStop(0.7, l.hue);
    bodyGrad.addColorStop(1,   'rgba(0,0,0,0.35)');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(x, y, bw, bh, 0, 0, Math.PI * 2);
    ctx.fill();

    /* inner glow */
    const ig = ctx.createRadialGradient(x, y + bh * 0.1, 0, x, y, bh * 0.8);
    ig.addColorStop(0,   'rgba(255,240,180,0.9)');
    ig.addColorStop(0.4, 'rgba(255,200,60,0.3)');
    ig.addColorStop(1,   'rgba(255,100,20,0)');
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.ellipse(x, y, bw * 0.7, bh * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();

    /* top cap */
    ctx.fillStyle = 'rgba(255,220,80,0.9)';
    ctx.fillRect(x - 6 * s, y - bh - 4 * s, 12 * s, 7 * s);

    /* bottom tassel — use pre-baked offsets, no Math.random() here */
    ctx.strokeStyle = 'rgba(255,200,50,0.85)';
    ctx.lineWidth = 1.5 * s;
    for (const t of l.tassels) {
      ctx.beginPath();
      ctx.moveTo(x + t.dx, y + bh);
      ctx.lineTo(x + t.dx + t.end, y + bh + 14 * s);
      ctx.stroke();
    }

    /* Chinese character — fixed per lantern, never changes */
    const CHARS = ['壽', '福', '樂', '喜', '愛'];
    ctx.fillStyle = 'rgba(255,240,180,0.9)';
    ctx.font = `bold ${18 * s}px "Ma Shan Zheng", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(CHARS[l.charIndex], x, y + 2 * s);

    ctx.restore();
  }

  /* ── Main loop ── */
  function tick(ts) {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);

    lanterns.forEach((l, i) => {
      l.tick++;
      /* sway */
      l.x += Math.sin(l.tick * l.swayFreq + l.swayPhase) * l.sway;
      /* rise */
      l.y -= l.vy;
      /* fade in */
      if (l.alpha < l.maxAlpha) l.alpha = Math.min(l.maxAlpha, l.alpha + 0.008);
      /* remove when off screen */
      if (l.y < -120) {
        lanterns[i] = makeLantern(false);
      }
      drawLantern(l);
    });

    frame = requestAnimationFrame(tick);
  }

  /* ── Public API ── */
  window.LanternShow = {
    start() {
      if (running) return;
      running = true;
      resize();
      /* seed with lanterns already on screen + more coming */
      lanterns = Array.from({ length: 20 }, (_, j) => makeLantern(j < 8));
      frame = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, W, H);
    }
  };
})();
