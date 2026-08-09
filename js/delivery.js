/* ============================================================
   Bloom & Co. — delivery + zip code logic
   - Zip checker validates against the service-area list (data.js)
   - Same-day scheduling: orders placed before the local cutoff
     hour (2pm by default) can be delivered today
   ============================================================ */

window.BLOOM = window.BLOOM || {};

(function () {
  "use strict";

  var cfg = BLOOM.config;

  function normalizeZip(v) {
    return String(v || "").trim().replace(/\D/g, "").slice(0, 5);
  }

  /* Returns { ok: true } or { ok: false, reason: "invalid" | "uncovered" } */
  BLOOM.checkZip = function (value) {
    var zip = normalizeZip(value);
    if (zip.length !== 5) return { ok: false, reason: "invalid" };
    if (BLOOM.serviceZips.indexOf(zip) === -1) return { ok: false, reason: "uncovered" };
    return { ok: true, zip: zip };
  };

  /* Current same-day status.
     Returns { sameDay: bool, cutoffHour, cutoffLabel, nextLabel } */
  BLOOM.sameDayStatus = function () {
    var now = new Date();
    var hour = now.getHours() + now.getMinutes() / 60;
    var cutoff = cfg.sameDayCutoffHour;
    var sameDay = hour < cutoff;

    var cutoff12 = cutoff > 12 ? (cutoff - 12) + ":00pm" : cutoff + ":00am";
    var next = new Date(now);
    next.setDate(next.getDate() + 1);

    return {
      sameDay: sameDay,
      cutoffHour: cutoff,
      cutoffLabel: cutoff12,
      nextLabel: next.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })
    };
  };

  /* Earliest deliverable day label given current time:
     "Today" (same-day), "Tomorrow", or a weekday name */
  BLOOM.earliestDay = function () {
    var st = BLOOM.sameDayStatus();
    if (st.sameDay) return "Today";
    var now = new Date();
    var next = new Date(now);
    next.setDate(next.getDate() + 1);
    return next.toLocaleDateString(undefined, { weekday: "long" });
  };
})();
