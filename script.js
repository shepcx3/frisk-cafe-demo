/* Frisk Café — demo concept. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        toggle.focus();
      }
    });
  }

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu tabs (WAI-ARIA tabs pattern) ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu-tabs [role="tab"]'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") next = tabs[0];
      else if (e.key === "End") next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });
  // Links like "#menu-lunch" open the matching tab
  document.querySelectorAll('a[href^="#menu-"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var tab = document.querySelector('[aria-controls="' + a.getAttribute("href").slice(1) + '"]');
      if (tab) selectTab(tab, false);
    });
  });

  /* ---------- Hours: highlight today + open/closed status (café's local time) ---------- */
  // TODO: confirm hours with owner. Format: day index (0 = Sunday) -> [open, close] in minutes.
  var HOURS = { 1: [540, 960], 2: [540, 960], 3: [540, 960], 4: [540, 960], 5: [540, 960] };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function cafeNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Toronto", weekday: "short", hour: "numeric", minute: "numeric", hour12: false
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
      var hour = parseInt(map.hour, 10) % 24;
      return { day: day, minutes: hour * 60 + parseInt(map.minute, 10) };
    } catch (err) {
      var d = new Date();
      return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function fmt(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    var suffix = h >= 12 ? "pm" : "am";
    h = h % 12 || 12;
    return h + (m ? ":" + String(m).padStart(2, "0") : "") + " " + suffix;
  }
  function nextOpening(day) {
    for (var i = 1; i <= 7; i++) {
      var d = (day + i) % 7;
      if (HOURS[d]) return (i === 1 ? "tomorrow" : DAYS[d]) + " at " + fmt(HOURS[d][0]);
    }
    return "";
  }

  var now = cafeNow();
  var todayRow = document.querySelector('#hours-table tr[data-day="' + now.day + '"]');
  if (todayRow) {
    todayRow.classList.add("is-today");
    todayRow.setAttribute("aria-current", "date");
  }
  var status = document.getElementById("open-status");
  if (status) {
    var h = HOURS[now.day];
    if (h && now.minutes >= h[0] && now.minutes < h[1]) {
      status.textContent = "Open now · until " + fmt(h[1]);
      status.classList.add("is-open");
    } else if (h && now.minutes < h[0]) {
      status.textContent = "Closed now · opens today at " + fmt(h[0]);
    } else {
      status.textContent = "Closed now · opens " + nextOpening(now.day);
    }
  }

  /* ---------- Catering form (DEMO: sends no data) ---------- */
  var form = document.getElementById("catering-form");
  if (form) {
    var success = document.getElementById("form-success");
    var required = [
      { input: form.querySelector("#cf-name"), error: document.getElementById("cf-name-err") },
      { input: form.querySelector("#cf-email"), error: document.getElementById("cf-email-err") }
    ];
    required.forEach(function (r) {
      r.input.setAttribute("aria-describedby", r.error.id);
      r.input.addEventListener("input", function () {
        if (r.input.checkValidity()) { r.error.hidden = true; r.input.removeAttribute("aria-invalid"); }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault(); // Demo only: nothing leaves the browser.
      var firstBad = null;
      required.forEach(function (r) {
        var ok = r.input.value.trim() !== "" && r.input.checkValidity();
        r.error.hidden = ok;
        if (ok) r.input.removeAttribute("aria-invalid");
        else { r.input.setAttribute("aria-invalid", "true"); if (!firstBad) firstBad = r.input; }
      });
      if (firstBad) { firstBad.focus(); success.hidden = true; return; }

      success.textContent = "Thanks! On the live site this goes straight to Katy.";
      success.hidden = false;
      form.reset();
      success.focus();
    });
  }

  /* ---------- Gentle reveal on scroll ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".section-head, .menu-panel, .cookie-card, .cruise-card, .catering-form, .katy-inner > *, .truck-card, .review, .visit-map");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }
})();
