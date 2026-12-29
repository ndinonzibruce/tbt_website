// CrossCon27 games hub: Google Apps Script backend.
// Saves each student's game progress and shows the shared scoreboard and activity feed
// in the trip guide at tbtysu.org/crosscon27. Setup steps are in README.md.
//
// Nothing here stores free text from students. Feed lines are built on the server from a
// fixed list of events (EVENTS), so nobody can post anything unkind. Notes and the packing
// list never come here; they stay on the student's own phone.
//
// To remove a feed line: set its Hidden cell to "yes". To reset a PIN: clear that player's PinHash cell.
// To remove a student: set Status to "removed". The script needs a Script Property named TRIP_CODE
// (see README.md); requests without it are refused.

var PLAYERS = "Players", FEED = "Feed";
var PCOLS = ["Name", "Van", "PinHash", "Salt", "Points", "Games", "Joined", "Updated", "Status", "Fails", "FailsAt"];
var P = { NAME: 0, VAN: 1, PIN: 2, SALT: 3, POINTS: 4, GAMES: 5, JOINED: 6, UPDATED: 7, STATUS: 8, FAILS: 9, FAILS_AT: 10 };
var FCOLS = ["ID", "Time", "Name", "Van", "Text", "Reactions", "Hidden"];
var VANS = ["Bruce", "ONC", "Stone", "Jason"];
var REACTIONS = ["fire", "clap", "laugh", "pray", "wow"];
var MAX_FAILS = 8;           // wrong PINs per hour before a name is paused
var FEED_LIMIT = 40;
var MIN_GAP_MS = 2500;       // minimum time between saves from one player
// Each game: points per unit and the most a student can earn from it. The caps stop a typo or a
// tampered request from putting anyone absurdly far ahead.
var GAMES = {
  bibleQuiz:  { label: "the Bible quiz",       per: 10, max: 300 },
  trivia:     { label: "trip trivia",          per: 10, max: 300 },
  bookOrder:  { label: "the book order race",  per: 10, max: 200 },
  verse:      { label: "verse memory",         per: 1,  max: 300 },
  bingo:      { label: "bingo",                per: 1,  max: 200 },
  wordsearch: { label: "the word search",      per: 5,  max: 150 },
  hunt:       { label: "the scavenger hunt",   per: 1,  max: 250 },
  unscramble: { label: "the unscramble",       per: 5,  max: 100 },
  streak:     { label: "the daily streak",     per: 10, max: 100 },
  dash:       { label: "Staff Dash",           div: 40, cap: 40000, max: 300 } // units are the best score; every 40 is a point
};
function capOf(g) { return g.div ? g.cap : Math.floor(g.max / g.per); }
function ptsOf(g, units) { return g.div ? Math.min(g.max, Math.floor(units / g.div)) : units * g.per; }

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var p = ss.getSheetByName(PLAYERS) || ss.insertSheet(PLAYERS);
  p.getRange(1, 1, 1, PCOLS.length).setValues([PCOLS]); p.setFrozenRows(1);
  var f = ss.getSheetByName(FEED) || ss.insertSheet(FEED);
  f.getRange(1, 1, 1, FCOLS.length).setValues([FCOLS]); f.setFrozenRows(1);
}

function doGet(e) { return handle((e && e.parameter) || {}, "GET"); }
function doPost(e) {
  var body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || "{}"); } catch (x) { return out({ ok: false, error: "Bad request." }); }
  return handle(body, "POST");
}

function handle(r, method) {
  try {
    var code = PropertiesService.getScriptProperties().getProperty("TRIP_CODE");
    if (!code || String(r.code || "") !== code) return out({ ok: false, error: "Not allowed." });
    var action = String(r.action || "board");
    var lock = LockService.getScriptLock(); lock.waitLock(8000);
    try {
      if (action === "board") return out(board());
      if (method !== "POST") return out({ ok: false, error: "Use POST." });
      if (action === "join") return out(join(r));
      if (action === "save") return out(save(r));
      if (action === "react") return out(react(r));
      return out({ ok: false, error: "Unknown action." });
    } finally { lock.releaseLock(); }
  } catch (err) { return out({ ok: false, error: "Something went wrong. Try again in a moment." }); }
}

