(function () {
  "use strict";

  var ids = ["top", "about", "projects", "skills", "learning", "contact"];
  var links = Array.prototype.slice.call(document.querySelectorAll('.stops a, .topbar nav a'));

  // Show which section the visitor is in (nav highlight).
  function setCurrent(id) {
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setCurrent(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -60% 0px" });

    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
  setCurrent("top");

  // Fill the transit line as the visitor scrolls down the page.
  var ticking = false;
  function updateProgress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    document.documentElement.style.setProperty("--p", p.toFixed(3));
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Copy email with visible confirmation.
  var copyBtn = document.getElementById("copy-email");
  var status = document.getElementById("copy-status");
  var email = "arfaouiamenallah76@gmail.com";
  var timer;

  function say(message) {
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(function () { status.textContent = ""; }, 4000);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(
          function () { say("Email address copied."); },
          function () { say("Could not copy. Select the address above and copy it manually."); }
        );
      } else {
        say("Could not copy. Select the address above and copy it manually.");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
