/* CrossCon27 guide: trip tracker and motion layer.
   Everything here is cosmetic. The guide works without it, and the Motion switch turns the movement off.
   The van's position is an estimate from the plan's times (see PLAN), not GPS. */
(function () {
  "use strict";

  var STOPS = [
    { n: "Canfield", m: 0, lat: 41.02, lon: -80.76, lab: "Canfield", up: true, end: "end" },
    { n: "Akron", m: 50, lat: 41.08, lon: -81.52 },
    { n: "Mansfield", m: 110, lat: 40.76, lon: -82.52 },
    { n: "Columbus", m: 170, lat: 39.96, lon: -83.00, lab: "Columbus", up: true },
    { n: "Springfield", m: 205, lat: 39.92, lon: -83.81 },
    { n: "Huber Heights", m: 230, lat: 39.86, lon: -84.12, lab: "Buc-ee\u2019s", up: false },
    { n: "Indianapolis", m: 335, lat: 39.77, lon: -86.16, lab: "Indy", up: true },
    { n: "Terre Haute", m: 415, lat: 39.47, lon: -87.41 },
    { n: "Effingham", m: 480, lat: 39.12, lon: -88.54, lab: "Effingham", up: true },
    { n: "Vandalia", m: 515, lat: 38.96, lon: -89.09 },
    { n: "Collinsville", m: 565, lat: 38.67, lon: -89.98 },
    { n: "St. Louis", m: 582, lat: 38.63, lon: -90.19, lab: "St. Louis", up: false, end: "start" }
  ];
  var TOTAL = 582;

  // The plan, all in Eastern time. Outbound Dec 30, home Jan 2.
  function T(s) { return new Date(s).getTime(); }
  var PLAN = {
    out0: T("2026-12-30T05:30:00-05:00"),   // wheels roll
    buc0: T("2026-12-30T09:00:00-05:00"),   // reach Buc-ee's, mile 230
    buc1: T("2026-12-30T09:45:00-05:00"),   // back on I-70
    out1: T("2026-12-30T16:30:00-05:00"),   // arrive St. Louis (3:30 PM Central)
    ret0: T("2027-01-02T11:30:00-05:00"),   // leave St. Louis (10:30 AM Central)
    ret1: T("2027-01-02T22:00:00-05:00")    // back at Old North Church
  };

  var NS = "http://www.w3.org/2000/svg";
  var W = 360, H = 150, PADX = 24, PADY = 22;
  var scale = (W - PADX * 2) / ((90.19 - 80.76) * 0.766);
  STOPS.forEach(function (s) {
    s.x = PADX + (s.lon + 90.19) * 0.766 * scale;
    s.y = PADY + (41.08 - s.lat) * scale;
  });

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // ----- motion switch -----
  var root = document.documentElement;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saved = null; try { saved = localStorage.getItem("cc27-motion"); } catch (e) {}
  function motionOn() { return root.getAttribute("data-motion") === "on"; }
  function setMotion(on, remember) {
    root.setAttribute("data-motion", on ? "on" : "off");
    if (remember) { try { localStorage.setItem("cc27-motion", on ? "on" : "off"); } catch (e) {} }
  }
  setMotion(reduced ? false : saved !== "off", false);

  // ----- where is the van, by the plan -----
  function now() {
    var q = /[?&]hudtime=([^&]+)/.exec(location.search); // for testing: ?hudtime=2026-12-30T11:00:00-05:00
    if (q) { var t = new Date(decodeURIComponent(q[1])).getTime(); if (!isNaN(t)) return t; }
    return Date.now();
  }
  function stateAt(t) {
    var p = PLAN, f;
    if (t < p.out0) return { mile: 0, dir: 1, phase: "wait", label: "STANDING BY" };
    if (t < p.buc0) { f = (t - p.out0) / (p.buc0 - p.out0); return { mile: 230 * f, dir: 1, phase: "drive", label: "ON THE ROAD" }; }
    if (t < p.buc1) return { mile: 230, dir: 1, phase: "pit", label: "PIT STOP \u00B7 BUC-EE\u2019S" };
    if (t < p.out1) { f = (t - p.buc1) / (p.out1 - p.buc1); return { mile: 230 + (TOTAL - 230) * f, dir: 1, phase: "drive", label: "ON THE ROAD" }; }
    if (t < p.ret0) return { mile: TOTAL, dir: 1, phase: "stl", label: "IN ST. LOUIS" };
    if (t < p.ret1) { f = (t - p.ret0) / (p.ret1 - p.ret0); return { mile: TOTAL * (1 - f), dir: -1, phase: "drive", label: "HEADED HOME" }; }
    return { mile: 0, dir: -1, phase: "home", label: "HOME" };
  }

  function pointAt(mile) {
    var i = 0;
    while (i < STOPS.length - 2 && mile > STOPS[i + 1].m) i++;
    var a = STOPS[i], b = STOPS[i + 1], f = (mile - a.m) / (b.m - a.m);
    f = Math.max(0, Math.min(1, f));
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, seg: i };
  }
  function pathD(from, to) { // from/to are miles, in either order
    var lo = Math.min(from, to), hi = Math.max(from, to), pts = [], p = pointAt(lo);
    pts.push([p.x, p.y]);
    STOPS.forEach(function (s) { if (s.m > lo && s.m < hi) pts.push([s.x, s.y]); });
    p = pointAt(hi); pts.push([p.x, p.y]);
    return "M" + pts.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" L");
  }

  function mount(rootEl) {
    var anchor = $(".readall", rootEl) || $(".countdown", rootEl);
    if (!anchor || $(".hud", rootEl)) return;

    var sec = document.createElement("section");
    sec.className = "hud"; sec.setAttribute("aria-label", "Trip tracker");
    sec.innerHTML =
      '<div class="hud-top"><span class="hud-tag">TRIP TRACKER</span>' +
      '<span class="hud-est">Estimated from the plan, not live GPS</span>' +
      '<button type="button" class="hud-motion" aria-pressed="true"><span class="hud-led" aria-hidden="true"></span><span class="hud-motion-t">Motion on</span></button></div>' +
      '<div class="hud-map"></div>' +
      '<dl class="hud-read">' +
      '<div><dt>Status</dt><dd data-r="status">\u2014</dd></div>' +
      '<div><dt>Mile</dt><dd data-r="mile">0</dd></div>' +
      '<div><dt>Next</dt><dd data-r="next">\u2014</dd></div>' +
      '<div><dt>Arrive</dt><dd data-r="eta">\u2014</dd></div></dl>' +
      '<p class="hud-sel" data-r="sel" aria-live="polite">Tap a town on the map to jump to its stop.</p>';
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);

    // ---- map ----
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, class: "hud-svg", role: "img", "aria-label": "Route map from Canfield, Ohio on the right to St. Louis, Missouri on the left" });
    $(".hud-map", sec).appendChild(svg);
    var all = pathD(0, TOTAL);
    el("path", { d: all, class: "hud-route" }, svg);
    var done = el("path", { d: "M0 0", class: "hud-done" }, svg);
    var dots = [];
    STOPS.forEach(function (s, i) {
      var g = el("g", { class: "hud-stop", tabindex: "0", role: "button", "aria-label": s.n + ", mile " + s.m + ". Jump to this stop." }, svg);
      el("circle", { cx: s.x, cy: s.y, r: 12, class: "hud-hit" }, g);
      var c = el("circle", { cx: s.x, cy: s.y, r: s.lab ? 4 : 2.8, class: "hud-dot" }, g);
      if (s.lab) {
        var t = el("text", { x: s.end === "start" ? 8 : s.end === "end" ? W - 8 : s.x, y: s.y + (s.up ? -9 : 17), "text-anchor": s.end || "middle", class: "hud-lab" }, g);
        t.textContent = s.lab;
      }
      g.addEventListener("click", function () { pick(i); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(i); } });
      dots.push(c);
    });
    var van = el("g", { class: "hud-van" }, svg);
    el("circle", { r: 5, class: "hud-ring" }, van);
    el("circle", { r: 5, class: "hud-ring hud-ring2" }, van);
    el("circle", { r: 4.2, class: "hud-vandot" }, van);

    var r = {}; ["status", "mile", "next", "eta", "sel"].forEach(function (k) { r[k] = $('[data-r="' + k + '"]', sec); });

    var cur = { mile: null };
    function draw(mile, st) {
      var p = pointAt(mile);
      van.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")");
      var from = st.dir === 1 ? 0 : TOTAL;
      done.setAttribute("d", Math.abs(mile - from) < 0.5 ? "M0 0" : pathD(from, mile));
      dots.forEach(function (d, i) {
        var s = STOPS[i], reached = st.dir === 1 ? s.m <= mile + 0.01 : s.m >= mile - 0.01;
        d.setAttribute("class", "hud-dot" + (reached ? " is-reached" : ""));
      });
      r.mile.textContent = Math.round(mile) + " / " + TOTAL;
    }
    function readouts(st, t) {
      r.status.textContent = st.label;
      var next = null, i;
      if (st.dir === 1) { for (i = 0; i < STOPS.length; i++) if (STOPS[i].m > st.mile + 0.5) { next = STOPS[i]; break; } }
      else { for (i = STOPS.length - 1; i >= 0; i--) if (STOPS[i].m < st.mile - 0.5) { next = STOPS[i]; break; } }
      if (st.phase === "wait") { r.next.textContent = "Akron \u00B7 50 mi"; r.eta.textContent = "3:30 PM CT"; }
      else if (st.phase === "stl") { r.next.textContent = "Sessions"; r.eta.textContent = "Back Jan 2, ~10 PM ET"; }
      else if (st.phase === "home") { r.next.textContent = "Rest up"; r.eta.textContent = "Arrived"; }
      else {
        r.next.textContent = next ? next.n + " \u00B7 " + Math.round(Math.abs(next.m - st.mile)) + " mi" : "\u2014";
        r.eta.textContent = st.dir === 1 ? "~3:30 PM CT" : "~10 PM ET";
      }
    }

    var tweenId = 0;
    function update(first) {
      var t = now(), st = stateAt(t);
      readouts(st, t);
      var from = cur.mile === null ? (first ? (st.dir === 1 ? 0 : TOTAL) : st.mile) : cur.mile;
      cur.mile = st.mile;
      if (!motionOn() || Math.abs(from - st.mile) < 0.3) { draw(st.mile, st); return; }
      var t0 = performance.now(), dur = 1500, id = ++tweenId;
      (function step(ts) {
        if (id !== tweenId) return;
        var f = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - f, 3);
        draw(from + (st.mile - from) * e, st);
        if (f < 1) requestAnimationFrame(step);
      })(t0);
    }
    function pick(i) {
      var s = STOPS[i], stops = rootEl.querySelectorAll("ol.route li.stop"), tgt = null, k;
      for (k = 0; k < stops.length; k++) { var mn = stops[k].querySelector(".mile-n"); if (mn && +mn.textContent === s.m) { tgt = stops[k]; break; } }
      r.sel.textContent = s.n + " \u00B7 mile " + s.m;
      if (tgt) {
        var d = tgt.querySelector("details"); if (d) d.open = true;
        tgt.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block: "center" });
        tgt.classList.add("hud-ping"); setTimeout(function () { tgt.classList.remove("hud-ping"); }, 1300);
      }
    }

    // ---- motion switch ----
    var btn = $(".hud-motion", sec), bt = $(".hud-motion-t", sec);
    function paintBtn() {
      var on = motionOn(); btn.setAttribute("aria-pressed", on ? "true" : "false"); bt.textContent = on ? "Motion on" : "Motion off";
      if (reduced) { btn.disabled = true; bt.textContent = "Motion off (device setting)"; }
    }
    btn.addEventListener("click", function () { setMotion(!motionOn(), true); paintBtn(); });
    paintBtn();

    // pause the background drift when the panel is off screen
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { sec.classList.toggle("is-vis", e.isIntersecting); }); }, { threshold: 0 }).observe(sec);
    } else sec.classList.add("is-vis");

    update(true);
    setInterval(function () { update(false); }, 30000);

    // pulse the heading you just jumped to from the menu or a link
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#s"]'); if (!a) return;
      var id = a.getAttribute("href").slice(1);
      setTimeout(function () {
        var h = document.querySelector("#" + id + " .exit-head"); if (!h) return;
        h.classList.add("hud-ping"); setTimeout(function () { h.classList.remove("hud-ping"); }, 1300);
      }, 450);
    });
  }

  window.CC27Hud = { mount: mount };
})();