// ---------- players ----------
function sheet(name) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name); }
function clean(s, n) { return String(s == null ? "" : s).replace(/[\u0000-\u001f<>&"]/g, "").trim().slice(0, n); }
function hash(pin, salt) {
  var b = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ":" + pin);
  return b.map(function (x) { return ("0" + (x & 255).toString(16)).slice(-2); }).join("");
}
function findPlayer(name) {
  var sh = sheet(PLAYERS), vals = sh.getDataRange().getValues();
  for (var i = 1; i < vals.length; i++) if (String(vals[i][P.NAME]).toLowerCase() === name.toLowerCase()) return { row: i + 1, v: vals[i], sh: sh };
  return null;
}
function login(r) {
  var name = clean(r.name, 30), pin = String(r.pin || "");
  if (!name || !/^\d{4}$/.test(pin)) return { err: "Pick your name and a 4-digit PIN." };
  var pl = findPlayer(name);
  if (!pl || String(pl.v[P.STATUS]) === "removed") return { err: "Name not found. Pick it from the list and set a PIN first.", missing: true, name: name };
  var now = Date.now(), fails = Number(pl.v[P.FAILS]) || 0, at = Number(pl.v[P.FAILS_AT]) || 0;
  if (now - at > 3600000) fails = 0;
  if (fails >= MAX_FAILS) return { err: "Too many wrong PINs. Try again in an hour, or ask a leader to reset it." };
  if (!pl.v[P.PIN]) { // PIN was reset by a leader: the next one entered becomes the new PIN
    var salt = Utilities.getUuid().slice(0, 8);
    pl.sh.getRange(pl.row, P.PIN + 1, 1, 2).setValues([[hash(pin, salt), salt]]);
    return { pl: pl, name: String(pl.v[P.NAME]) };
  }
  if (hash(pin, String(pl.v[P.SALT])) !== String(pl.v[P.PIN])) {
    pl.sh.getRange(pl.row, P.FAILS + 1, 1, 2).setValues([[fails + 1, now]]);
    return { err: "That PIN doesn't match." };
  }
  if (fails) pl.sh.getRange(pl.row, P.FAILS + 1, 1, 2).setValues([[0, now]]);
  return { pl: pl, name: String(pl.v[P.NAME]) };
}

function join(r) {
  var name = clean(r.name, 30), pin = String(r.pin || ""), van = VANS.indexOf(r.van) > -1 ? r.van : "";
  if (!name || !/^\d{4}$/.test(pin)) return { ok: false, error: "Pick your name and a 4-digit PIN." };
  var pl = findPlayer(name);
  if (pl) { var l = login(r); return l.err ? { ok: false, error: l.err.replace("Name not found. ", "") } : { ok: true, name: l.name, points: Number(l.pl.v[P.POINTS]) || 0, data: parseJson(l.pl.v[P.GAMES]) }; }
  var salt = Utilities.getUuid().slice(0, 8), now = Date.now();
  sheet(PLAYERS).appendRow([name, van, hash(pin, salt), salt, 0, "{}", now, 0, "ok", 0, 0]);
  addFeed(name, van, name + " joined the games.");
  return { ok: true, name: name, points: 0, data: {}, created: true };
}

function parseJson(s) { try { return JSON.parse(s || "{}") || {}; } catch (x) { return {}; } }

// The client sends its game results: { bibleQuiz: 7, bingo: 2, ... } meaning units earned.
// The server never trusts a total; it recomputes points from units and caps each game.
function save(r) {
  var l = login(r); if (l.err) return { ok: false, error: l.err };
  var pl = l.pl, now = Date.now();
  if (now - (Number(pl.v[P.UPDATED]) || 0) < MIN_GAP_MS) return { ok: false, error: "Slow down a moment." };
  var prev = parseJson(pl.v[P.GAMES]).g || {}, next = {}, total = 0, events = [];
  var sent = r.games && typeof r.games === "object" ? r.games : {};
  Object.keys(GAMES).forEach(function (k) {
    var g = GAMES[k], units = Math.max(0, Math.min(Math.floor(Number(sent[k]) || 0), capOf(g)));
    var had = Math.max(0, Math.floor(Number(prev[k]) || 0));
    if (units < had) units = had; // scores only go up; nobody loses points by switching phones
    next[k] = units; total += ptsOf(g, units);
    if (units > had) events.push({ k: k, up: units - had, now: units });
  });
  var tail = r.extra && typeof r.extra === "object" ? r.extra : {}; // small state the games need to resume (best times, ticked cells)
  var blob = JSON.stringify({ g: next, x: clip(tail) });
  pl.sh.getRange(pl.row, P.POINTS + 1, 1, 4).setValues([[total, blob, pl.v[P.JOINED], now]]);
  var van = String(pl.v[P.VAN] || "");
  events.slice(0, 3).forEach(function (ev) { addFeed(l.name, van, feedLine(l.name, ev)); });
  return { ok: true, points: total, data: { g: next, x: clip(tail) } };
}
function clip(o) { var s = JSON.stringify(o || {}); return s.length > 4000 ? {} : o; }
function feedLine(name, ev) {
  var g = GAMES[ev.k];
  if (ev.k === "streak") return name + " is on a " + ev.now + "-day streak.";
  if (ev.k === "dash") return name + " ran Staff Dash: " + String(ev.now).replace(/\B(?=(\d{3})+$)/g, ",") + ".";
  return name + " scored in " + g.label + " (" + ev.now * g.per + " pts).";
}
function addFeed(name, van, text) {
  sheet(FEED).appendRow([Utilities.getUuid().slice(0, 8), Date.now(), name, van, text, "{}", ""]);
}

function react(r) {
  var l = login(r); if (l.err) return { ok: false, error: l.err };
  var id = clean(r.id, 12), emo = String(r.emoji || "");
  if (REACTIONS.indexOf(emo) < 0) return { ok: false, error: "Pick one of the reactions." };
  var sh = sheet(FEED), vals = sh.getDataRange().getValues();
  for (var i = vals.length - 1; i >= 1; i--) if (String(vals[i][0]) === id) {
    var rx = parseJson(vals[i][5]); rx[emo] = rx[emo] || [];
    var at = rx[emo].indexOf(l.name); if (at > -1) rx[emo].splice(at, 1); else rx[emo].push(l.name);
    sh.getRange(i + 1, 6).setValue(JSON.stringify(rx));
    return { ok: true };
  }
  return { ok: false, error: "That post is gone." };
}

// ---------- the shared board ----------
function board() {
  var pv = sheet(PLAYERS).getDataRange().getValues(), players = [], vans = {};
  VANS.forEach(function (v) { vans[v] = { van: v, points: 0, people: 0 }; });
  for (var i = 1; i < pv.length; i++) {
    if (String(pv[i][P.STATUS]) !== "ok") continue;
    var pts = Number(pv[i][P.POINTS]) || 0, van = String(pv[i][P.VAN] || "");
    players.push({ name: String(pv[i][P.NAME]), van: van, points: pts, g: parseJson(pv[i][P.GAMES]).g || {} });
    if (vans[van]) { vans[van].points += pts; vans[van].people++; }
  }
  players.sort(function (a, b) { return b.points - a.points; });
  var fv = sheet(FEED).getDataRange().getValues(), feed = [];
  for (var j = fv.length - 1; j >= 1 && feed.length < FEED_LIMIT; j--) {
    if (String(fv[j][6]).toLowerCase() === "yes") continue;
    var rx = parseJson(fv[j][5]), counts = {};
    Object.keys(rx).forEach(function (k) { if (rx[k].length) counts[k] = rx[k]; });
    feed.push({ id: String(fv[j][0]), t: Number(fv[j][1]), name: String(fv[j][2]), van: String(fv[j][3]), text: String(fv[j][4]), rx: counts });
  }
  return { ok: true, players: players, vans: VANS.map(function (v) { return vans[v]; }), feed: feed, games: Object.keys(GAMES), now: Date.now() };
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
