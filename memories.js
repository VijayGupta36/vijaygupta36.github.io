/* MEMORIES + RECENT WORK (one list for the whole site)
   Add a new item at the TOP. Fields:
     date  "YYYY-MM-DD" (India date)
     title short title
     text  one or two short lines
     tag   small label: Episode, History, Space, Money, Brand, Life ...
     link  the Instagram reel link (optional)
     photo "img/name.jpg" (optional; without it a blue title tile is shown)
     work  true = also show it under "Recent work" on the home page (the newest 4 are shown)
     order false = no "Order one like this" button (for items that are not reels)
     linkText the link label (optional; default "Watch on Instagram →", or "Open on Instagram →" with order false)
   Rule: public site. Only Vijay's own photos or clones, never family pictures, nothing private. */
window.MEMORIES = [
  { date: "2026-12-20", title: "My free app: OpenSaver", tag: "Project", order: false,
    text: "Paste a link and download free photos, videos and sounds. No ads, no sign-up, free for everyone. It installs on your phone too.",
    link: "https://vijaygupta36.github.io/opensaver/", linkText: "Open OpenSaver →", photo: "img/opensaver.jpg" },
  { date: "2026-12-20", title: "My second page: The Dhoon Diary", tag: "Songs", order: false,
    text: "A new Instagram page for Hindi AI songs and shayari, straight from the diary. Follow @thedhoondiary.",
    link: "https://www.instagram.com/thedhoondiary/", photo: "img/dhoondiary.jpg" },
  { date: "2026-12-20", title: "My own website went live", tag: "Life",
    text: "My work, my services and my memories, all in one place.",
    photo: "img/clone1.jpg" },
  { date: "2026-12-20", title: "Mera Jhooth Pakdo, Episode 2", tag: "Episode", work: true,
    text: "Three new tech facts. Two are true, one is a lie. Which one?",
    link: "https://www.instagram.com/reel/DhKDrS_xJLJ/", photo: "img/ep2.jpg" },
  { date: "2026-12-19", title: "Veer Bal Diwas: the Sahibzade", tag: "History", work: true,
    text: "Too young to fight, too brave to bow. The story of the two little Sahibzade of Sirhind.",
    link: "https://www.instagram.com/reel/DhIf0u2RcN5/", photo: "img/sahibzade.jpg" },
  { date: "2026-12-18", title: "Mera Jhooth Pakdo, Episode 1", tag: "Episode", work: true,
    text: "The first episode of my series: two facts are true, one is a lie. Can you catch it?",
    link: "https://www.instagram.com/reel/DhFsg2qhWSe/", photo: "img/ep1.jpg" },
  { date: "2026-12-18", title: "Create Plus AI on paper", tag: "Brand",
    text: "I made my first brand book: my services, my prices and my AI clones, in one place for clients.",
    photo: "img/clone3.jpg" },
  { date: "2026-12-18", title: "Meet my AI clone", tag: "Brand", work: true,
    text: "“Ye main nahi hoon.” A reel where my AI clone talks for me.",
    link: "https://www.instagram.com/reel/DhEoaKchcsJ/", photo: "img/work4.jpg" },
  { date: "2026-12-16", title: "1971, Vijay Diwas", tag: "History", work: true,
    text: "A documentary on the 1971 war, made for 16 December.",
    link: "https://www.instagram.com/reel/Dg_sQLbPUvo/", photo: "img/work3.jpg" },
  { date: "2026-12-15", title: "Before you buy gold", tag: "Money", work: true,
    text: "Three things to know before you buy gold.",
    link: "https://www.instagram.com/reel/Dg8_bwtx4Fm/", photo: "img/work2.jpg" },
  { date: "2026-12-14", title: "The story of Voyager 1", tag: "Space", work: true,
    text: "The journey of Voyager 1, from 1977 till today. My first AI-made video.",
    link: "https://www.instagram.com/reel/Dg6y39woM2b/", photo: "img/work1.jpg" }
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
  function picture(m, cls) {          // the photo, or a blue title tile when there is none
    if (m.photo) { var i = el("img", cls || ""); i.src = (window.SITE_ROOT || "") + m.photo; i.alt = m.title; i.loading = "lazy"; return i; }
    var t = el("div", "tile " + (cls || ""));
    t.appendChild(el("span", "tile-tag", m.tag || "Create Plus AI"));
    t.appendChild(el("span", "tile-title", m.title));
    return t;
  }
  // newest first; items with the same date keep their order in the list
  var list = window.MEMORIES.map(function (m, i) { return [m, i]; })
    .sort(function (a, b) { return a[0].date < b[0].date ? 1 : a[0].date > b[0].date ? -1 : a[1] - b[1]; })
    .map(function (p) { return p[0]; });

  // full timeline (memories page)
  var tl = document.getElementById("timeline");
  if (tl) list.forEach(function (m) {
    var item = el("article", "mem");
    var t = el("time", "", nice(m.date)); t.dateTime = m.date; item.appendChild(t);
    var box = el("div", "box");
    var txt = el("div");
    txt.appendChild(el("h3", "", m.title));
    txt.appendChild(el("p", "", m.text));
    if (m.link) { var a = el("a", "watch", m.linkText || (m.order === false ? "Open on Instagram →" : "Watch on Instagram →")); a.href = m.link; a.target = "_blank"; a.rel = "noopener"; txt.appendChild(a); }
    if (m.link && m.order !== false) txt.dataset.order = m.title;   // the order button (shop.js) goes here
    box.appendChild(txt);
    box.appendChild(picture(m));
    item.appendChild(box);
    tl.appendChild(item);
  });

  // latest three (home page)
  var mini = document.getElementById("latest");
  if (mini) list.slice(0, +mini.dataset.limit || 3).forEach(function (m) {
    var a = el("a"); a.href = "memories.html";
    a.appendChild(picture(m, "small"));
    var d = el("div");
    var t = el("time", "", nice(m.date)); t.dateTime = m.date; d.appendChild(t);
    d.appendChild(el("h3", "", m.title));
    a.appendChild(d);
    mini.appendChild(a);
  });

  // recent work (home page): newest work items (four, or data-limit)
  var grid = document.getElementById("work-grid");
  if (grid) {
    var work = list.filter(function (m) { return m.work; }).slice(0, +grid.dataset.limit || 4);
    if (work.length) {
      grid.textContent = "";
      work.forEach(function (m) {
        var card = el("article", "card"); card.dataset.order = m.title;
        var a = el("a", "card-link"); a.href = m.link || "https://www.instagram.com/createplus_ai/"; a.target = "_blank"; a.rel = "noopener";
        a.appendChild(picture(m));
        var meta = el("div", "meta");
        meta.appendChild(el("p", "tag", m.tag || ""));
        meta.appendChild(el("h3", "", m.title));
        a.appendChild(meta);
        card.appendChild(a);
        grid.appendChild(card);
      });
    }
  }
})();
