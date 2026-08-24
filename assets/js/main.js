/* ==========================================================================
   DUCORTE BARBEARIA — comportamento do site (sem dependências externas)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    syncContactLinks();
    setupHeaderScroll();
    setupMobileNav();
    setupRevealAnimations();
    setupGalleryLightbox();
    setupBookingForm();
    setupFooterYear();
  }

  /* Sincroniza todos os links de WhatsApp, Instagram e Maps com config.js */
  function syncContactLinks() {
    if (typeof SITE_CONFIG === "undefined") return;

    document.querySelectorAll(".js-wa").forEach(function (el) {
      el.href = buildWhatsAppLink(el.dataset.msg);
    });

    document.querySelectorAll(".js-ig").forEach(function (el) {
      el.href = SITE_CONFIG.instagramUrl;
    });

    document.querySelectorAll(".js-ig-handle").forEach(function (el) {
      el.textContent = SITE_CONFIG.instagramHandle;
    });

    document.querySelectorAll(".js-maps-directions").forEach(function (el) {
      el.href = SITE_CONFIG.mapsDirectionsUrl;
    });

    document.querySelectorAll(".js-maps-view").forEach(function (el) {
      el.href = SITE_CONFIG.mapsViewUrl;
    });
  }

  /* Header muda de aparência ao rolar a página */
  function setupHeaderScroll() {
    const header = document.getElementById("header");
    if (!header) return;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* Menu mobile em tela cheia */
  function setupMobileNav() {
    const toggle = document.getElementById("navToggle");
    const close = document.getElementById("navClose");
    const backdrop = document.getElementById("mobileNavBackdrop");
    const panel = document.getElementById("mobileNav");
    const links = document.querySelectorAll(".mobile-nav__link");
    if (!toggle || !panel) return;

    function open() {
      document.body.classList.add("nav-open", "scroll-lock");
      panel.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
    }
    function shut() {
      document.body.classList.remove("nav-open", "scroll-lock");
      panel.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", open);
    close && close.addEventListener("click", shut);
    backdrop && backdrop.addEventListener("click", shut);
    links.forEach(function (link) { link.addEventListener("click", shut); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") shut();
    });
  }

  /* Fade-in suave dos elementos ao entrarem na tela */
  function setupRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* Galeria: abre imagem ampliada com navegação */
  function setupGalleryLightbox() {
    const triggers = Array.from(document.querySelectorAll(".gallery-item a"));
    const lightbox = document.getElementById("lightbox");
    if (!triggers.length || !lightbox) return;

    const img = document.getElementById("lightboxImg");
    const caption = document.getElementById("lightboxCaption");
    const btnClose = document.getElementById("lightboxClose");
    const btnPrev = document.getElementById("lightboxPrev");
    const btnNext = document.getElementById("lightboxNext");
    const backdrop = document.getElementById("lightboxBackdrop");

    let currentIndex = 0;
    let lastFocused = null;

    function show(index) {
      currentIndex = (index + triggers.length) % triggers.length;
      const trigger = triggers[currentIndex];
      img.src = trigger.getAttribute("href");
      img.alt = trigger.dataset.caption || "";
      caption.textContent = trigger.dataset.caption || "";
    }

    function openLightbox(index) {
      lastFocused = document.activeElement;
      show(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("scroll-lock");
      btnClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("scroll-lock");
      if (lastFocused) lastFocused.focus();
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        openLightbox(index);
      });
    });

    btnClose.addEventListener("click", closeLightbox);
    backdrop.addEventListener("click", closeLightbox);
    btnPrev.addEventListener("click", function () { show(currentIndex - 1); });
    btnNext.addEventListener("click", function () { show(currentIndex + 1); });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") show(currentIndex - 1);
      if (e.key === "ArrowRight") show(currentIndex + 1);
    });
  }

  /* Formulário de agendamento: monta a mensagem e abre o WhatsApp */
  function setupBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const service = form.service.value.trim();
      const day = form.day.value.trim();
      const time = form.time.value.trim();

      let message = "Olá! Gostaria de agendar um horário.";
      if (service) message += `\nServiço: ${service}`;
      if (day) message += `\nDia: ${day}`;
      if (time) message += `\nHorário: ${time}`;

      window.open(buildWhatsAppLink(message), "_blank", "noopener");
    });
  }

  function setupFooterYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }
})();
