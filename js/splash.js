/* ===== Splash Screen Timer & Fade Out (1.5s, once per session) ===== */
(function () {
  var splash = document.getElementById("splash");
  if (!splash) return;

  var seen = false;
  try { seen = sessionStorage.getItem("swastikSplashSeen") === "1"; } catch (e) {}

  if (seen) { splash.remove(); return; }

  document.body.classList.add("splash-active");
  setTimeout(function () {
    splash.classList.add("hide");
    document.body.classList.remove("splash-active");
    try { sessionStorage.setItem("swastikSplashSeen", "1"); } catch (e) {}
    setTimeout(function () { splash.remove(); }, 600);
  }, 1500);
})();
