/* ============================================================
   Bloom & Co. — shopping cart
   Persistent via localStorage ("bloom-cart"). Renders the cart
   drawer, badge counts, quantity controls and subtotal.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  var KEY = "bloom-cart";
  var items = []; // [{ id, qty }]

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      items = raw ? JSON.parse(raw) : [];
    } catch (e) {
      items = [];
    }
  }
  function save() {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  function qtyOf(id) {
    var it = items.find(function (i) { return i.id === id; });
    return it ? it.qty : 0;
  }

  function count() {
    return items.reduce(function (sum, i) { return sum + i.qty; }, 0);
  }

  function subtotal() {
    return items.reduce(function (sum, i) {
      var p = BLOOM.byId(i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  }

  function add(id, qty) {
    qty = qty || 1;
    var it = items.find(function (i) { return i.id === id; });
    if (it) it.qty += qty;
    else items.push({ id: id, qty: qty });
    save();
    refresh();
  }

  function setQty(id, qty) {
    var it = items.find(function (i) { return i.id === id; });
    if (!it) return;
    it.qty = qty;
    if (it.qty <= 0) items = items.filter(function (i) { return i.id !== id; });
    save();
    refresh();
  }

  function remove(id) {
    items = items.filter(function (i) { return i.id !== id; });
    save();
    refresh();
  }

  function clear() {
    items = [];
    save();
    refresh();
  }

  /* ---------- rendering ---------- */

  function productLine(p, qty) {
    var lineTotal = p.price * qty;
    return (
      '<div class="cart-line" data-id="' + p.id + '">' +
        '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" ' +
             'data-fallback="' + BLOOM.config.fallbackImg + '" onerror="BLOOM.imgFallback(this)">' +
        '<div>' +
          '<div class="cl-name">' + p.name + '</div>' +
          '<div class="cl-price">' + BLOOM.money(p.price) + ' each</div>' +
          '<div class="qty">' +
            '<button type="button" data-act="dec" aria-label="Decrease quantity">−</button>' +
            '<span>' + qty + '</span>' +
            '<button type="button" data-act="inc" aria-label="Increase quantity">+</button>' +
          '</div>' +
          '<button type="button" class="remove-btn" data-act="remove">Remove</button>' +
        '</div>' +
        '<div class="cl-total">' + BLOOM.money(lineTotal) + '</div>' +
      '</div>'
    );
  }

  function emptyView() {
    return (
      '<div class="empty-cart">' +
        '<div class="big-flower">🌿</div>' +
        '<h3>Your cart is feeling light</h3>' +
        '<p>Add a bouquet or two — fresh flowers make everything better.</p>' +
        '<a href="shop.html" class="btn btn-primary mt-2">Browse Bouquets</a>' +
      '</div>'
    );
  }

  function freeShipHTML(sub) {
    var cfg = BLOOM.config;
    if (sub >= cfg.freeDeliveryOver) {
      return '<div class="free-ship-progress">🎉 You\'ve unlocked <strong>free delivery!</strong></div>';
    }
    var pct = Math.min(100, Math.round((sub / cfg.freeDeliveryOver) * 100));
    return (
      '<div class="free-ship-progress">Add ' + BLOOM.money(cfg.freeDeliveryOver - sub) +
      ' more for <strong>free delivery</strong>' +
      '<div class="bar"><span style="width:' + pct + '%"></span></div></div>'
    );
  }

  function refresh() {
    var countEl = document.getElementById("cart-count");
    var drawerItems = document.getElementById("drawer-items");
    var subtotalEl = document.getElementById("drawer-subtotal");

    var n = count();
    if (countEl) countEl.textContent = n > 0 ? String(n) : "";

    if (drawerItems) {
      var sub = subtotal();
      if (items.length === 0) {
        drawerItems.innerHTML = emptyView();
      } else {
        drawerItems.innerHTML =
          items.map(function (i) {
            var p = BLOOM.byId(i.id);
            return p ? productLine(p, i.qty) : "";
          }).join("") +
          '<div style="margin-top:14px">' + freeShipHTML(sub) + '</div>';
      }
      if (subtotalEl) subtotalEl.textContent = BLOOM.money(sub);
    }
  }

  /* ---------- drawer open/close ---------- */

  function openDrawer() {
    var drawer = document.getElementById("cart-drawer");
    var overlay = document.getElementById("drawer-overlay");
    refresh();
    if (drawer) drawer.classList.add("open");
    if (overlay) overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    var drawer = document.getElementById("cart-drawer");
    var overlay = document.getElementById("drawer-overlay");
    if (drawer) drawer.classList.remove("open");
    if (overlay) overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    var drawer = document.getElementById("cart-drawer");
    if (!drawer) return;

    document.getElementById("cart-open").addEventListener("click", openDrawer);
    var closeBtn = document.getElementById("drawer-close");
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    var overlay = document.getElementById("drawer-overlay");
    if (overlay) overlay.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeDrawer();
    });

    drawer.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-act]");
      if (!btn) return;
      var line = btn.closest(".cart-line");
      if (!line) return;
      var id = line.getAttribute("data-id");
      var act = btn.getAttribute("data-act");
      if (act === "inc") setQty(id, qtyOf(id) + 1);
      else if (act === "dec") setQty(id, qtyOf(id) - 1);
      else if (act === "remove") remove(id);
    });
  }

  BLOOM.cart = {
    add: add,
    setQty: setQty,
    remove: remove,
    clear: clear,
    count: count,
    subtotal: subtotal,
    items: function () { return items.slice(); },
    refresh: refresh,
    openDrawer: openDrawer,
    closeDrawer: closeDrawer,
    bindEvents: bindEvents
  };

  load();
})();
