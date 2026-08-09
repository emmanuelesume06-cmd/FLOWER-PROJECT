/* ============================================================
   Bloom & Co. — shared UI (loaded on every page)
   Mobile nav toggle, toast messages, image fallback helper,
   cart badge/drawer wiring and footer year.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  /* Toast */
  var toastTimer = null;
  BLOOM.showToast = function (msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  };

  /* Image fallback — swaps to the local placeholder if a photo fails */
  BLOOM.imgFallback = function (img) {
    if (img.dataset.fb) return;
    img.dataset.fb = "1";
    img.src = img.getAttribute("data-fallback") || BLOOM.config.fallbackImg;
  };

  /* Mobile nav */
  function initNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Footer year */
  function initYear() {
    var el = document.getElementById("footer-year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* Site-wide dynamic content — everything flows from js/data.js.
     Elements opt in via data attributes:
       data-dyn="phone|phoneHref|email|emailHref|address|instagram|instagramHref|hours"
       data-img="<key in BLOOM.images>"  (replaces an <img> src) */
  function initDynamic() {
    var c = BLOOM.config;
    document.querySelectorAll("[data-dyn]").forEach(function (el) {
      var key = el.getAttribute("data-dyn");
      if (key === "phone") el.textContent = c.phone;
      else if (key === "phoneHref") el.setAttribute("href", c.phoneHref);
      else if (key === "email") {
        el.textContent = c.email;
        el.setAttribute("href", "mailto:" + c.email);
      } else if (key === "emailHref") el.setAttribute("href", "mailto:" + c.email);
      else if (key === "address") el.textContent = c.address;
      else if (key === "instagram") {
        el.textContent = c.instagram;
        el.setAttribute("href", c.instagramUrl);
      } else if (key === "instagramHref") el.setAttribute("href", c.instagramUrl);
      else if (key === "hours") {
        el.innerHTML = c.hours.map(function (h) {
          return "<li>" + h.d + " — " + h.h + "</li>";
        }).join("");
      }
    });
    document.querySelectorAll("[data-img]").forEach(function (img) {
      var src = BLOOM.images[img.getAttribute("data-img")];
      if (src) {
        img.src = src;
        img.dataset.fb = ""; // allow fallback to re-apply if the new src fails
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initYear();
    initDynamic();
    BLOOM.cart.bindEvents();
    BLOOM.cart.refresh();
  });
})();
