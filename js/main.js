// Mobiel menu
const menuToggle = document.querySelector('.menu-toggle');
const body = document.body;
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const open = body.classList.toggle('menu-open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.querySelectorAll('.main-nav a').forEach((a) =>
    a.addEventListener('click', () => {
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Header verbergen bij scrollen naar onder, terug tonen bij omhoog scrollen
const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (header) {
    if (current > lastScroll && current > 160) header.classList.add('is-hidden');
    else header.classList.remove('is-hidden');
  }
  lastScroll = current;
}, { passive: true });

// Scroll-reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Hero slider
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dots i');
let heroIndex = 0;
if (heroSlides.length > 1) {
  setInterval(() => {
    heroSlides[heroIndex].classList.remove('is-active');
    heroDots[heroIndex]?.classList.remove('is-active');
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add('is-active');
    heroDots[heroIndex]?.classList.add('is-active');
  }, 6000);
}

// Omgevingsgalerij
const track = document.querySelector('.environment-track');
const prevBtn = document.querySelector('.gallery-prev');
const nextBtn = document.querySelector('.gallery-next');
const progress = document.querySelector('.gallery-progress i');
const countLabel = document.querySelector('.gallery-count');
if (track) {
  const slides = track.querySelectorAll('.environment-slide');
  const total = slides.length;
  const scrollToSlide = (i) => {
    const slide = slides[i];
    if (slide) track.scrollTo({ left: slide.offsetLeft - 0, behavior: 'smooth' });
  };
  const updateFromScroll = () => {
    let closest = 0;
    let min = Infinity;
    slides.forEach((slide, i) => {
      const diff = Math.abs(slide.offsetLeft - track.scrollLeft);
      if (diff < min) { min = diff; closest = i; }
    });
    if (progress) progress.style.width = `${((closest + 1) / total) * 100}%`;
    if (countLabel) countLabel.textContent = `${String(closest + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    return closest;
  };
  let current = 0;
  track.addEventListener('scroll', () => { current = updateFromScroll(); }, { passive: true });
  prevBtn?.addEventListener('click', () => { current = Math.max(0, current - 1); scrollToSlide(current); });
  nextBtn?.addEventListener('click', () => { current = Math.min(total - 1, current + 1); scrollToSlide(current); });
  updateFromScroll();
}

// Downloads: melding tonen totdat echte bestanden zijn toegevoegd
const toast = document.querySelector('.toast');
let toastTimer;
document.querySelectorAll('[data-file]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    if (toast) {
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
    }
  });
});

// Inschrijfformulier (front-end demo; later koppelen aan echte backend/Formspree/etc.)
const form = document.querySelector('.signup-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelectorAll('input').forEach((input) => {
      if (input.type === 'checkbox') input.checked = false;
      else input.value = '';
    });
    form.querySelector('.form-success')?.classList.add('show');
  });
}
