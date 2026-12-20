/* ORDER LIST ("add to cart") for Vijay Gupta's website.
   - Every element with data-order="<name>" gets an "Order one like this" button
     (reel cards and memories) or "Add to order" (services, data-kind="service").
   - A floating "Your order" button opens a panel that slides in from the right.
   - The client gives name, mobile number and email; the order is emailed to Vijay
     through FormSubmit (free, no account). The first order ever sent makes FormSubmit
     email an "Activate Form" button to Vijay; after one click, every order arrives.
   - No payment is taken on the site. */
(function () {
  var EMAIL = "vijgup36@gmail.com";
  var ENDPOINT = "https://formsubmit.co/ajax/" + EMAIL;
  var KEY = "vg-order";

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  var list = load();
  function has(name) { return list.indexOf(name) > -1; }

  // ---------- floating button, toast and panel ----------
  var fab = el("button", "ord-fab"); fab.type = "button";
  fab.innerHTML = '<span class="ord-ic" aria-hidden="true"></span><span class="ord-lb">Order a video</span><span class="ord-n" hidden>0</span>';
  var toast = el("div", "ord-toast"); toast.setAttribute("role", "status");
  var shade = el("div", "ord-shade");
  var panel = el("aside", "ord-panel"); panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "ord-title");
  panel.innerHTML =
    '<div class="ord-head"><h2 id="ord-title">Your order</h2><button type="button" class="ord-x" aria-label="Close">&times;</button></div>' +
    '<div class="ord-body">' +
      '<ul class="ord-items"></ul>' +
      '<p class="ord-empty">Pick a reel you like and tap <b>Order one like this</b>, or just send the form.</p>' +
      '<p class="ord-price">AI video from <b>&#8377;1,000</b>. AI presenter with your face from <b>&#8377;1,500</b> per video. You get the final price before any work starts.</p>' +
      '<form class="ord-form" novalidate>' +
        '<label for="ord-name">Your name</label><input id="ord-name" name="name" autocomplete="name" required>' +
        '<label for="ord-mobile">Mobile number</label><input id="ord-mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit number" required>' +
        '<label for="ord-email">Email</label><input id="ord-email" name="email" type="email" autocomplete="email" required>' +
        '<label for="ord-msg">Anything to add <span>(optional)</span></label><textarea id="ord-msg" name="message" rows="3" placeholder="Your brand, product or deadline"></textarea>' +
        '<input class="ord-hp" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<button class="btn ord-send" type="submit">Send my order</button>' +
        '<p class="ord-note">Your name, number and email go only to Vijay, by email, so he can reply to your order. No payment now.</p>' +
        '<p class="ord-msg" role="status"></p>' +
      '</form>' +
      '<div class="ord-done" hidden><h3>Thank you!</h3><p>Your order has reached Vijay. He will contact you soon on your mobile or email.</p><div class="ord-pay"><span>When Vijay confirms your price, pay by UPI:</span><div><b>guptavijay@kotakbank</b><button type="button" class="pay-copy" data-upi="guptavijay@kotakbank">Copy</button></div><small>After you pay, Vijay emails you an invoice.</small><small>Any problem? Email <a href="mailto:vijgup36@gmail.com?subject=Payment%20help">vijgup36@gmail.com</a></small></div><button type="button" class="btn ghost ord-close2">Close</button></div>' +
    '</div>';
  document.body.appendChild(fab); document.body.appendChild(toast); document.body.appendChild(shade); document.body.appendChild(panel);

  var itemsUl = panel.querySelector(".ord-items"), empty = panel.querySelector(".ord-empty");
  var form = panel.querySelector(".ord-form"), msg = panel.querySelector(".ord-msg"), done = panel.querySelector(".ord-done");
  var lastFocus = null, toastTimer = null;

  function render() {
    var n = fab.querySelector(".ord-n");
    n.textContent = list.length; n.hidden = !list.length;
    fab.querySelector(".ord-lb").textContent = list.length ? "Your order" : "Order a video";
    itemsUl.textContent = "";
    list.forEach(function (name) {
      var li = el("li"); li.appendChild(el("span", "", name));
      var rm = el("button", "ord-rm", "Remove"); rm.type = "button"; rm.addEventListener("click", function () { toggle(name); });
      li.appendChild(rm); itemsUl.appendChild(li);
    });
    empty.hidden = !!list.length;
    document.querySelectorAll("[data-order]").forEach(function (box) {
      var b = box.querySelector(".ord-add"); if (!b) return;
      var on = has(box.dataset.order);
      b.classList.toggle("on", on);
      b.textContent = on ? "✓ Added to your order" : (box.dataset.kind === "service" ? "+ Add to order" : "+ Order one like this");
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function toggle(name) {
    if (has(name)) list.splice(list.indexOf(name), 1); else { list.push(name); say("Added: " + name); bump(); }
    save(); render();
  }
  function say(t) {
    toast.textContent = t; toast.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }
  function bump() { fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump"); }
  function open() {
    lastFocus = document.activeElement;
    document.documentElement.classList.add("ord-open");
    setTimeout(function () { (list.length ? panel.querySelector("#ord-name") : panel.querySelector(".ord-x")).focus({ preventScroll: true }); }, 350);
  }
  function close() {
    document.documentElement.classList.remove("ord-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  // buttons on reels, memories and services
  document.querySelectorAll("[data-order]").forEach(function (box) {
    var b = el("button", "ord-add"); b.type = "button";
    b.addEventListener("click", function (e) { e.preventDefault(); toggle(box.dataset.order); });
    box.appendChild(b);
  });

  fab.addEventListener("click", open);
  shade.addEventListener("click", close);
  panel.querySelector(".ord-x").addEventListener("click", close);
  panel.querySelector(".ord-close2").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.documentElement.classList.contains("ord-open")) close(); });
  // links like href="#order" open the panel
  document.querySelectorAll('a[href$="#order"]').forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); open(); }); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var F = function (id) { return panel.querySelector("#ord-" + id); };   // form.name would be the form's own name
    var name = F("name").value.trim(), mobile = F("mobile").value.trim(), email = F("email").value.trim();
    var digits = mobile.replace(/\D/g, "");
    if (!name) return warn("Please write your name.", F("name"));
    if (digits.length < 10 || digits.length > 13) return warn("Please write a valid mobile number.", F("mobile"));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return warn("Please write a valid email.", F("email"));
    if (panel.querySelector(".ord-hp").value) return;                       // a bot filled the hidden field
    var order = list.length ? list.join(", ") : "No reel picked";
    var data = {
      name: name, mobile: mobile, email: email, order: order,
      message: F("msg").value.trim() || "-",
      page: location.href,
      _subject: "New order from your website: " + name,
      _template: "table"
    };
    var send = form.querySelector(".ord-send");
    send.disabled = true; send.textContent = "Sending...";
    msg.textContent = "";
    fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (String(j.success) === "true") {
          list = []; save(); render(); form.reset();
          form.hidden = true; done.hidden = false;
        } else fail(data, j.message);
      })
      .catch(function () { fail(data); })
      .then(function () { send.disabled = false; send.textContent = "Send my order"; });
  });
  function warn(t, field) { msg.textContent = t; field.focus(); }
  function fail(d, why) {
    var body = "Name: " + d.name + "\nMobile: " + d.mobile + "\nEmail: " + d.email + "\nOrder: " + d.order + "\nMessage: " + d.message;
    msg.textContent = "";
    msg.appendChild(document.createTextNode((why ? why + " " : "The order could not be sent. ") + "Please email it to "));
    var a = el("a", "", EMAIL); a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Order from your website") + "&body=" + encodeURIComponent(body);
    msg.appendChild(a); msg.appendChild(document.createTextNode("."));
  }

  render();
})();

/* Copy the UPI ID (Contact card and order thank-you) */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest && ev.target.closest(".pay-copy");
  if (!b) return;
  var id = b.getAttribute("data-upi"), label = b.textContent;
  function ok() { b.textContent = "Copied \u2713"; b.classList.add("done"); setTimeout(function () { b.textContent = label; b.classList.remove("done"); }, 2000); }
  function old() { var t = document.createElement("textarea"); t.value = id; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} t.remove(); ok(); }
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(id).then(ok, old); else old();
});
