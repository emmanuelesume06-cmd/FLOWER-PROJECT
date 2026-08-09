/* ============================================================
   Bloom & Co. — pre-launch page
   1. Countdown to the next Mother's Day (second Sunday of May)
   2. Email capture — posts to Netlify's AJAX endpoint when
      hosted (same pattern as contact.html), demo-mode elsewhere
   3. Small Instagram teaser strip
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  /* ---------- Mother's Day math ---------- */
  function mothersDayIn(year) {
    var firstOfMay = new Date(year, 4, 1);
    var daysToFirstSunday = (7 - firstOfMay.getDay()) % 7; // getDay(): 0 = Sunday
    return new Date(year, 4, 1 + daysToFirstSunday + 7);
  }

  function nextMothersDay() {
    var now = new Date();
    var d = mothersDayIn(now.getFullYear());
    if (d < now) d = mothersDayIn(now.getFullYear() + 1);
    return d;
  }

  /* ---------- countdown ---------- */
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  function renderCountdown(target) {
    var els = {
      days: document.getElementById("cd-days"),
      hours: document.getElementById("cd-hours"),
      mins: document.getElementById("cd-minutes"),
      secs: document.getElementById("cd-seconds")
    };
    var wrap = document.getElementById("countdown");
    if (!els.days) return;

    var tick = function () {
      var diff = target.getTime() - Date.now();
      if (diff <= 0) {
        wrap.innerHTML = '<p style="color:#fff;font-family:var(--font-serif);font-size:1.4rem">🌷 It\'s Mother\'s Day! The shop is open — shop bouquets now.</p>';
        clearInterval(timer);
        return;
      }
      var secs = Math.floor(diff / 1000);
      els.days.textContent = pad(Math.floor(secs / 86400));
      els.hours.textContent = pad(Math.floor((secs % 86400) / 3600));
      els.mins.textContent = pad(Math.floor((secs % 3600) / 60));
      els.secs.textContent = pad(secs % 60);
    };
    tick();
    var timer = setInterval(tick, 1000);
  }

  /* ---------- Instagram teaser ---------- */
  function initInstagram() {
    var grid = document.getElementById("ig-teaser");
    if (!grid) return;
    grid.innerHTML = BLOOM.instagram.slice(0, 3).map(function (src, i) {
      var captions = BLOOM.instagramCaptions || [];
      var caption = captions[i] || "Fresh from the shop";
      return (
        '<a class="ig-tile" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram post: ' + caption + '">' +
          '<img src="' + src + '" alt="' + caption + '" loading="lazy" ' +
               'data-fallback="' + BLOOM.config.fallbackImg + '" onerror="BLOOM.imgFallback(this)">' +
        '</a>'
      );
    }).join("");
  }

  /* ---------- email capture ---------- */
  function submitToNetlify(form, fields) {
    var body = new URLSearchParams(fields);
    return fetch(form.action || window.location.pathname, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json" },
      body: body
    });
  }

  function initForm() {
    var form = document.getElementById("capture-form");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("pl-name");
      var email = document.getElementById("pl-email");
      var error = document.getElementById("pl-error");
      var success = document.getElementById("pl-success");
      var formWrap = document.getElementById("capture-form-wrap");

      var errs = [];
      if (!name.value.trim()) errs.push("your name");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim())) errs.push("a valid email");

      if (errs.length) {
        error.classList.remove("hidden");
        error.textContent = "Almost there — please add " + errs.join(", ") + ".";
        success.classList.add("hidden");
        return;
      }

      var fields = {
        "form-name": form.getAttribute("name") || "mothers-day",
        name: name.value.trim(),
        email: email.value.trim(),
        zip: document.getElementById("pl-zip").value.trim()
      };

      var done = function () {
        error.classList.add("hidden");
        formWrap.classList.add("hidden");
        success.classList.remove("hidden");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      };

      submitToNetlify(form, fields)
        .then(done)
        .catch(done); // non-Netlify host / file:// : demo mode
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderCountdown(nextMothersDay());
    initInstagram();
    initForm();
    var year = document.getElementById("footer-year");
    if (year) year.textContent = new Date().getFullYear();
  });
})();
