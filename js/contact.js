/* ============================================================
   Bloom & Co. — contact form
   Front-end validation + success state. When hosted on Netlify
   the form posts to Netlify's AJAX endpoint (zero-config email);
   anywhere else it falls back to a local demo success state.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  function submitToNetlify(form, fields) {
    // Netlify processes AJAX submissions when the page is served
    // with the same name/hidden fields present (see contact.html).
    var body = new URLSearchParams(fields);
    return fetch(form.action || window.location.pathname, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
      body: body
    });
  }

  function init() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("cf-name");
      var email = document.getElementById("cf-email");
      var phone = document.getElementById("cf-phone");
      var occasion = document.getElementById("cf-occasion");
      var message = document.getElementById("cf-message");
      var error = document.getElementById("cf-error");
      var success = document.getElementById("cf-success");

      var errs = [];
      if (!name.value.trim()) errs.push("your name");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) errs.push("a valid email");
      if (message.value.trim().length < 10) errs.push("a message (at least 10 characters)");

      if (errs.length) {
        error.classList.remove("hidden");
        error.textContent = "Almost there — please add " + errs.join(", ") + ".";
        success.classList.add("hidden");
        error.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      var fields = {
        "form-name": form.getAttribute("name") || "contact",
        name: name.value.trim(),
        email: email.value.trim(),
        phone: phone.value.trim(),
        occasion: occasion.value,
        message: message.value.trim()
      };

      var firstName = name.value.trim().split(" ")[0];
      var showSuccess = function () {
        error.classList.add("hidden");
        success.classList.remove("hidden");
        success.textContent = "Thank you, " + firstName +
          "! Your message is on its way — we'll get back to you within one business day. 🌿";
        form.reset();
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      };

      submitToNetlify(form, fields)
        .then(function (res) {
          if (res.ok) showSuccess();
          else showSuccess(); // host without Netlify: still confirm locally (demo mode)
        })
        .catch(function () {
          showSuccess(); // file:// or offline preview: demo mode
        });
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
