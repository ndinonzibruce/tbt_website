/* CrossCon27 guide: the "Take the drive" card. Loads drive3d.js only when it is tapped. */
(function () {
  "use strict";
  var SRC = "drive3d.js?v=2", VANS = ["Bruce", "Caleb", "Stone", "Jason"], live = null, loading = null;
  function calm() { return document.documentElement.getAttribute("data-motion") !== "on"; }
  function store(v) { try { if (v) localStorage.setItem("cc27-van", v); return localStorage.getItem("cc27-van"); } catch (e) { return v; } }
  function load() {
    if (window.CC27Drive3D) return Promise.resolve();
    return loading || (loading = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = SRC; s.onload = ok; s.onerror = function () { loading = null; s.remove(); no(); }; document.head.appendChild(s); }));
  }
  // town names and their "Strange but true" lines, straight from the unlocked route section
  function towns(root) {
    return [].slice.call(root.querySelectorAll("ol.route li.stop")).map(function (li) {
      var p = li.querySelector("details p"), txt = p ? p.textContent : "", k = txt.indexOf("Strange but true:"), fact = k < 0 ? "" : txt.slice(k + 17).trim(), m = +li.querySelector(".mile-n").textContent, fact = fact.replace(/^the company\u2019s/, "Buc-ee\u2019s").replace(/^its builder/, "the cross\u2019s builder").replace(/^it stands/, "our hotel stands"), n = li.querySelector(".where").textContent.replace(/, [A-Z]{2}$/, "");
      return { m: m, name: m === 582 ? "St. Louis" : n, fact: fact.charAt(0).toUpperCase() + fact.slice(1), li: li };
    });
  }
  function mount(root) {
    var anchor = root.querySelector(".hud") || root.querySelector(".readall"); if (!anchor || root.querySelector(".ride")) return;
    var c = document.createElement("section"); c.className = "ride"; c.setAttribute("aria-labelledby", "rideH");
    c.innerHTML = '<div class="ride-pic"><img src="img/drive.webp" width="900" height="560" alt="A van on the highway at sunset with the Gateway Arch ahead" loading="lazy"></div><div class="ride-txt"><h2 id="rideH">Take the drive</h2><p>Get your van to St. Louis. Switch lanes, dodge traffic, grab the coffee, and answer the road signs by picking the right lane.</p><fieldset><legend>Ride in</legend></fieldset><button type="button" class="ride-go">Play the drive</button><button type="button" class="ride-look">Look around and read the guide</button><p class="ride-msg" role="status"></p></div>';
    var fs = c.querySelector("fieldset"), mine = store() || "Bruce", go = c.querySelector(".ride-go"), look = c.querySelector(".ride-look"), msg = c.querySelector(".ride-msg");
    VANS.forEach(function (v) { var l = document.createElement("label"); l.innerHTML = '<input type="radio" name="ridevan" value="' + v + '"' + (v === mine ? " checked" : "") + '><span>' + v + '\u2019s van</span>'; l.firstChild.addEventListener("change", function () { mine = v; store(v); }); fs.appendChild(l); });
    anchor.parentNode.insertBefore(c, anchor);
    function start(game) {
      if (live) return; go.disabled = look.disabled = true; msg.textContent = "Warming up the van\u2026";
      Promise.all([load(), document.fonts && document.fonts.ready]).then(function () {
        var secs = [].slice.call(root.querySelectorAll(".exit")).map(function (s) { return { id: s.id, n: s.getAttribute("data-n"), title: s.querySelector(".exit-head h2").textContent, kind: (s.className.match(/sign-(\w+)/) || [])[1], icon: s.querySelector(".exit-icon").getAttribute("src"), body: s.querySelector(".exit-body") }; });
        history.pushState({ drive: 1 }, "");
        live = CC27Drive3D.open({ sections: secs, towns: towns(root), van: mine, calm: calm(), game: game, back: function () { history.back(); }, onClose: function () { live = null; window.CC27DriveLive = null; go.focus({ preventScroll: true }); } });
        window.CC27DriveLive = live; go.disabled = look.disabled = false;
        if (!live) { history.back(); msg.textContent = "This phone can\u2019t show the 3D drive. Everything is still in the guide below."; } else msg.textContent = "";
      }).catch(function () { go.disabled = look.disabled = false; msg.textContent = "The drive didn\u2019t load. Check your signal and tap again."; });
    }
    go.addEventListener("click", function () { start(true); });
    look.addEventListener("click", function () { start(false); });
    addEventListener("popstate", function () { if (!live) return; if (live.isReading()) { live.closePanel(); history.pushState({ drive: 1 }, ""); } else live.close(); });
  }
  window.CC27Ride = { mount: mount, towns: towns };
})();
