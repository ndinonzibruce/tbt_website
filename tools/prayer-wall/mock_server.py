#!/usr/bin/env python3
"""Local stand-in for the Google Apps Script, so the prayer pages can be tested without Google.
   python3 tools/prayer-wall/mock_server.py [port]   then open /prayer?endpoint=http://localhost:8787/"""
import os, hashlib, json, re, secrets, sys, time, uuid
from http.server import BaseHTTPRequestHandler, HTTPServer

DB = []
TOPICS = ["Health", "Family", "School", "Faith"]
LOOKS = ["cream", "night", "ocean", "gold", "wine", "sage", "peach", "ink"]
def now(): return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
def h(t): return hashlib.sha256(t.encode()).hexdigest()
def cors(x):
    x.send_header("Access-Control-Allow-Origin", "*"); x.send_header("Access-Control-Allow-Headers", "*")
def shape(r): return {k: r[k] for k in ("id", "name", "text", "ts", "prayed", "topic", "look", "answered", "update")} | {"prayedBy": r.get("prayedBy", [])}

class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _json(self, o, code=200):
        b = json.dumps(o).encode()
        self.send_response(code); cors(self); self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_OPTIONS(self): self.send_response(204); cors(self); self.end_headers()
    def do_GET(self):
        w = [r for r in reversed(DB) if r["visibility"] == "public" and r["status"] == "live"]
        self._json({"ok": True, "requests": [shape(r) for r in w if not r["answered"]], "answered": [shape(r) for r in w if r["answered"]], "prayers": sum(r["prayed"] for r in w)})
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        a = body.get("action")
        if a == "submit":
            t = " ".join(str(body.get("text", "")).split())
            if body.get("website") or body.get("elapsed", 0) < 3000: return self._json({"ok": False, "error": "spam"})
            need = os.environ.get("POST_WORD", "")
            if need and re.sub(r"\s+", "", str(body.get("word", "")).lower()) != re.sub(r"\s+", "", need.lower()): return self._json({"ok": False, "error": "That group word isn't right. Ask a TBT leader for it, or text us at (234) 297-7413."})
            if len(t) < 5: return self._json({"ok": False, "error": "Please write a little more."})
            if re.search(r"https?:|@|\d{10}", t): return self._json({"ok": False, "error": "Please take out links, email addresses and phone numbers."})
            f2 = re.sub(r"[^A-Za-z' \-]", "", (str(body.get("name", "")).split() or [""])[0])[:20]
            l2 = re.sub(r"[^A-Za-z' \-]", "", str(body.get("last", ""))).strip()[:30]
            if not f2 or not l2: return self._json({"ok": False, "error": "Please enter your first and last name."})
            name = f2 + " " + l2
            tok = secrets.token_hex(16)
            r = dict(id="r" + uuid.uuid4().hex[:8], name=name, text=t, ts=now(), visibility="team" if body.get("visibility") == "team" else "public", status="live", prayed=0, reports=0,
                     topic=body.get("topic") if body.get("topic") in TOPICS else "", look=body.get("look") if body.get("look") in LOOKS else "", answered=False, update="", token=h(tok))
            r["email"] = str(body.get("email", "")).strip().lower() if body.get("notify") and r["visibility"] == "public" else ""
            DB.append(r); return self._json({"ok": True, "token": tok, **shape(r), "visibility": r["visibility"], "notify": bool(r["email"])})
        for r in DB:
            if r["id"] != body.get("id"): continue
            if a == "stop":
                if body.get("token") != "abc123": return self._json({"ok": False, "error": "That stop link doesn't match."})
                r["email"] = ""; return self._json({"ok": True})
            if a in ("answer", "remove"):
                if h(str(body.get("token", ""))) != r["token"]: return self._json({"ok": False, "error": "That link doesn't match this request."})
                if a == "remove": r["status"] = "removed"; return self._json({"ok": True})
                if body.get("undo"): r["answered"] = False; r["update"] = ""; return self._json({"ok": True, "answered": False, "update": ""})
                u = " ".join(str(body.get("update", "")).split())
                if len(u) > 200: return self._json({"ok": False, "error": "Please keep the update under 200 characters."})
                r["answered"] = True; r["update"] = u; return self._json({"ok": True, "answered": True, "update": u})
            if r["visibility"] != "public": break
            def add_name():
                f = re.sub(r"[^A-Za-z'\-]", "", (str(body.get("name", "")).split() or [""])[0])[:20]
                l = re.sub(r"[^A-Za-z]", "", str(body.get("last", "")))[:1].upper()
                n = f + (" " + l + "." if l else "") if f else ""
                names = r.setdefault("prayedBy", [])
                if n and n.lower() not in [x.lower() for x in names]: names.append(n)
                return names
            if a == "pray":
                r["prayed"] += 1
                res = {"ok": True, "count": r["prayed"]}
                if body.get("name"): res["names"] = add_name()
                return self._json(res)
            if a == "prayname": return self._json({"ok": True, "names": add_name()})
            if a == "report":
                r["reports"] += 1
                if r["reports"] >= 3: r["status"] = "hidden"
                return self._json({"ok": True, "count": r["reports"]})
        self._json({"ok": False, "error": "not found"})

port = int(sys.argv[1]) if len(sys.argv) > 1 else 8787
HTTPServer(("127.0.0.1", port), H).serve_forever()
