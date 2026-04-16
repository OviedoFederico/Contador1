(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("site-nav");
  var navToggleLabel = navToggle ? navToggle.querySelector(".visually-hidden") : null;

  function isMobileNav() {
    return window.matchMedia("(max-width: 768px)").matches;
  }

  function syncNavA11y() {
    if (!nav) return;
    if (!isMobileNav()) {
      nav.removeAttribute("aria-hidden");
      if (navToggleLabel) navToggleLabel.textContent = "Abrir menú";
      return;
    }
    var open = nav.classList.contains("is-open");
    nav.setAttribute("aria-hidden", open ? "false" : "true");
    if (navToggleLabel) navToggleLabel.textContent = open ? "Cerrar menú" : "Abrir menú";
  }

  if (navToggle && nav) {
    syncNavA11y();

    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
      syncNavA11y();
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        syncNavA11y();
      });
    });

    window.addEventListener("resize", function () {
      if (!isMobileNav()) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
      syncNavA11y();
    });
  }

  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      alert(
        "Formulario de demostración: conecte el envío a su servidor o servicio de formularios (Formspree, Netlify Forms, etc.)."
      );
    });
  }

  var faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.querySelectorAll(".faq__item").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var wasOpen = btn.getAttribute("aria-expanded") === "true";
        faqList.querySelectorAll(".faq__item").forEach(function (other) {
          other.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }
})();
