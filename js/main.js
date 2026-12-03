/* ===== Navigation & UI Interactions ===== */
document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Highlight active link
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }


  // Certificates grid (fed by js/certificates.js)
  var certGrid = document.getElementById("cert-grid");
  var certs = window.SWASTIK_CERTIFICATES || [];
  if (certGrid && certs.length) {
    certs.forEach(function (c) {
      if (!c || !c.file) return;
      var a = document.createElement("a");
      a.className = "cert-item";
      a.href = encodeURI(c.file);
      a.target = "_blank";
      a.rel = "noopener";
      a.title = c.title || "Certificate";
      var img = document.createElement("img");
      img.src = encodeURI(c.file);
      img.alt = c.title || "Certificate";
      img.loading = "lazy";
      var cap = document.createElement("span");
      cap.textContent = c.title || "Certificate";
      a.appendChild(img); a.appendChild(cap);
      certGrid.appendChild(a);
    });
    if (certGrid.children.length) certGrid.hidden = false;
  }

  // Footer year
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // RFQ form -> WhatsApp / email
  var form = document.getElementById("rfq-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var msg =
        "RFQ from website%0A" +
        "Name: " + encodeURIComponent(d.get("name")) + "%0A" +
        "Company: " + encodeURIComponent(d.get("company")) + "%0A" +
        "Phone: " + encodeURIComponent(d.get("phone")) + "%0A" +
        "Email: " + encodeURIComponent(d.get("email")) + "%0A" +
        "Requirement: " + encodeURIComponent(d.get("service")) + "%0A" +
        "Details: " + encodeURIComponent(d.get("message"));
      var note = document.getElementById("form-status");
      if (note) note.textContent = "Opening WhatsApp with your enquiry...";
      window.open("https://wa.me/919821374247?text=" + msg, "_blank");
    });
  }

  // Datasheet / brochure request buttons
  document.querySelectorAll("[data-request]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var item = btn.getAttribute("data-request");
      window.open("https://wa.me/919821374247?text=" + encodeURIComponent("Hello, please share the datasheet / details for: " + item), "_blank");
    });
  });
});
