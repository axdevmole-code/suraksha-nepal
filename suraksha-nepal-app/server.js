const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, "public");
const DATA_FILE = path.join(__dirname, "data.json");
const MAX_BODY = 5000;
const MAX_AGE = 24 * 60 * 60 * 1000;
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

let sessions = {};
try {
  sessions = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
} catch (error) {
  sessions = {};
}

function hasSession(code) {
  return Object.prototype.hasOwnProperty.call(sessions, code);
}

function isCode(code) {
  return typeof code === "string" && /^[A-Z]{6}$/.test(code);
}

function removeOld() {
  Object.keys(sessions).forEach(function (code) {
    const s = sessions[code];
    const updated = s && s.last ? s.last.time : 0;
    if (Date.now() - updated > MAX_AGE) delete sessions[code];
  });
}

function saveData() {
  fs.writeFile(DATA_FILE, JSON.stringify(sessions), function () {});
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(data));
}

function tooLarge(req, res) {
  res.writeHead(413, { "Content-Type": "application/json", "Connection": "close" });
  res.end(JSON.stringify({ error: "Request too large" }), function () {
    req.destroy();
  });
}

function readBody(req, res, done) {
  if (Number(req.headers["content-length"]) > MAX_BODY) {
    tooLarge(req, res);
    return;
  }
  let text = "";
  let stopped = false;
  req.on("data", function (chunk) {
    if (stopped) return;
    text += chunk;
    if (text.length > MAX_BODY) {
      stopped = true;
      tooLarge(req, res);
    }
  });
  req.on("end", function () {
    if (stopped) return;
    try {
      done(JSON.parse(text));
    } catch (error) {
      done(null);
    }
  });
}

function newCode() {
  let code = "";
  do {
    code = "";
    for (let i = 0; i < 6; i++) code += LETTERS[crypto.randomInt(LETTERS.length)];
  } while (hasSession(code));
  return code;
}

function validNumber(value, min, max) {
  return typeof value === "number" && isFinite(value) && value >= min && value <= max;
}

function saveLocation(body, res) {
  if (!body || !validNumber(body.lat, -90, 90) || !validNumber(body.lng, -180, 180)) {
    sendJson(res, 400, { error: "Location is missing or not valid" });
    return;
  }
  let code = typeof body.code === "string" ? body.code.toUpperCase() : "";
  if (!isCode(code) || !hasSession(code)) {
    removeOld();
    code = newCode();
    sessions[code] = { created: Date.now(), trail: [] };
  }
  const s = sessions[code];
  s.name = String(body.name || "Someone").slice(0, 40);
  s.message = String(body.message || "").slice(0, 120);
  const acc = validNumber(body.acc, 0, 100000) ? Math.round(body.acc) : 0;
  s.last = { lat: body.lat, lng: body.lng, acc: acc, time: Date.now() };
  s.trail.push([body.lat, body.lng]);
  if (s.trail.length > 50) s.trail.shift();
  s.active = true;
  saveData();
  sendJson(res, 200, { code: code });
}

function stopSharing(body, res) {
  const code = body && typeof body.code === "string" ? body.code.toUpperCase() : "";
  if (isCode(code) && hasSession(code)) {
    sessions[code].active = false;
    saveData();
  }
  sendJson(res, 200, { ok: true });
}

function serveFile(urlPath, res) {
  let name;
  try {
    name = decodeURIComponent(urlPath);
  } catch (error) {
    sendJson(res, 400, { error: "Bad request" });
    return;
  }
  if (name === "/") name = "/index.html";
  if (name.indexOf("\0") !== -1) {
    sendJson(res, 400, { error: "Bad request" });
    return;
  }
  const full = path.normalize(path.join(PUBLIC, name));
  if (full.indexOf(PUBLIC + path.sep) !== 0) {
    sendJson(res, 403, { error: "Not allowed" });
    return;
  }
  fs.readFile(full, function (error, data) {
    if (error) {
      sendJson(res, 404, { error: "Not found" });
      return;
    }
    res.writeHead(200, {
      "Content-Type": types[path.extname(full)] || "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(data);
  });
}

const server = http.createServer(function (req, res) {
  const url = new URL(req.url, "http://localhost");

  if (req.method === "POST" && url.pathname === "/api/location") {
    readBody(req, res, function (body) { saveLocation(body, res); });
    return;
  }

  if (req.method === "POST" && url.pathname === "/api/stop") {
    readBody(req, res, function (body) { stopSharing(body, res); });
    return;
  }

  if (req.method === "GET" && url.pathname.startsWith("/api/location/")) {
    const code = url.pathname.split("/").pop().toUpperCase();
    if (!isCode(code) || !hasSession(code)) {
      sendJson(res, 404, { error: "Code not found" });
      return;
    }
    sendJson(res, 200, sessions[code]);
    return;
  }

  if (req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  serveFile(url.pathname, res);
});

server.on("error", function (error) {
  if (error.code === "EADDRINUSE") {
    console.log("Port " + PORT + " is already in use. Close the other program or run: PORT=3001 node server.js");
  } else {
    console.log("Server error: " + error.message);
  }
  process.exit(1);
});

removeOld();

server.listen(PORT, "0.0.0.0", function () {
  console.log("Suraksha Nepal is running");
  console.log("On this computer: http://localhost:" + PORT);
  const nets = os.networkInterfaces();
  Object.keys(nets).forEach(function (name) {
    nets[name].forEach(function (n) {
      if (n.family === "IPv4" && !n.internal) console.log("On your Wi-Fi: http://" + n.address + ":" + PORT);
    });
  });
});
