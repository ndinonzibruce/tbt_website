/* CrossCon27 guide: the Staff Dash row under "Games and fun". Loads dash.js only when it is tapped. */
(function () {
  "use strict";
  var SRC = "dash.js?v=1", live = null, loading = null;
  function calm() { return document.documentElement.getAttribute("data-motion") !== "on"; }
  function load() {
    if (window.CC27Dash) return Promise.resolve();
    return loading || (loading = new Promise(function (ok, no) { var s = document.createElement("script"); s.src = SRC; s.onload = ok; s.onerror = function () { loading = null; s.remove(); no(); }; document.head.appendChild(s); }));
  }
  function mount(root) {
    var first = root.querySelector("#s16"); if (!first || root.querySelector(".dash-row")) return;
    var row = document.createElement("div"); row.className = "dash-row";
    row.innerHTML = '<button type="button"><svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg><span><b>Staff Dash</b>Run through St. Louis, Youngstown, Bulawayo or Lebanon</span></button><p role="status"></p>';
    first.parentNode.insertBefore(row, first);
    var go = row.firstChild, msg = row.lastChild;
    go.addEventListener("click", function () {
      if (live) return; go.disabled = true; msg.textContent = "Lacing up\u2026";
      Promise.all([load(), document.fonts && document.fonts.ready]).then(function () {
        history.pushState({ dash: 1 }, "");
        live = CC27Dash.open({ calm: calm(), back: function () { history.back(); }, onClose: function () { live = null; window.CC27DashLive = null; go.focus({ preventScroll: true }); } });
        window.CC27DashLive = live; go.disabled = false;
        if (!live) { history.back(); msg.textContent = "This phone can\u2019t show the 3D game."; } else msg.textContent = "";
      }).catch(function () { go.disabled = false; msg.textContent = "The game didn\u2019t load. Check your signal and tap again."; });
    });
    addEventListener("popstate", function () { if (live) live.close(); });
  }
  window.CC27DashEntry = { mount: mount };
})();
