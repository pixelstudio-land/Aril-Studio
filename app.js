(() => {
  'use strict';

  /**
   * Configuração centralizada de agendamento.
   * Para trocar para o número definitivo da Cibele após aprovação, altere apenas WHATSAPP_NUMBER.
   */
  const WHATSAPP_NUMBER = '5511913393797';

  const WHATSAPP_MESSAGES = {
    hero: 'Olá, Cibele! Vim pela landing page da Arilê Studio e gostaria de consultar horários disponíveis.',
    final: 'Olá, Cibele! Vim pela landing page da Arilê Studio e gostaria de agendar um horário pelo WhatsApp.',
    trancas: 'Olá, Cibele! Vi seus trabalhos na landing page e quero consultar horários para fazer tranças.',
    tereres: 'Olá, Cibele! Tenho interesse em fazer tererês. Pode me passar opções e horários?',
    penteados: 'Olá, Cibele! Gostaria de consultar horários e opções de penteado.',
    praia: 'Olá, Cibele! Gostaria de saber sobre tranças/tererês para curtir a praia ou para criança.'
  };

  function buildWhatsAppUrl(key) {
    const text = WHATSAPP_MESSAGES[key] || WHATSAPP_MESSAGES.hero;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  function hydrateWhatsAppLinks() {
    document.querySelectorAll('[data-wa-key]').forEach((el) => {
      if (el.tagName !== 'A') return;
      const key = el.getAttribute('data-wa-key');
      el.setAttribute('href', buildWhatsAppUrl(key));
    });
  }

  function initCategoryFilters() {
    const tabs = Array.from(document.querySelectorAll('[data-filter]'));
    const braidsGroup = document.querySelector('.category-group[data-category="trancas"]');
    const trioWrap = document.getElementById('styles-trio');
    const trioCards = trioWrap ? Array.from(trioWrap.querySelectorAll('.style-card')) : [];

    if (!tabs.length || !braidsGroup || !trioWrap) return;

    function applyFilter(filter) {
      tabs.forEach((tab) => {
        const active = tab.getAttribute('data-filter') === filter;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      const showAll = filter === 'all';
      braidsGroup.classList.toggle('is-hidden', !showAll && filter !== 'trancas');

      let visibleTrioCount = 0;
      trioCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const visible = showAll || cat === filter;
        card.classList.toggle('is-hidden', !visible);
        if (visible) visibleTrioCount += 1;
      });

      trioWrap.classList.toggle('is-hidden', visibleTrioCount === 0);
      trioWrap.classList.toggle('is-single', !showAll && visibleTrioCount === 1);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        applyFilter(tab.getAttribute('data-filter') || 'all');
      });
    });
  }

  function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightbox-img');
    const lbCat = document.getElementById('lightbox-cat');
    const lbTitle = document.getElementById('lightbox-title');
    const lbWa = document.getElementById('lightbox-wa');

    if (!lightbox || !lbImg || !lbCat || !lbTitle || !lbWa) return;

    let lastTrigger = null;

    function openLightbox(trigger) {
      lastTrigger = trigger;
      const src = trigger.getAttribute('data-lightbox-img');
      const title = trigger.getAttribute('data-lightbox-title') || '';
      const category = trigger.getAttribute('data-lightbox-category') || '';
      const waKey = trigger.getAttribute('data-wa-key') || 'hero';
      const innerImg = trigger.querySelector('img');

      lbImg.src = src;
      lbImg.alt = innerImg ? innerImg.alt : title;
      lbCat.textContent = category;
      lbTitle.textContent = title;
      lbWa.href = buildWhatsAppUrl(waKey);

      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      const closeBtn = lightbox.querySelector('.lightbox-close');
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (lightbox.hidden) return;
      lightbox.hidden = true;
      lbImg.src = '';
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll('[data-lightbox-img]').forEach((trigger) => {
      trigger.addEventListener('click', () => openLightbox(trigger));
    });

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }

  function initMobileFloatButton() {
    const floatBtn = document.getElementById('mobile-wa-float');
    const heroAnchor = document.getElementById('hero-cta-anchor');
    const closingPanel = document.getElementById('fechamento');

    if (!floatBtn || !heroAnchor || !closingPanel || !('IntersectionObserver' in window)) return;

    let heroVisible = true;
    let closingVisible = false;

    const updateVisibility = () => {
      const shouldShow = !heroVisible && !closingVisible;
      floatBtn.classList.toggle('is-visible', shouldShow);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === heroAnchor) heroVisible = entry.isIntersecting;
          if (entry.target === closingPanel) closingVisible = entry.isIntersecting;
        });
        updateVisibility();
      },
      { threshold: 0.15 }
    );

    observer.observe(heroAnchor);
    observer.observe(closingPanel);
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateWhatsAppLinks();
    initCategoryFilters();
    initLightbox();
    initMobileFloatButton();
  });
})();
