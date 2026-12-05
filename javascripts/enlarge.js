/* Enlarge view for the story pictures (challenge headers, Home hero, Meet Aetherion).
   A picture wrapped in <a data-mh-enlarge href="image"> opens in a native <dialog> with its alt text as a caption.
   One delegated listener on the document, so it keeps working after Material's instant navigation.
   Without JavaScript the link opens the image file. Esc, the Close button and a click on the backdrop close it,
   and focus goes back to the picture. */
(function () {
  "use strict";

  var dialog = null, img = null, caption = null, closeBtn = null, opener = null;

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "mh-lightbox";
    dialog.setAttribute("aria-label", "Enlarged picture");
    dialog.innerHTML =
      '<div class="mh-lightbox__bar"><button type="button" class="mh-lightbox__close">Close</button></div>' +
      '<figure class="mh-lightbox__fig"><img alt=""><figcaption></figcaption></figure>';
    img = dialog.querySelector("img");
    caption = dialog.querySelector("figcaption");
    closeBtn = dialog.querySelector(".mh-lightbox__close");
    closeBtn.addEventListener("click", function () { dialog.close(); });
    // Esc closes a native dialog by itself; this keeps it working where the browser doesn't.
    dialog.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.preventDefault(); dialog.close(); } });
    // A click on the backdrop lands on the dialog element itself, not on its content.
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () {
      img.removeAttribute("src");
      if (opener && document.contains(opener)) opener.focus();
      opener = null;
    });
    document.body.appendChild(dialog);
  }

  function open(link) {
    if (typeof HTMLDialogElement === "undefined") return false;   // very old browser: let the link open the file
    if (!dialog || !document.contains(dialog)) build();
    var pic = link.querySelector("img");
    opener = link;
    img.src = link.getAttribute("href");
    img.alt = "";
    caption.textContent = pic ? pic.getAttribute("alt") || "" : "";
    dialog.showModal();
    closeBtn.focus();
    return true;
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest && e.target.closest("a[data-mh-enlarge]");
    if (link && open(link)) e.preventDefault();
  });
})();
