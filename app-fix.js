(function () {
  function unlockAppUI() {
    try {
      document.documentElement.style.overflow = "auto";
      document.documentElement.style.overflowY = "auto";
      document.documentElement.style.pointerEvents = "auto";
      document.documentElement.style.touchAction = "manipulation";

      document.body.style.overflow = "auto";
      document.body.style.overflowY = "auto";
      document.body.style.pointerEvents = "auto";
      document.body.style.touchAction = "manipulation";

      var all = document.querySelectorAll("*");
      for (var i = 0; i < all.length; i++) {
        var el = all[i];
        if (!el || el === document.documentElement || el === document.body) continue;

        var st = window.getComputedStyle(el);
        var pos = st.position;
        var z = parseInt(st.zIndex, 10) || 0;
        var op = parseFloat(st.opacity);
        if (isNaN(op)) op = 1;

        var coversScreen =
          (pos === "fixed" || pos === "absolute") &&
          el.offsetWidth >= window.innerWidth * 0.85 &&
          el.offsetHeight >= window.innerHeight * 0.85;

        if (coversScreen && (op <= 0.15 || st.display === "none" || st.visibility === "hidden" || z >= 50)) {
          el.style.pointerEvents = "none";
          if (op <= 0.15 || st.visibility === "hidden") {
            el.style.display = "none";
          }
        } else if (st.pointerEvents === "none" && el.tagName === "BUTTON") {
          el.style.pointerEvents = "auto";
        }
      }
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", unlockAppUI);
  } else {
    unlockAppUI();
  }

  window.addEventListener("load", function () {
    unlockAppUI();
    setTimeout(unlockAppUI, 400);
    setTimeout(unlockAppUI, 1200);
  });
})();
