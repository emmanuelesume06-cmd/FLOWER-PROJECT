/* ============================================================
   Bloom & Co. — checkout
   Order summary, delivery method (pickup / delivery),
   zip-code validation, same-day scheduling with cutoff logic,
   payment placeholder (Stripe at launch) and order success.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  var cfg = BLOOM.config;
  var state = {
    method: "delivery",
    zipValid: false,
    zip: null
  };

  var els = {};

  /* ---------- helpers ---------- */

  function iso(d) {
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }

  function earliestDate() {
    var d = new Date();
    if (!BLOOM.sameDayStatus().sameDay) d.setDate(d.getDate() + 1);
    return d;
  }

  function deliveryFee(sub) {
    if (state.method !== "delivery") return 0;
    if (sub >= cfg.freeDeliveryOver) return 0;
    return cfg.deliveryFee;
  }

  /* ---------- rendering ---------- */

  function lineHTML(p, qty) {
    return (
      '<div class="cart-line" data-id="' + p.id + '">' +
        '<img src="' + p.img + '" alt="' + p.name + '" data-fallback="' + cfg.fallbackImg + '" onerror="BLOOM.imgFallback(this)">' +
        '<div>' +
          '<div class="cl-name">' + p.name + '</div>' +
          '<div class="cl-price">' + BLOOM.money(p.price) + ' each</div>' +
          '<div class="qty">' +
            '<button type="button" data-act="dec" aria-label="Decrease quantity">−</button>' +
            '<span>' + qty + '</span>' +
            '<button type="button" data-act="inc" aria-label="Increase quantity">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cl-total">' + BLOOM.money(p.price * qty) + '</div>' +
      '</div>'
    );
  }

  function renderSummary() {
    var items = BLOOM.cart.items();
    var sub = BLOOM.cart.subtotal();
    var fee = deliveryFee(sub);
    var total = sub + fee;

    els.lines.innerHTML = items.map(function (i) {
      var p = BLOOM.byId(i.id);
      return p ? lineHTML(p, i.qty) : "";
    }).join("");

    els.subtotal.textContent = BLOOM.money(sub);
    els.feeRow.classList.toggle("hidden", state.method !== "delivery");
    els.feeNote.textContent = fee === 0 && state.method === "delivery" && sub < cfg.freeDeliveryOver
      ? "Free delivery over " + BLOOM.money(cfg.freeDeliveryOver)
      : (sub >= cfg.freeDeliveryOver && state.method === "delivery" ? "Free delivery — order over " + BLOOM.money(cfg.freeDeliveryOver) : "");
    els.fee.textContent = fee === 0 ? "Free" : BLOOM.money(fee);
    els.total.textContent = BLOOM.money(total);

    // same-day status line
    var eta = "—";
    if (state.method === "delivery") {
      if (state.zipValid) {
        var d = new Date(els.dateInput.value);
        if (!isNaN(d.getTime())) {
          eta = iso(d) === iso(new Date()) ? "Today (same-day)" :
                iso(d) === iso(new Date(Date.now() + 86400000)) ? "Tomorrow" :
                d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
        }
      } else {
        eta = "Enter zip to confirm";
      }
    } else {
      eta = "Pickup at the shop";
    }
    els.eta.textContent = eta;
  }

  function renderDateOptions() {
    var st = BLOOM.sameDayStatus();
    var todayRadio = document.getElementById("date-today");
    var todayLabel = document.getElementById("date-today-label");

    if (st.sameDay) {
      todayRadio.disabled = false;
      todayLabel.querySelector(".rc-sub").textContent = "Delivered this evening · order before " + st.cutoffLabel;
      todayLabel.classList.remove("disabled-opt");
    } else {
      todayRadio.disabled = true;
      todayLabel.querySelector(".rc-sub").textContent = "Closed — same-day cutoff was " + st.cutoffLabel;
      todayLabel.classList.add("disabled-opt");
      if (todayRadio.checked) {
        var tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        els.dateInput.value = iso(tomorrow);
        var tmr = document.querySelector('input[name="delivery-date"][value="tomorrow"]');
        if (tmr) tmr.checked = true;
      }
    }

    var min = earliestDate();
    els.dateInput.min = iso(min);
    els.dateInput.value = els.dateInput.value || iso(min);

    // default selection to earliest available
    if (!document.querySelector('input[name="delivery-date"]:checked')) {
      if (st.sameDay) {
        todayRadio.checked = true;
      } else {
        var tmr = document.querySelector('input[name="delivery-date"][value="tomorrow"]');
        if (tmr) tmr.checked = true;
      }
    }
  }

  function renderEmpty() {
    els.checkoutLayout.innerHTML =
      '<div class="panel center" style="grid-column:1/-1;text-align:center">' +
        '<div class="big-flower">🌿</div>' +
        '<h2>Your cart is empty</h2>' +
        '<p class="lede" style="margin:10px auto 22px">Add a bouquet or two before checking out.</p>' +
        '<a href="shop.html" class="btn btn-primary">Browse Bouquets</a>' +
      '</div>';
    els.summaryPanel.classList.add("hidden");
  }

  /* ---------- zip validation ---------- */

  function validateZip(silent) {
    var res = BLOOM.checkZip(els.zipInput.value);
    var msg = els.zipResult;

    if (res.ok) {
      state.zipValid = true;
      state.zip = res.zip;
      msg.className = "zip-result ok";
      msg.textContent = "✓ " + res.zip + " is in our same-day delivery area!";
      els.deliveryBlock.classList.remove("zip-invalid");
      renderSummary();
    } else if (res.reason === "invalid") {
      state.zipValid = false;
      msg.className = "zip-result no";
      msg.textContent = "Please enter a valid 5-digit zip code.";
      if (!silent) els.deliveryBlock.classList.add("zip-invalid");
    } else {
      state.zipValid = false;
      msg.className = "zip-result no";
      msg.textContent = "Sorry — we don't deliver to " + els.zipInput.value.trim() + " yet. Choose pickup, or call " + cfg.phone + ".";
      if (!silent) els.deliveryBlock.classList.add("zip-invalid");
    }
    return state.zipValid;
  }

  /* ---------- payment ---------- */

  function formatCard(e) {
    var v = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = v.replace(/(\d{4})(?=\d)/g, "$1 ");
  }
  function formatExpiry(e) {
    var v = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
    e.target.value = v;
  }

  /* ---------- place order ---------- */

  function showErrors() {
    var errs = [];
    if (!els.name.value.trim()) errs.push("your name");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(els.email.value.trim())) errs.push("a valid email");
    if (els.phone.value.replace(/\D/g, "").length < 7) errs.push("a phone number");

    if (state.method === "delivery") {
      if (!state.zipValid) errs.push("a valid delivery zip code");
      if (!els.address.value.trim()) errs.push("a street address");
    }

    var cardDigits = els.card.value.replace(/\D/g, "");
    if (cardDigits.length < 15) errs.push("a card number");
    if (!/^\d{2}\/\d{2}$/.test(els.expiry.value.trim())) errs.push("the card expiry");
    if (els.cvc.value.replace(/\D/g, "").length < 3) errs.push("the CVC");

    if (errs.length) {
      els.formError.classList.remove("hidden");
      els.formError.textContent = "Almost there — please add " + errs.join(", ") + ".";
      els.formError.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    els.formError.classList.add("hidden");
    return true;
  }

  function placeOrder() {
    if (!showErrors()) return;

    els.placeBtn.disabled = true;
    els.placeBtn.textContent = "Placing your order…";

    setTimeout(function () {
      var items = BLOOM.cart.items();
      var sub = BLOOM.cart.subtotal();
      var fee = deliveryFee(sub);
      var orderNum = "BNC-" + Math.floor(1000 + Math.random() * 9000);
      var eta = els.eta.textContent;

      BLOOM.cart.clear();

      els.checkoutLayout.classList.add("hidden");
      els.summaryPanel.classList.add("hidden");
      var success = document.getElementById("order-success");
      success.classList.remove("hidden");
      document.getElementById("order-number").textContent = orderNum;
      document.getElementById("order-eta").textContent = state.method === "delivery" ? eta : "Pickup at " + cfg.address;
      document.getElementById("order-total").textContent = BLOOM.money(sub + fee);
      document.getElementById("order-count").textContent = items.reduce(function (s, i) { return s + i.qty; }, 0);
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 1300);
  }

  /* ---------- init ---------- */

  function cacheEls() {
    els = {
      checkoutLayout: document.getElementById("checkout-layout"),
      summaryPanel: document.getElementById("summary-panel"),
      lines: document.getElementById("checkout-lines"),
      subtotal: document.getElementById("summary-subtotal"),
      feeRow: document.getElementById("summary-fee-row"),
      fee: document.getElementById("summary-fee"),
      feeNote: document.getElementById("summary-fee-note"),
      total: document.getElementById("summary-total"),
      eta: document.getElementById("summary-eta"),
      zipInput: document.getElementById("delivery-zip"),
      zipResult: document.getElementById("delivery-zip-result"),
      deliveryBlock: document.getElementById("delivery-block"),
      name: document.getElementById("c-name"),
      phone: document.getElementById("c-phone"),
      email: document.getElementById("c-email"),
      address: document.getElementById("c-address"),
      card: document.getElementById("cc-number"),
      expiry: document.getElementById("cc-expiry"),
      cvc: document.getElementById("cc-cvc"),
      dateInput: document.getElementById("delivery-date"),
      placeBtn: document.getElementById("place-order"),
      formError: document.getElementById("checkout-error")
    };
  }

  function init() {
    cacheEls();
    if (!els.checkoutLayout) return;

    // quick-buy support: ?product=<id> adds the item and goes straight here
    var params = new URLSearchParams(window.location.search);
    var pid = params.get("product");
    if (pid && BLOOM.byId(pid) && BLOOM.cart.count() === 0) {
      BLOOM.cart.add(pid, 1);
    }

    if (BLOOM.cart.count() === 0) {
      renderEmpty();
      return;
    }

    renderDateOptions();
    renderSummary();

    // delivery method toggle
    document.querySelectorAll('input[name="method"]').forEach(function (r) {
      r.addEventListener("change", function () {
        state.method = r.value;
        document.querySelectorAll(".radio-card").forEach(function (c) {
          c.classList.toggle("selected", c.querySelector("input").checked);
        });
        var isDelivery = state.method === "delivery";
        els.deliveryBlock.classList.toggle("hidden", !isDelivery);
        if (isDelivery && !state.zipValid) validateZip(true);
        renderSummary();
      });
    });

    // zip validation
    els.zipInput.addEventListener("blur", function () { if (els.zipInput.value.trim()) validateZip(false); });
    els.zipInput.addEventListener("input", function () {
      if (els.zipInput.value.replace(/\D/g, "").length === 5) validateZip(false);
    });
    var zipBtn = document.getElementById("zip-check-btn");
    if (zipBtn) zipBtn.addEventListener("click", function () { validateZip(false); });

    // date change
    els.dateInput.addEventListener("change", renderSummary);
    document.querySelectorAll('input[name="delivery-date"]').forEach(function (r) {
      r.addEventListener("change", function () {
        if (r.value === "scheduled") {
          els.dateInput.focus();
        } else {
          var d = r.value === "today" ? new Date() : new Date(Date.now() + 86400000);
          els.dateInput.value = iso(d);
        }
        renderSummary();
      });
    });

    // qty controls in summary
    els.lines.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-act]");
      if (!btn) return;
      var line = btn.closest(".cart-line");
      var id = line.getAttribute("data-id");
      var cur = BLOOM.cart.items().filter(function (i) { return i.id === id; })[0];
      if (!cur) return;
      var act = btn.getAttribute("data-act");
      if (act === "inc") BLOOM.cart.setQty(id, cur.qty + 1);
      else if (act === "dec") BLOOM.cart.setQty(id, cur.qty - 1);
      if (BLOOM.cart.count() === 0) renderEmpty();
      else renderSummary();
    });

    // payment formatting
    els.card.addEventListener("input", formatCard);
    els.expiry.addEventListener("input", formatExpiry);
    els.cvc.addEventListener("input", function (e) {
      e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
    });

    els.placeBtn.addEventListener("click", placeOrder);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
