/* CrossCon27 guide: session videos, talk audio and questions, near the top of the page.
   Videos and audio are CROSS's own (crosscon.com). Nothing loads from YouTube until someone taps play. Answers stay on the phone. */
(function () {
  "use strict";
  var A = "https://audio.crosscon.com/cc27/", LIVE = "https://www.crosscon.com/livestream";
  function T(s) { return Date.parse(s + ":00-06:00"); }
  // from: when the video starts streaming. to: when that stream ends. talks: [title, who, audio file]
  var MAIN = [
    { id: "s1", name: "Session 1", who: "Ajay Thomas", title: "That Great Day: Judgment at the Throne", yt: "PAIgjnYs2UU", from: T("2026-12-31T14:00"), to: T("2026-12-31T16:45"),
      talks: [["That Great Day: Judgment at the Throne", "Ajay Thomas", "Main%20Talk%20-%20Ajay%20Thomas%20-%20That%20Great%20Day%20-%20Judgment%20at%20the%20Throne.mp3"], ["How Should We Prepare for That Day?", "Ben Lacey, Garrett Kell and Ryan Fullerton", "Panel%20Conversation%20-%20Ben%20Lacey%20%26%20Ryan%20Fullerton%20%26%20Garrett%20Kell%20-%20How%20Should%20We%20Prepare%20for%20That%20Day.mp3"]],
      read: "Revelation 20:11-15 and Romans 8:1", qs: ["How often do you think about standing before God? What comes to mind when you do?", "If someone asked why you’re ready for that day, what would you say?", "Who do you know that isn’t ready? What is one thing you could do about it this month?"] },
    { id: "s2", name: "Session 2", who: "John Piper", title: "A Day in Eternity: New Heaven and New Earth in His Presence", yt: "jThME2Fxdkk", from: T("2026-12-31T19:00"), to: T("2026-12-31T21:30"),
      talks: [["A Day in Eternity", "John Piper", "Main%20Talk%20-%20John%20Piper%20-%20A%20Day%20in%20Eternity%20-%20New%20Heaven%20and%20New%20Earth%20in%20His%20Presence.mp3"], ["What Will Heaven Be Like?", "Sarah Zylstra and Dane Ortlund", "Panel%20Conversation%20-%20Sarah%20Zylstra%20%26%20Dane%20Ortlund%20-%20What%20Will%20Heaven%20Be%20Like.mp3"]],
      read: "Revelation 21:1-5", qs: ["What did you picture heaven was like before this trip? Has anything changed?", "What are you most looking forward to there? Is being with Jesus on your list?", "What is hard in your life right now that would feel different if you remembered this every day?"] },
    { id: "s3", name: "Session 3", who: "John Musyimi and Kevin DeYoung", title: "Living Today with Your Forever Family: The Church", yt: "yNXgMLiYjLA", from: T("2027-01-01T09:30"), to: T("2027-01-01T11:50"),
      talks: [["Living Today with Your Forever Family: The Church", "John Musyimi", "Main%20Talk%20-%20John%20Musyimi%20-%20Living%20Today%20with%20Your%20Forever%20Family%20-%20The%20Church.mp3"], ["Unity, Purity, and Peace", "Kevin DeYoung", "Main%20Talk%20-%20Kevin%20DeYoung%20-%20Unity%2C%20Truth%2C%20and%20Love%20-%20Why%20We%20Must%20be%20Passionate%20about%20All%20Three%20in%20the%20Church.mp3"], ["Q&A: When Christians Disagree", "Kevin DeYoung and Ben Lacey", "Panel%20Conversation%20-%20Kevin%20DeYoung%20%26%20Ben%20Lacey%20-%20Q%26A%20-%20When%20Christians%20Disagree.mp3"]],
      read: "Ephesians 2:19-22 and 4:1-6", qs: ["Do you treat church more like an event or a family? What makes you say that?", "Unity, truth and love: which one comes easiest to you, and which one do you drop first?", "Is there a Christian you disagree with and need to talk to? What would a good first sentence be?"] },
    { id: "s4", name: "Session 4", who: "Ryan Fullerton", title: "Investing This Day for That Day", yt: "RG4cmkNqXcg", from: T("2027-01-01T19:00"), to: T("2027-01-01T22:30"),
      talks: [["Investing This Day for That Day", "Ryan Fullerton", "Main%20Talk%20-%20Ryan%20Fullerton%20-%20Investing%20This%20Day%20for%20That%20Day.mp3"], ["How Should We Spend Our Lives?", "John Piper and Ben Lacey", "Panel%20Conversation%20-%20John%20Piper%20%26%20Ben%20Lacey%20-%20How%20Should%20We%20Spend%20Our%20Lives.mp3"]],
      read: "Matthew 6:19-21 and Ephesians 5:15-16", qs: ["Look at last week: where did most of your time and money go?", "What has God given you (time, skills, money, people) that you could use for him this semester?", "What is one thing you’ll start and one thing you’ll stop when you get back to campus?"] },
    { id: "s5", name: "Session 5", who: "David Platt", title: "This Day in Light of That Day: Go to the Ends of the Earth", yt: "dIWV0yCmbiA", from: T("2027-01-02T14:30"), to: T("2027-01-02T15:15"), talks: [],
      read: "Matthew 28:18-20 and Revelation 7:9-10", qs: ["What would make it hard for you to go if God asked you to? Be honest.", "Who on campus is from another country or has never heard the gospel? How could you meet them?", "Pray, give, or go: what is your next step, and who will ask you about it?"] }
  ];
  var MORE = [
    { id: "nye", name: "New Year’s Eve singing", short: "New Year’s Eve", by: "Singing", who: "The Worship Initiative", yt: "yl30nLdhlPY", from: T("2026-12-31T23:00"), to: T("2027-01-01T00:00"), talks: [] },
    { id: "b1", name: "The Godly Man", by: "Garrett Kell", who: "Garrett Kell, Friday breakout", yt: "WbDenZEGSc8", from: T("2027-01-01T13:30"), to: T("2027-01-01T14:30"), talks: [["The Godly Man", "Garrett Kell", "Breakout%20-%20Garrett%20Kell%20-%20The%20Godly%20Man.mp3"]] },
    { id: "b2", name: "Living with the End in Mind: Wisdom from Ecclesiastes", short: "Wisdom from Ecclesiastes", by: "David Platt", who: "David Platt, breakout (audio only)", talks: [["Living with the End in Mind", "David Platt", "Breakout%20-%20David%20Platt%20-%20Living%20with%20the%20End%20in%20Mind%20-%20Wisdom%20from%20Ecclesiastes.mp3"]] },
    { id: "sat", name: "Saturday’s streamed breakouts", short: "Saturday breakouts", by: "Streamed live", who: "Andy Davis 8:30, Marshall Segal 9:30, David Platt 10:30", yt: "9f9s4PfhNJE", from: T("2027-01-02T08:30"), to: T("2027-01-02T11:30"), talks: [] }
  ];
  function now() { var q = /[?&]hudtime=([^&]+)/.exec(location.search), t = q && Date.parse(decodeURIComponent(q[1])); return t || Date.now(); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function get(k) { try { return localStorage.getItem("cc27:watch-" + k) || ""; } catch (e) { return ""; } }
  function put(k, v) { try { localStorage.setItem("cc27:watch-" + k, v); } catch (e) {} }
  function when(t) { var d = new Date(t), o = { timeZone: "America/Chicago" }; return d.toLocaleDateString("en-US", Object.assign({ weekday: "long" }, o)) + " " + d.toLocaleTimeString("en-US", Object.assign({ hour: "numeric", minute: "2-digit" }, o)); }
  // ---- posters: one flat scene per session, drawn here so they work with no signal ----
  function rays(cx, cy, n, c) { var o = ""; for (var i = 0; i < n; i++) { var a = i * 2 * Math.PI / n, b = a + Math.PI / n; o += "M" + cx + " " + cy + "L" + (cx + 420 * Math.cos(a)).toFixed(0) + " " + (cy + 420 * Math.sin(a)).toFixed(0) + "L" + (cx + 420 * Math.cos(b)).toFixed(0) + " " + (cy + 420 * Math.sin(b)).toFixed(0) + "Z"; } return '<path class="wa-spin" style="transform-origin:' + cx + "px " + cy + 'px" fill="' + c + '" d="' + o + '"/>'; }
  function person(x, y, skin, top) { return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + skin + '"/><path fill="' + top + '" d="M' + (x - 21) + " " + (y + 62) + "v-26a21 21 0 0 1 42 0v26z\"/>"; }
  var ART = {
    s1: ["#7a1420", rays(200, 128, 14, "#93202a") + '<circle cx="200" cy="128" r="74" fill="#ffc400"/><path fill="#fff3cf" d="M168 62h64v84h-64z"/><path fill="#f5f2ea" d="M168 62l32-26 32 26z"/><path fill="#7a1420" d="M178 78h44v44h-44z"/><path fill="#f5f2ea" d="M156 122h88v22h-88zM144 144h112v14H144zM128 158h144v16H128zM108 174h184v18H108zM84 192h232v22H84z"/><path fill="#d9c7a0" d="M144 154h112v4H144zM128 170h144v4H128zM108 188h184v4H108z"/>'],
    s2: ["#3a1f5c", '<path fill="#8a2f6b" d="M0 90h400v270H0z"/><path fill="#d9574f" d="M0 150h400v210H0z"/><circle class="wa-rise" cx="200" cy="168" r="92" fill="#ffc400"/><path fill="#fff3cf" d="M60 220v-60h26v-28h18v28h20v-46l16-20 16 20v30h16V92l24-34 24 34v72h18v-40h28v22h22v-26l14-16 14 16v80h24v20z"/><path fill="#d9574f" d="M190 128a10 10 0 0 1 20 0v30h-20zM134 140h10v16h-10zM264 148h10v16h-10zM96 176h10v14H96zM310 150h8v16h-8z"/><path fill="#84eee3" d="M180 220h40l70 140H110z"/><path fill="#1e6b57" d="M0 220h180l-70 140H0zM220 220h180v140H290z"/>'],
    s3: ["#0e5a63", '<circle cx="200" cy="140" r="128" fill="#15727c"/><path fill="#f5f2ea" d="M88 128L200 44l112 84v104H88z"/><path fill="#ffc400" d="M70 130L200 32l130 98-12 14L200 56 82 144z"/><path fill="#ffc400" d="M170 232v-58a30 30 0 0 1 60 0v58z"/><path fill="#0e5a63" d="M196 74h8v14h14v8h-14v26h-8V96h-14v-8h14z"/>' + person(112, 176, "#8d5a3b", "#e2574c") + person(154, 168, "#f0c9a4", "#2f5fa8") + person(200, 180, "#5b3a29", "#84eee3") + person(246, 168, "#c98f63", "#7a3f9a") + person(288, 176, "#f3d3b5", "#1e7b4d")],
    s4: ["#14532f", '<circle cx="200" cy="138" r="122" fill="#1b6e3f"/><path fill="#f5f2ea" d="M134 36h132v16H134zM134 220h132v16H134z"/><path fill="#cfeee6" d="M146 52h108c0 46-40 62-44 84 4 22 44 38 44 84H146c0-46 40-62 44-84-4-22-44-38-44-84z"/><path fill="#ffc400" d="M160 84h80c-10 24-28 36-34 50h-12c-6-14-24-26-34-50z"/><path class="wa-sand" stroke="#ffc400" stroke-width="5" stroke-dasharray="7 5" d="M200 132v66"/><path fill="#ffc400" d="M152 220c6-20 30-28 48-28s42 8 48 28z"/><path fill="#2aa35a" d="M197 194v-26c-20 2-28-10-28-22 18-2 27 6 31 16 4-12 14-20 32-18-1 16-12 26-29 25v25z"/>'],
    s5: ["#0c2c5a", '<g fill="#f5f2ea"><circle cx="50" cy="50" r="2"/><circle cx="110" cy="26" r="3"/><circle cx="330" cy="38" r="3"/><circle cx="368" cy="96" r="2"/><circle cx="34" cy="150" r="3"/><circle cx="360" cy="190" r="2"/></g><circle cx="200" cy="140" r="112" fill="#2b7fc4"/><path fill="#3cb371" d="M128 72c22-20 50-26 62-18s-4 22-16 30 2 20-14 30-34-2-42-16 0-18 10-26zM152 150c20-8 42 2 46 20s-18 30-20 50-18 10-22-8-16-50-4-62zM222 66c26-10 56 4 68 26s16 40 2 42-22-10-38-6-30-8-34-24 -10-32 2-38zM250 150c16-4 40 2 40 22s-22 40-36 36-20-52-4-58z"/><g fill="none" stroke="#ffc400" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" class="wa-route"><path d="M150 104Q205 20 268 104"/><path d="M150 104Q150 190 262 180"/><path d="M150 104Q90 150 172 196"/></g><g fill="#ffc400"><circle cx="150" cy="104" r="9"/><circle cx="268" cy="104" r="7"/><circle cx="262" cy="180" r="7"/><circle cx="172" cy="196" r="7"/></g>'],
    nye: ["#1a1240", '<g class="wa-rise">' + [[130, 100, "#ffc400"], [270, 82, "#84eee3"], [206, 176, "#ff7a6b"]].map(function (f) { var o = ""; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, c = Math.cos(a), d = Math.sin(a); o += "M" + (f[0] + 16 * c).toFixed(0) + " " + (f[1] + 16 * d).toFixed(0) + "L" + (f[0] + 54 * c).toFixed(0) + " " + (f[1] + 54 * d).toFixed(0); } return '<path stroke="' + f[2] + '" stroke-width="7" stroke-linecap="round" d="' + o + '"/>'; }).join("") + "</g>"],
    b1: ["#5a3413", '<circle cx="262" cy="92" r="46" fill="#ffc400"/><path fill="#8a5a2b" d="M0 250L120 90l80 100 60-70 140 130v110H0z"/><path fill="#f5f2ea" d="M120 90l32 40-18-4-14 14-14-12-16 2zM260 120l24 24-22-2-16 10-14-4z"/><path fill="#3c210b" d="M0 260h400v100H0z"/>'],
    b2: ["#7a3b12", '<path fill="#c65a1e" d="M0 120h400v240H0z"/><circle cx="200" cy="150" r="72" fill="#ffc400"/><g fill="none" stroke="#f5f2ea" stroke-width="8" stroke-linecap="round"><path d="M70 110h150a22 22 0 1 0-22-22"/><path d="M110 150h190a24 24 0 1 1-24 24"/><path d="M60 190h120"/></g>'],
    sat: ["#123f4a", '<path fill="#1a5866" d="M0 236h400v124H0z"/><path fill="#ffc400" d="M62 236V118a38 38 0 0 1 76 0v118z"/><path fill="#ff7a6b" d="M162 236V98a38 38 0 0 1 76 0v138z"/><path fill="#84eee3" d="M262 236V118a38 38 0 0 1 76 0v118z"/><g fill="#123f4a"><circle cx="126" cy="178" r="5"/><circle cx="226" cy="170" r="5"/><circle cx="326" cy="178" r="5"/></g>']
  };
  function art(id) { var d = el("span", "wa"), a = ART[id]; d.setAttribute("aria-hidden", "true"); d.style.background = a[0]; d.innerHTML = '<svg viewBox="0 0 400 360" preserveAspectRatio="xMidYMin slice">' + a[1] + "</svg>"; return d; }
  function left(ms) { var m = Math.max(1, Math.ceil(ms / 60000)), h = Math.floor(m / 60); return h ? h + " hr" + (m % 60 ? " " + m % 60 + " min" : "") : m + " min"; }
  function tag(s) { var t = now(); return !s.yt ? "Audio" : t < s.from ? "In " + left(s.from - t) : t < s.to ? "Live now" : ""; }
  function best() { var t = now(), all = MAIN.concat(MORE), live = all.filter(function (s) { return s.yt && t >= s.from && t < s.to; })[0]; if (live) return live; var done = MAIN.filter(function (s) { return t >= s.to; }); return done[done.length - 1] || MAIN[0]; }

  var root_, stage, panels, rail, lead, cur = null, pick = false;
  function play(s) {
    if (!s.yt) { open("listen"); var l = panels.querySelector(".wt-talks button"); if (l) l.click(); return; }
    var f = document.createElement("iframe"), box = el("div", "wt-video"); f.src = "https://www.youtube-nocookie.com/embed/" + s.yt + "?autoplay=1&playsinline=1&rel=0"; f.title = s.name + " video"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
    f._back = function () { show(s); }; quiet(); stage.textContent = ""; stage.className = "wt-stage is-playing"; box.appendChild(f); stage.appendChild(box);
    var y = el("a", "wt-yt", "Not playing? Open it on YouTube"); y.href = "https://www.youtube.com/watch?v=" + s.yt; y.target = "_blank"; y.rel = "noopener"; stage.appendChild(y); f.focus({ preventScroll: true });
  }
  function quiet(keep) { [].forEach.call(root_.querySelectorAll("audio"), function (a) { if (a !== keep) a.pause(); }); }
  function show(s) {
    stage.textContent = ""; stage.className = "wt-stage"; stage.appendChild(art(s.id));
    var b = el("div", "wt-words"), st = el("p", "wt-tag", ""); b.appendChild(st); b.appendChild(el("h3", "", s.title || s.name)); b.appendChild(el("p", "wt-who", s.title ? s.name + ", " + s.who : s.who));
    var g = el("button", "wt-go"); g.type = "button"; g.addEventListener("click", function () { play(s); }); b.appendChild(g); stage.appendChild(b); tick();
  }
  function choose(s, byHand) {
    if (cur === s) return; quiet(); cur = s; if (byHand) pick = true; show(s); panels.textContent = "";
    var bar = el("div", "wt-tabs"); if (s.qs) bar.appendChild(tab("ask", "Talk about it")); if (s.talks.length) bar.appendChild(tab("listen", "Listen instead")); if (bar.firstChild) panels.appendChild(bar);
    [].forEach.call(rail.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.dataset.id === s.id ? "true" : "false"); });
    var on = rail.querySelector('[aria-pressed="true"]'); if (on && !byHand) { rail.scrollLeft = Math.max(0, on.offsetLeft - rail.offsetLeft - 90); setTimeout(function () { if (!pick) rail.scrollLeft = Math.max(0, on.offsetLeft - rail.offsetLeft - 90); }, 300); }
    if (byHand) { var r = stage.getBoundingClientRect(); if (r.top < 64) scrollTo({ top: scrollY + r.top - 72, behavior: "instant" }); }
  }
  function tab(k, words) { var b = el("button", "", words); b.type = "button"; b.dataset.k = k; b.setAttribute("aria-expanded", "false"); b.addEventListener("click", function () { var was = b.getAttribute("aria-expanded") === "true"; was ? shut() : open(k); }); return b; }
  function shut() { quiet(); var p = panels.querySelector(".wt-panel"); if (p) p.remove(); [].forEach.call(panels.querySelectorAll(".wt-tabs button"), function (b) { b.setAttribute("aria-expanded", "false"); }); }
  function open(k) { shut(); var p = el("div", "wt-panel"); (k === "ask" ? ask : listen)(cur, p); panels.appendChild(p); panels.querySelector('[data-k="' + k + '"]').setAttribute("aria-expanded", "true"); }

  function ask(s, p) {
    var n = 0, c = el("div", "wt-card"), count = el("p", "wt-count"), q = el("label", "wt-q"), x = el("textarea"), nx = el("button", "", "Next question"); x.id = "wt-answer"; q.htmlFor = x.id; x.rows = 2; x.placeholder = "Your answer"; nx.type = "button";
    function put_() { count.textContent = "Question " + (n + 1) + " of " + s.qs.length; q.textContent = s.qs[n]; x.value = get(s.id + n); nx.textContent = n === s.qs.length - 1 ? "Back to question 1" : "Next question"; }
    x.addEventListener("input", function () { put(s.id + n, x.value); }); nx.addEventListener("click", function () { n = (n + 1) % s.qs.length; put_(); }); count.setAttribute("aria-live", "polite");
    [count, q, x, nx].forEach(function (e) { c.appendChild(e); }); put_(); p.appendChild(c); p.appendChild(el("p", "wt-small", "Read together: " + s.read + ". Your answers save on this phone, and nobody else sees them."));
  }
  function listen(s, p) {
    var ul = el("ul", "wt-talks");
    s.talks.forEach(function (t) {
      var li = el("li"), d = el("div"); d.appendChild(el("b", "", t[0])); d.appendChild(el("span", "", t[1])); li.appendChild(d); var b = el("button", "", "Listen"); b.type = "button"; b.setAttribute("aria-label", "Listen to " + t[0]); li.appendChild(b);
      b.addEventListener("click", function () { var a = document.createElement("audio"); a.controls = true; a.preload = "none"; a.src = A + t[2]; a.addEventListener("play", function () { quiet(a); var f = stage.querySelector("iframe"); if (f) f._back(); }); a.addEventListener("error", function () { if (!li.querySelector(".wt-err")) li.appendChild(el("p", "wt-err", "This didn’t load. Check your signal and try again.")); }); b.remove(); li.appendChild(a); var r = a.play(); if (r) r.catch(function () {}); });
      ul.appendChild(li);
    }); p.appendChild(ul);
  }
  function tick() {
    var b = best(); if (!pick && !stage.querySelector("iframe") && cur !== b && !panels.querySelector(".wt-panel")) { choose(b); return; }
    var st = stage.querySelector(".wt-tag"), g = stage.querySelector(".wt-go"), t = now();
    if (st) { var soon = cur.yt && t < cur.from, live = cur.yt && !soon && t < cur.to; st.textContent = live ? "Live now" : soon ? "Starts " + when(cur.from) + ", in " + left(cur.from - t) : ""; st.hidden = !st.textContent; st.classList.toggle("is-live", !!live); g.textContent = !cur.yt ? "Play the audio" : live ? "Watch live" : soon ? "Open the stream" : "Play the video"; }
    [].forEach.call(rail.querySelectorAll("button"), function (c) { var s = MAIN.concat(MORE).filter(function (x) { return x.id === c.dataset.id; })[0], e = c.querySelector("em"), v = tag(s); e.textContent = v; e.hidden = !v; e.classList.toggle("is-live", v === "Live now"); });
  }
  function mount(root) {
    var at = root.querySelector(".billboard"); if (!at || root.querySelector(".wt")) return;
    var w = root_ = el("section", "wt"); w.id = "watch"; w.setAttribute("aria-labelledby", "wtTitle"); var h = el("h2", "", "Watch CrossCon again"); h.id = "wtTitle"; w.appendChild(h);
    stage = el("div", "wt-stage"); panels = el("div", "wt-panels"); rail = el("div", "wt-rail"); rail.setAttribute("role", "group"); rail.setAttribute("aria-label", "Pick a video");
    MAIN.concat(MORE).forEach(function (s) { var b = el("button"); b.type = "button"; b.dataset.id = s.id; b.appendChild(art(s.id)); b.appendChild(el("em")); var t = el("span", "wt-t"); t.appendChild(el("b", "", s.short || s.name)); t.appendChild(el("span", "", s.by || s.who)); b.appendChild(t); b.addEventListener("click", function () { choose(s, true); }); rail.appendChild(b); });
    w.appendChild(stage); w.appendChild(panels); w.appendChild(rail);
    var c = el("p", "wt-small"), a = el("a", "", "crosscon.com"); a.href = LIVE; a.target = "_blank"; a.rel = "noopener"; c.appendChild(document.createTextNode("Videos and audio are from CROSS at ")); c.appendChild(a); c.appendChild(document.createTextNode(".")); w.appendChild(c);
    at.parentNode.insertBefore(w, at); at.classList.add("has-watch"); choose(best()); setInterval(tick, 30000);
  }
  window.CC27Watch = { mount: mount };
})();
