/* ============================================================
   Bloom & Co. — homepage interactions
   Featured products grid, Instagram feed grid, zip checker.
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  function productCard(p) {
    return (
      '<article class="product-card">' +
        '<a class="product-media" href="checkout.html?product=' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + p.name + ' bouquet" loading="lazy" ' +
               'data-fallback="' + BLOOM.config.fallbackImg + '" onerror="BLOOM.imgFallback(this)">' +
          '<span class="occasion-tag">' + BLOOM.occasionLabel(p.occasion) + '</span>' +
        '</a>' +
        '<div class="product-body">' +
          '<h3><a href="checkout.html?product=' + p.id + '" style="color:inherit">' + p.name + '</a></h3>' +
          '<p>' + p.desc + '</p>' +
          '<div class="price-row">' +
            '<span class="price">' + BLOOM.money(p.price) + '</span>' +
            '<button type="button" class="add-btn" data-add="' + p.id + '">Add to Cart</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function initFeatured() {
    var grid = document.getElementById("featured-grid");
    if (!grid) return;
    var featured = BLOOM.products.filter(function (p) { return p.featured; });
    grid.innerHTML = featured.map(productCard).join("");
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-add]");
      if (!btn) return;
      var p = BLOOM.byId(btn.getAttribute("data-add"));
      BLOOM.cart.add(p.id);
      BLOOM.showToast(p.name + " added to your cart 🌿");
    });
  }

  function initInstagram() {
    var grid = document.getElementById("ig-grid");
    if (!grid) return;
    grid.innerHTML = BLOOM.instagram.map(function (src, i) {
      var caption = BLOOM.instagramCaptions[i % BLOOM.instagramCaptions.length];
      return (
        '<a class="ig-tile" href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram post: ' + caption + '">' +
          '<img src="' + src + '" alt="' + caption + '" loading="lazy" ' +
               'data-fallback="' + BLOOM.config.fallbackImg + '" onerror="BLOOM.imgFallback(this)">' +
          '<div class="ig-meta">' +
            '<span>♥ ' + (120 + i * 37) + '</span>' +
            '<span>💬 ' + (8 + i * 3) + '</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  function initZipChecker() {
    var form = document.getElementById("zip-form");
    if (!form) return;
    var input = document.getElementById("zip-input");
    var result = document.getElementById("zip-result");

    function show(html, cls) {
      result.className = "zip-result" + (cls ? " " + cls : "");
      result.innerHTML = html;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var res = BLOOM.checkZip(input.value);
      if (res.ok) {
        show("✓ Great news — we deliver to <strong>" + res.zip + "</strong>! Order before 2pm for same-day delivery.", "ok");
        BLOOM.showToast("You're in our delivery area!");
      } else if (res.reason === "invalid") {
        show("Please enter a 5-digit zip code.", "no");
      } else {
        show("We're sorry — we don't deliver to <strong>" + input.value.trim() + "</strong> yet. <small>We're expanding all the time — check back soon, or call us at " + BLOOM.config.phone + " to arrange pickup.</small>", "no");
      }
    });
    input.addEventListener("input", function () { result.className = "zip-result"; result.innerHTML = ""; });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initFeatured();
    initInstagram();
    initZipChecker();
  });
})();
