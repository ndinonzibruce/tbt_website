#!/usr/bin/env node
// CrossCon27 trip guide: lock and unlock the guide content.
//
// The page at /crosscon/guide/ is a public static page. The guide text itself (room
// list, schedule, everything) lives in crosscon/guide/guide.enc.json, encrypted with a
// key made from the login. Nobody can read it without the username and password, even
// by reading this repository.
//
//   GUIDE_USER=... GUIDE_PASS=... node tools/crosscon_guide.js encrypt content.html
//   GUIDE_USER=... GUIDE_PASS=... node tools/crosscon_guide.js decrypt  > content.html
//
// Keep the plain content.html OUT of this repository. To change the guide: decrypt,
// edit, encrypt again, then bump GUIDE_VERSION in crosscon/guide/sw.js and the
// ?v= numbers in crosscon/guide/index.html.
//
// If you change the password, delete guide.enc.json first so a new salt is made.
//
// Crypto (the same calls the browser makes in guide.js): PBKDF2-SHA256, 600,000
// rounds, a random 16-byte salt, then AES-256-GCM with a random 12-byte IV.

const fs = require("fs");
const path = require("path");
const { webcrypto } = require("crypto");
const subtle = webcrypto.subtle;

const OUT = path.join(__dirname, "..", "crosscon", "guide", "guide.enc.json");
const ITER = 600000;
const b64 = (buf) => Buffer.from(buf).toString("base64");
const unb64 = (s) => new Uint8Array(Buffer.from(s, "base64"));

function secret() {
  const user = (process.env.GUIDE_USER || "").trim().toLowerCase();
  const pass = (process.env.GUIDE_PASS || "").trim();
  if (!user || !pass) {
    console.error("Set GUIDE_USER and GUIDE_PASS in the environment.");
    process.exit(1);
  }
  return user + "\n" + pass; // same recipe as guide.js
}

async function deriveKey(salt, iter) {
  const base = await subtle.importKey("raw", new TextEncoder().encode(secret()), "PBKDF2", false, ["deriveKey"]);
  return subtle.deriveKey({ name: "PBKDF2", salt, iterations: iter, hash: "SHA-256" }, base,
    { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}

async function encrypt(file) {
  const plain = fs.readFileSync(file);
  // Reuse the existing salt (and rounds) when re-encrypting with the same login, so phones that
  // chose "keep me signed in" stay signed in after an update. Every encryption gets a fresh IV.
  let salt = webcrypto.getRandomValues(new Uint8Array(16)), iter = ITER;
  try { const old = JSON.parse(fs.readFileSync(OUT, "utf8")); salt = unb64(old.salt); iter = old.iter; } catch (e) {}
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(salt, iter);
  const ct = await subtle.encrypt({ name: "AES-GCM", iv }, key, plain);
  const json = { v: 1, kdf: "PBKDF2-SHA256", iter: iter, salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) };
  fs.writeFileSync(OUT, JSON.stringify(json));
  console.error("Wrote " + path.relative(process.cwd(), OUT) + " (" + Math.round(fs.statSync(OUT).size / 1024) + " KB)");
}

async function decrypt(file) {
  const j = JSON.parse(fs.readFileSync(file || OUT, "utf8"));
  const key = await deriveKey(unb64(j.salt), j.iter);
  try {
    const plain = await subtle.decrypt({ name: "AES-GCM", iv: unb64(j.iv) }, key, unb64(j.ct));
    process.stdout.write(Buffer.from(plain));
  } catch (e) {
    console.error("Wrong username or password.");
    process.exit(2);
  }
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === "encrypt" && arg) encrypt(arg);
else if (cmd === "decrypt") decrypt(arg);
else console.error("Usage: node tools/crosscon_guide.js encrypt <content.html> | decrypt [guide.enc.json]");
