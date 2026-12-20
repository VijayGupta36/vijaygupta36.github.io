/* WEBSITE 2 (/v2/) motion: the same content as website 1, but everything slides.
   Hero clones slide one after another, a ticker runs under the hero, Recent work,
   Services, How it works, What I need and Memories become swipe sliders with arrows
   and a progress line, the clones run as an endless strip, and every section slides
   in from the side. Calmer for people who ask for less motion. */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var R = window.SITE_ROOT || "";
  var root = document.documentElement; root.classList.add("slide");
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function inView(e) { var r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }

  // 1. hero photo: five looks slide past
  var fig = document.querySelector(".hero-photo");
  if (fig) {
    var first = fig.querySelector("img");
    var looks = ["img/hero.jpg", "img/clone1.jpg", "img/clone3.jpg", "img/clone4.jpg", "img/clone5.jpg"];
    var hs = el("div", "hs"), tr = el("div", "hs-track"), dots = el("div", "hs-dots"), at = 0, hold = false;
    looks.forEach(function (s, i) {
      var im = i ? new Image() : first;
      if (i) { im.src = R + s; im.alt = "Vijay Gupta's AI clone, look " + (i + 1); im.loading = "lazy"; }
      tr.appendChild(im);
      var d = el("button"); d.type = "button"; d.setAttribute("aria-label", "Show look " + (i + 1));
      d.addEventListener("click", function () { go(i); hold = true; });
      dots.appendChild(d);
    });
    hs.appendChild(tr); fig.insertBefore(hs, fig.firstChild); fig.appendChild(dots);
    function go(n) {
      at = (n + looks.length) % looks.length;
      tr.style.transform = "translateX(" + (-100 * at) + "%)";
      [].forEach.call(dots.children, function (d, i) { d.classList.toggle("on", i === at); });
    }
    go(0);
    if (!reduce) setInterval(function () { if (!hold && !document.hidden) go(at + 1); }, 3400);
  }

  // 2. ticker under the hero
  var hero = document.querySelector(".hero");
  if (hero) {
    var words = ["Jo sach kisi ne nahi bataya", "AI videos for brands", "Your AI presenter", "Social media handling", "Untold stories in Hindi", "Thane, Mumbai"];
    var tk = el("div", "ticker"), tt = el("div", "tk-track"); tk.setAttribute("aria-hidden", "true");
    words.concat(words).forEach(function (w) { tt.appendChild(el("span", "", w)); });
    tk.appendChild(tt); hero.parentNode.insertBefore(tk, hero.nextSibling);
  }

  // 3. sliders
  function slider(track, every) {
    if (!track || !track.children.length) return;
    var wrap = el("div", "sl"); track.parentNode.insertBefore(wrap, track); wrap.appendChild(track);
    track.classList.add("sl-track");
    var bar = el("div", "sl-bar"), prev = el("button", "sl-btn", "‹"), next = el("button", "sl-btn", "›"), prog = el("div", "sl-prog"), fill = el("i");
    prev.type = next.type = "button"; prev.setAttribute("aria-label", "Previous"); next.setAttribute("aria-label", "Next");
    prog.appendChild(fill); bar.appendChild(prev); bar.appendChild(prog); bar.appendChild(next); wrap.appendChild(bar);
    function step(dir) {
      var w = track.children[0].getBoundingClientRect().width + 18, max = track.scrollWidth - track.clientWidth;
      var x = track.scrollLeft + dir * w;
      if (dir > 0 && track.scrollLeft >= max - 4) x = 0;         // back to the start after the last one
      track.scrollTo({ left: x, behavior: reduce ? "auto" : "smooth" });
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth, vis = Math.min(1, track.clientWidth / track.scrollWidth);
      wrap.classList.toggle("fits", max < 4);
      fill.style.width = (vis * 100) + "%";
      fill.style.transform = "translateX(" + (max > 0 ? (track.scrollLeft / max) * (1 / vis - 1) * 100 : 0) + "%)";
      prev.disabled = track.scrollLeft < 4;
    }
    prev.addEventListener("click", function () { step(-1); });
    next.addEventListener("click", function () { step(1); });
    wrap.addEventListener("keydown", function (e) {
      if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
    track.addEventListener("scroll", function () { requestAnimationFrame(update); }, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(update).observe(track);
    addEventListener("load", update); update();
    if (every && !reduce) {
      var paused = false, touched = 0;
      ["pointerenter", "touchstart", "focusin"].forEach(function (ev) { wrap.addEventListener(ev, function () { paused = true; touched = Date.now(); }, { passive: true }); });
      wrap.addEventListener("pointerleave", function () { paused = false; });
      setInterval(function () {
        if (paused && Date.now() - touched > 9000) paused = false;
        if (!paused && !document.hidden && inView(wrap) && !wrap.classList.contains("fits")) step(1);
      }, every);
    }
  }
  slider(document.getElementById("work-grid"), 4200);
  slider(document.querySelector("#services .grid3"), 5200);
  slider(document.querySelector("#how .steps"), 4600);
  slider(document.querySelector("#need .grid2"), 0);
  slider(document.getElementById("latest"), 5000);

  // 4. clones: endless strip
  var cl = document.querySelector(".clones");
  if (cl) {
    var strip = el("div", "cl-strip"); cl.parentNode.insertBefore(strip, cl); strip.appendChild(cl);
    [].slice.call(cl.children).forEach(function (img) { var c = img.cloneNode(); c.alt = ""; c.setAttribute("aria-hidden", "true"); cl.appendChild(c); });
  }

  // 5. everything slides in from the side
  if (reduce || !("IntersectionObserver" in window)) return;
  function mark(sel, right, stagger) {
    document.querySelectorAll(sel).forEach(function (e, i) {
      if (e.classList.contains("sv")) return;
      e.classList.add("sv"); if (typeof right === "function" ? right(i) : right) e.classList.add("r");
      if (stagger) e.style.setProperty("--d", (i % 6) * stagger + "s");
    });
  }
  mark(".hero .wrap > div > *, .page-head .wrap > *", false, 0.09);
  mark(".hero-photo", true);
  mark(".head, .note, .more", false);
  mark(".sl", true);
  mark(".about-photo", false);
  mark(".about .wrap > div:last-child", true);
  mark(".contact-box", true);
  mark(".mem", function (i) { return i % 2 === 1; });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.querySelectorAll(".sv").forEach(function (e) { io.observe(e); }); }); });
})();
