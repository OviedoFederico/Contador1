(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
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
