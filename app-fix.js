(function () {
  window.addEventListener("error", function () {
    return true;
  });

  function forceInteractive() {
    try {
      var style = document.createElement("style");
      style.id = "myway-force-touch-style";
      if (!document.getElementById(style.id)) {
        style.textContent =
          "html, body { overflow-y: auto !important; overflow-x: hidden !important; touch-action: pan-y manipulation !important; pointer-events: auto !important; -webkit-user-select: auto !important; user-select: auto !important; }" +
          "button, a, [role='button'], .btn, .tab, .nav-item, input, select, textarea { pointer-events: auto !important; touch-action: manipulation !important; }";
        (document.head || document.documentElement).appendChild(style);
      }

      var nodes = document.querySelectorAll("*");
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el || el === document.documentElement || el === document.body || el.id === "myway-force-touch-style") {
          continue;
        }
        var cs = window.getComputedStyle(el);
        var rect = el.getBoundingClientRect();
        var isFullOverlay =
          (cs.position === "fixed" || cs.position === "absolute") &&
          rect.width >= window.innerWidth * 0.9 &&
          rect.height >= window.innerHeight * 0.8;

        if (isFullOverlay) {
          var op = parseFloat(cs.opacity || "1");
          var hidden = cs.display === "none" || cs.visibility === "hidden" || op <= 0.05;
          if (hidden) {
            el.style.setProperty("display", "none", "important");
            el.style.setProperty("pointer-events", "none", "important");
          }
        }
      }
    } catch (err) {}
  }

  forceInteractive();
  document.addEventListener("DOMContentLoaded", forceInteractive);
  window.addEventListener("load", function () {
    forceInteractive();
    setTimeout(forceInteractive, 300);
    setTimeout(forceInteractive, 1000);
    setTimeout(forceInteractive, 2500);
  });
})();
