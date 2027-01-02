/* CrossCon27 trip guide.
   1. Unlocks guide.enc.json with the login (PBKDF2 -> AES-GCM, all in the browser).
   2. Wires up everything interactive. Progress (checkboxes, scores, found words) is saved on
      the person's own device with localStorage and never sent anywhere.
   The recipe must match tools/crosscon_guide.js. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- tiny storage helpers (private windows can throw) ----------
  var store = {
    get: function (k) { try { return localStorage.getItem("cc27:" + k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("cc27:" + k, v); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("cc27:" + k); } catch (e) {} },
    json: function (k, d) { try { var v = this.get(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    put: function (k, o) { this.set(k, JSON.stringify(o)); }
  };

  // ---------- unlock ----------
  var enc = null;
  var unb64 = function (s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };

  function loadEnc() {
    if (enc) return Promise.resolve(enc);
    return fetch("guide.enc.json?v=28", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("fetch");
      return r.json();
    }).then(function (j) { enc = j; return j; });
  }

  function deriveKey(user, pass, j) {
    var secret = user.trim().toLowerCase() + "\n" + pass.trim();
    return crypto.subtle.importKey("raw", new TextEncoder().encode(secret), "PBKDF2", false, ["deriveKey"]).then(function (base) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: unb64(j.salt), iterations: j.iter, hash: "SHA-256" },
        base, { name: "AES-GCM", length: 256 }, true, ["decrypt"]);
    });
  }

  function decryptWith(key, j) {
    return crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(j.iv) }, key, unb64(j.ct))
      .then(function (buf) { return new TextDecoder().decode(buf); });
  }

  function tryStoredKey() {
    var raw = store.get("key");
    if (!raw) return Promise.resolve(false);
    return loadEnc().then(function (j) {
      return crypto.subtle.importKey("jwk", JSON.parse(raw), { name: "AES-GCM" }, false, ["decrypt"])
        .then(function (k) { return decryptWith(k, j); })
        .then(function (html) { show(html); return true; });
    }).catch(function () { store.del("key"); return false; });
  }

  function setupLogin() {
    var form = $("#login"), err = $("#err"), go = $("#go");
    $("#showpw").addEventListener("click", function () {
      var p = $("#p"), on = p.type === "password";
      p.type = on ? "text" : "password"; this.textContent = on ? "Hide" : "Show"; this.setAttribute("aria-pressed", String(on));
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var u = $("#u").value, p = $("#p").value;
      err.textContent = ""; err.classList.remove("shake");
      if (!u.trim() || !p.trim()) { err.textContent = "Enter your username and password."; return; }
      if (!(window.crypto && crypto.subtle)) { err.textContent = "This browser can't unlock the guide. Open the page in Safari or Chrome."; return; }
      go.disabled = true; go.textContent = "Unlocking…";
      var keep = $("#keep").checked, theKey;
      loadEnc().then(function (j) {
        return deriveKey(u, p, j).then(function (k) { theKey = k; return decryptWith(k, j); });
      }).then(function (html) {
        if (keep) {
          crypto.subtle.exportKey("jwk", theKey).then(function (jwk) { store.set("key", JSON.stringify(jwk)); });
        } else { store.del("key"); }
        show(html);
      }).catch(function (ex) {
        go.disabled = false; go.textContent = "Open the guide";
        if (ex && ex.name === "OperationError") err.textContent = "That login didn't work. Check the username and password and try again.";
        else err.textContent = "Couldn't load the guide. Check your connection and try again.";
        void err.offsetWidth; err.classList.add("shake");
      });
    });
  }

  function show(html) {
    $("#guide").innerHTML = html;
    document.body.classList.remove("is-locked");
    $("#gate").hidden = true;
    $("#app").hidden = false;
    init($("#guide"));
    window.scrollTo(0, 0);
  }

  // ---------- confetti (skipped for reduced motion) ----------
  function confetti(n) {
    if (reduceMotion) return;
    var c = $("#confetti"); if (!c) return;
    var ctx = c.getContext("2d"), w = c.width = innerWidth, h = c.height = innerHeight;
    var cols = ["#f2c230", "#c9a84c", "#0f5c3b", "#2f66a3", "#f4edd9", "#7f6000"];
    var ps = []; for (var i = 0; i < (n || 110); i++) ps.push({ x: w / 2 + (Math.random() - .5) * w * .3, y: h * .45, vx: (Math.random() - .5) * 11, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 3, c: cols[i % cols.length], a: Math.random() * 6, va: (Math.random() - .5) * .4 });
    var t0 = performance.now();
    (function frame(t) {
      var dt = t - t0; ctx.clearRect(0, 0, w, h);
      ps.forEach(function (p) { p.vy += .32; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore(); });
      if (dt < 2600) requestAnimationFrame(frame); else ctx.clearRect(0, 0, w, h);
    })(t0);
  }

  // ---------- init everything inside the unlocked guide ----------
  function init(root) {
    if (window.CC27Hub) { try { CC27Hub.mount(root); } catch (e) {} }
    extras(root); nav(root); countUp(root); countdown(root); clocks(root); routeList(root); schedule(root); moods(root);
    rooms(root); vans(root); checklists(root); quizzes(root); games(root); hunt(root); saved(root); wordsearch(root);
    unscramble(root); bingo(root); gate(root); themeSplit(root); notes(); weather(root); nowLine(root); offline();
    try { if (window.CC27Hud) CC27Hud.mount(root); if (window.CC27Ride) CC27Ride.mount(root); if (window.CC27Tidy) CC27Tidy.mount(root); } catch (e) {}
    $("#signOut").addEventListener("click", function () { store.del("key"); location.reload(); });
  }

  // ----- top bar, menu, scroll van -----
  function nav(root) {
    var secs = $$(".exit", root), list = $("#menuList"), menu = $("#menu"), btn = $("#menuBtn"), now = $("#nowLabel"), van = $("#roadVan");
    var colors = { green: "#0f5c3b", brown: "#7f6000", blue: "#2f66a3", yellow: "#f2c230" };
    secs.forEach(function (s) {
      var kind = (s.className.match(/sign-(\w+)/) || [])[1] || "green";
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "#" + s.id; a.style.setProperty("--sign", colors[kind]);
      a.innerHTML = '<span class="m-no">' + s.getAttribute("data-n") + '</span><img src="' + $(".exit-icon", s).getAttribute("src") + '" alt=""><span></span>';
      a.lastChild.textContent = $("h2", s).textContent;
      a.addEventListener("click", function () { closeMenu(); });
      li.appendChild(a); list.appendChild(li);
    });
    // quick-jump grid right under the hero, so the map is visible without opening the menu
    var first = secs[0];
    if (first && !$(".jump", root)) {
      var jump = document.createElement("nav"); jump.className = "jump"; jump.setAttribute("aria-label", "Jump to a section");
      jump.innerHTML = '<h2 class="jump-title">Where to?</h2><ol class="jump-grid"></ol>';
      var grid = $("ol", jump);
      secs.forEach(function (s) {
        var kind = (s.className.match(/sign-(\w+)/) || [])[1] || "green", li = document.createElement("li"), a = document.createElement("a");
        a.href = "#" + s.id; a.className = "jt jt-" + kind;
        a.innerHTML = '<span class="jt-no">' + s.getAttribute("data-n") + '</span><img src="' + $(".exit-icon", s).getAttribute("src") + '" alt=""><span class="jt-txt"></span>';
        a.lastChild.textContent = $("h2", s).textContent.replace(/:.*$/, "").toLowerCase().replace(/(^|\s|\()(\w)/g, function (m, p, c) { return p + c.toUpperCase(); }).replace(/ (A|An|At|By|In|Of|On|Or|Out|The|To|And|For)(?= )/g, function (m) { return m.toLowerCase(); }).replace(/\bCrosscon\b/, "CrossCon").replace(/^(\w)/, function (c) { return c.toUpperCase(); });
        li.appendChild(a); grid.appendChild(li);
      });
      first.parentNode.insertBefore(jump, first);
    }
    function openMenu() { menu.hidden = false; btn.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; $("#menuClose").focus(); }
    function closeMenu() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; btn.focus(); }
    btn.addEventListener("click", openMenu); $("#menuClose").addEventListener("click", closeMenu);
    menu.addEventListener("click", function (e) { if (e.target === menu) closeMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) closeMenu(); });

    var ticking = false;
    function onScroll() {
      ticking = false;
      var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      van.style.left = (p * 100) + "%";
      var cur = null, probe = innerHeight * 0.35;
      secs.forEach(function (s) { if (s.getBoundingClientRect().top < probe) cur = s; });
      now.innerHTML = cur ? '<b>' + cur.getAttribute("data-n") + '</b>' : '';
      if (cur) now.appendChild(document.createTextNode($("h2", cur).textContent));
      else now.textContent = (window.CC27Now && CC27Now.label()) || "CROSSCON27 · THE TRIP GUIDE";
      $$("a", list).forEach(function (a) { a.removeAttribute("aria-current"); });
      if (cur) { var m = $("a[href='#" + cur.id + "']", list); if (m) m.setAttribute("aria-current", "true"); }
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener("resize", onScroll); onScroll();
  }

  // ======================================================================
  // EXTRAS (added beyond the booklet): today's card, speakers, calendar file,
  // share with QR, and a "take it home" card. All built here so the booklet
  // text in the encrypted guide stays exactly as written.
  // ======================================================================
  var SPEAKERS = [
    ["Ajay Thomas", "Session 1 · Thu Dec 31, 2:00 PM CT", "That Great Day: Judgment at the Throne"],
    ["John Piper", "Session 2 · Thu Dec 31, 7:00 PM CT", "A Day in Eternity, then What Will Heaven Be Like?"],
    ["John Musyimi", "Session 3 · Fri Jan 1, 9:30 AM CT", "On the church"],
    ["Kevin DeYoung", "Session 3 · Fri Jan 1, 9:30 AM CT", "Unity, truth and love"],
    ["Ryan Fullerton", "Session 4 · Fri Jan 1, 7:00 PM CT", "Investing This Day for That Day"],
    ["David Platt", "Session 5 · Sat Jan 2, stream starts about 2:30 PM CT", "Going to the ends of the earth (we stream it in the van)"]
  ];
  // Central Time is UTC-6 in January; the van leaves at 5:30 AM Eastern, which is 10:30 UTC.
  var CAL = [
    ["Vans leave Old North Church (5:30 AM ET sharp)", "2026-12-30T10:30:00Z", "2026-12-30T11:30:00Z"],
    ["CROSS: Doors and exhibit hall open", "2026-12-31T16:00:00Z", "2026-12-31T17:00:00Z"],
    ["CROSS Session 1: Ajay Thomas", "2026-12-31T20:00:00Z", "2026-12-31T22:45:00Z"],
    ["CROSS Session 2: John Piper", "2027-01-01T01:00:00Z", "2027-01-01T03:30:00Z"],
    ["CROSS partner events: Haystack Prayer Meeting and Radius training", "2027-01-01T03:45:00Z", "2027-01-01T04:45:00Z"],
    ["CROSS New Year's Eve singing with the Worship Initiative", "2027-01-01T05:00:00Z", "2027-01-01T06:00:00Z"],
    ["CROSS Session 3: John Musyimi and Kevin DeYoung", "2027-01-01T15:30:00Z", "2027-01-01T17:50:00Z"],
    ["CROSS Breakouts (three slots)", "2027-01-01T19:30:00Z", "2027-01-01T22:30:00Z"],
    ["CROSS Session 4: Ryan Fullerton", "2027-01-02T01:00:00Z", "2027-01-02T03:30:00Z"],
    ["CROSS Hymn sing with Matt Boswell", "2027-01-02T03:30:00Z", "2027-01-02T04:30:00Z"],
    ["CROSS Saturday breakouts (two slots), then we hit the road", "2027-01-02T14:30:00Z", "2027-01-02T17:30:00Z"],
    ["CROSS Session 5: David Platt (livestream in the van)", "2027-01-02T20:30:00Z", "2027-01-02T21:30:00Z"]
  ];
  var DAILY = [
    // [start date (local, yyyy-mm-dd), label, reference, verse, prompt]
    ["2026-12-30", "Wednesday, Dec 30", "Psalm 90:12", "So teach us to number our days that we may get a heart of wisdom.", "If tomorrow weren't promised, what would you do differently on this drive?"],
    ["2026-12-31", "Thursday, Dec 31", "Hebrews 9:27", "It is appointed for man to die once, and after that comes judgment.", "Which line from today's talks do you want to still be holding on Sunday?"],
    ["2027-01-01", "Friday, Jan 1", "Psalm 118:24", "This is the day that the LORD has made; let us rejoice and be glad in it.", "What is one way to spend this day on that Day? Write it down before bed."],
    ["2027-01-02", "Saturday, Jan 2", "Acts 1:8", "You will be my witnesses in Jerusalem and in all Judea and Samaria, and to the end of the earth.", "Who is one person at home you can tell what you heard this weekend?"]
  ];
  var PRETRIP = ["", "Before we go", "Psalm 90:12", "So teach us to number our days that we may get a heart of wisdom.", "Ask God for one thing you want to carry home from St. Louis, and write it down."];

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function icsStamp(z) { return z.replace(/[-:]/g, ""); }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  function makeSection(id, n, title, kind, label, bodyHtml) {
    var s = document.createElement("section");
    s.className = "exit sign-" + kind; s.id = id; s.setAttribute("data-n", n); s.setAttribute("data-title", title); s.style.setProperty("--label", '"' + label + '"');
    s.innerHTML = '<header class="exit-head"><span class="shield">' + n + '</span><img class="exit-icon" src="img/icon-25.svg" width="40" height="40" alt=""><h2>' + esc(title) + '</h2></header><div class="exit-body">' + bodyHtml + '</div>';
    return s;
  }

  function extras(root) {
    if ($("#sExtras", root)) return;
    // 1. today's card, right under the jump grid is added after nav builds it; so place before the first section
    var first = $(".exit", root), today = todayStr(), d = DAILY.filter(function (x) { return x[0] === today; })[0] || PRETRIP;
    var card = document.createElement("aside"); card.className = "daycard"; card.setAttribute("aria-label", "Today's card");
    card.innerHTML = '<p class="dc-eyebrow">This day' + (d[1] ? " · " + esc(d[1]) : "") + '</p><blockquote><p>' + esc(d[3]) + '</p><cite>' + esc(d[2]) + ' (ESV)</cite></blockquote><p class="dc-prompt">' + esc(d[4]) + '</p><button type="button" class="chip" data-dc-note>Write it in Notes →</button>';
    first.parentNode.insertBefore(card, first);
    $("[data-dc-note]", card).addEventListener("click", function () {
      var fab = $("#notesFab"); if (!fab) return; fab.click(); var ta = $("#notesText");
      if (ta) { ta.value += (ta.value ? "\n\n" : "") + (d[1] || "Before we go") + ": " + d[4] + "\n"; store.set("notes", ta.value); ta.focus(); }
    });

    // 2. speakers, inside "What a day at CrossCon looks like"
    var s08 = $("#s08 .exit-body", root);
    if (s08) {
      var sp = document.createElement("div"); sp.className = "speakers";
      sp.innerHTML = '<h3>Who is speaking</h3><ul class="sp-grid">' + SPEAKERS.map(function (x) {
        var init = x[0].split(" ").map(function (w) { return w.charAt(0); }).join("");
        return '<li class="sp"><span class="sp-mono" aria-hidden="true">' + init + '</span><b>' + esc(x[0]) + '</b><span class="sp-when">' + esc(x[1]) + '</span><span class="sp-talk">' + esc(x[2]) + '</span></li>';
      }).join("") + '</ul><p class="note"><em>Times are Central. Details come from the schedule above.</em></p>';
      s08.appendChild(sp);
    }

    // 3. extras section at the end: calendar, share + QR, take it home
    var body = '<div class="xt-block"><h3>Put it in your calendar</h3><p>One file with the van departure and every session, in your phone\'s own time zone.</p><button type="button" class="chip chip-go" id="calBtn">Save to my calendar →</button></div>' +
      '<div class="xt-block xt-share"><h3>Send it to a friend</h3><p>Scan from another phone, or send the link. They\'ll need the login from Pastor Bruce, Olivia or Caleb.</p>' +
      '<div class="xt-qr"><img src="img/qr-guide.svg" width="140" height="140" alt="QR code for tbtysu.org/crosscon27"><div><p class="xt-url">tbtysu.org/crosscon27</p><button type="button" class="chip" id="shareBtn">Share the link</button> <span class="xt-ok" id="shareOk" aria-live="polite"></span></div></div></div>' +
      '<div class="xt-block"><h3>Take it home</h3><p>Fill this in on the ride back. It saves on this phone.</p><ul class="xt-home">' +
      '<li><label>One thing I will do this day<input type="text" class="line-in" data-save="home-do" maxlength="140" autocomplete="off"></label></li>' +
      '<li><label>Who I will tell<input type="text" class="line-in" data-save="home-who" maxlength="80" autocomplete="off"></label></li>' +
      '<li><label>The verse I am carrying<input type="text" class="line-in" data-save="home-verse" maxlength="140" autocomplete="off"></label></li></ul></div>';
    var sec = makeSection("sExtras", "+", "Take it with you", "brown", "EXTRAS", body);
    var last = $$(".exit", root).pop(); last.parentNode.insertBefore(sec, last.nextSibling);

    $("#calBtn", sec).addEventListener("click", function () {
      var L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Bible Talks//CrossCon27//EN", "CALSCALE:GREGORIAN"];
      CAL.forEach(function (e, i) { L.push("BEGIN:VEVENT", "UID:cc27-" + i + "@tbtysu.org", "DTSTAMP:20261219T000000Z", "DTSTART:" + icsStamp(e[1]), "DTEND:" + icsStamp(e[2]), "SUMMARY:" + e[0].replace(/,/g, "\\,"), "END:VEVENT"); });
      L.push("END:VCALENDAR");
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([L.join("\r\n")], { type: "text/calendar" })); a.download = "crosscon27.ics"; document.body.appendChild(a); a.click(); a.remove();
    });
    $("#shareBtn", sec).addEventListener("click", function () {
      var url = "https://tbtysu.org/crosscon27/", ok = $("#shareOk", sec);
      if (navigator.share) navigator.share({ title: "CrossCon27 Trip Guide", text: "The CrossCon27 trip guide", url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { ok.textContent = "Link copied."; });
      else ok.textContent = url;
    });
  }

  // ----- weather for the trip days (Open-Meteo, no key; kept on the phone for when there is no signal) -----
  function weather(root) {
    var box = $("#weather", root); if (!box) return;
    var CODES = { 0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Cloudy", 45: "Fog", 48: "Fog", 51: "Light drizzle", 53: "Drizzle", 55: "Drizzle", 56: "Freezing drizzle", 57: "Freezing drizzle", 61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain", 67: "Freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains", 80: "Showers", 81: "Showers", 82: "Heavy showers", 85: "Snow showers", 86: "Snow showers", 95: "Thunderstorms", 96: "Thunderstorms", 99: "Thunderstorms" };
    var DAYS = ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"], NAMES = ["Wed Dec 30", "Thu Dec 31", "Fri Jan 1", "Sat Jan 2"];
    function draw(d, stamp) {
      var out = '<h3>St. Louis forecast</h3><ul class="wx-grid">';
      DAYS.forEach(function (day, i) {
        var k = d.time.indexOf(day); if (k < 0) return;
        out += '<li><b>' + NAMES[i] + '</b><span class="wx-t">' + Math.round(d.temperature_2m_max[k]) + '°<small> / ' + Math.round(d.temperature_2m_min[k]) + '°F</small></span><span class="wx-c">' + (CODES[d.weather_code[k]] || "") + '</span><span class="wx-p">' + Math.round(d.precipitation_probability_max[k]) + '% precip</span></li>';
      });
      out += '</ul><p class="note"><em>High / low in Fahrenheit. Updated ' + stamp + '. It changes, so check again before you pack.</em></p>';
      box.innerHTML = out; box.hidden = false;
    }
    var cached = store.json("wx", null);
    if (cached && cached.d) draw(cached.d, cached.at);
    var url = "https://api.open-meteo.com/v1/forecast?latitude=38.627&longitude=-90.199&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FChicago&start_date=2026-12-30&end_date=2027-01-02";
    if (!window.fetch) return;
    fetch(url).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (j) {
      if (!j || !j.daily || !j.daily.time || !j.daily.time.length) return;
      var at = new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
      store.put("wx", { d: j.daily, at: at }); draw(j.daily, at);
    }).catch(function () {});
  }

  // ----- "right now" line on today's card, from the booklet's schedule (all times are Central) -----
  function nowLine(root) {
    var card = $(".daycard", root); if (!card) return;
    var line = document.createElement("p"); line.className = "dc-now"; line.hidden = true; card.insertBefore(line, $(".dc-prompt", card));
    function fmt(ms) {
      var m = Math.max(0, Math.round(ms / 60000)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
      return d ? d + "d " + h + "h" : h ? h + "h " + mm + "m" : mm + " min";
    }
    function tick() {
      var now = Date.now(), cur = null, next = null;
      CAL.forEach(function (e) {
        var a = Date.parse(e[1]), b = Date.parse(e[2]);
        if (now >= a && now < b) cur = e;
        else if (a > now && (!next || a < Date.parse(next[1]))) next = e;
      });
      var first = Date.parse(CAL[0][1]), last = Date.parse(CAL[CAL.length - 1][2]);
      if (now < first - 86400000 * 3 || now > last) { line.hidden = true; return; }
      var t = cur ? '<b>Now:</b> ' + esc(cur[0].replace(/^CROSS /, "")) + ' (ends in ' + fmt(Date.parse(cur[2]) - now) + ')' : "";
      if (next) t += (t ? '<br>' : '') + '<b>Next:</b> ' + esc(next[0].replace(/^CROSS /, "")) + ' (in ' + fmt(Date.parse(next[1]) - now) + ')';
      line.innerHTML = t; line.hidden = !t;
    }
    tick(); setInterval(tick, 30000);
  }

  // ----- THIS DAY / THAT DAY split under the hero (decorative; the theme words come from the booklet) -----
  function themeSplit(root) {
    var billboard = $(".billboard", root); if (!billboard || $(".theme-split", root)) return;
    var d = document.createElement("div"); d.className = "theme-split"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<div class="td">This<br>Day<small>a gift of mercy</small></div><div class="th">That<br>Day<small>face to face</small></div>';
    billboard.parentNode.insertBefore(d, billboard.nextSibling);
  }

  // ----- notes: a notepad that lives on this phone -----
  function notes() {
    if ($("#notesFab")) return;
    var fab = document.createElement("button"); fab.type = "button"; fab.id = "notesFab"; fab.className = "notes-fab"; fab.textContent = "Notes";
    var sheet = document.createElement("div"); sheet.className = "notes-sheet"; sheet.hidden = true; sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-label", "Your notes");
    sheet.innerHTML = '<div class="notes-card"><h2>Your notes</h2><p>Saved on this phone. Nobody else sees them.</p><textarea id="notesText" placeholder="One verse that stopped you. One thing to do this day. Who to tell."></textarea>' +
      '<div class="notes-row"><button type="button" class="chip" data-add="Verse that stopped me: ">+ Verse</button><button type="button" class="chip" data-add="One thing to do this day: ">+ This day</button><button type="button" class="chip" data-add="Someone to tell: ">+ Who to tell</button></div>' +
      '<div class="notes-row"><button type="button" class="chip chip-go" id="notesCopy">Copy</button><button type="button" class="chip" id="notesSave">Save as file</button><button type="button" class="chip" id="notesClose">Close</button></div><p class="notes-status" id="notesStatus" aria-live="polite"></p></div>';
    document.body.appendChild(fab); document.body.appendChild(sheet);
    var ta = $("#notesText", sheet), st = $("#notesStatus", sheet), t0;
    ta.value = store.get("notes") || "";
    ta.addEventListener("input", function () { clearTimeout(t0); t0 = setTimeout(function () { store.set("notes", ta.value); st.textContent = "Saved."; }, 300); });
    function open() { sheet.hidden = false; document.body.style.overflow = "hidden"; ta.focus(); }
    function close() { sheet.hidden = true; document.body.style.overflow = ""; fab.focus(); }
    fab.addEventListener("click", open); $("#notesClose", sheet).addEventListener("click", close);
    sheet.addEventListener("click", function (e) { if (e.target === sheet) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !sheet.hidden) close(); });
    $$("[data-add]", sheet).forEach(function (b) {
      b.addEventListener("click", function () { ta.value += (ta.value && !/\n$/.test(ta.value) ? "\n\n" : "") + b.getAttribute("data-add"); ta.focus(); store.set("notes", ta.value); });
    });
    $("#notesCopy", sheet).addEventListener("click", function () {
      var done = function () { st.textContent = "Copied."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(done, function () { ta.select(); document.execCommand("copy"); done(); });
      else { ta.select(); try { document.execCommand("copy"); done(); } catch (x) { st.textContent = "Select the text and copy it."; } }
    });
    $("#notesSave", sheet).addEventListener("click", function () {
      var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ta.value], { type: "text/plain" })); a.download = "crosscon27-notes.txt"; document.body.appendChild(a); a.click(); a.remove();
    });
  }

  // ----- hero numbers -----
  function countUp(root) {
    var els = $$("[data-count]", root);
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        var el = en.target, end = +el.getAttribute("data-count"), t0 = performance.now();
        (function step(t) { var k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); else el.textContent = end; })(t0);
      });
    }, { threshold: .6 });
    els.forEach(function (e) { e.textContent = "0"; io.observe(e); });
  }

  // ----- countdown to the wheels rolling -----
  function countdown(root) {
    var el = $(".countdown", root); if (!el) return;
    var to = new Date(el.getAttribute("data-to")).getTime(), prev = null;
    function tick() {
      var d = to - Date.now();
      if (d > 0) {
        var days = Math.floor(d / 864e5), hrs = Math.floor(d / 36e5) % 24, mins = Math.floor(d / 6e4) % 60;
        el.innerHTML = 'Wheels roll in <b>' + days + '</b> days <b>' + hrs + '</b> hrs <b>' + mins + '</b> min';
        var vals = [days, hrs, mins]; if (prev) $$("b", el).forEach(function (b, i) { if (vals[i] !== prev[i]) b.classList.add("is-tick"); }); prev = vals;
        el.hidden = false;
      } else if (d > -4 * 864e5) { el.textContent = "The wheels are rolling."; el.hidden = false; }
      else el.hidden = true;
    }
    tick(); setInterval(tick, 30000);
  }

  // ----- analog clocks -----
  function clocks(root) {
    $$("svg.clock", root).forEach(function (svg) {
      var h = +svg.getAttribute("data-h"), m = +svg.getAttribute("data-m"), blue = svg.closest(".clock-ct");
      var col = blue ? "#3d6fa3" : "#7f6000", NS = "http://www.w3.org/2000/svg", out = "";
      out += '<circle cx="50" cy="50" r="46" fill="#fff" stroke="' + col + '" stroke-width="4"/>';
      for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, x1 = 50 + Math.sin(a) * 40, y1 = 50 - Math.cos(a) * 40, x2 = 50 + Math.sin(a) * 36, y2 = 50 - Math.cos(a) * 36; out += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="2"/>'; }
      var ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
      out += '<line x1="50" y1="50" x2="' + (50 + Math.sin(ha) * 22) + '" y2="' + (50 - Math.cos(ha) * 22) + '" stroke="#1c1600" stroke-width="4" stroke-linecap="round"/>';
      out += '<line x1="50" y1="50" x2="' + (50 + Math.sin(ma) * 33) + '" y2="' + (50 - Math.cos(ma) * 33) + '" stroke="#1c1600" stroke-width="3" stroke-linecap="round"/>';
      out += '<circle cx="50" cy="50" r="4" fill="' + col + '"/>';
      svg.innerHTML = out; void NS;
    });
  }

  // ----- route: open all, and a van that rides the rail -----
  function routeList(root) {
    var ol = $(".route", root), tog = $("[data-route-toggle]", root); if (!ol) return;
    var details = $$("details", ol);
    function label() { var all = details.every(function (d) { return d.open; }); tog.textContent = all ? "Close all stops" : "Open all stops"; }
    tog.addEventListener("click", function () { var all = details.every(function (d) { return d.open; }); details.forEach(function (d) { d.open = !all; }); label(); });
    details.forEach(function (d) { d.addEventListener("toggle", label); });
    var van = document.createElement("i"); van.className = "route-van"; van.setAttribute("aria-hidden", "true"); ol.appendChild(van);
    var tk = false;
    function place() {
      tk = false; var r = ol.getBoundingClientRect(); if (r.height < 40) return;
      var p = (innerHeight * 0.5 - r.top) / r.height; p = Math.min(1, Math.max(0, p));
      van.style.top = (12 + p * (r.height - 24 - 20)) + "px";
    }
    addEventListener("scroll", function () { if (!tk) { tk = true; requestAnimationFrame(place); } }, { passive: true }); place();
  }

  // ----- schedule filter and timeline -----
  function schedule(root) {
    var rows = $$(".sched tbody tr", root), chips = $$("[data-day-filter]", root);
    function filter(day) {
      chips.forEach(function (c) { c.classList.toggle("is-on", c.getAttribute("data-day-filter") === day); });
      rows.forEach(function (r) { r.classList.toggle("is-hidden", day !== "all" && r.getAttribute("data-day") !== day); });
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { filter(c.getAttribute("data-day-filter")); }); });
    $$(".tl-bar", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var day = b.getAttribute("data-day"), type = b.getAttribute("data-type"); filter(day);
        var hits = rows.filter(function (r) { return r.getAttribute("data-day") === day && (r.getAttribute("data-type") === type || (type === "live" && r.getAttribute("data-type") === "main")); });
        rows.forEach(function (r) { r.classList.remove("flash"); });
        hits.forEach(function (r) { r.classList.add("flash"); });
        var t = $(".sched", root); if (t) t.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        setTimeout(function () { hits.forEach(function (r) { r.classList.remove("flash"); }); }, 2600);
      });
    });
    var cap = $(".timeline", root);
    if (cap) { var h = document.createElement("p"); h.className = "tl-hint"; h.textContent = "Tap a block to jump to it in the schedule below."; cap.appendChild(h); }
  }

  function moods(root) {
    $$(".mood", root).forEach(function (b) {
      b.addEventListener("click", function () { b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true")); });
    });
  }

  // ----- find your room -----
  function rooms(root) {
    var inp = $("[data-room-search]", root), msg = $("[data-room-msg]", root); if (!inp) return;
    var trs = $$("tr[data-room]", root), tables = $$("table.rooms", root);
    function run() {
      var q = inp.value.trim().toLowerCase(); store.set("roomq", inp.value);
      tables.forEach(function (t) { t.classList.toggle("has-q", !!q); });
      var hits = [];
      trs.forEach(function (tr) {
        var ok = !!q && q.split(/\s+/).every(function (w) { return tr.textContent.toLowerCase().indexOf(w) > -1; });
        tr.classList.toggle("is-hit", ok); if (ok) hits.push(tr);
      });
      if (!q) { msg.textContent = ""; return; }
      if (!hits.length) { msg.textContent = "No match. Check the spelling, or ask a leader."; return; }
      msg.textContent = hits.map(function (tr) { var c = $$("th,td", tr); return c[0].textContent + ". Room leader: " + c[1].textContent; }).join("  |  ");
      hits[0].scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    }
    inp.addEventListener("input", run); inp.value = store.get("roomq") || ""; if (inp.value) run();
  }

  // ----- find your van -----
  function vans(root) {
    var inp = $("[data-van-search]", root), msg = $("[data-van-msg]", root); if (!inp) return;
    var trs = $$("tr[data-van]", root), tb = trs.length ? trs[0].closest("table") : null;
    function run() {
      var q = inp.value.trim().toLowerCase(); store.set("vanq", inp.value);
      if (tb) tb.classList.toggle("has-q", !!q);
      var hits = [];
      trs.forEach(function (tr) {
        var ok = !!q && q.split(/\s+/).every(function (w) { return tr.textContent.toLowerCase().indexOf(w) > -1; });
        tr.classList.toggle("is-hit", ok); if (ok) hits.push(tr);
      });
      if (!q) { msg.textContent = ""; return; }
      if (!hits.length) { msg.textContent = "No match. Check the spelling, or ask a leader."; return; }
      msg.textContent = hits.map(function (tr) { return $("th", tr).textContent; }).join("  |  ");
      hits[0].scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    }
    inp.addEventListener("input", run); inp.value = store.get("vanq") || ""; if (inp.value) run();
  }

  // ----- checklists keep their ticks on this device -----
  function checklists(root) {
    $$(".checklist[data-key]", root).forEach(function (ul) {
      var key = "ck:" + ul.getAttribute("data-key"), boxes = $$("input[type=checkbox]", ul), st = store.json(key, []);
      boxes.forEach(function (b, i) { b.checked = st.indexOf(i) > -1; b.addEventListener("change", function () {
        var out = []; boxes.forEach(function (x, j) { if (x.checked) out.push(j); }); store.put(key, out); ul.dispatchEvent(new Event("cc-change", { bubbles: true }));
      }); });
    });
  }

  // ----- quizzes: show an answer, then say if you knew it -----
  function quizzes(root) {
    $$("[data-quiz]", root).forEach(function (ol) {
      var key = ol.getAttribute("data-quiz"), score = $("[data-score='" + key + "']", root), st = store.json("quiz:" + key, {});
      var items = $$(".q", ol);
      function paint() {
        var shown = items.filter(function (li) { return !$(".q-ans", li).hidden; }).length, knew = items.filter(function (li) { return $(".q-knew input", li) && $(".q-knew input", li).checked; }).length;
        score.hidden = shown === 0; score.textContent = knew + " of " + items.length + " you knew" + (shown === items.length && knew === items.length ? ". Perfect." : "");
      }
      items.forEach(function (li, i) {
        var btn = $("[data-reveal]", li), ans = $(".q-ans", li), acts = $(".q-actions", li);
        var lab = document.createElement("label"); lab.className = "q-knew"; lab.hidden = true; lab.innerHTML = '<input type="checkbox"> I knew it';
        acts.appendChild(lab); var cb = $("input", lab);
        function open(v) { ans.hidden = !v; lab.hidden = !v; btn.textContent = v ? "Hide answer" : "Show answer"; }
        btn.addEventListener("click", function () { var v = ans.hidden; open(v); st[i] = st[i] || {}; st[i].open = v; store.put("quiz:" + key, st); paint(); });
        cb.addEventListener("change", function () { st[i] = st[i] || {}; st[i].knew = cb.checked; store.put("quiz:" + key, st); paint(); if (cb.checked && items.every(function (x) { return $(".q-knew input", x).checked; })) confetti(90); });
        if (st[i]) { open(!!st[i].open); cb.checked = !!st[i].knew; }
      });
      paint();
    });
  }

  // ----- van games -----
  function games(root) {
    var gb = $("[data-pick-game]", root), rows = $$("tr[data-game]", root), last = -1;
    if (gb) gb.addEventListener("click", function () {
      var n; do { n = Math.floor(Math.random() * rows.length); } while (n === last && rows.length > 1); last = n;
      rows.forEach(function (r) { r.classList.remove("is-picked"); }); rows[n].classList.add("is-picked");
      rows[n].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
    var sb = $("[data-pick-starter]", root), lis = $$(".starters li", root), lq = -1, card = null;
    if (sb) sb.addEventListener("click", function () {
      var n; do { n = Math.floor(Math.random() * lis.length); } while (n === lq && lis.length > 1); lq = n;
      if (!card) { card = document.createElement("p"); card.className = "starter-card"; card.setAttribute("aria-live", "polite"); sb.parentNode.appendChild(card); }
      card.style.animation = "none"; void card.offsetWidth; card.style.animation = ""; card.textContent = lis[n].textContent;
    });
  }

  // ----- scavenger hunt total -----
  function hunt(root) {
    var out = $("[data-hunt-total]", root), lists = $$("ul.hunt", root); if (!out) return;
    function total() { var t = 0; lists.forEach(function (ul) { $$("input:checked", ul).forEach(function (b) { t += +b.getAttribute("data-pts"); }); }); out.textContent = t; }
    lists.forEach(function (ul) { ul.addEventListener("cc-change", total); }); total();
  }

  // ----- plain text fields that remember what you typed -----
  function saved(root) {
    $$("[data-save]", root).forEach(function (i) {
      var k = "in:" + i.getAttribute("data-save"); i.value = store.get(k) || "";
      i.addEventListener("input", function () { store.set(k, i.value); });
    });
  }

  // ----- word search: drag across letters, or tap the first and last letter -----
  function wordsearch(root) {
    var box = $("[data-wordsearch]", root); if (!box) return;
    var N = +box.getAttribute("data-size"), g = box.getAttribute("data-grid"), cells = [], words = {};
    $$(".wordlist li", root).forEach(function (li) { words[li.getAttribute("data-word")] = li; });
    var total = Object.keys(words).length, found = store.json("ws", []), start = null, path = [], dragging = false, moved = false;
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "ws-cell"; b.textContent = g.charAt(i);
      b.setAttribute("data-i", i); b.setAttribute("aria-label", g.charAt(i) + ", row " + (Math.floor(i / N) + 1) + ", column " + (i % N + 1)); cells.push(b); box.appendChild(b);
    }
    function line(a, b) {
      var r1 = Math.floor(a / N), c1 = a % N, r2 = Math.floor(b / N), c2 = b % N, dr = r2 - r1, dc = c2 - c1, n = Math.max(Math.abs(dr), Math.abs(dc));
      if (n === 0) return [a];
      if (!(dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc))) return null;
      var sr = Math.sign(dr), sc = Math.sign(dc), out = []; for (var k = 0; k <= n; k++) out.push((r1 + sr * k) * N + (c1 + sc * k)); return out;
    }
    function paintSel(p) { cells.forEach(function (c) { c.classList.remove("sel"); }); (p || []).forEach(function (i) { cells[i].classList.add("sel"); }); }
    function word(p) { return p.map(function (i) { return g.charAt(i); }).join(""); }
    function markFound(w, p, tint) { p.forEach(function (i) { cells[i].classList.add("f" + (tint % 5)); }); if (words[w]) words[w].classList.add("found"); count(); }
    function count() { var n = Object.keys(words).filter(function (w) { return words[w].classList.contains("found"); }).length; $("[data-ws-count]", root).textContent = n; return n; }
    function evaluate(p) {
      var w = word(p), r = w.split("").reverse().join(""), hit = words[w] && !words[w].classList.contains("found") ? w : (words[r] && !words[r].classList.contains("found") ? r : null);
      paintSel(null); start = null; path = [];
      if (!hit) return;
      found.push({ w: hit, p: p }); store.put("ws", found); markFound(hit, p, found.length - 1);
      if (count() === total) confetti(160);
    }
    found.forEach(function (f, i) { markFound(f.w, f.p, i); }); count();
    function cellAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.classList && el.classList.contains("ws-cell") ? +el.getAttribute("data-i") : null; }
    box.addEventListener("pointerdown", function (e) {
      var i = cellAt(e.clientX, e.clientY); if (i === null) return; e.preventDefault();
      dragging = true; moved = false;
      if (start === null) { start = i; path = [i]; paintSel(path); } else { var p = line(start, i); if (p && p.length > 1) { evaluate(p); dragging = false; moved = true; return; } start = i; path = [i]; paintSel(path); }
      try { box.setPointerCapture(e.pointerId); } catch (x) {}
    });
    box.addEventListener("pointermove", function (e) {
      if (!dragging || start === null) return; var i = cellAt(e.clientX, e.clientY); if (i === null) return;
      var p = line(start, i); if (p) { path = p; paintSel(p); if (p.length > 1) moved = true; }
    });
    function up() { if (!dragging) return; dragging = false; if (moved && path.length > 1) evaluate(path); }
    box.addEventListener("pointerup", up); box.addEventListener("pointercancel", function () { dragging = false; });
    box.addEventListener("keydown", function (e) { if (e.key === "Escape") { start = null; path = []; paintSel(null); } });
    var reset = document.createElement("button"); reset.type = "button"; reset.className = "chip"; reset.textContent = "Start over";
    var st = $("[data-ws-status]", root); st.appendChild(document.createTextNode(" ")); st.appendChild(reset);
    reset.addEventListener("click", function () {
      found = []; store.del("ws"); cells.forEach(function (c) { c.className = "ws-cell"; }); Object.keys(words).forEach(function (w) { words[w].classList.remove("found"); }); start = null; count();
    });
  }

  // ----- unscramble -----
  function unscramble(root) {
    var st = store.json("un", {});
    $$(".unscramble li", root).forEach(function (li, i) {
      var ans = li.getAttribute("data-answer"), inp = $("input", li), res = $(".un-res", li), btn = $("[data-un-check]", li);
      function solved(v) { li.classList.add("solved"); inp.value = v; inp.disabled = true; btn.hidden = true; res.className = "un-res ok"; res.textContent = "Got it."; }
      if (st[i]) solved(st[i]);
      function check() {
        var v = inp.value.trim().toLowerCase(); if (!v) return;
        if (v === ans) { solved(ans.charAt(0).toUpperCase() + ans.slice(1)); st[i] = inp.value; store.put("un", st); if ($$(".unscramble li.solved", root).length === 5) confetti(120); }
        else { res.className = "un-res no"; res.textContent = "Not yet. Try again."; }
      }
      btn.addEventListener("click", check); inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
    });
  }

  // ----- cross bingo -----
  function bingo(root) {
    var box = $("[data-bingo]", root); if (!box) return;
    var tiles = $$(".tile", box), st = store.json("bingo", []), grid = [[], [], [], [], []];
    tiles.forEach(function (t) { grid[+t.getAttribute("data-r")][+t.getAttribute("data-c")] = t; });
    var seen = { lines: 0, cols: 0, full: false };
    function on(r, c) { return grid[r][c].classList.contains("is-on"); }
    function calc(announce) {
      var sq = 0; tiles.forEach(function (t) { if (t.classList.contains("is-on")) sq += +t.getAttribute("data-pts"); });
      var lines = 0, cols = 0, r, c, i, all, hit = [];
      for (r = 0; r < 5; r++) { all = true; for (c = 0; c < 5; c++) all = all && on(r, c); if (all) { lines++; for (c = 0; c < 5; c++) hit.push(grid[r][c]); } }
      for (c = 0; c < 5; c++) { all = true; for (r = 0; r < 5; r++) all = all && on(r, c); if (all) { cols++; for (r = 0; r < 5; r++) hit.push(grid[r][c]); } }
      [0, 1].forEach(function (d) { all = true; for (i = 0; i < 5; i++) all = all && on(i, d ? 4 - i : i); if (all) { lines++; for (i = 0; i < 5; i++) hit.push(grid[i][d ? 4 - i : i]); } });
      var full = tiles.every(function (t) { return t.classList.contains("is-on"); });
      var total = sq + lines * 5 + cols * 10 + (full ? 25 : 0);
      tiles.forEach(function (t) { t.classList.toggle("in-line", hit.indexOf(t) > -1); });
      $("[data-bs-squares]", root).textContent = sq; $("[data-bs-lines]", root).textContent = lines * 5; $("[data-bs-cols]", root).textContent = cols * 10; $("[data-bs-full]", root).textContent = full ? 25 : 0;
      $("[data-bs-total]", root).textContent = total; $("[data-bingo-sync]", root).textContent = total; $("[data-bs-champ]", root).hidden = !full;
      if (announce && (lines > seen.lines || cols > seen.cols || (full && !seen.full))) confetti(full ? 200 : 80);
      seen = { lines: lines, cols: cols, full: full };
    }
    tiles.forEach(function (t, i) {
      if (t.hasAttribute("data-free")) return;
      if (st.indexOf(i) > -1) { t.classList.add("is-on"); t.setAttribute("aria-pressed", "true"); }
      t.addEventListener("click", function () {
        var v = !t.classList.contains("is-on"); t.classList.toggle("is-on", v); t.setAttribute("aria-pressed", String(v));
        var out = []; tiles.forEach(function (x, j) { if (x.classList.contains("is-on") && !x.hasAttribute("data-free")) out.push(j); }); store.put("bingo", out); calc(true);
      });
    });
    calc(false);
  }

  // ----- answer key stays covered until you ask -----
  function gate(root) {
    var g = $("[data-gate]", root); if (!g) return;
    if (store.get("keyopen") === "1") g.classList.add("is-open");
    $("[data-gate-open]", root).addEventListener("click", function () { g.classList.add("is-open"); store.set("keyopen", "1"); });
  }

  // ----- keep the page working with no signal (vans go through dead zones) -----
  function offline() {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("sw.js").then(function () { return navigator.serviceWorker.ready; })
      .then(function () { $("#offlineNote").hidden = false; }).catch(function () {});
  }

  // ---------- go ----------
  setupLogin();
  tryStoredKey().then(function (ok) { if (!ok) { var u = $("#u"); if (u && !matchMedia("(pointer: coarse)").matches) u.focus(); } });
})();
