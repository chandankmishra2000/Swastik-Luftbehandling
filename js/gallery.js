/* ===== Project Image Lightbox & Filter ===== */
document.addEventListener("DOMContentLoaded", function () {
  // Filter
  var buttons = document.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".gallery-item");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-filter");
      items.forEach(function (it) {
        var show = cat === "all" || it.getAttribute("data-category") === cat;
        it.style.display = show ? "" : "none";
      });
    });
  });

  // Lightbox
  var box = document.getElementById("lightbox");
  if (!box) return;
  var content = box.querySelector(".lightbox-content");
  var caption = box.querySelector(".lightbox-caption");

  items.forEach(function (it) {
    it.addEventListener("click", function () {
      var img = it.querySelector("img");
      content.innerHTML = "";
      if (img && img.complete && img.naturalWidth > 0) {
        var clone = document.createElement("img");
        clone.src = img.src; clone.alt = img.alt;
        content.appendChild(clone);
      } else {
        content.innerHTML = '<div class="lb-placeholder">Photo coming soon</div>';
      }
      caption.textContent = it.getAttribute("data-title") || "";
      box.classList.add("open");
    });
  });

  function close() { box.classList.remove("open"); }
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.classList.contains("lightbox-close")) close();
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
});
