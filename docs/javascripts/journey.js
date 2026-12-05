/* =====================================================================
   Azure SRE Agent MicroHack: journey.js (redesign proposal, Dec 2026)
   ---------------------------------------------------------------------
   Reflects the progress that progress.js already stores in the new
   components: journey rail, Home cards and hero button, left navigation,
   the "You're done when" counter, the gated "Mark complete" button,
   the goal panel in the right sidebar, and the Finish summary.

   It only READS progress. progress.js stays the only writer (and exposes the set as window.aetProgress),
   and the storage keys do not change (see docs/reference/privacy.md).
   Load it after progress.js:  extra_javascript: [..., javascripts/journey.js]
   ===================================================================== */
(function () {
  "use strict";

  var CHALLENGES = ["1", "2", "3", "4", "5", "6"];
  var LABELS = {};   // filled from the journey rail: { "3": "Controlled recovery", ... }

  /* ---- reading progress ------------------------------------------------
     progress.js keeps the set (saved in the browser, or for this tab only when storage is refused
     or not chosen yet) and exposes it as window.aetProgress. journey.js only reads it. */
  function completedSet() {
    return new Set(window.aetProgress ? window.aetProgress.completed() : []);
  }
  function persisted() { return !!(window.aetProgress && window.aetProgress.persisted()); }
  function where() { return persisted() ? "in this browser" : "in this tab only"; }
  function firstOpen(done) {
    for (var i = 0; i < CHALLENGES.length; i++) if (!done.has(CHALLENGES[i])) return CHALLENGES[i];
    return null;
  }
  function countDone(done) { return CHALLENGES.filter(function (c) { return done.has(c); }).length; }
  function setText(el, t) { if (el && el.textContent !== t) el.textContent = t; }   // avoids needless DOM mutations

  /* ---- journey rail ---------------------------------------------------- */
  function paintJourney(done) {
    var rail = document.querySelector(".mh-journey");
    if (!rail) return;
    var current = rail.getAttribute("data-current") || "";
    var order = ["setup", "meet-aetherion", "meet-agent"];
    var next = firstOpen(done);
    rail.querySelectorAll(".mh-journey__step[data-step]").forEach(function (li) {
      var key = li.getAttribute("data-step");
      var label = li.querySelector("a > span:last-child");
      if (label && /^\d$/.test(key)) LABELS[key] = (label.textContent || "").trim();
      var state = "";
      if (key === current) state = "current";
      else if (CHALLENGES.indexOf(key) > -1) state = done.has(key) ? "done" : (key === next && current.length > 1 && current !== "finish" ? "next" : "");
      else if (order.indexOf(key) > -1) {
        // Visiting a page does not mean its stage is done. Get ready shows done only once a challenge is complete
        // (which needs setup), and the same on every page.
        state = done.size > 0 ? "done" : "";
      }
      li.classList.remove("is-done", "is-current", "is-next");
      if (state) li.classList.add("is-" + state);
      var a = li.querySelector("a");
      if (a) { if (state === "current") a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current"); }
    });
    var n = countDone(done);
    rail.querySelectorAll("[data-mh-done-count]").forEach(function (el) { el.textContent = n + " of 6 done"; });
    rail.querySelectorAll(".mh-journey__summary .mh-meter > i").forEach(function (el) { el.style.width = Math.round(100 * n / 6) + "%"; });
  }

  /* ---- Home ------------------------------------------------------------ */
  function paintHome(done) {
    var next = firstOpen(done);
    document.querySelectorAll(".mh-ccard[data-challenge]").forEach(function (card) {
      var key = card.getAttribute("data-challenge");
      var status = card.querySelector(".mh-ccard__status");
      card.classList.toggle("is-done", done.has(key));
      card.classList.toggle("is-next", done.size > 0 && key === next);
      if (status) {
        status.innerHTML = done.has(key) ? '<span class="mh-chip mh-chip--done">Done</span>'
          : (done.size > 0 && key === next) ? '<span class="mh-chip mh-chip--next">Up next</span>' : "";
      }
    });
    var cta = document.querySelector("[data-mh-cta]");
    if (cta && done.size > 0) {
      var target = next ? document.querySelector('.mh-ccard[data-challenge="' + next + '"]') : null;
      if (target) {
        var title = (target.querySelector("h3") || {}).textContent || "";
        cta.setAttribute("href", target.getAttribute("href"));
        cta.firstChild.textContent = "Continue: Challenge " + next + " · " + title.trim() + " ";
      } else {
        cta.setAttribute("href", cta.getAttribute("data-mh-finish") || "challenges/finish/");
        cta.firstChild.textContent = "All six done: finish and switch off ";
      }
    }
    var resume = document.querySelector("[data-mh-resume]");
    if (resume) {
      var n = countDone(done);
      resume.hidden = n === 0;
      var bar = resume.querySelector(".mh-meter > i"); if (bar) bar.style.width = Math.round(100 * n / 6) + "%";
      var txt = resume.querySelector("[data-mh-resume-text]"); if (txt) txt.textContent = n + " of 6 challenges done · " + (persisted() ? "saved in this browser" : "this tab only");
    }
  }

  /* ---- left navigation: number badges and ticks --------------------------- */
  var NAV_KEYS = [
    [/getting-started\/environment\/?$/, "1", null], [/getting-started\/overview\/?$/, "2", null], [/getting-started\/sre-agent-fundamentals\/?$/, "3", null],
    [/challenges\/0?(\d)-[^/]*\/?$/, null, "challenge"], [/challenge-(\d)\.html$/, null, "challenge"],
    [/challenges\/extra-a[^/]*\/?$/, "A", null], [/challenges\/extra-b[^/]*\/?$/, "B", null]
  ];
  function paintNav(done) {
    document.querySelectorAll(".md-nav--primary a.md-nav__link[href]").forEach(function (a) {
      var href = a.getAttribute("href"), label = null, key = null;
      for (var i = 0; i < NAV_KEYS.length; i++) {
        var m = href.match(NAV_KEYS[i][0]);
        if (m) { label = NAV_KEYS[i][1] || m[1]; key = NAV_KEYS[i][2] ? m[1] : null; break; }
      }
      if (!label) return;
      if (!a.querySelector(".mh-nav-num")) {
        var b = document.createElement("span"); b.className = "mh-nav-num"; b.setAttribute("aria-hidden", "true"); b.textContent = label;
        a.insertBefore(b, a.firstChild);
      }
      if (key) a.classList.toggle("mh-nav-done", done.has(key));
    });
  }

  /* ---- challenge pages: counter, gate, goal panel ------------------------- */
  function doneCard() { return document.querySelector(".md-typeset .mh-done"); }
  function boxes(card) { return Array.prototype.slice.call(card.querySelectorAll(".task-list-item input[type=checkbox]")); }
  function completeButton(card) { return card.querySelector(".aet-complete-btn, .mh-complete"); }

  function ensureHead(card) {
    var head = card.querySelector(".mh-done__head");
    if (head) return head;
    var h = card.querySelector("h3, h4");
    if (!h) return null;
    head = document.createElement("div");
    head.className = "mh-done__head";
    h.parentNode.insertBefore(head, h);
    head.appendChild(h);
    return head;
  }

  function refreshCard() {
    var card = doneCard(); if (!card) return;
    var list = boxes(card), ticked = list.filter(function (b) { return b.checked; }).length, total = list.length;
    var head = ensureHead(card);
    if (head) {
      var chip = head.querySelector("[data-mh-ticked]");
      if (!chip) { chip = document.createElement("span"); chip.className = "mh-chip"; chip.setAttribute("data-mh-ticked", ""); chip.setAttribute("aria-live", "polite"); head.appendChild(chip); }
      setText(chip, ticked + " of " + total + " ticked");
      chip.classList.toggle("mh-chip--done", total > 0 && ticked === total);
    }
    var btn = completeButton(card);
    var already = btn && (btn.classList.contains("is-done") || btn.getAttribute("aria-pressed") === "true");
    if (btn && !already) {
      var locked = total > 0 && ticked < total;
      btn.disabled = locked;
      btn.setAttribute("aria-disabled", locked ? "true" : "false");
      var hint = card.querySelector(".mh-done__hint");
      if (!hint) { hint = document.createElement("span"); hint.className = "mh-done__hint"; btn.insertAdjacentElement("afterend", hint); }
      setText(hint, locked ? "Tick every item to unlock this button." : "Ready. Your progress is " + (persisted() ? "saved in this browser." : "kept in this tab until you reload or close it."));
    }
    var meter = document.querySelector(".mh-mission .mh-meter > i");
    if (meter) meter.style.width = (total ? Math.round(100 * ticked / total) : 0) + "%";
    var count = document.querySelector(".mh-mission [data-mh-mission-count]");
    setText(count, ticked + " of " + total + " ticked");
  }

  function missionPanel() {
    var head = document.querySelector(".mh-chead");
    var side = document.querySelector(".md-sidebar--secondary .md-sidebar__inner");
    if (!head || !side) return;
    var old = side.querySelector(".mh-mission"); if (old) old.remove();
    var panel = document.createElement("aside");
    panel.className = "mh-mission";
    panel.setAttribute("aria-label", "Your progress");
    panel.innerHTML = '<span class="mh-mission__label">Your progress</span>' +
      '<div class="mh-mission__row"><span>Done when</span><b data-mh-mission-count></b></div>' +
      '<div class="mh-meter"><i style="width:0"></i></div><div class="mh-mission__links"></div>';
    var links = panel.querySelector(".mh-mission__links");
    [["data-mh-shiftlog", "Shift log template"], ["data-mh-troubleshooting", "Troubleshooting"]].forEach(function (l) {
      var href = head && head.getAttribute(l[0]);
      if (!href) return;
      var a = document.createElement("a"); a.href = href; a.textContent = l[1]; links.appendChild(a);
    });
    side.insertBefore(panel, side.firstChild);
  }

  /* ---- Finish ------------------------------------------------------------ */
  function paintFinish(done) {
    var box = document.querySelector("[data-mh-summary]");
    if (!box) return;
    var n = countDone(done);
    var ring = box.querySelector(".mh-ring"); if (ring) ring.style.setProperty("--p", Math.round(100 * n / 6));
    var big = box.querySelector("[data-mh-summary-count]"); if (big) big.textContent = n + "/6";
    var msg = document.querySelector("[data-mh-summary-text]");
    if (msg) {
      var open = CHALLENGES.filter(function (c) { return !done.has(c); });
      msg.textContent = n === 6 ? "All six challenges are marked complete " + where() + "."
        : "You have marked " + n + " of 6 challenges complete. Still open: " + open.map(function (c) { return "Challenge " + c; }).join(", ") + ".";
    }
    document.querySelectorAll("[data-mh-when-complete]").forEach(function (el) { el.hidden = n < 6; });
    var ex = document.querySelector("[data-mh-extras-text]");
    if (ex && window.aetProgress && typeof window.aetProgress.extrasDone === "function") setText(ex, "Extras: " + window.aetProgress.extrasDone() + " of 2 done");
  }

  /* ---- keyboard access to the menu button (UX-009) ------------------------ */
  function drawerButton() {
    var label = document.querySelector('label.md-header__button[for="__drawer"]');
    var toggle = document.getElementById("__drawer");
    if (!label || !toggle || label.hasAttribute("tabindex")) return;   // already fixed elsewhere
    label.setAttribute("tabindex", "0");
    label.setAttribute("role", "button");
    label.setAttribute("aria-controls", "__drawer");
    var sync = function () { label.setAttribute("aria-expanded", toggle.checked ? "true" : "false"); };
    sync();
    toggle.addEventListener("change", sync);
    label.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle.checked = !toggle.checked; toggle.dispatchEvent(new Event("change")); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.checked) { toggle.checked = false; toggle.dispatchEvent(new Event("change")); label.focus(); }
    });
  }

  /* ---- wiring ------------------------------------------------------------ */
  function paint() {
    var done = completedSet();
    paintJourney(done); paintHome(done); paintNav(done); paintFinish(done);
    missionPanel(); refreshCard();
  }
  var drawerDone = false;
  function init() {
    if (!drawerDone) { drawerButton(); drawerDone = true; }   // the header survives instant navigation
    paint();
    var card = doneCard();
    if (card) {
      card.addEventListener("change", function (e) { if (e.target && e.target.type === "checkbox") refreshCard(); });
      // progress.js may render its button after this script runs: wait for it once, then stop watching.
      if (!completeButton(card) && window.MutationObserver) {
        var mo = new MutationObserver(function () { if (completeButton(card)) { mo.disconnect(); refreshCard(); } });
        mo.observe(card, { childList: true, subtree: true });
        setTimeout(function () { mo.disconnect(); }, 5000);
      }
      card.addEventListener("click", function (e) { if (e.target.closest(".aet-complete-btn, .mh-complete")) setTimeout(paint, 50); });
    }
  }
  window.addEventListener("storage", function (e) { if (!e.key || e.key.indexOf("msmicrohack:") === 0) paint(); });
  if (window.aetProgress) window.aetProgress.onChange(paint);     // repaint when a challenge is marked or the storage choice changes
  if (window.document$ && typeof window.document$.subscribe === "function") window.document$.subscribe(init);  // Material instant navigation
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
