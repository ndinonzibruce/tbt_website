/* CrossCon27 guide: the hero: a scene from the driving game, with Play and Read buttons. Loads drive3d.js only when it is tapped. */
(function () {
  "use strict";
  var SRC = "drive3d.js?v=4", VANS = ["Bruce", "Caleb", "Stone", "Jason"], live = null, loading = null;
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
    var board = root.querySelector(".billboard"), read = root.querySelector(".readall"); if (!board || root.querySelector(".hero-go")) return;
    // the billboard becomes a full-width scene from the game; its own words stay as they are
    board.classList.add("is-drive");
    board.insertAdjacentHTML("afterbegin", '<picture class="hero-pic"><source media="(min-aspect-ratio: 1/1)" srcset="img/hero-wide.webp"><img src="img/hero-tall.webp" width="780" height="1560" alt="Our vans on the highway at sunset, with the Gateway Arch ahead"></picture>');
    var c = document.createElement("div"); c.className = "hero-go";
    c.innerHTML = '<fieldset><legend>Ride in</legend></fieldset><button type="button" class="ride-go">Play the drive</button><div class="hero-two"><a class="hero-read" href="#where-to">Read the guide</a><button type="button" class="ride-look">Look around</button></div><p class="ride-msg" role="status"></p>';
    board.appendChild(c);
    if (read) setTimeout(function () { board.parentNode.insertBefore(read, board.nextSibling); }, 0); // straight after the hero, so nobody misses it
    c.querySelector(".hero-read").addEventListener("click", function (e) { var j = root.querySelector(".jump"); if (!j) return; e.preventDefault(); e.stopPropagation(); j.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }); var h = j.querySelector("a"); if (h) h.focus({ preventScroll: true }); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { document.documentElement.classList.toggle("at-hero", es[0].isIntersecting); }, { rootMargin: "-60% 0px 0px 0px" }).observe(board);
    var fs = c.querySelector("fieldset"), mine = store() || "Bruce", go = c.querySelector(".ride-go"), look = c.querySelector(".ride-look"), msg = c.querySelector(".ride-msg");
    VANS.forEach(function (v) { var l = document.createElement("label"); l.innerHTML = '<input type="radio" name="ridevan" aria-label="' + v + '\u2019s van" value="' + v + '"' + (v === mine ? " checked" : "") + '><span>' + v + '</span>'; l.firstChild.addEventListener("change", function () { mine = v; store(v); }); fs.appendChild(l); });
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
