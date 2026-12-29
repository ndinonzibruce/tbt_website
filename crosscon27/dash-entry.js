/* CrossCon27 guide: the Staff Dash banner in the header and its row under "Games and fun". Loads dash.js only when it is tapped. */
(function () {
  "use strict";
  var SRC = "dash.js?v=3", live = null, loading = null;
  function calm() { return document.documentElement.getAttribute("data-motion") !== "on"; }
  function load() {
    if (window.CC27Dash) return Promise.resolve();
    return loading || (loading = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = SRC; s.onload = ok; s.onerror = function () { loading = null; s.remove(); no(); }; document.head.appendChild(s); }));
  }
  function wire(go, msg) {
    go.addEventListener("click", function () {
      if (live) return; go.disabled = true; var rest = msg.textContent; msg.textContent = "Lacing up\u2026";
      Promise.all([load(), document.fonts && document.fonts.ready]).then(function () {
        history.pushState({ dash: 1 }, "");
        live = CC27Dash.open({ calm: calm(), scores: window.CC27Hub && CC27Hub.dash, back: function () { history.back(); }, onClose: function () { live = null; window.CC27DashLive = null; go.focus({ preventScroll: true }); } });
        window.CC27DashLive = live; go.disabled = false;
        if (!live) { history.back(); msg.textContent = "This phone can\u2019t show it"; } else msg.textContent = rest;
      }).catch(function () { go.disabled = false; msg.textContent = "Didn\u2019t load. Tap again"; });
    });
  }
  function mount(root) {
    var first = root.querySelector("#s16"); if (!first || root.querySelector(".dash-row")) return;
    var row = document.createElement("div"); row.className = "dash-row";
    row.innerHTML = '<button type="button"><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg><span><b>Staff Dash</b>Run through St. Louis, Youngstown, Bulawayo or Lebanon</span></button><p role="status"></p>';
    first.parentNode.insertBefore(row, first);
    wire(row.firstChild, row.lastChild);
    // and a banner in the header, above the hero
    var board = root.querySelector(".billboard.is-drive");
    if (board) {
      var top = document.createElement("div"); top.className = "dash-top";
      top.innerHTML = '<button type="button"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg><span><small role="status">New game</small><b>Staff Dash</b></span><img src="img/dash-cast.webp" width="560" height="200" alt=""></button>';
      board.parentNode.insertBefore(top, board); board.classList.add("has-dash"); wire(top.firstChild, top.querySelector("small"));
      // once people have shared scores, the banner shows the one to beat
      var beat = function () { var t = window.CC27Hub && CC27Hub.dash && CC27Hub.dash.top()[0]; if (t && !live && !top.firstChild.disabled) top.querySelector("small").textContent = "To beat: " + t.score.toLocaleString("en-US"); };
      beat(); document.addEventListener("cc27board", beat);
    }
    addEventListener("popstate", function () { if (live) live.close(); });
  }
  window.CC27DashEntry = { mount: mount };
})();
