/* CrossCon27 guide: the "Right now" panel at the top. It reads the plan from the encrypted guide
   (#nowPlan: [start, end, title, what to do, place or [button, link]], Central time) and follows the clock, so it works with no signal. */
(function () {
  "use strict";
  var TZ = "America/Chicago", plan = [], box = null, shown = "";
  var MAPS = "https://www.google.com/maps/", DOME = "The+Dome+at+America%27s+Center+701+Convention+Plaza+St.+Louis+MO", HOTEL = "Live!+by+Loews+St.+Louis+799+Clark+Ave+St.+Louis+MO";
  var PLACES = { dome: ["Walk to the Dome", MAPS + "dir/?api=1&destination=" + DOME + "&travelmode=walking"], hotel: ["Walk to the hotel", MAPS + "dir/?api=1&destination=" + HOTEL + "&travelmode=walking"], stream: ["Watch the stream", "https://www.crosscon.com/livestream"] };
  function clock() { // for testing: ?hudtime=2026-12-31T14:30:00-06:00
    var q = /[?&]hudtime=([^&]+)/.exec(location.search), t = q && Date.parse(decodeURIComponent(q[1])); return t || Date.now();
  }
  function hm(t) { return new Date(t).toLocaleTimeString("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).replace("12:00 AM", "midnight"); }
  function day(t) { return new Date(t).toLocaleDateString("en-US", { timeZone: TZ, weekday: "long" }); }
  function left(ms) { var m = Math.max(1, Math.ceil(ms / 60000)), h = Math.floor(m / 60); return h ? h + " hr" + (m % 60 ? " " + m % 60 + " min" : "") : m + " min"; }
  function at(t) { for (var i = 0; i < plan.length; i++) if (t >= plan[i].a && t < plan[i].b) return i; return -1; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function label() { var i = at(clock()); return i < 0 ? "" : "Now: " + plan[i].title; }
  function draw() {
    var t = clock(), i = at(t); box.hidden = i < 0; if (i < 0) return;
    var p = plan[i], n = plan[i + 1];
    if (shown !== String(i)) {
      shown = String(i); var open = !!box.querySelector("details[open]"); box.textContent = "";
      box.appendChild(el("p", "rn-top")); var h = el("h2", "", p.title); h.id = "rnTitle"; box.appendChild(h);
      var ul = el("ul", "rn-do"); p.todo.forEach(function (x) { ul.appendChild(el("li", "", x)); }); box.appendChild(ul);
      if (n) box.appendChild(el("p", "rn-next"));
      var row = el("p", "rn-links"), pl = Array.isArray(p.place) ? p.place : PLACES[p.place];
      if (pl) { var a = el("a", "", pl[0]); a.href = pl[1]; a.target = "_blank"; a.rel = "noopener"; row.appendChild(a); }
      var s = el("a", "", "Full schedule"); s.href = "#s08"; row.appendChild(s); box.appendChild(row);
      var rest = plan.slice(i + 1).filter(function (x) { return day(x.a) === day(t); });
      if (rest.length > 1) {
        var d = el("details"), ol = el("ol"); d.open = open; d.appendChild(el("summary", "", "The rest of " + day(t)));
        rest.forEach(function (x) { var li = el("li"); li.appendChild(el("b", "", hm(x.a))); li.appendChild(el("span", "", x.title)); ol.appendChild(li); }); d.appendChild(ol); box.appendChild(d);
      }
      box.appendChild(el("p", "rn-note", "St. Louis (Central) time. If WhatsApp says something different, go with WhatsApp."));
      dispatchEvent(new Event("scroll")); // refreshes the label in the top bar
    }
    box.querySelector(".rn-top").innerHTML = "<b>Right now</b> <span></span>"; box.querySelector(".rn-top span").textContent = "until " + hm(p.b) + ", " + left(p.b - t) + " left";
    if (n) { var e = box.querySelector(".rn-next"); e.textContent = ""; e.appendChild(el("b", "", "Next, " + (day(n.a) === day(t) ? "" : day(n.a) + " ") + hm(n.a) + ":")); e.appendChild(document.createTextNode(" " + n.title)); }
  }
  function mount(root) {
    var src = root.querySelector("#nowPlan"), first = root.querySelector(".wt") || root.querySelector(".dash-top") || root.querySelector(".billboard"); if (!src || !first || box) return;
    try { plan = JSON.parse(src.getAttribute("data-plan")).map(function (r) { return { a: Date.parse(r[0] + ":00-06:00"), b: Date.parse(r[1] + ":00-06:00"), title: r[2], todo: r[3], place: r[4] }; }); } catch (e) { return; }
    box = el("section", "right-now"); box.setAttribute("aria-labelledby", "rnTitle"); box.hidden = true; first.parentNode.insertBefore(box, first);
    // the "before we leave" reminder is done once the vans have left
    var ra = root.querySelector(".readall"); if (ra && plan.length && clock() >= plan[0].a) ra.hidden = true;
    draw(); setInterval(draw, 15000); document.addEventListener("visibilitychange", function () { if (!document.hidden) draw(); });
  }
  window.CC27Now = { mount: mount, label: label };
})();
