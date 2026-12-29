/* CrossCon27 games hub: personal login, scoreboard, activity feed and four new games.
   Loaded by index.html; guide.js calls CC27Hub.mount(root) once the guide is unlocked.
   Everything works on this phone without a login. The shared board turns on when the guide
   content carries a web app address (see #hubCfg in the guide). Notes and the packing list
   are never sent anywhere. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem("cc27:" + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("cc27:" + k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("cc27:" + k); } catch (e) {} },
    json: function (k, d) { try { var v = this.get(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    put: function (k, o) { this.set(k, JSON.stringify(o)); }
  };
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  // points per unit and the most each game can count, kept in step with the server
  var GAMES = {
    bibleQuiz: { name: "Bible quiz", per: 10, cap: 30 }, trivia: { name: "Trip trivia", per: 10, cap: 30 },
    bookOrder: { name: "Book order race", per: 10, cap: 20 }, verse: { name: "Verse memory", per: 1, cap: 300 },
    bingo: { name: "Bingo", per: 1, cap: 200 }, wordsearch: { name: "Word search", per: 5, cap: 30 },
    hunt: { name: "Scavenger hunt", per: 1, cap: 250 }, unscramble: { name: "Unscramble", per: 5, cap: 20 },
    streak: { name: "Daily streak", per: 10, cap: 10 },
    dash: { name: "Staff Dash", div: 40, max: 300, cap: 40000 } // units are the best score
  };
  var REACT = { fire: "\uD83D\uDD25", clap: "\uD83D\uDC4F", laugh: "\uD83D\uDE02", pray: "\uD83D\uDE4F", wow: "\uD83D\uDE2E" };

  // ---------- question banks ----------
  var BIBLE = [
    ["Who built the ark?", "Noah", ["Moses", "Abraham", "David"]],
    ["How many books are in the Protestant Bible?", "66", ["39", "27", "73"]],
    ["John 11:35 is just two words. What are they?", "Jesus wept", ["Be still", "Rejoice always", "Fear not"]],
    ["Who was swallowed by a great fish?", "Jonah", ["Paul", "Peter", "Elijah"]],
    ["Which shepherd boy defeated Goliath?", "David", ["Samson", "Saul", "Joshua"]],
    ["Who led Israel across the Jordan toward Jericho?", "Joshua", ["Moses", "Caleb", "Gideon"]],
    ["Which Gospel comes fourth in the New Testament?", "John", ["Acts", "Romans", "James"]],
    ["Who wrote most of the New Testament letters?", "Paul", ["Peter", "John", "James"]],
    ["On the road to Damascus, who met the risen Jesus?", "Saul, later called Paul", ["Stephen", "Peter", "Barnabas"]],
    ["Who was the first Christian martyr?", "Stephen", ["Philip", "Paul", "Barnabas"]],
    ["Which disciple denied Jesus three times?", "Peter", ["Thomas", "Judas", "Andrew"]],
    ["Which prophet was thrown into the lions' den?", "Daniel", ["Elijah", "Isaiah", "Jeremiah"]],
    ["How many disciples did Jesus choose?", "12", ["7", "10", "40"]],
    ["Who was sold by his brothers into slavery?", "Joseph", ["Benjamin", "Jacob", "Reuben"]],
    ["What did God give Moses on Mount Sinai?", "The Ten Commandments", ["The Psalms", "The Proverbs", "The Beatitudes"]],
    ["Which book of the Bible has the most chapters?", "Psalms", ["Isaiah", "Genesis", "Job"]],
    ["Which Gospel writer was a doctor?", "Luke", ["Mark", "Matthew", "John"]],
    ["Who wrote the book of Revelation?", "John", ["Paul", "Peter", "Luke"]],
    ["Who led the rebuilding of Jerusalem's walls?", "Nehemiah", ["Ezra", "Esther", "Isaiah"]],
    ["What is the first fruit of the Spirit listed in Galatians 5:22?", "Love", ["Joy", "Peace", "Patience"]],
    ["Who was Samuel's mother?", "Hannah", ["Ruth", "Sarah", "Naomi"]],
    ["Which queen risked her life to save her people?", "Esther", ["Ruth", "Deborah", "Jezebel"]],
    ["Where was Jesus born?", "Bethlehem", ["Nazareth", "Jerusalem", "Capernaum"]],
    ["How many loaves fed the five thousand?", "Five", ["Two", "Seven", "Twelve"]],
    ["Who climbed a sycamore tree to see Jesus?", "Zacchaeus", ["Bartimaeus", "Nicodemus", "Lazarus"]],
    ["Which prophet faced the prophets of Baal on Mount Carmel?", "Elijah", ["Elisha", "Isaiah", "Amos"]],
    ["What is the first book of the Bible?", "Genesis", ["Exodus", "Psalms", "Matthew"]],
    ["Who was Abraham's son of promise?", "Isaac", ["Ishmael", "Jacob", "Esau"]],
    ["Which disciple walked on water, for a moment?", "Peter", ["John", "Andrew", "Thomas"]],
    ["Which Gospel has the Sermon on the Mount?", "Matthew", ["Luke", "John", "Mark"]]
  ];
  var TRIP = [
    ["What time do the vans leave on Dec 30?", "5:30 AM Eastern", ["7:00 AM Eastern", "4:30 AM Eastern", "6:30 AM Eastern"]],
    ["St. Louis is on Central time. Compared with Youngstown, that is...", "One hour behind", ["The same time", "One hour ahead", "Two hours behind"]],
    ["Where is our Buc-ee's stop?", "Huber Heights, Ohio", ["Effingham, Illinois", "Indianapolis, Indiana", "Richmond, Indiana"]],
    ["What is the Buc-ee's mascot?", "A beaver", ["A bear", "A bull", "A buffalo"]],
    ["How tall is the Cross at the Crossroads?", "198 feet", ["98 feet", "250 feet", "150 feet"]],
    ["Which interstate takes us the last stretch to St. Louis?", "I-70", ["I-90", "I-80", "I-65"]],
    ["How many breakouts do we attend in all?", "Five", ["Three", "Four", "Six"]],
    ["Who gives the closing talk we stream in the van?", "David Platt", ["John Piper", "Kevin DeYoung", "Ajay Thomas"]],
    ["What happens if you lose your wristband?", "It can't be reissued", ["Hall 3 prints a new one", "You buy another at the door", "The hotel replaces it"]],
    ["Where is the help desk and lost and found?", "Hall 3", ["Hall 5", "Hall 1", "Hall 7"]],
    ["Who speaks in Session 1 on Thursday?", "Ajay Thomas", ["John Piper", "Ryan Fullerton", "Kevin DeYoung"]],
    ["Which St. Louis treat is Park Avenue Coffee known for?", "Gooey butter cake", ["Funnel cake", "Beignets", "Apple fritters"]]
  ];
  var BOOKS = "Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Solomon,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi,Matthew,Mark,Luke,John,Acts,Romans,1 Corinthians,2 Corinthians,Galatians,Ephesians,Philippians,Colossians,1 Thessalonians,2 Thessalonians,1 Timothy,2 Timothy,Titus,Philemon,Hebrews,James,1 Peter,2 Peter,1 John,2 John,3 John,Jude,Revelation".split(",");
  var VERSES = [
    ["jn316", "John 3:16", "For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life."],
    ["ro828", "Romans 8:28", "And we know that for those who love God all things work together for good, for those who are called according to his purpose."],
    ["pr35", "Proverbs 3:5-6", "Trust in the LORD with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths."],
    ["ps231", "Psalm 23:1", "The LORD is my shepherd; I shall not want."],
    ["ph413", "Philippians 4:13", "I can do all things through him who strengthens me."],
    ["ep28", "Ephesians 2:8-9", "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast."]
  ];

  // ---------- state ----------
  var cfg = { url: "", code: "" }, roster = [], vans = [], root = null;
  var units = store.json("hub:units", {}), verseBest = store.json("hub:verse", {}), me = store.json("hub:me", null);
  var lastSent = "", serverPts = null, board = null, busy = false, ui = {};

  function localUnits() {
    var u = {}; Object.keys(units).forEach(function (k) { u[k] = units[k]; });
    var bs = $("[data-bs-total]", root), ws = $$(".wordlist li.found", root).length, hu = $("[data-hunt-total]", root), un = $$(".unscramble li.solved", root).length;
    u.bingo = bs ? parseInt(bs.textContent, 10) || 0 : 0; u.wordsearch = ws; u.hunt = hu ? parseInt(hu.textContent, 10) || 0 : 0; u.unscramble = un;
    var days = store.json("hub:days", []); if (days.indexOf(today()) < 0) { days.push(today()); store.put("hub:days", days); }
    u.streak = Math.min(days.length, GAMES.streak.cap);
    u.dash = dashOn() ? dashBest() : 0;
    var vs = 0; Object.keys(verseBest).forEach(function (k) { vs += verseBest[k]; }); u.verse = Math.min(vs, GAMES.verse.cap);
    Object.keys(GAMES).forEach(function (k) { u[k] = Math.max(0, Math.min(Math.floor(u[k] || 0), GAMES[k].cap)); });
    return u;
  }
  function points(u) { var t = 0; Object.keys(GAMES).forEach(function (k) { var g = GAMES[k], n = u[k] || 0; t += g.div ? Math.min(g.max, Math.floor(n / g.div)) : n * g.per; }); return t; }
  // Staff Dash: the best score on this phone, and the shared list. Off until the server says it knows the game.
  function dashOn() { return !!(board && board.games && board.games.indexOf("dash") > -1); }
  function dashBest() { var m = 0; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf("cc27-dash-best-") === 0) m = Math.max(m, +localStorage.getItem(k) || 0); } } catch (e) {} return m; }
  function dashTop() { return !dashOn() ? [] : board.players.filter(function (p) { return p.g && p.g.dash > 0; }).map(function (p) { return { name: p.name, van: vanLabel(p.van), score: p.g.dash, me: !!me && p.name === me.name }; }).sort(function (a, b) { return b.score - a.score; }); }
  function commas(n) { return Number(n).toLocaleString("en-US"); }
  function setUnit(k, v) { units[k] = Math.min(Math.max(units[k] || 0, v), GAMES[k].cap); store.put("hub:units", units); refreshMine(); sync(); }

  // ---------- server ----------
  function call(action, body, post) {
    body = body || {}; body.action = action; body.code = cfg.code;
    var opts = post ? { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) } : {};
    var url = cfg.url + (post ? "" : (cfg.url.indexOf("?") < 0 ? "?" : "&") + "action=" + action + "&code=" + encodeURIComponent(cfg.code));
    return fetch(url, opts).then(function (r) { return r.json(); });
  }
  function sync(force) {
    if (!cfg.url || !me || busy) return;
    var u = localUnits(), sig = JSON.stringify(u) + (force ? Date.now() : "");
    if (sig === lastSent && !force) return;
    busy = true;
    call("save", { name: me.name, pin: me.pin, games: u, extra: { vb: verseBest } }, true).then(function (res) {
      busy = false;
      if (res && res.ok) {
        lastSent = JSON.stringify(u); serverPts = res.points; setStatus("Saved. " + res.points + " points.");
        // another phone may be ahead: take the higher score for each game this phone keeps itself
        var g = (res.data && res.data.g) || {}, ch = false;
        ["bibleQuiz", "trivia", "bookOrder"].forEach(function (k) { if ((g[k] || 0) > (units[k] || 0)) { units[k] = g[k]; ch = true; } });
        var vb = res.data && res.data.x && res.data.x.vb; if (vb) Object.keys(vb).forEach(function (k) { if (vb[k] > (verseBest[k] || 0)) { verseBest[k] = vb[k]; ch = true; } });
        if (ch) { store.put("hub:units", units); store.put("hub:verse", verseBest); }
        refreshMine(); loadBoard();
      } else if (res && /PIN|name/i.test(res.error || "")) { setStatus(res.error, true); }
      else if (res && /Slow down/i.test(res.error || "")) { lastSent = ""; }
      else setStatus((res && res.error) || "Couldn't save. It will try again.", true);
    }).catch(function () { busy = false; setStatus("No signal. Your scores are saved on this phone and will sync later."); });
  }
  function loadBoard() {
    if (!cfg.url) return;
    call("board", {}, false).then(function (res) { if (res && res.ok) { var was = dashOn(); board = res; if (!was && dashOn()) refreshMine(); drawBoard(); document.dispatchEvent(new Event("cc27board")); } }).catch(function () {});
  }
  function setStatus(t, bad) { if (ui.status) { ui.status.textContent = t; ui.status.classList.toggle("is-bad", !!bad); } }

  // ---------- section ----------
  function readRoster() {
    var rows = $$("tr[data-van]", root);
    rows.forEach(function (tr) {
      var key = tr.getAttribute("data-key"), driver = tr.getAttribute("data-driver"), label = $("th", tr).textContent;
      vans.push({ key: key, label: label });
      var names = [driver].concat(($$("td", tr)[1].textContent || "").split(",").map(function (s) { return s.trim(); }));
      names.forEach(function (n) { if (n) roster.push({ name: n, van: key }); });
    });
  }
  function mount(r) {
    root = r; if ($("#sHub", root)) return;
    var c = $("#hubCfg", root); if (c) { cfg.url = c.getAttribute("data-url") || ""; cfg.code = c.getAttribute("data-code") || ""; }
    readRoster();
    var s = document.createElement("section"); s.className = "exit sign-yellow"; s.id = "sHub"; s.setAttribute("data-n", "\u2605"); s.setAttribute("data-title", "THE GAMES HUB"); s.style.setProperty("--label", '"GAMES"');
    s.innerHTML = '<header class="exit-head"><span class="shield">\u2605</span><img class="exit-icon" src="img/icon-25.svg" width="40" height="40" alt=""><h2>THE GAMES HUB</h2></header><div class="exit-body">' +
      '<p>Scores from every game in this guide add up here. Sign in with your name and a PIN to keep your points on any phone and play for your van.</p>' +
      '<div class="hub-me" id="hubMe"></div><p class="hub-status" id="hubStatus" aria-live="polite"></p>' +
      '<div class="hub-board" id="hubBoard" hidden></div>' +
      '<h3>Play now</h3><div class="hub-picks" id="hubPicks"></div><div class="hub-stage" id="hubStage" hidden></div>' +
      '<div class="hub-feed-wrap" id="hubFeedWrap" hidden><h3>What everyone is up to</h3><ul class="hub-feed" id="hubFeed"></ul></div>' +
      '<p class="note"><em>Your points: bingo, word search, unscramble and scavenger hunt count automatically from the sections above. Notes and your packing list stay on your phone and are never shared.</em></p></div>';
    var anchor = $("#s17", root); if (anchor) anchor.parentNode.insertBefore(s, anchor); else root.appendChild(s);
    ui.me = $("#hubMe", s); ui.status = $("#hubStatus", s); ui.board = $("#hubBoard", s); ui.picks = $("#hubPicks", s); ui.stage = $("#hubStage", s); ui.feed = $("#hubFeed", s); ui.feedWrap = $("#hubFeedWrap", s);
    [["bibleQuiz", "Bible quiz", "10 questions, 15 seconds each"], ["trivia", "Trip trivia", "How well do you know this trip?"], ["bookOrder", "Book order race", "Put the books in order"], ["verse", "Verse memory", "Type a verse from memory"]].forEach(function (g) {
      var b = el("button", "hub-pick"); b.type = "button"; b.innerHTML = "<b>" + esc(g[1]) + "</b><span>" + esc(g[2]) + "</span>";
      b.addEventListener("click", function () { play(g[0]); ui.stage.scrollIntoView({ block: "nearest", behavior: "smooth" }); }); ui.picks.appendChild(b);
    });
    refreshMine(); localUnits();
    setInterval(function () { sync(); }, 6000);
    if (cfg.url) { loadBoard(); setInterval(function () { if (!document.hidden) loadBoard(); }, 30000); document.addEventListener("visibilitychange", function () { if (!document.hidden) { sync(); loadBoard(); } }); }
  }

  function refreshMine() {
    if (!ui.me) return;
    var u = localUnits(), pts = points(u); ui.me.innerHTML = "";
    if (!cfg.url) { ui.me.appendChild(el("p", "hub-line", "Your points on this phone: " + pts)); return; }
    if (me) {
      var row = el("p", "hub-line"); row.innerHTML = "<b>" + esc(me.name) + "</b> \u00b7 " + esc(vanLabel(me.van)) + " \u00b7 <b>" + pts + "</b> points ";
      var out = el("button", "chip", "Sign out"); out.type = "button"; out.addEventListener("click", function () { store.del("hub:me"); me = null; lastSent = ""; setStatus(""); refreshMine(); drawBoard(); });
      row.appendChild(out); ui.me.appendChild(row); return;
    }
    var f = el("form", "hub-login"); f.setAttribute("autocomplete", "off");
    var sel = el("select"); sel.setAttribute("aria-label", "Your name"); sel.appendChild(new Option("Pick your name", ""));
    roster.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (r) { sel.appendChild(new Option(r.name + " (" + vanLabel(r.van) + ")", r.name)); });
    var pin = el("input"); pin.type = "password"; pin.inputMode = "numeric"; pin.maxLength = 4; pin.placeholder = "4-digit PIN"; pin.setAttribute("aria-label", "4-digit PIN"); pin.autocomplete = "off";
    var go = el("button", "chip chip-go", "Join or sign in"); go.type = "submit"; var msg = el("p", "hub-msg"); msg.setAttribute("aria-live", "polite");
    f.appendChild(sel); f.appendChild(pin); f.appendChild(go); f.appendChild(msg);
    f.addEventListener("submit", function (e) {
      e.preventDefault(); var n = sel.value, p = pin.value.trim();
      if (!n || !/^\d{4}$/.test(p)) { msg.textContent = "Pick your name and enter 4 digits."; return; }
      var r = roster.filter(function (x) { return x.name === n; })[0]; go.disabled = true; msg.textContent = "One moment...";
      call("join", { name: n, pin: p, van: r.van }, true).then(function (res) {
        go.disabled = false;
        if (res && res.ok) {
          me = { name: res.name, pin: p, van: r.van }; store.put("hub:me", me);
          var g = (res.data && res.data.g) || {}; ["bibleQuiz", "trivia", "bookOrder"].forEach(function (k) { if ((g[k] || 0) > (units[k] || 0)) units[k] = g[k]; });
          var vb = res.data && res.data.x && res.data.x.vb; if (vb) Object.keys(vb).forEach(function (k) { if (vb[k] > (verseBest[k] || 0)) verseBest[k] = vb[k]; });
          store.put("hub:units", units); store.put("hub:verse", verseBest); refreshMine(); sync(true);
        } else msg.textContent = (res && res.error) || "That didn't work. Try again.";
      }).catch(function () { go.disabled = false; msg.textContent = "No signal. Try again when you have service."; });
    });
    ui.me.appendChild(f); ui.me.appendChild(el("p", "hub-line hub-sub", "First time? Pick your name and choose any 4 digits. That's your PIN. Forgot it? Ask a leader."));
    ui.me.appendChild(el("p", "hub-line hub-sub", "Points on this phone so far: " + pts));
  }
  function vanLabel(k) { var v = vans.filter(function (x) { return x.key === k; })[0]; return v ? v.label : k; }

  // ---------- scoreboard and feed ----------
  function ago(t, now) { var s = Math.max(0, Math.round(((now || Date.now()) - t) / 1000)); if (s < 90) return "just now"; if (s < 3600) return Math.round(s / 60) + " min ago"; if (s < 86400) return Math.round(s / 3600) + " hr ago"; return Math.round(s / 86400) + " d ago"; }
  function drawBoard() {
    if (!board || !cfg.url) return;
    ui.board.hidden = false; ui.board.innerHTML = "";
    var vs = board.vans.slice().sort(function (a, b) { return b.points - a.points; }), top = Math.max(1, vs[0] ? vs[0].points : 1);
    var h = el("h3", "", "Van standings"); ui.board.appendChild(h);
    var ul = el("ul", "hub-vans");
    vs.forEach(function (v, i) {
      var li = el("li", me && me.van === v.van ? "is-mine" : ""); li.innerHTML = '<span class="hv-name">' + (i === 0 && v.points ? "\uD83C\uDFC6 " : "") + esc(vanLabel(v.van)) + '</span><span class="hv-bar"><i style="width:' + Math.round(v.points / top * 100) + '%"></i></span><span class="hv-pts">' + v.points + '</span>';
      ul.appendChild(li);
    }); ui.board.appendChild(ul);
    ui.board.appendChild(el("h3", "", "Top players"));
    var ol = el("ol", "hub-players");
    board.players.slice(0, 10).forEach(function (p) {
      var li = el("li", me && p.name === me.name ? "is-me" : ""); li.innerHTML = '<span>' + esc(p.name) + '</span><span class="hp-van">' + esc(vanLabel(p.van)) + '</span><b>' + p.points + '</b>'; ol.appendChild(li);
    }); if (!board.players.length) ol.appendChild(el("li", "", "No one has joined yet. Be first.")); ui.board.appendChild(ol);
    var runs = dashTop();
    if (runs.length) {
      ui.board.appendChild(el("h3", "", "Staff Dash best runs"));
      var dl = el("ol", "hub-players");
      runs.slice(0, 10).forEach(function (p) { var li = el("li", p.me ? "is-me" : ""); li.innerHTML = "<span>" + esc(p.name) + '</span><span class="hp-van">' + esc(p.van) + "</span><b>" + commas(p.score) + "</b>"; dl.appendChild(li); });
      ui.board.appendChild(dl);
    }
    // feed
    ui.feedWrap.hidden = false; ui.feed.innerHTML = "";
    if (!board.feed.length) ui.feed.appendChild(el("li", "hub-empty", "Nothing yet. Play a game and you'll show up here."));
    board.feed.forEach(function (f) {
      var li = el("li", "hub-item"); li.appendChild(el("p", "hf-text", f.text)); li.appendChild(el("span", "hf-time", ago(f.t, board.now)));
      var bar = el("div", "hf-react");
      Object.keys(REACT).forEach(function (k) {
        var who = (f.rx && f.rx[k]) || [], b = el("button", "hf-btn" + (me && who.indexOf(me.name) > -1 ? " is-on" : ""), REACT[k] + (who.length ? " " + who.length : ""));
        b.type = "button"; b.setAttribute("aria-label", k); b.disabled = !me;
        b.addEventListener("click", function () { call("react", { name: me.name, pin: me.pin, id: f.id, emoji: k }, true).then(loadBoard).catch(function () {}); });
        bar.appendChild(b);
      });
      li.appendChild(bar); ui.feed.appendChild(li);
    });
  }

  // ---------- games ----------
  function stageReset(title) { ui.stage.hidden = false; ui.stage.innerHTML = ""; ui.stage.appendChild(el("h3", "", title)); return ui.stage; }
  function play(kind) { if (kind === "bibleQuiz") quiz("bibleQuiz", "Bible quiz", BIBLE); else if (kind === "trivia") quiz("trivia", "Trip trivia", TRIP); else if (kind === "bookOrder") bookOrder(); else verse(); }

  function quiz(kind, title, bank) {
    var st = stageReset(title), picks = shuffle(bank).slice(0, 10), i = 0, right = 0, timer = null, SECS = 15;
    function end() {
      clearInterval(timer); st.innerHTML = ""; st.appendChild(el("h3", "", title));
      var capped = (units[kind] || 0) >= GAMES[kind].cap;
      st.appendChild(el("p", "hub-big", right + " of " + picks.length + " right"));
      st.appendChild(el("p", "", capped ? "You've maxed out the points for this game. Play for fun." : "+" + right * GAMES[kind].per + " points added."));
      var again = el("button", "chip chip-go", "Play again"); again.type = "button"; again.addEventListener("click", function () { quiz(kind, title, bank); }); st.appendChild(again);
      setUnit(kind, (units[kind] || 0) + right);
    }
    function ask() {
      if (i >= picks.length) return end();
      var q = picks[i], opts = shuffle([q[1]].concat(q[2])), left = SECS; st.innerHTML = ""; st.appendChild(el("h3", "", title));
      st.appendChild(el("p", "hub-count", "Question " + (i + 1) + " of " + picks.length + " \u00b7 " + right + " right"));
      var bar = el("div", "hub-timer"); bar.innerHTML = "<i></i>"; st.appendChild(bar); st.appendChild(el("p", "hub-q", q[0]));
      var box = el("div", "hub-opts"), done = false;
      function finish(choice) {
        if (done) return; done = true; clearInterval(timer);
        $$("button", box).forEach(function (b) { b.disabled = true; if (b.textContent === q[1]) b.classList.add("is-right"); else if (b.textContent === choice) b.classList.add("is-wrong"); });
        if (choice === q[1]) right++; i++; setTimeout(ask, 1100);
      }
      opts.forEach(function (o) { var b = el("button", "hub-opt", o); b.type = "button"; b.addEventListener("click", function () { finish(o); }); box.appendChild(b); }); st.appendChild(box);
      var fill = $("i", bar); timer = setInterval(function () { left -= .2; fill.style.width = Math.max(0, left / SECS * 100) + "%"; if (left <= 0) finish(null); }, 200);
    }
    ask();
  }

  function bookOrder() {
    var st = stageReset("Book order race"), pick = shuffle(BOOKS).slice(0, 6), want = pick.slice().sort(function (a, b) { return BOOKS.indexOf(a) - BOOKS.indexOf(b); }), got = [], miss = 0, t0 = Date.now();
    st.appendChild(el("p", "", "Tap these books in the order they appear in the Bible. Two slips or fewer counts as a win."));
    var line = el("p", "hub-line hub-seq", "..."), box = el("div", "hub-opts hub-books"), info = el("p", "hub-count", "Slips: 0");
    st.appendChild(line); st.appendChild(box); st.appendChild(info);
    function refresh() { line.textContent = got.length ? got.join(" \u2192 ") : "Tap the first book"; info.textContent = "Slips: " + miss; }
    shuffle(pick).forEach(function (b) {
      var btn = el("button", "hub-opt", b); btn.type = "button";
      btn.addEventListener("click", function () {
        if (b === want[got.length]) { got.push(b); btn.disabled = true; btn.classList.add("is-right"); refresh(); if (got.length === want.length) fin(); }
        else { miss++; btn.classList.add("is-wrong"); setTimeout(function () { btn.classList.remove("is-wrong"); }, 400); refresh(); }
      }); box.appendChild(btn);
    }); refresh();
    function fin() {
      var win = miss <= 2, secs = Math.round((Date.now() - t0) / 1000);
      st.appendChild(el("p", "hub-big", win ? "Done in " + secs + " seconds" : "Too many slips"));
      st.appendChild(el("p", "", win ? ((units.bookOrder || 0) >= GAMES.bookOrder.cap ? "Points for this game are maxed out." : "+10 points added.") : "Try again, no points lost."));
      var again = el("button", "chip chip-go", "Race again"); again.type = "button"; again.addEventListener("click", bookOrder); st.appendChild(again);
      if (win) setUnit("bookOrder", (units.bookOrder || 0) + 1);
    }
  }

  function words(t) { return t.toLowerCase().replace(/[^a-z0-9'\s]/g, " ").split(/\s+/).filter(Boolean); }
  function accuracy(a, b) { // share of the real verse's words you got in the right order
    var n = a.length, m = b.length, d = [], i, j; if (!m) return 0;
    for (i = 0; i <= n; i++) { d[i] = []; for (j = 0; j <= m; j++) d[i][j] = 0; }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) d[i][j] = a[i - 1] === b[j - 1] ? d[i - 1][j - 1] + 1 : Math.max(d[i - 1][j], d[i][j - 1]);
    var lcs = d[n][m], extra = Math.max(0, n - m); return Math.max(0, Math.round((lcs / m) * 100 - Math.min(20, extra * 3)));
  }
  function verse() {
    var v = VERSES[Math.floor(Math.random() * VERSES.length)], st = stageReset("Verse memory"), real = words(v[2]);
    st.appendChild(el("p", "", "Type " + v[1] + " from memory. Your best score for each verse counts. Hint: it starts with \"" + v[2].split(" ").slice(0, 3).join(" ") + "\"."));
    var ta = el("textarea", "hub-ta"); ta.rows = 4; ta.setAttribute("aria-label", "Type the verse"); ta.autocapitalize = "off"; ta.spellcheck = false; st.appendChild(ta);
    var go = el("button", "chip chip-go", "Check it"); go.type = "button"; st.appendChild(go); var res = el("div", "hub-res"); res.setAttribute("aria-live", "polite"); st.appendChild(res);
    go.addEventListener("click", function () {
      var sc = accuracy(words(ta.value), real), best = Math.max(sc, verseBest[v[0]] || 0), gain = best - (verseBest[v[0]] || 0);
      verseBest[v[0]] = best; store.put("hub:verse", verseBest); res.innerHTML = "";
      res.appendChild(el("p", "hub-big", sc + "% right")); res.appendChild(el("p", "", gain ? "+" + gain + " points (your best for " + v[1] + " is now " + best + "%)." : "Your best for " + v[1] + " is " + best + "%."));
      var q = el("blockquote", "", v[2]); res.appendChild(q); res.appendChild(el("cite", "", v[1] + " (ESV)"));
      var again = el("button", "chip", "Another verse"); again.type = "button"; again.addEventListener("click", verse); res.appendChild(again);
      refreshMine(); sync();
    });
  }

  window.CC27Hub = { mount: mount, dash: { on: dashOn, top: dashTop, me: function () { return me ? me.name : ""; }, ran: function () { if (!cfg.url) return; if (me && dashOn()) sync(); else loadBoard(); } }, _accuracy: accuracy };
})();
