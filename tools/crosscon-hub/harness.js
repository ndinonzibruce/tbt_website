// Runs the real Code.gs in Node with in-memory stand-ins for Google's services, so the
// backend can be tested without deploying. Usage: node harness.js [port]
const vm = require("vm"), fs = require("fs"), http = require("http"), crypto = require("crypto");
function makeEnv(tripCode) {
  const sheets = {}, props = { TRIP_CODE: tripCode };
  const mkSheet = (name) => { const rows = []; return { name, rows,
    getDataRange: () => ({ getValues: () => rows.map(r => r.slice()) }),
    getRange: (r, c, nr, nc) => ({
      setValues: (v) => { v.forEach((row, i) => { rows[r - 1 + i] = rows[r - 1 + i] || []; row.forEach((x, j) => { rows[r - 1 + i][c - 1 + j] = x; }); }); },
      setValue: (x) => { rows[r - 1] = rows[r - 1] || []; rows[r - 1][c - 1] = x; } }),
    appendRow: (row) => { rows.push(row.slice()); }, setFrozenRows() {}, getMaxColumns: () => 30 }; };
  const ss = { getSheetByName: (n) => sheets[n] || null, insertSheet: (n) => (sheets[n] = mkSheet(n)) };
  const ctx = { console, Date, Math, JSON, Object, Array, String, Number, parseInt, parseFloat,
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] || null, setProperty: (k, v) => { props[k] = v; } }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    Utilities: { getUuid: () => crypto.randomUUID(), DigestAlgorithm: { SHA_256: "sha256" },
      computeDigest: (a, s) => Array.from(crypto.createHash("sha256").update(s).digest()).map(x => (x > 127 ? x - 256 : x)) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (t) => ({ t, setMimeType() { return this; }, getContent() { return t; } }) } };
  vm.createContext(ctx); vm.runInContext(fs.readFileSync(__dirname + "/Code.gs", "utf8"), ctx); ctx.setup();
  return { ctx, sheets, props };
}
module.exports = { makeEnv };
if (require.main === module) {
  const code = process.env.TRIP_CODE || "test-code", env = makeEnv(code), port = +process.argv[2] || 8790;
  http.createServer((req, res) => {
    const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*", "Content-Type": "application/json" };
    if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }
    let body = ""; req.on("data", d => (body += d)); req.on("end", () => {
      const u = new URL(req.url, "http://x"); let out;
      if (req.method === "POST") out = env.ctx.doPost({ postData: { contents: body } });
      else out = env.ctx.doGet({ parameter: Object.fromEntries(u.searchParams) });
      res.writeHead(200, cors); res.end(out.getContent());
    });
  }).listen(port, () => console.log("hub harness on " + port));
}
