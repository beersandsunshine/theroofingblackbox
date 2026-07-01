/* ============================================================
   The Roofing Black Box — interactions
   - Renders the à la carte service menu from BLACKBOX_SERVICES
   - Filter pills + pick/bundle selection
   - Online Presence Scorecard (maps weak spots -> services)
   - Scroll-reveal fade-ups (reduced-motion aware)
   ============================================================ */
(function () {
  "use strict";
  var SERVICES = window.BLACKBOX_SERVICES || [];
  var byId = {};
  SERVICES.forEach(function (s) { byId[s.id] = s; });

  /* ---------- render service menu ---------- */
  var grid = document.getElementById("svc-grid");
  var picked = {}; // id -> true

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function serviceCard(s) {
    var el = document.createElement("article");
    el.className = "svc reveal";
    el.id = "service-" + s.id;
    el.setAttribute("data-id", s.id);
    el.setAttribute("data-picked", "false");

    var link = s.href
      ? '<a class="svc-link" href="' + esc(s.href) + '" target="_blank" rel="noopener">' +
        esc(s.linkText || "Learn more") + ' <span aria-hidden="true">&rarr;</span></a>'
      : "";

    el.innerHTML =
      '<button class="pick" type="button" aria-pressed="false" ' +
        'aria-label="Add ' + esc(s.title) + ' to your bundle">&#10003;</button>' +
      '<div class="top">' +
        '<span class="glyph" aria-hidden="true">' + esc(s.n) + '</span>' +
        '<span class="tag">' + esc(s.tag) + '</span>' +
      '</div>' +
      '<h3>' + esc(s.title) + '</h3>' +
      '<p class="blurb">' + esc(s.blurb) + '</p>' +
      '<ul>' + s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join("") + '</ul>' +
      link +
      '<p class="outcome">' + esc(s.outcome) + '</p>';

    var pickBtn = el.querySelector(".pick");
    pickBtn.addEventListener("click", function () { togglePick(s.id); });
    return el;
  }

  if (grid) {
    SERVICES.forEach(function (s) { grid.appendChild(serviceCard(s)); });
  }

  /* ---------- pick / bundle ---------- */
  function togglePick(id) {
    picked[id] = !picked[id];
    var card = document.getElementById("service-" + id);
    if (card) {
      card.setAttribute("data-picked", picked[id] ? "true" : "false");
      var btn = card.querySelector(".pick");
      if (btn) btn.setAttribute("aria-pressed", picked[id] ? "true" : "false");
    }
    updateCart();
  }

  function pickedIds() {
    return SERVICES.map(function (s) { return s.id; }).filter(function (id) { return picked[id]; });
  }

  function updateCart() {
    var ids = pickedIds();
    var count = document.getElementById("cart-count");
    var names = document.getElementById("cart-names");
    if (count) count.innerHTML = ids.length === 0
      ? "Pick the services you want"
      : "You picked <b>" + ids.length + "</b> service" + (ids.length === 1 ? "" : "s");
    if (names) names.textContent = ids.length
      ? ids.map(function (id) { return byId[id].title; }).join(" · ")
      : "Select one, or bundle all eight — it's built to mix and match.";
  }
  updateCart();

  /* select all / clear */
  var selAll = document.getElementById("select-all");
  if (selAll) selAll.addEventListener("click", function () {
    var target = pickedIds().length !== SERVICES.length; // true = pick all, false = clear
    SERVICES.forEach(function (s) {
      if (!!picked[s.id] !== target) togglePick(s.id);
    });
    selAll.textContent = target ? "Clear all" : "Bundle all 8";
  });

  /* ---------- filter pills ---------- */
  var pills = Array.prototype.slice.call(document.querySelectorAll(".pill[data-filter]"));
  pills.forEach(function (p) {
    p.addEventListener("click", function () {
      pills.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      p.setAttribute("aria-pressed", "true");
      var f = p.getAttribute("data-filter");
      SERVICES.forEach(function (s) {
        var card = document.getElementById("service-" + s.id);
        if (!card) return;
        var show = f === "all" || (f === "get-found" && ["website", "branding", "seo", "leads"].indexOf(s.id) > -1)
          || (f === "close-jobs" && ["estimate", "proposals", "financing"].indexOf(s.id) > -1)
          || (f === "grow" && ["leads", "referral", "seo"].indexOf(s.id) > -1);
        card.style.display = show ? "" : "none";
      });
    });
  });

  /* ============================================================
     Online Presence Scorecard
     ============================================================ */
  var QUESTIONS = [
    { q: "When you Google \"roofer near me\" in your area, are you on the first page?", fix: "seo" },
    { q: "Do you have a modern, mobile-friendly website with an instant quote form?", fix: "website" },
    { q: "Do you have 25+ Google reviews with a 4.5★+ rating?", fix: "seo" },
    { q: "Does your branding look consistent from truck to proposal?", fix: "branding" },
    { q: "Can homeowners see monthly financing on your quotes?", fix: "financing" },
    { q: "Do you send a professional proposal the same day you inspect?", fix: "proposals" },
    { q: "Do you have a steady, predictable flow of new leads each week?", fix: "leads" },
    { q: "Do past customers actively refer you new jobs?", fix: "referral" }
  ];

  var answers = {}; // index -> "yes"/"no"
  var qList = document.getElementById("scorecard-questions");
  if (qList) {
    QUESTIONS.forEach(function (item, i) {
      var row = document.createElement("div");
      row.className = "q";
      row.innerHTML =
        '<div class="qtext">' + esc(item.q) + '</div>' +
        '<div class="yn" role="group" aria-label="' + esc(item.q) + '">' +
          '<button type="button" data-v="yes" aria-pressed="false">Yes</button>' +
          '<button type="button" data-v="no" aria-pressed="false">No</button>' +
        '</div>';
      var btns = row.querySelectorAll("button");
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          answers[i] = b.getAttribute("data-v");
          btns.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
        });
      });
      qList.appendChild(row);
    });
  }

  var scoreBtn = document.getElementById("score-btn");
  if (scoreBtn) scoreBtn.addEventListener("click", function () {
    // Unanswered questions count as gaps (a "no" for scoring purposes).
    var yes = 0, gaps = [];
    QUESTIONS.forEach(function (item, i) {
      if (answers[i] === "yes") yes++;
      else gaps.push(item.fix);
    });
    var pct = Math.round((yes / QUESTIONS.length) * 100);

    var numEl = document.getElementById("score-num");
    numEl.textContent = pct;
    numEl.className = "score-num" + (pct >= 75 ? " good" : pct >= 45 ? " mid" : "");

    var head = document.getElementById("score-msg");
    var title, msg;
    if (pct >= 75) { title = "You're ahead of the pack."; msg = "Strong presence. Tighten the last few gaps below and you'll be the obvious choice in your market."; }
    else if (pct >= 45) { title = "You're leaking jobs."; msg = "The bones are there, but homeowners are finding reasons to call the other guy. Here's where to plug the holes."; }
    else { title = "You're invisible online."; msg = "Right now, the roofer who shows up online is winning your jobs. The good news: every gap below is fixable."; }
    head.innerHTML = "<h3>" + esc(title) + "</h3><p>" + esc(msg) + "</p>";

    // dedupe recommendations, keep order
    var seen = {}, recs = [];
    gaps.forEach(function (id) { if (!seen[id] && byId[id]) { seen[id] = 1; recs.push(byId[id]); } });
    var recBox = document.getElementById("score-recs");
    if (recs.length === 0) {
      recBox.innerHTML = '<h4>No gaps found</h4><div class="rec"><span class="glyph gold" aria-hidden="true">&#10003;</span><span>Nothing obvious to fix — let\'s talk about scaling what\'s working.</span></div>';
    } else {
      recBox.innerHTML = "<h4>What to fix first</h4>" + recs.map(function (s) {
        return '<div class="rec">' +
          '<span class="glyph" aria-hidden="true">' + esc(s.n) + '</span>' +
          '<span><b>' + esc(s.title) + '</b> — ' + esc(s.blurb) + '</span>' +
        '</div>';
      }).join("");
    }

    var out = document.getElementById("score-out");
    out.classList.add("show");
    out.setAttribute("tabindex", "-1");
    out.focus({ preventScroll: true });
    out.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "nearest" });
  });

  /* ============================================================
     Scroll-reveal fade-ups
     ============================================================ */
  function prefersReduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReduced() || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* mobile-safe year */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
