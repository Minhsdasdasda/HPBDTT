/**
 * petals.js — falling cherry blossom / plum blossom petals
 * Always active on intro screen and during celebration
 */

(function () {
  const canvas = document.getElementById('petal-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H;
  let petals = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function makePetal() {
    return {
      x:     Math.random() * W,
      y:     -10 - Math.random() * 100,
      vx:    (Math.random() - 0.5) * 1.2,
      vy:    0.5 + Math.random() * 1.2,
      rot:   Math.random() * Math.PI * 2,
      vrot:  (Math.random() - 0.5) * 0.05,
      size:  5 + Math.random() * 8,
      alpha: 0.5 + Math.random() * 0.5,
      type:  Math.random() < 0.6 ? 'blossom' : 'petal',
      hue:   Math.random() < 0.7
        ? `hsla(350,${70+Math.random()*30}%,${70+Math.random()*20}%,`  // pink
        : `hsla(${30+Math.random()*20},${70+Math.random()*30}%,${75+Math.random()*20}%,`, // warm
    };
  }

  function drawBlossom(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha * 0.85;

    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / 5);
      ctx.fillStyle = p.hue + '0.85)';
      ctx.beginPath();
      ctx.ellipse(0, p.size * 0.6, p.size * 0.38, p.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    /* center dot */
    ctx.fillStyle = 'rgba(255,240,200,0.9)';
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha * 0.75;
    ctx.fillStyle = p.hue + '0.8)';
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.4, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  let lastTime = 0;
  function tick(ts) {
    const dt = ts - lastTime;
    lastTime = ts;

    ctx.clearRect(0, 0, W, H);

    /* Spawn new petals */
    if (petals.length < 55) {
      if (Math.random() < 0.25) petals.push(makePetal());
    }

    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.x  += p.vx + Math.sin(ts * 0.001 + i) * 0.3;
      p.y  += p.vy;
      p.rot += p.vrot;

      if (p.y > H + 20) {
        petals.splice(i, 1);
        continue;
      }

      if (p.type === 'blossom') drawBlossom(p);
      else drawPetal(p);
    }

    requestAnimationFrame(tick);
  }

  /* Seed initial petals */
  for (let i = 0; i < 25; i++) {
    const p = makePetal();
    p.y = Math.random() * H;
    petals.push(p);
  }

  requestAnimationFrame(tick);
})();
