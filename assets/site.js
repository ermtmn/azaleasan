// Azaleasan — language switch (EN / TR) and small UI helpers
(function () {
  // Clickjacking protection: refuse to be shown inside another site's frame
  if (window.top !== window.self) {
    try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; }
  }
  var KEY = "azaleasan-lang";
  var root = document.documentElement;

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "tr" || q === "en") return q;
    try {
      var s = localStorage.getItem(KEY);
      if (s === "tr" || s === "en") return s;
    } catch (e) {}
    return "en"; // English is the default
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
  }

  apply(pick());

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-lang"));
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        try { localStorage.setItem(KEY, b.dataset.lang); } catch (e) {}
        apply(b.dataset.lang);
      });
    });

    var menu = document.querySelector(".menu-btn");
    var links = document.querySelector(".nav-links");
    if (menu && links) {
      menu.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        menu.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    var header = document.querySelector(".site-header");
    var onScroll = function () {
      if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
