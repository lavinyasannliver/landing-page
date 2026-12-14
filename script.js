/* =========================================================
   RAQUEL FESTAS — INTERATIVIDADE & CONFIGURAÇÃO WHATSAPP
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. CONFIGURAÇÃO CENTRAL DO WHATSAPP
  // Insira o número oficial com DDI (55) + DDD + número (apenas dígitos).
  // Exemplo: '5532999999999'
  const WHATSAPP_NUMBER = '+55 21 97478-4329';

  const waLinks = document.querySelectorAll('[data-wa-msg]');
  waLinks.forEach((link) => {
    const message = encodeURIComponent(link.getAttribute('data-wa-msg') || 'Olá, Raquel Festas!');
    if (WHATSAPP_NUMBER) {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    } else {
      // Fallback seguro enquanto o número oficial não é inserido: direciona para o Instagram oficial
      link.href = 'https://www.instagram.com/raquel_festaas/';
      link.title = 'Configure o número oficial do WhatsApp em script.js';
    }
  });

  // 2. MENU MOBILE
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((item) => {
      item.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. SOMBRA SUAVE NO CABEÇALHO AO ROLAR
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });

  // 4. ANIMAÇÃO DE ENTRADA SUAVE (INTERSECTION OBSERVER)
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 5. LIGHTBOX DA GALERIA
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const btnClose = document.getElementById('lightboxClose');
  const btnPrev = document.getElementById('lightboxPrev');
  const btnNext = document.getElementById('lightboxNext');
  let currentIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !galleryItems[index]) return;
    currentIndex = index;
    const img = galleryItems[index].querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function showSlide(step) {
    currentIndex = (currentIndex + step + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  if (btnClose) btnClose.addEventListener('click', closeLightbox);
  if (btnPrev) btnPrev.addEventListener('click', () => showSlide(-1));
  if (btnNext) btnNext.addEventListener('click', () => showSlide(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showSlide(-1);
    if (e.key === 'ArrowRight') showSlide(1);
  });

  // 6. ANO ATUAL NO RODAPÉ
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
