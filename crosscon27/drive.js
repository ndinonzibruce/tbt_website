/* CrossCon27 guide: scrolling the page drives the 582 miles.
   A highway is drawn behind the guide, town signs pass at their real mile, and the Arch rises near the end.
   Cosmetic only. Off when the Motion switch is off, and it rests a few seconds after the last scroll. */
(function () {
  "use strict";
  var TOWNS = [["Canfield", 0], ["Akron", 50], ["Mansfield", 110], ["Columbus", 170], ["Springfield", 205], ["Buc-ee\u2019s", 230], ["Indiana line", 265], ["Indianapolis", 335], ["Terre Haute", 415], ["Illinois line", 420], ["Effingham", 480], ["Vandalia", 515], ["Collinsville", 565], ["St. Louis", 582]];
  var TOTAL = 582, UNIT = 1.6; // world units per mile
  // sky by progress: [stop, top colour, horizon colour]
  var SKY = [[0, [6, 8, 16], [24, 26, 44]], [.12, [12, 16, 34], [196, 92, 40]], [.3, [14, 34, 48], [92, 142, 146]], [.62, [16, 30, 44], [120, 128, 116]], [.82, [22, 14, 34], [214, 96, 44]], [1, [6, 8, 18], [38, 48, 74]]];
  var html = document.documentElement;
  function on() { return html.getAttribute("data-motion") === "on"; }
  function mix(a, b, f) { return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * f); }).join(",") + ")"; }

  function mount(root) {
    if (document.getElementById("drive")) return;
    var c = document.createElement("canvas"); c.id = "drive"; c.setAttribute("aria-hidden", "true");
    root.parentNode.insertBefore(c, root);
    var g = c.getContext("2d"); if (!g) { c.remove(); return; }
    var dash = document.createElement("div"); dash.className = "dash";
    dash.innerHTML = '<p class="dash-odo" aria-hidden="true"><b>0</b><span>mi</span><i>Canfield</i></p><button type="button" class="dash-gas">Hold to drive</button>';
    root.parentNode.appendChild(dash);
    var odo = dash.querySelector("b"), near = dash.querySelector("i"), gas = dash.querySelector(".dash-gas");
    // a town's "Strange but true" line pops up once, when you roll past its sign at reading speed
    var card = document.createElement("aside"); card.className = "town"; card.hidden = true; card.setAttribute("aria-label", "Town you are passing");
    card.innerHTML = '<button type="button">Close</button><h2></h2><p></p>'; root.parentNode.appendChild(card);
    var facts = window.CC27Ride ? CC27Ride.towns(root) : [], seen = {}, cardT = 0, lastMile = null;
    card.querySelector("button").addEventListener("click", function () { card.hidden = true; });
    function town(mile) {
      if (lastMile !== null && mile > lastMile && mile - lastMile < 25) facts.forEach(function (f) {
        if (f.m > lastMile && f.m <= mile && f.fact && !seen[f.m]) { seen[f.m] = 1; card.hidden = true; void card.offsetWidth; card.querySelector("h2").textContent = f.name + ", mile " + f.m; card.querySelector("p").textContent = f.fact; card.hidden = false; clearTimeout(cardT); cardT = setTimeout(function () { card.hidden = true; }, 9000); }
      });
      lastMile = mile;
    }
    var secs = [].slice.call(root.querySelectorAll(".exit")).map(function (s, i) { return { s: s, h: s.querySelector(".exit-head"), b: s.querySelector(".exit-body"), side: i % 2 ? 1 : -1 }; });
    var stars = []; for (var i = 0; i < 70; i++) stars.push([Math.random(), Math.random(), Math.random() * 1.2 + .4]);
    var W, H, D, pos = 0, last = 0, vel = 0, rest = 0, raf = 0, pedal = false, wasOn = null;

    function size() {
      D = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
      c.width = W * D; c.height = H * D; wake();
    }
    function prog() { var m = html.scrollHeight - innerHeight; return m > 0 ? Math.max(0, Math.min(1, scrollY / m)) : 0; }

    function scene(p) {
      var hor = H * .46, cx = W / 2, i, a = SKY[0], b = SKY[1];
      for (i = 0; i < SKY.length - 1; i++) if (p >= SKY[i][0]) { a = SKY[i]; b = SKY[i + 1]; }
      var f = (p - a[0]) / (b[0] - a[0]);
      g.setTransform(D, 0, 0, D, 0, 0);
      var sky = g.createLinearGradient(0, 0, 0, hor); sky.addColorStop(0, mix(a[1], b[1], f)); sky.addColorStop(1, mix(a[2], b[2], f));
      g.fillStyle = sky; g.fillRect(0, 0, W, hor + 1);
      var night = Math.max(0, 1 - p / .16, (p - .86) / .14);
      if (night > 0) { g.fillStyle = "rgba(245,242,234," + night * .8 + ")"; stars.forEach(function (s) { g.fillRect(s[0] * W, s[1] * hor * .9, s[2], s[2]); }); }
      // the Arch: 630 feet tall, 630 feet wide, so it is drawn square
      var arch = Math.max(0, (p - .55) / .45);
      if (arch > 0) {
        var s = 10 + Math.pow(arch, 2.2) * Math.min(W * .62, hor * .8), k, x, y;
        g.strokeStyle = "#D4B072"; g.lineWidth = Math.max(1, s * .045); g.lineJoin = "round"; g.beginPath();
        for (k = 0; k <= 40; k++) { x = k / 20 - 1; y = 1 - (Math.cosh(x * 2.2) - 1) / (Math.cosh(2.2) - 1); g[k ? "lineTo" : "moveTo"](cx + x * s / 2, hor - y * s); }
        g.stroke();
      }
      // ground and road
      g.fillStyle = "#0c0d0c"; g.fillRect(0, hor, W, H - hor);
      var cam = H - hor, rw = Math.max(W * .62, 260);
      function X(wx, z) { return cx + wx * rw / z; }
      function Y(z) { return hor + cam / z; }
      function quad(x1, x2, z1, z2) { g.beginPath(); g.moveTo(X(x1, z1), Y(z1)); g.lineTo(X(x2, z1), Y(z1)); g.lineTo(X(x2, z2), Y(z2)); g.lineTo(X(x1, z2), Y(z2)); g.fill(); }
      g.fillStyle = "#1a1a1d"; quad(-1, 1, .9, 90);
      g.fillStyle = "#D4B072"; quad(-.97, -.94, .9, 60); g.fillStyle = "#CFC8BE"; quad(.94, .97, .9, 60);
      var long = 1.4 + Math.min(3, Math.abs(vel) * 1.5), o = pos % 5, z;
      g.fillStyle = "#FFC400";
      for (z = 60 - o; z > -5; z -= 5) { if (z + long > .9) quad(-.018, .018, Math.max(.9, z), Math.max(.95, z + long)); }
      // reflector posts, stretched by speed
      o = pos % 7;
      for (z = 63 - o; z > .9; z -= 7) [-1.25, 1.25].forEach(function (wx) {
        var px = X(wx, z), py = Y(z), ph = cam * .22 / z; g.fillStyle = "#3a3f47"; g.fillRect(px - 1.5 / z, py - ph, 3 / z + .5, ph);
        g.fillStyle = "#84EEE3"; g.fillRect(px - 5 / z, py - ph, 10 / z + 1, 7 / z + 1);
      });
      // town signs, at their own mile
      for (i = TOWNS.length - 1; i >= 0; i--) {
        z = TOWNS[i][1] * UNIT - pos + 3; if (z < .9 || z > 42) continue;
        var side = i % 2 ? -1 : 1, sx = X(side * 1.45, z), sy = Y(z), u = rw / z, w = u * .95, h = u * .36, top = sy - u * .95;
        g.fillStyle = "#6d6f73"; g.fillRect(sx - u * .02, top, u * .04, sy - top);
        g.fillStyle = "#0f5c3b"; g.fillRect(sx - w / 2, top, w, h); g.strokeStyle = "#F5F2EA"; g.lineWidth = Math.max(.6, u * .012); g.strokeRect(sx - w / 2 + u * .03, top + u * .03, w - u * .06, h - u * .06);
        if (u > 26) { g.fillStyle = "#F5F2EA"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "700 " + u * .12 + "px Montserrat, sans-serif"; g.fillText(TOWNS[i][0], sx, top + h * .38, w * .85); g.font = "600 " + u * .08 + "px Montserrat, sans-serif"; g.fillText("MILE " + TOWNS[i][1], sx, top + h * .72); }
      }
    }

    // section signs come down the road at you; the panels slide in from alternating shoulders
    function shift() {
      var vh = innerHeight;
      secs.forEach(function (o) {
        var t = o.s.getBoundingClientRect().top; if (t > vh * 1.3 || t < -vh) { if (o.live) { o.h.style.transform = o.b.style.transform = ""; o.live = 0; } return; }
        var k = Math.max(0, Math.min(1, (t - vh * .5) / (vh * .5))); k = k * k; o.live = 1;
        o.h.style.transform = k ? "perspective(700px) translateY(" + (-k * 60) + "px) rotateX(" + (-k * 38) + "deg) scale(" + (1 - k * .55) + ")" : "";
        o.b.style.transform = k ? "translateX(" + (o.side * k * 56) + "px) rotate(" + (o.side * k * 1.6) + "deg)" : "";
      });
    }
    function clear() { secs.forEach(function (o) { o.h.style.transform = o.b.style.transform = ""; o.live = 0; }); }

    function frame(ts) {
      raf = 0; if (!on() || document.hidden) return;
      var dt = Math.min(50, ts - last || 16); last = ts;
      if (pedal) scrollBy({ top: dt * 1.5, behavior: "instant" });
      var p = prog(), want = p * TOTAL * UNIT, was = pos;
      pos += (want - pos) * (1 - Math.exp(-dt / 110)); vel = (pos - was) / dt * 16;
      scene(p); shift();
      var mile = Math.round(p * TOTAL), t = TOWNS[0][0]; TOWNS.forEach(function (x) { if (x[1] <= mile) t = x[0]; });
      odo.textContent = mile; near.textContent = t; town(mile);
      rest = Math.abs(want - pos) < .02 && !pedal ? rest + 1 : 0;
      if (rest < 20) raf = requestAnimationFrame(frame);
    }
    function wake() {
      var o = on();
      if (o !== wasOn) { wasOn = o; if (!o) { clear(); card.hidden = true; } }
      rest = 0; if (o && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }
    function press(e) { if (e.type === "keydown" && e.key !== " " && e.key !== "Enter") return; e.preventDefault(); pedal = true; gas.classList.add("is-down"); wake(); }
    function lift() { pedal = false; gas.classList.remove("is-down"); }
    gas.addEventListener("pointerdown", press); gas.addEventListener("keydown", press);
    gas.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    ["pointerup", "pointercancel", "blur"].forEach(function (n) { addEventListener(n, lift); });
    gas.addEventListener("keyup", lift); gas.addEventListener("blur", lift);
    addEventListener("scroll", wake, { passive: true }); addEventListener("resize", size);
    document.addEventListener("visibilitychange", wake);
    new MutationObserver(wake).observe(html, { attributes: true, attributeFilter: ["data-motion"] });
    pos = prog() * TOTAL * UNIT; size();
  }
  window.CC27Drive = { mount: mount };
})();
