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
    { id: "nye", name: "New Year’s Eve singing", who: "The Worship Initiative", yt: "yl30nLdhlPY", from: T("2026-12-31T23:00"), to: T("2027-01-01T00:00"), talks: [] },
    { id: "b1", name: "The Godly Man", who: "Garrett Kell, Friday breakout", yt: "WbDenZEGSc8", from: T("2027-01-01T13:30"), to: T("2027-01-01T14:30"), talks: [["The Godly Man", "Garrett Kell", "Breakout%20-%20Garrett%20Kell%20-%20The%20Godly%20Man.mp3"]] },
    { id: "b2", name: "Living with the End in Mind: Wisdom from Ecclesiastes", who: "David Platt, breakout, audio only", talks: [["Living with the End in Mind", "David Platt", "Breakout%20-%20David%20Platt%20-%20Living%20with%20the%20End%20in%20Mind%20-%20Wisdom%20from%20Ecclesiastes.mp3"]] },
    { id: "sat", name: "Saturday’s streamed breakouts", who: "Andy Davis 8:30, Marshall Segal 9:30, David Platt 10:30", yt: "9f9s4PfhNJE", from: T("2027-01-02T08:30"), to: T("2027-01-02T11:30"), talks: [] }
  ];
  function now() { var q = /[?&]hudtime=([^&]+)/.exec(location.search), t = q && Date.parse(decodeURIComponent(q[1])); return t || Date.now(); }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function get(k) { try { return localStorage.getItem("cc27:watch-" + k) || ""; } catch (e) { return ""; } }
  function put(k, v) { try { localStorage.setItem("cc27:watch-" + k, v); } catch (e) {} }
  function when(t) { var d = new Date(t), o = { timeZone: "America/Chicago" }; return d.toLocaleDateString("en-US", Object.assign({ weekday: "long" }, o)) + " " + d.toLocaleTimeString("en-US", Object.assign({ hour: "numeric", minute: "2-digit" }, o)); }
  function status(s) { if (!s.yt) return "Listen"; var t = now(); return t < s.from ? "Streams " + when(s.from) : t < s.to ? "Live now" : "Watch"; }
  function stopOthers(keep) { [].forEach.call(document.querySelectorAll(".wt audio"), function (a) { if (a !== keep) a.pause(); }); [].forEach.call(document.querySelectorAll(".wt iframe"), function (f) { if (f !== keep) f._back(); }); }

  function video(s) {
    var box = el("div", "wt-video"), b = el("button", "wt-play"); b.type = "button"; b.setAttribute("aria-label", "Play the " + s.name + " video");
    b.appendChild(el("i")); b.appendChild(el("span", "", s.name)); box.appendChild(b);
    b.addEventListener("click", function () {
      var f = document.createElement("iframe"); f.src = "https://www.youtube-nocookie.com/embed/" + s.yt + "?autoplay=1&playsinline=1&rel=0"; f.title = s.name + " video"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
      f._back = function () { if (f.parentNode) box.replaceChild(b, f); }; stopOthers(f); box.replaceChild(f, b); f.focus();
    });
    return box;
  }
  function fill(s, body) {
    if (s.yt) {
      var early = now() < s.from; if (early) body.appendChild(el("p", "wt-soon", "This starts " + when(s.from) + ", St. Louis time. Come back then and press play."));
      body.appendChild(video(s)); var y = el("a", "wt-yt", "Not playing? Open it on YouTube"); y.href = "https://www.youtube.com/watch?v=" + s.yt; y.target = "_blank"; y.rel = "noopener"; body.appendChild(y);
    }
    if (s.talks.length) {
      body.appendChild(el("h4", "", s.yt ? "Just the audio" : "Listen")); var ul = el("ul", "wt-talks");
      s.talks.forEach(function (t) {
        var li = el("li"), d = el("div"); d.appendChild(el("b", "", t[0])); d.appendChild(el("span", "", t[1])); li.appendChild(d);
        var b = el("button", "", "Listen"); b.type = "button"; b.setAttribute("aria-label", "Listen to " + t[0]); li.appendChild(b);
        b.addEventListener("click", function () { var a = document.createElement("audio"); a.controls = true; a.preload = "none"; a.src = A + t[2]; a.addEventListener("play", function () { stopOthers(a); }); a.addEventListener("error", function () { if (!li.querySelector(".wt-err")) li.appendChild(el("p", "wt-err", "This didn’t load. Check your signal and try again.")); }); b.remove(); li.appendChild(a); var p = a.play(); if (p) p.catch(function () {}); });
        ul.appendChild(li);
      }); body.appendChild(ul);
    }
    if (s.qs) {
      body.appendChild(el("h4", "", "Talk about it")); body.appendChild(el("p", "wt-read", "Read together: " + s.read)); var ol = el("ol", "wt-qs");
      s.qs.forEach(function (q, i) { var li = el("li"), l = el("label", "", q), x = el("textarea"); x.id = "wt-" + s.id + i; l.htmlFor = x.id; x.rows = 2; x.placeholder = "Your answer"; x.value = get(s.id + i); x.addEventListener("input", function () { put(s.id + i, x.value); }); li.appendChild(l); li.appendChild(x); ol.appendChild(li); });
      body.appendChild(ol); body.appendChild(el("p", "wt-priv", "Your answers save on this phone. Nobody else sees them."));
    }
  }
  function row(s) {
    var d = el("details", "wt-row"), m = el("summary"), t = el("span", "wt-t"); d.id = "watch-" + s.id; t.appendChild(el("b", "", s.name)); t.appendChild(el("span", "", s.who)); m.appendChild(t); m.appendChild(el("em", "", status(s))); d.appendChild(m);
    var body = el("div", "wt-body"); if (s.title) body.appendChild(el("h3", "", s.title)); d.appendChild(body);
    d.addEventListener("toggle", function () { if (d.open && !body.dataset.full) { body.dataset.full = 1; fill(s, body); } if (!d.open) { [].forEach.call(d.querySelectorAll("audio"), function (a) { a.pause(); }); [].forEach.call(d.querySelectorAll("iframe"), function (f) { f._back(); }); } });
    d._tick = function () { var e = m.lastChild, v = status(s); if (e.textContent !== v) e.textContent = v; e.classList.toggle("is-live", v === "Live now"); e.classList.toggle("is-soon", v.indexOf("Streams") === 0); }; d._tick(); return d;
  }
  function mount(root) {
    var at = root.querySelector(".dash-top") || root.querySelector(".billboard"); if (!at || root.querySelector(".wt")) return;
    var w = el("section", "wt"); w.id = "watch"; w.setAttribute("aria-labelledby", "wtTitle"); var h = el("h2", "", "Watch the sessions"); h.id = "wtTitle"; w.appendChild(h); w.appendChild(el("p", "wt-lead", "Missed something, or want to hear it again? Tap a session for the video, the audio and questions to talk about in the van."));
    MAIN.forEach(function (s) { w.appendChild(row(s)); });
    var more = el("details", "wt-more"); more.appendChild(el("summary", "", "Singing and breakouts")); MORE.forEach(function (s) { more.appendChild(row(s)); }); w.appendChild(more);
    var c = el("p", "wt-src"), a = el("a", "", "crosscon.com/livestream"); a.href = LIVE; a.target = "_blank"; a.rel = "noopener"; c.appendChild(document.createTextNode("Videos and audio are from CROSS. More at ")); c.appendChild(a); c.appendChild(document.createTextNode(".")); w.appendChild(c);
    at.parentNode.insertBefore(w, at); setInterval(function () { [].forEach.call(w.querySelectorAll(".wt-row"), function (d) { d._tick(); }); }, 30000);
  }
  window.CC27Watch = { mount: mount };
})();
