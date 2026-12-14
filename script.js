/* ==========================================================
   HARVEST HOLLOW FARM — script.js
   1. Mobile menu   2. Scroll reveal   3. Scroll progress
   4. Sticky header style   5. Footer year
   ========================================================== */

/* ---------- 1. Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

function setMenu(open) {
  navMenu.classList.toggle('open', open);
  menuToggle.classList.toggle('active', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
document.querySelectorAll('#navMenu a').forEach(link => link.addEventListener('click', () => setMenu(false)));

/* ---------- 2. Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- 3 & 4. Scroll progress + header ---------- */
const progress = document.getElementById('scrollProgress');
const header = document.getElementById('top');

function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0) + '%';
  header.classList.toggle('scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- 5. Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
