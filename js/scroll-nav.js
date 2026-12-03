/* ===== Scroll-to-next-page =====
   Reach the bottom of a page and keep scrolling (wheel / swipe up) to move to the next page.
   A progress bar fills first, so nothing happens by accident. Scroll back up to cancel. */
(function () {
  var PAGES = [
    { href: "index.html", name: "Home" },
    { href: "about.html", name: "About" },
    { href: "services.html", name: "Services" },
    { href: "products.html", name: "Products" },
    { href: "projects.html", name: "Projects" },
    { href: "contact.html", name: "Contact" }
  ];
  var file = location.pathname.split("/").pop() || "index.html";
  var idx = -1;
  PAGES.forEach(function (p, i) { if (p.href === file) idx = i; });
  if (idx < 0 || idx >= PAGES.length - 1) return;       // unknown page or last page
  var next = PAGES[idx + 1];

  var WHEEL_NEEDED = 420, TOUCH_NEEDED = 140;
  var acc = 0, leaving = false, idleTimer = null, touchY = null, touchAtBottom = false;

  var bar = document.createElement("div");
  bar.className = "next-hint";
  bar.setAttribute("role", "status");
  bar.innerHTML = '<span class="next-hint-text">Keep scrolling for <strong>' + next.name +
    ' &rarr;</strong></span><span class="next-hint-fill"></span>';
  document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(bar); });
  var fill = bar.querySelector(".next-hint-fill");

  function atBottom() {
    var doc = document.documentElement;
    return window.innerHeight + window.pageYOffset >= doc.scrollHeight - 2;
  }
  function blocked() {
    var lb = document.getElementById("lightbox");
    var nav = document.querySelector(".main-nav");
    return document.body.classList.contains("splash-active") ||
      (lb && lb.classList.contains("open")) || (nav && nav.classList.contains("open"));
  }
  function render(ratio) {
    ratio = Math.max(0, Math.min(1, ratio));
    fill.style.transform = "scaleX(" + ratio + ")";
    bar.classList.toggle("show", atBottom() && !blocked());
  }
  function go() {
    if (leaving) return;
    leaving = true;
    document.body.classList.add("page-leaving");
    setTimeout(function () { location.href = next.href; }, 320);
  }
  function reset() { acc = 0; render(0); }

  window.addEventListener("scroll", function () { if (!atBottom()) reset(); else render(acc / WHEEL_NEEDED); }, { passive: true });
  window.addEventListener("load", function () { render(0); });
  window.addEventListener("resize", function () { render(0); });
  window.addEventListener("pageshow", function () {      // coming back with the Back button
    leaving = false; document.body.classList.remove("page-leaving"); reset();
  });

  window.addEventListener("wheel", function (e) {
    if (leaving || blocked()) return;
    if (e.deltaY < 0) { reset(); return; }
    if (!atBottom()) { acc = 0; return; }
    acc += e.deltaY;
    render(acc / WHEEL_NEEDED);
    clearTimeout(idleTimer);
    idleTimer = setTimeout(reset, 1200);                 // stop scrolling = cancel
    if (acc >= WHEEL_NEEDED) go();
  }, { passive: true });

  window.addEventListener("touchstart", function (e) {
    touchY = e.touches[0].clientY; touchAtBottom = atBottom();
  }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (leaving || blocked() || touchY === null || !touchAtBottom) return;
    var d = touchY - e.touches[0].clientY;
    if (d > 0) render(d / TOUCH_NEEDED);
    if (d >= TOUCH_NEEDED) go();
  }, { passive: true });
  window.addEventListener("touchend", function () { touchY = null; reset(); }, { passive: true });
})();
