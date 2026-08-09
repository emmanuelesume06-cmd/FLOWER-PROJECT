/* ============================================================
   Bloom & Co. — shop page
   Renders the product grid, handles occasion filters and
   add-to-cart. Preselects a filter via ?occasion= URL param.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  var currentFilter = "all";

  function productCard(p) {
    return (
      '<article class="product-card">' +
        '<div class="product-media">' +
          '<img src="' + p.img + '" alt="' + p.name + ' bouquet" loading="lazy" ' +
               'data-fallback="' + BLOOM.config.fallbackImg + '" onerror="BLOOM.imgFallback(this)">' +
          '<span class="occasion-tag">' + BLOOM.occasionLabel(p.occasion) + '</span>' +
        '</div>' +
        '<div class="product-body">' +
          '<h3>' + p.name + '</h3>' +
          '<p>' + p.desc + '</p>' +
          '<div class="price-row">' +
            '<span class="price">' + BLOOM.money(p.price) + '</span>' +
            '<button type="button" class="add-btn" data-add="' + p.id + '">Add to Cart</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function render() {
    var grid = document.getElementById("shop-grid");
    var count = document.getElementById("shop-count");
    if (!grid) return;

    var list = currentFilter === "all"
      ? BLOOM.products.slice()
      : BLOOM.products.filter(function (p) { return p.occasion === currentFilter; });

    grid.innerHTML = list.map(productCard).join("");
    if (count) count.textContent = list.length + (list.length === 1 ? " arrangement" : " arrangements");
  }

  function setFilter(f) {
    currentFilter = f;
    document.querySelectorAll(".chip[data-occasion]").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-occasion") === f);
    });
    render();
  }

  function init() {
    var grid = document.getElementById("shop-grid");
    if (!grid) return;

    var params = new URLSearchParams(window.location.search);
    var occ = params.get("occasion");
    if (occ && Object.prototype.hasOwnProperty.call(BLOOM.occasionLabels, occ)) {
      currentFilter = occ;
    }
    setFilter(currentFilter);

    document.querySelectorAll(".chip[data-occasion]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        setFilter(chip.getAttribute("data-occasion"));
      });
    });

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-add]");
      if (!btn) return;
      var p = BLOOM.byId(btn.getAttribute("data-add"));
      BLOOM.cart.add(p.id);
      BLOOM.showToast(p.name + " added to your cart 🌿");
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
