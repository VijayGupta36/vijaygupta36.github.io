/* WEBSITE 1 motion: smooth reveals as you scroll (slide up, slide in, photo unveil),
   a slow light sweep on "Gupta", a soft parallax on the hero photo, and a nav that
   turns solid on scroll. Turns itself off for people who ask for less motion. */
(function () {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var root = document.documentElement; root.classList.add("anim");
  function mark(sel, kind, stagger, base) {
    document.querySelectorAll(sel).forEach(function (e, i) {
      if (e.classList.contains("rv")) return;
      e.classList.add("rv", kind);
      e.style.setProperty("--d", ((base || 0) + (stagger ? (i % 4) * stagger : 0)) + "s");
    });
  }
  // hero: one after another, on load
  [".hero .eyebrow", ".hero h1", ".hero .motto", ".hero .lead", ".hero .cta", ".hero .facts",
   ".page-head .eyebrow", ".page-head h1", ".page-head .lead"].forEach(function (s, i) {
    var e = document.querySelector(s); if (e) { e.classList.add("rv", "up"); e.style.setProperty("--d", (0.08 + (i % 6) * 0.09) + "s"); }
  });
  mark(".hero-photo", "photo", 0, 0.3);
  // the rest: as it comes into view
  mark(".head", "up");
  mark(".card", "up", 0.09);
  mark(".about-photo", "left");
  mark(".about .eyebrow, .about .big, .about .small", "right", 0.08);
  mark(".clones img", "up", 0.07);
  mark(".svc", "up", 0.1);
  mark(".note, .more", "up");
  mark(".steps li", "up", 0.1);
  mark(".mini a", "up", 0.09);
  mark(".contact-box", "zoom");
  mark(".mem", "up");

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return;
      var e = en.target; e.classList.add("in"); io.unobserve(e);
      // after the move, give hover effects their own quick timing back
      setTimeout(function () { e.classList.remove("rv", "up", "left", "right", "zoom", "photo", "in"); e.style.removeProperty("--d"); }, 1700);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.querySelectorAll(".rv").forEach(function (e) { io.observe(e); }); }); });

  var nav = document.querySelector(".nav"), img = document.querySelector(".hero-photo img"), busy = false;
  function onScroll() {
    busy = false; var y = window.scrollY;
    if (nav) nav.classList.toggle("scrolled", y > 12);
    if (img && y < 1000) img.style.transform = "translateY(" + (y * 0.045).toFixed(1) + "px) scale(1.05)";
  }
  if (img) img.style.transform = "scale(1.05)";
  addEventListener("scroll", function () { if (!busy) { busy = true; requestAnimationFrame(onScroll); } }, { passive: true });
})();
