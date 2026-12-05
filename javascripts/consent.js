// Cookie / browser-storage consent for the workshop site (issue #62).
//
// The site has no backend and no third-party analytics. The only storage it uses
// is localStorage for progress tracking, so this gates that rather than cookies.
// Exposes window.aetConsent so progress.js can ask before it writes anything.
(function () {
  "use strict";

  var KEY = "msmicrohack:consent:v1";
  var VERSION = 1;
  // Written by us for progress tracking. The theme also saves the light/dark setting
  // (an ".__palette" key under the site base path) on every page load, before any
  // choice, so it is not ours to switch off: the notice and the privacy page say so,
  // and "Reject" leaves it alone.
  var FUNCTIONAL_KEYS = ["msmicrohack:progress:v1", "msmicrohack:checks:v1", "msmicrohack:seen-intro"];

  var state = null;      // null = no decision recorded yet
  var listeners = [];
  var returnTo = null;   // the element that had focus when the notice opened

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      // A version bump invalidates the old choice and re-asks.
      if (!parsed || parsed.v !== VERSION) return null;
      return { functional: !!parsed.functional, ts: parsed.ts };
    } catch (e) { return null; }
  }

  function write(functional) {
    state = { functional: !!functional, ts: new Date().toISOString() };
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: VERSION, functional: state.functional, ts: state.ts }));
    } catch (e) { /* storage blocked entirely - the choice applies for this session */ }
    if (!state.functional) forget();
    listeners.forEach(function (fn) { try { fn(state); } catch (e) {} });
  }

  function forget() {
    FUNCTIONAL_KEYS.forEach(function (k) {
      try { localStorage.removeItem(k); } catch (e) {}
    });
  }

  function allows(category) {
    if (category === "essential") return true;
    return !!(state && state.functional);
  }

  // ---- UI ------------------------------------------------------------------

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  // restoreFocus: true puts focus back where it was before the notice opened (or on the control
  // that opened it from the privacy page).
  function close(restoreFocus) {
    var existing = document.querySelector(".aet-consent");
    if (!existing) return;
    var restore = existing.getAttribute("data-restore-focus");
    existing.remove();
    if (!restoreFocus) return;
    var target = (restore && document.getElementById(restore)) || returnTo;
    returnTo = null;
    if (target && document.contains(target) && typeof target.focus === "function") {
      try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
      // focus() above does not scroll, so bring the control back into view if the page moved meanwhile
      var box = target.closest(".task-list-item") || target;
      var r = box.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) box.scrollIntoView({ block: "center" });
    }
  }

  function focusOrigin() {
    var a = document.activeElement;
    return a && a !== document.body && !a.closest(".aet-consent") ? a : null;
  }

  function render(opts) {
    // A re-render from inside the notice (Manage preferences) keeps the original focus target.
    if (!document.querySelector(".aet-consent")) returnTo = focusOrigin();
    close(false);
    opts = opts || {};

    var box = el("div", "aet-consent");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-labelledby", "aet-consent-title");
    box.setAttribute("aria-describedby", "aet-consent-desc");
    if (opts.restoreFocus) box.setAttribute("data-restore-focus", opts.restoreFocus);

    var detailsOpen = !!opts.manage;

    box.appendChild(el("h2", "aet-consent-title", "Cookies and browser storage"));
    var title = box.querySelector(".aet-consent-title");
    title.id = "aet-consent-title";
    title.tabIndex = -1;                                            // focus lands here, so nothing is accepted by accident

    box.appendChild(el("p", "aet-consent-desc",
      "This site keeps your progress in your own browser: no account, no tracking. " +
      "If you reject, your progress lasts only until you reload or close this tab. " +
      "The theme saves your light or dark setting whatever you choose. " +
      "Change your choice any time on the " +
      '<a href="' + rootRelative("reference/privacy/") + '">privacy and storage</a> page.'));
    box.querySelector(".aet-consent-desc").id = "aet-consent-desc";

    var details = el("div", "aet-consent-cats");
    details.hidden = !detailsOpen;
    details.innerHTML =
      '<div class="aet-consent-cat">' +
      '<label><input type="checkbox" checked disabled> <strong>Strictly necessary</strong></label>' +
      "<p>Remembers this choice so you are not asked again. Cannot be turned off, " +
      "because it is the record of your decision.</p>" +
      "<p class=\"aet-consent-keys\"><code>msmicrohack:consent:v1</code></p>" +
      "</div>" +
      '<div class="aet-consent-cat">' +
      '<label><input type="checkbox" id="aet-consent-functional"' + (allows("functional") ? " checked" : "") +
      "> <strong>Functional</strong></label>" +
      "<p>Remembers which challenges you have marked complete and which checklist items you have ticked. " +
      "Turn this off and the site still works: progress is kept in this tab until you reload or close it.</p>" +
      '<p class="aet-consent-keys"><code>msmicrohack:progress:v1</code>, <code>msmicrohack:checks:v1</code></p>' +
      "</div>" +
      '<div class="aet-consent-cat">' +
      "<strong>Set by the theme</strong>" +
      "<p>Your light or dark setting. The theme saves it on every page load, before you choose, and this choice does not change that.</p>" +
      '<p class="aet-consent-keys"><code>__palette</code></p>' +
      "</div>";
    box.appendChild(details);

    var actions = el("div", "aet-consent-actions");

    var accept = el("button", "aet-consent-btn aet-consent-accept", "Accept all");
    accept.type = "button";
    accept.addEventListener("click", function () { write(true); close(true); });

    var reject = el("button", "aet-consent-btn", "Reject non-essential");
    reject.type = "button";
    reject.addEventListener("click", function () { write(false); close(true); });

    var manage = el("button", "aet-consent-btn aet-consent-link", detailsOpen ? "Save preferences" : "Manage preferences");
    manage.type = "button";
    manage.addEventListener("click", function () {
      if (!detailsOpen) { render({ manage: true, restoreFocus: opts.restoreFocus }); return; }
      var cb = document.getElementById("aet-consent-functional");
      write(!!(cb && cb.checked));
      close(true);
    });

    actions.appendChild(accept);
    actions.appendChild(reject);
    actions.appendChild(manage);
    box.appendChild(actions);

    document.body.appendChild(box);
    title.focus();                                                  // not a button: a stray Space can't accept

    box.addEventListener("keydown", function (ev) {
      if (ev.key !== "Tab") return;
      var focusable = box.querySelectorAll("button, input:not([disabled]), a[href]");
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (ev.shiftKey && (document.activeElement === first || document.activeElement === title)) { last.focus(); ev.preventDefault(); }
      else if (!ev.shiftKey && document.activeElement === last) { first.focus(); ev.preventDefault(); }
    });
  }

  // The site is served from a project subpath on GitHub Pages, so the link has to
  // be resolved against the deployment root. The theme's logo always points at it.
  function rootRelative(path) {
    var logo = document.querySelector(".md-header .md-logo, .md-nav__title .md-logo");
    if (logo) {
      var href = logo.getAttribute("href");
      if (href) {
        try { return new URL(href, location.href).pathname.replace(/\/?$/, "/") + path; }
        catch (e) { /* fall through */ }
      }
    }
    var marker = "/challenges/";
    var here = location.pathname;
    var idx = here.indexOf(marker);
    if (idx !== -1) return here.slice(0, idx + 1) + path;
    return here.replace(/[^/]*$/, "") + path;
  }

  // On a challenge page the notice would cover the Start command, so it waits for the
  // first tick or "Mark complete". Nothing is saved before the choice (progress.js asks).
  var deferredArmed = false;
  function armDeferred() {
    if (deferredArmed) return;
    deferredArmed = true;
    function trigger(ev) {
      if (state !== null || document.querySelector(".aet-consent") || !onChallengePage()) return;
      var t = ev.target;
      if (!t || !t.closest) return;
      if ((ev.type === "change" && t.matches(".md-content .task-list-control input[type=checkbox]")) ||
          (ev.type === "click" && t.closest(".aet-complete-btn, .mh-complete"))) render({});
    }
    document.addEventListener("change", trigger, true);
    document.addEventListener("click", trigger, true);
  }

  function onChallengePage() { return !!document.querySelector(".mh-chead"); }

  function boot() {
    state = read();
    if (state === null) {
      if (onChallengePage()) {
        // A notice left open on another page (instant navigation keeps it) would cover the Start command.
        close(false);
        armDeferred();
      } else if (!document.querySelector(".aet-consent")) render({});
    }
    wireManageButtons();
  }

  // Any page can offer a "change your choice" control.
  function wireManageButtons() {
    var buttons = document.querySelectorAll("[data-aet-consent-open]");
    Array.prototype.forEach.call(buttons, function (btn) {
      if (btn.getAttribute("data-aet-wired") === "1") return;
      btn.setAttribute("data-aet-wired", "1");
      if (!btn.id) btn.id = "aet-consent-opener";
      btn.addEventListener("click", function () {
        render({ manage: true, restoreFocus: btn.id });
      });
    });
  }

  window.aetConsent = {
    allows: allows,
    open: function () { render({ manage: true }); },
    onChange: function (fn) { if (typeof fn === "function") listeners.push(fn); },
    decided: function () { return state !== null; }
  };

  state = read();

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(boot);
  }
})();
