// Portfolio interactions kept simple and beginner-friendly.
document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenu();
  setupThemeToggle();
  setupFadeInAnimations();
  setupContactFormMessage();
});

function setupMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setupThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDark ? 'Light' : 'Dark';
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

function setupFadeInAnimations() {
  const fadeItems = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  fadeItems.forEach((item) => observer.observe(item));
}

function setupContactFormMessage() {
  const form = document.querySelector('.contact-form');
  const formNote = document.querySelector('.form-note');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formNote.textContent = 'Thank you for reaching out. I will get back to you soon.';
    form.reset();
  });
}
