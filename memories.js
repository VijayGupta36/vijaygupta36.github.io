/* MEMORIES
   Add a new memory at the TOP of the list. One block per memory:
     { date: "YYYY-MM-DD", title: "...", text: "...", photo: "img/memories/name.jpg" }
   photo is optional: leave it "" for a text-only memory.
   Rule: only Vijay's own photos or clones. No family pictures, nothing private. */
window.MEMORIES = [
  { date: "2026-12-18", title: "Create Plus AI on paper",
    text: "I made my first brand book: my services, my prices and my AI clones, in one place for clients.",
    photo: "img/clone3.jpg" },
  { date: "2026-12-17", title: "Meet my AI clone",
    text: "“Ye main nahi hoon.” A reel where my AI clone talks for me, and the face stays mine.",
    photo: "img/work4.jpg" },
  { date: "2026-12-16", title: "1971, Vijay Diwas",
    text: "A documentary on the 1971 war, made for 16 December.",
    photo: "img/work3.jpg" },
  { date: "2026-12-15", title: "Sona khareedne se pehle",
    text: "Three things to know before you buy gold.",
    photo: "img/work2.jpg" },
  { date: "2026-12-14", title: "Voyager 1",
    text: "The journey of Voyager 1, from 1977 till today.",
    photo: "img/work1.jpg" }
];

(function () {
  function nice(d) {
    return new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  var list = window.MEMORIES.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });

  // full timeline (memories page)
  var tl = document.getElementById("timeline");
  if (tl) list.forEach(function (m) {
    var item = el("article", "mem");
    var t = el("time", "", nice(m.date)); t.dateTime = m.date; item.appendChild(t);
    var box = el("div", "box" + (m.photo ? "" : " no-photo"));
    var txt = el("div");
    txt.appendChild(el("h3", "", m.title));
    txt.appendChild(el("p", "", m.text));
    box.appendChild(txt);
    if (m.photo) { var i = el("img"); i.src = m.photo; i.alt = m.title; i.loading = "lazy"; box.appendChild(i); }
    item.appendChild(box);
    tl.appendChild(item);
  });

  // latest three (home page)
  var mini = document.getElementById("latest");
  if (mini) list.slice(0, 3).forEach(function (m) {
    var a = el("a"); a.href = "memories.html";
    if (m.photo) { var i = el("img"); i.src = m.photo; i.alt = ""; i.loading = "lazy"; a.appendChild(i); }
    var d = el("div");
    var t = el("time", "", nice(m.date)); t.dateTime = m.date; d.appendChild(t);
    d.appendChild(el("h3", "", m.title));
    a.appendChild(d);
    mini.appendChild(a);
  });
})();
