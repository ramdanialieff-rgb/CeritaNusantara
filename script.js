const YOUTUBE_URL = 'https://youtube.com/@ceritarakyatmu?si=7eqWsjBT1zstzo4K';
const TIKTOK_URL = 'https://www.tiktok.com/@ceritarakyatmu?is_from_webapp=1&sender_device=pc';
const SAWERIA_URL = 'https://saweria.co/CeritaRakyatmu';

// Sticky header blur on scroll
const siteHeader = document.getElementById('site-header');
const updateHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 24);
};
window.addEventListener('scroll', updateHeaderState, { passive: true });
updateHeaderState();

// Mobile navigation drawer
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    mobileNav.hidden = isExpanded;
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });
}

// Toast helper
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('visible');
  }, 2800);
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
  } catch {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    document.body.removeChild(input);
    showToast(successMessage);
  }
}

// Copy & Share buttons
const heroShareBtn = document.getElementById('hero-share-btn');
const copyYtBtn = document.getElementById('copy-yt-btn');
const copySaweriaBtn = document.getElementById('copy-saweria-btn');

if (heroShareBtn) {
  heroShareBtn.addEventListener('click', async () => {
    const shareData = {
      title: 'Cerita Rakyatmu — Kanal Dongeng & Legenda Nusantara',
      text: 'Yuk tonton kisah-kisah menarik di YouTube Cerita Rakyatmu! Jangan lupa Like, Subscribe, dan Share ke teman-teman ya!',
      url: YOUTUBE_URL,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    await copyText(YOUTUBE_URL, 'Tautan YouTube disalin! Yuk bagikan ke teman-teman.');
  });
}

if (copyYtBtn) {
  copyYtBtn.addEventListener('click', () => {
    copyText(YOUTUBE_URL, 'Tautan channel YouTube berhasil disalin!');
  });
}

if (copySaweriaBtn) {
  copySaweriaBtn.addEventListener('click', () => {
    copyText(SAWERIA_URL, 'Tautan donasi Saweria berhasil disalin!');
  });
}

// Scenic Mode toggle (to view background illustration unobstructed)
const scenicToggle = document.getElementById('scenic-toggle');
const scenicLabel = document.getElementById('scenic-toggle-label');

if (scenicToggle && scenicLabel) {
  scenicToggle.addEventListener('click', () => {
    const active = document.body.classList.toggle('scenic-mode');
    scenicToggle.setAttribute('aria-pressed', String(active));
    scenicLabel.textContent = active ? 'Tampilkan Teks' : 'Lihat Latar';
  });
}

// Scroll reveal animation
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Subtle floating golden fireflies complementing the twilight artwork
const canvas = document.getElementById('fireflies-canvas');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationFrameId = null;

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const targetCount = Math.min(34, Math.max(14, Math.floor(window.innerWidth / 45)));
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.25,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));
  };

  const render = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.025;

      if (p.y < -10) p.y = canvas.height + 10;
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      const glowAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 230, 138, ${glowAlpha.toFixed(3)})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(245, 158, 11, 0.8)';
      ctx.fill();
    }
    animationFrameId = requestAnimationFrame(render);
  };

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  render();

  window.addEventListener('beforeunload', () => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
  });
}
