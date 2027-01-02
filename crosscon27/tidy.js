/* CrossCon27 guide: the calm layout. Sections are a short list that opens on tap,
   and the blocks that used to stack up under the hero move into the section they belong to. */
(function () {
  "use strict";
  var GROUPS = { s01: "Before we go", s08: "The weekend", s16: "Games and fun", s23: "Help and extras" };
  var QUICK = [["s09", "Rooms"], ["s10", "Vans"], ["s08", "Schedule"], ["s14", "Food"], ["s11", "Packing"], ["s23", "Need help?"]];
  function mount(root) {
    if (root.querySelector(".row-btn")) return;
    var $ = function (s) { return root.querySelector(s); }, secs = [].slice.call(root.querySelectorAll(".exit"));
    function moveIn(sel, id, last) { var e = $(sel), b = $("#" + id + " .exit-body"); if (e && b) { if (last) b.appendChild(e); else b.insertBefore(e, b.firstChild); } }
    moveIn(".stats", "s01", true); moveIn(".theme-split", "s01"); moveIn(".hud", "s05"); moveIn(".daycard", "s08");

    var seen = {}; try { seen = JSON.parse(localStorage.getItem("cc27-opened") || "{}") || {}; } catch (e) {}
    function set(s, open) {
      s.classList.toggle("is-open", open); s.querySelector(".row-btn").setAttribute("aria-expanded", open ? "true" : "false");
      if (open && !seen[s.id]) { seen[s.id] = 1; try { localStorage.setItem("cc27-opened", JSON.stringify(seen)); } catch (e) {} }
      s.classList.toggle("is-seen", !!seen[s.id]); dispatchEvent(new Event("scroll"));
    }
    function go(s) { set(s, true); s.scrollIntoView({ behavior: "instant", block: "start" }); s.querySelector(".row-btn").focus({ preventScroll: true }); }

    secs.forEach(function (s, i) {
      var h = s.querySelector(".exit-head h2"), body = s.querySelector(".exit-body"), t = h.textContent, b = document.createElement("button");
      b.type = "button"; b.className = "row-btn"; b.textContent = t; body.id = body.id || s.id + "-body"; b.setAttribute("aria-controls", body.id); h.textContent = ""; h.appendChild(b);
      b.addEventListener("click", function () { var open = !s.classList.contains("is-open"); set(s, open); if (!open && s.getBoundingClientRect().top < 60) s.scrollIntoView({ behavior: "instant", block: "start" }); });
      var n = secs[i + 1], f = document.createElement("p"); f.className = "row-next";
      if (n) { f.innerHTML = '<button type="button"></button>'; f.firstChild.textContent = "Next: " + n.querySelector("h2").textContent; f.firstChild.addEventListener("click", function () { set(s, false); go(n); }); s.appendChild(f); }
      if (GROUPS[s.id]) { var g = document.createElement("p"); g.className = "row-group"; g.textContent = GROUPS[s.id]; g.setAttribute("role", "heading"); g.setAttribute("aria-level", "2"); s.parentNode.insertBefore(g, s); }
      set(s, false);
    });

    if (window.CC27DashEntry) CC27DashEntry.mount(root);
    if (window.CC27Watch) CC27Watch.mount(root);
    if (window.CC27Now) CC27Now.mount(root);
    var jump = $(".jump");
    if (jump) {
      jump.classList.add("quick"); jump.innerHTML = '<h2 class="jump-title">Find it fast</h2><ul></ul>';
      QUICK.forEach(function (q) { var s = $("#" + q[0]); if (!s) return; var li = document.createElement("li"), a = document.createElement("a"); a.href = "#" + q[0]; a.innerHTML = '<img src="' + s.querySelector(".exit-icon").getAttribute("src") + '" alt="" width="26" height="26">'; a.appendChild(document.createTextNode(q[1])); li.appendChild(a); jump.lastChild.appendChild(li); });
      var all = document.createElement("button"); all.type = "button"; all.className = "row-all"; all.textContent = "Open every section";
      all.addEventListener("click", function () { var open = secs.some(function (s) { return !s.classList.contains("is-open"); }); secs.forEach(function (s) { set(s, open); }); all.textContent = open ? "Close every section" : "Open every section"; });
      jump.appendChild(all);
    }
    // any link to a section (menu, "see section 12", Start at section 1) opens it first
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#s"]'), s = a && document.getElementById(a.getAttribute("href").slice(1));
      if (!s || secs.indexOf(s) < 0 || a.closest(".d3")) return; e.preventDefault(); go(s);
    });
    var first = location.hash && secs.filter(function (s) { return "#" + s.id === location.hash; })[0]; if (first) setTimeout(function () { go(first); }, 60);
  }
  window.CC27Tidy = { mount: mount };
})();
