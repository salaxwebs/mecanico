

(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;

  var groups = document.querySelectorAll("[data-reveal-group]");
  groups.forEach(function (grp) {
    var items = grp.querySelectorAll("[data-reveal]");
    items.forEach(function (el, i) {
      if (el.closest("[data-reveal-group]") !== grp) return;
      el.style.setProperty("--i", i);
    });
  });

  var targets = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("is-in");
    });
    return;
  }

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
  );

  targets.forEach(function (el) {
    io.observe(el);
  });

  var nav = document.querySelector(".nav");
  if (nav) {
    var scrollToggle = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    scrollToggle();
    window.addEventListener("scroll", scrollToggle, { passive: true });
  }

  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }
})();
