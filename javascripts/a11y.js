// Keyboard access: the navigation menu button and the abbreviation definitions.
(function () {
  "use strict";

  // Material's drawer breakpoint (below 1220 px). Above it the menu is a sidebar and none of this applies.
  var DRAWER = window.matchMedia("(max-width: 76.234375em)");

  // While the menu is open, the page behind the dark overlay must not take focus: everything except the menu.
  function behind() {
    var out = [];
    var header = document.querySelector(".md-header");
    if (header) out.push(header);
    var container = document.querySelector(".md-container");
    if (!container) return out;
    Array.prototype.forEach.call(container.children, function (c) {
      if (!c.classList.contains("md-main")) { out.push(c); return; }
      Array.prototype.forEach.call(c.children, function (m) {
        if (!m.classList.contains("md-main__inner")) { out.push(m); return; }
        Array.prototype.forEach.call(m.children, function (x) {
          if (!x.classList.contains("md-sidebar--primary")) out.push(x);
        });
      });
    });
    return out;
  }
  function syncMenu() {
    var toggle = document.getElementById("__drawer");
    var label = document.querySelector('label.md-header__button[for="__drawer"]');
    var open = !!toggle && toggle.checked;
    if (label) label.setAttribute("aria-expanded", String(open));
    behind().forEach(function (el) { el.inert = open && DRAWER.matches; });
    if (open) nameMenuItems();
  }

  // Names for menu items that would otherwise be unnamed or misleading.
  function plain(el) { return (el.textContent || "").replace(/\s+/g, " ").trim(); }
  function nameMenuItems() {
    var side = document.querySelector(".md-sidebar--primary");
    if (!side) return;
    side.querySelectorAll('label.md-nav__link[for^="__nav"], label.md-nav__link[for="__toc"]').forEach(function (l) {
      var link = l.parentElement && l.parentElement.querySelector(":scope > a.md-nav__link");
      if (l.htmlFor === "__toc") {
        // The current page's entry shows the page title, so the name carries it too.
        var title = (link && plain(link)) || plain(l);
        l.setAttribute("aria-label", title + ", on this page");
      } else if (!plain(l) && link) {
        l.setAttribute("aria-label", "Open " + plain(link));
      }
      if (l.htmlFor === "__toc" || !plain(l)) l.setAttribute("role", "button");
    });
  }

  // Keyboard stops that exist only for the drawer: section labels and the back arrows.
  function setStop(el, on) {
    if (on) {
      if (!el.hasAttribute("data-a11y-ti")) el.setAttribute("data-a11y-ti", el.hasAttribute("tabindex") ? el.getAttribute("tabindex") : "none");
      if (!el.getAttribute("tabindex")) el.setAttribute("tabindex", "0");
    } else if (el.hasAttribute("data-a11y-ti")) {
      var was = el.getAttribute("data-a11y-ti");
      if (was === "none") el.removeAttribute("tabindex"); else el.setAttribute("tabindex", was);
      el.removeAttribute("data-a11y-ti");
    }
  }
  function applyStops() {
    var side = document.querySelector(".md-sidebar--primary");
    if (!side) return;
    side.querySelectorAll('label.md-nav__link[for^="__nav"], label.md-nav__link[for="__toc"], label.md-nav__title[for^="__nav"], label.md-nav__title[for="__toc"]').forEach(function (l) {
      setStop(l, DRAWER.matches);
    });
  }

  // Crossing the breakpoint (for example maximising the window): close the menu and release the page.
  function onBreakpoint() {
    var toggle = document.getElementById("__drawer");
    if (!DRAWER.matches && toggle && toggle.checked) {
      toggle.checked = false;
      toggle.dispatchEvent(new Event("change", { bubbles: true }));
    }
    syncMenu();
    applyStops();
  }
  if (DRAWER.addEventListener) DRAWER.addEventListener("change", onBreakpoint);
  else if (DRAWER.addListener) DRAWER.addListener(onBreakpoint);

  // The first item the menu shows, link or label. Items under an open panel are hidden and cannot take focus.
  function focusFirstItem() {
    var items = document.querySelectorAll(".md-sidebar--primary a.md-nav__link, .md-sidebar--primary label.md-nav__link");
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.getClientRects().length && getComputedStyle(it).visibility !== "hidden" && it.tabIndex >= 0) {
        it.focus({ preventScroll: true });
        return;
      }
    }
  }

  function setupMenu() {
    var label = document.querySelector('label.md-header__button[for="__drawer"]');
    var toggle = document.getElementById("__drawer");
    if (!label || !toggle || label.dataset.a11y) return;
    label.dataset.a11y = "1";
    label.setAttribute("tabindex", "0");
    label.setAttribute("role", "button");
    label.setAttribute("aria-label", "Open navigation");
    label.setAttribute("aria-controls", "__drawer");

    function set(open) {
      toggle.checked = open;
      toggle.dispatchEvent(new Event("change", { bubbles: true }));
      syncMenu();
    }
    toggle.addEventListener("change", syncMenu);
    syncMenu();

    // Enter and Space must not reach Material's own key handler: it clicks a focused label, which closed the
    // menu again the moment it opened.
    label.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
      e.preventDefault();
      e.stopImmediatePropagation();
      set(!toggle.checked);
      if (toggle.checked) focusFirstItem();
    });
    label.addEventListener("keyup", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") { e.preventDefault(); e.stopImmediatePropagation(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.checked) {
        set(false);
        label.focus();
      }
    });
  }

  // Sub-menus: Material gives some section labels no tab stop, and the label that opened a panel is hidden
  // while the panel is open. Below the breakpoint make the labels reachable, name them, and move focus into
  // the panel when it opens and back to its label when it closes.
  function setupSubmenus() {
    var side = document.querySelector(".md-sidebar--primary");
    if (!side || side.dataset.a11yNav) return;
    side.dataset.a11yNav = "1";
    side.querySelectorAll('label.md-nav__title[for^="__nav"], label.md-nav__title[for="__toc"]').forEach(function (l) {
      l.setAttribute("role", "button");
      l.setAttribute("aria-label", "Back from " + plain(l));
    });
    nameMenuItems();
    applyStops();
    side.addEventListener("keydown", function (e) {
      if (e.key === " " && e.target.matches && e.target.matches('label[for^="__nav"], label[for="__toc"]')) {
        e.preventDefault();
        e.target.click();
      }
    });
    side.addEventListener("change", function (e) {
      var t = e.target;
      if (!t.matches || !t.matches('.md-nav__toggle[id^="__nav"], #__toc') || !side.contains(document.activeElement)) return;
      var item = t.parentElement;
      var target;
      if (t.checked) {
        var panel = item.querySelector(":scope > .md-nav");
        target = panel && panel.querySelector('a.md-nav__link, label.md-nav__link[tabindex="0"]');
      } else {
        target = item.querySelector(":scope > label.md-nav__link") || item.querySelector(":scope > a.md-nav__link");
      }
      if (target) {
        // The panel is still sliding in: scrolling to it would shift the whole menu sideways.
        target.focus({ preventScroll: true });
        side.querySelectorAll(".md-sidebar__scrollwrap").forEach(function (s) { s.scrollLeft = 0; });
      }
    });
  }

  // Definitions otherwise appear only on mouse hover. Focus shows the same text in its own small tooltip.
  var focusBound = false;
  var tip = null;
  function hideTip() {
    if (tip) { tip.remove(); tip = null; }
    document.querySelectorAll("abbr[aria-describedby='aet-abbr-tip']").forEach(function (a) { a.removeAttribute("aria-describedby"); });
  }
  function showTip(a) {
    hideTip();
    var text = a.getAttribute("title") || a.getAttribute("data-tooltip-title");
    if (!text) return;
    tip = document.createElement("div");
    tip.className = "aet-abbr-tip";
    tip.id = "aet-abbr-tip";
    tip.setAttribute("role", "tooltip");
    tip.textContent = text;
    document.body.appendChild(tip);
    var r = a.getBoundingClientRect();
    var left = Math.max(8, Math.min(window.innerWidth - tip.offsetWidth - 8, r.left));
    tip.style.left = (left + window.scrollX) + "px";
    tip.style.top = (r.bottom + window.scrollY + 6) + "px";
    a.setAttribute("aria-describedby", "aet-abbr-tip");
  }
  function setupAbbreviations() {
    document.querySelectorAll(".md-typeset abbr[title], .md-typeset abbr[data-tooltip-title]").forEach(function (a) {
      if (!a.hasAttribute("tabindex")) a.setAttribute("tabindex", "0");
    });
    if (focusBound) return;
    focusBound = true;
    function abbrOf(e) { return e.target && e.target.closest ? e.target.closest(".md-typeset abbr[tabindex]") : null; }
    document.addEventListener("focusin", function (e) {
      var a = abbrOf(e);
      if (a) showTip(a); else hideTip();
    });
    document.addEventListener("focusout", function (e) { if (abbrOf(e)) hideTip(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hideTip(); });
  }

  var searchWatch = null;
  // Material makes the empty results area a Tab stop. Keep it out of the Tab order until it has results.
  function setupSearchStop() {
    var out = document.querySelector(".md-search__output");
    var wrap = out && out.querySelector(".md-search__scrollwrap");
    if (!wrap || searchWatch) return;
    function sync() {
      var want = out.querySelector(".md-search-result__item") ? 0 : -1;
      if (wrap.tabIndex !== want) wrap.tabIndex = want;
    }
    searchWatch = new MutationObserver(sync);
    searchWatch.observe(out, { childList: true, subtree: true, attributes: true, attributeFilter: ["tabindex"] });
    sync();
  }

  function boot() {
    setupMenu();
    setupSubmenus();
    setupAbbreviations();
    setupSearchStop();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  if (window.document$ && typeof window.document$.subscribe === "function") {
    window.document$.subscribe(boot);
  }
})();
