/**
 * main.js — Orchestrator
 * Handles: intro → celebration transition, music, message reveals, cake
 */

(function () {
  /* ── Elements ── */
  const introScreen  = document.getElementById('intro-screen');
  const celebScreen  = document.getElementById('celebration-screen');
  const startBtn     = document.getElementById('start-btn');
  const bgVideo      = document.getElementById('bg-video');
  const bgMusic      = document.getElementById('bg-music');
  const musicBtn     = document.getElementById('music-btn');
  const musicIcon    = document.getElementById('music-icon');
  const msgLines     = document.querySelectorAll('.msg-line');
  const celebGrid    = document.querySelector('.celeb-grid');
  const bdayCake     = document.getElementById('bday-cake');

  let celebStarted = false;
  let musicPlaying = false;

  /* ── Ensure video plays (muted) immediately ── */
  bgVideo.muted = true;
  const playPromise = bgVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      document.addEventListener('click', () => {
        bgVideo.play().catch(() => {});
      }, { once: true });
    });
  }

  /* ── Start button click ── */
  startBtn.addEventListener('click', () => {
    if (celebStarted) return;
    celebStarted = true;
    startBtn.style.pointerEvents = 'none';

    /* Fade out intro — 1.5x slower: 1200ms → 1800ms transition in CSS,
       and we wait 1500ms before switching screens (was 1000ms) */
    introScreen.classList.add('fade-out');

    setTimeout(() => {
      introScreen.style.display = 'none';
      celebScreen.classList.remove('hidden');

      LanternShow.start();
      FireworkShow.start();
      startMusic();
      revealMessages();
    }, 1500);   /* was 1000 */
  });

  /* ── Music ── */
  function startMusic() {
    bgMusic.volume = 0;
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicIcon.textContent = '🔊';
      fadeVolume(bgMusic, 0, 0.75, 3000);   /* fade-in 3s (was 2s) */
    }).catch(() => {
      musicBtn.style.display = 'none';
    });
  }

  musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
      fadeVolume(bgMusic, bgMusic.volume, 0, 700, () => {
        bgMusic.pause();
        musicPlaying = false;
        musicIcon.textContent = '🔇';
      });
    } else {
      bgMusic.play().then(() => {
        musicPlaying = true;
        musicIcon.textContent = '🔊';
        fadeVolume(bgMusic, 0, 0.75, 1500);
      });
    }
  });

  function fadeVolume(audio, from, to, durationMs, cb) {
    const steps  = 40;
    const stepMs = durationMs / steps;
    const delta  = (to - from) / steps;
    let current  = from;
    let count    = 0;
    audio.volume = from;
    const interval = setInterval(() => {
      count++;
      current = Math.max(0, Math.min(1, current + delta));
      audio.volume = current;
      if (count >= steps) { clearInterval(interval); cb && cb(); }
    }, stepMs);
  }

  /* ── Stagger message reveals — 1.5× slower than before ── */
  function revealMessages() {
    /* was: 600 + i * 700 → now: 900 + i * 1050  */
    msgLines.forEach((line, i) => {
      setTimeout(() => {
        line.classList.add('visible');
      }, 900 + i * 1050);
    });

    /* After the last message fully settles → show cake */
    const lastReveal = 900 + (msgLines.length - 1) * 1050;
    setTimeout(showCake, lastReveal + 1800);   /* 1.8s grace after last msg */
  }

  /* ── Cake reveal: slide content left, open cake panel from right ── */
  function showCake() {
    if (!celebGrid) return;
    /* 1. Expand the cake panel (CSS transition on flex-basis) */
    celebGrid.classList.add('cake-revealed');
    /* 2. Animate the cake itself after a short delay (panel needs to open first) */
    setTimeout(() => {
      if (bdayCake) bdayCake.classList.add('cake-visible');
    }, 400);
  }

  /* ── Keep video looping even if page focus lost ── */
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) bgVideo.play().catch(() => {});
  });

  /* ── Fullscreen toggle ── */
  const ICON_ENTER = '⛶';   /* expand */
  const ICON_EXIT  = '✕';   /* contract (X when in fullscreen) */

  function updateFsIcons() {
    const inFs = !!(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement
    );
    const icon = inFs ? ICON_EXIT : ICON_ENTER;
    const el1  = document.getElementById('fs-icon');
    const el2  = document.querySelector('#fullscreen-btn-intro .fs-icon-inner');
    if (el1) el1.textContent = icon;
    if (el2) el2.textContent = icon;
  }

  function toggleFullscreen() {
    if (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement
    ) {
      (document.exitFullscreen ||
       document.webkitExitFullscreen ||
       document.mozCancelFullScreen).call(document);
    } else {
      const el = document.documentElement;
      (el.requestFullscreen ||
       el.webkitRequestFullscreen ||
       el.mozRequestFullScreen).call(el);
    }
  }

  document.getElementById('fullscreen-btn')?.addEventListener('click', toggleFullscreen);
  document.getElementById('fullscreen-btn-intro')?.addEventListener('click', toggleFullscreen);

  document.addEventListener('fullscreenchange',       updateFsIcons);
  document.addEventListener('webkitfullscreenchange', updateFsIcons);
  document.addEventListener('mozfullscreenchange',    updateFsIcons);
})();
