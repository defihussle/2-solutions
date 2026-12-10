/* Local preview server for the 2 Solutions site.
 *
 * This is a DEVELOPMENT CONVENIENCE ONLY. It does not build, compile or
 * generate anything - the .html, .css and .js files in this folder are already
 * the finished files. All this does is serve them over http:// and reload the
 * browser tab when you save. Nothing here is ever deployed with the site.
 *
 * No dependencies. Node's standard library only, so `npm run dev` works
 * without `npm install` and without an internet connection.
 */

"use strict";

var http = require("http");
var fs = require("fs");
var path = require("path");
var childProcess = require("child_process");

var ROOT = path.resolve(__dirname, "..");
var START_PORT = 3000;
var RELOAD_PATH = "/__dev/reload";
var OPEN_BROWSER = process.argv.indexOf("--no-open") === -1;

var TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8"
};

/* ---------- the snippet that reloads your tab on save ---------- */
/* It is injected into HTML as it is served. Your files on disk stay clean. */

var RELOAD_SNIPPET =
  '\n<script>\n' +
  '(function () {\n' +
  '  if (!window.EventSource) return;\n' +
  '  var src = new EventSource("' + RELOAD_PATH + '");\n' +
  '  src.onmessage = function () { window.location.reload(); };\n' +
  '})();\n' +
  '</script>\n';

var clients = [];

function injectReload(html) {
  var i = html.lastIndexOf("</body>");
  if (i === -1) return html + RELOAD_SNIPPET;
  return html.slice(0, i) + RELOAD_SNIPPET + html.slice(i);
}

function send(res, code, type, body) {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}

var server = http.createServer(function (req, res) {
  // WHATWG URL rather than the deprecated url.parse(). The base is only there
  // to satisfy the parser - req.url is always a path on this server.
  var pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);

  // The reload channel: held open, one message per file change.
  if (pathname === RELOAD_PATH) {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    });
    res.write("retry: 500\n\n");
    clients.push(res);
    req.on("close", function () {
      var i = clients.indexOf(res);
      if (i !== -1) clients.splice(i, 1);
    });
    return;
  }

  if (pathname === "/") pathname = "/index.html";

  var file = path.join(ROOT, pathname);

  // Never serve anything outside this project folder.
  if (file !== ROOT && file.indexOf(ROOT + path.sep) !== 0) {
    return send(res, 403, "text/plain; charset=utf-8", "Forbidden");
  }

  // Directory URLs such as /work/project-01 serve that folder's index.html,
  // the same way Cloudflare Pages does.
  if (!path.extname(file)) {
    var candidates = [path.join(file, "index.html"), file + ".html"];
    for (var c = 0; c < candidates.length; c++) {
      try {
        if (fs.statSync(candidates[c]).isFile()) {
          file = candidates[c];
          break;
        }
      } catch (ignore) {}
    }
  }

  fs.stat(file, function (err, stat) {
    if (err || !stat.isFile()) {
      return send(
        res,
        404,
        "text/html; charset=utf-8",
        injectReload(
          "<!doctype html><meta charset=utf-8>" +
            "<title>Not found</title>" +
            '<body style="font:16px system-ui;padding:40px;color:#14140f">' +
            "<h1>404 - not found</h1><p><code>" +
            pathname +
            "</code> is not a file in this folder.</p>" +
            '<p><a href="/">Back to the home page</a></p></body>'
        )
      );
    }

    var ext = path.extname(file).toLowerCase();
    var type = TYPES[ext] || "application/octet-stream";

    fs.readFile(file, function (readErr, buf) {
      if (readErr) return send(res, 500, "text/plain; charset=utf-8", "Read error");
      if (ext === ".html") return send(res, 200, type, injectReload(buf.toString("utf8")));
      send(res, 200, type, buf);
    });
  });
});

/* ---------- watch for saves ---------- */

var reloadTimer = null;

function notifyClients(filename) {
  if (reloadTimer) clearTimeout(reloadTimer);
  // Editors often fire several events for one save; wait for them to settle.
  reloadTimer = setTimeout(function () {
    if (filename) console.log("  changed: " + filename + " - reloading");
    for (var i = 0; i < clients.length; i++) clients[i].write("data: reload\n\n");
  }, 60);
}

function watch() {
  try {
    fs.watch(ROOT, { recursive: true }, function (evt, filename) {
      if (!filename) return notifyClients(null);
      var name = filename.toString().split(path.sep).join("/");
      if (name.indexOf("node_modules/") === 0 || name.indexOf(".git/") === 0) return;
      if (/(^|\/)\.|~$|\.swp$/.test(name)) return;   // editor temp files
      notifyClients(name);
    });
  } catch (e) {
    console.log("  (could not watch files - auto-reload is off, refresh manually)");
  }
}

/* ---------- start, stepping past a busy port ---------- */

function openBrowser(target) {
  try {
    if (process.platform === "win32") {
      childProcess.spawn("cmd", ["/c", "start", "", target], { detached: true, stdio: "ignore" }).unref();
    } else if (process.platform === "darwin") {
      childProcess.spawn("open", [target], { detached: true, stdio: "ignore" }).unref();
    } else {
      childProcess.spawn("xdg-open", [target], { detached: true, stdio: "ignore" }).unref();
    }
  } catch (e) {
    /* not important - the URL is printed below anyway */
  }
}

function listen(port, attemptsLeft) {
  // Clear the handlers from any previous attempt first. server.listen(port, cb)
  // registers cb as a one-shot "listening" listener, and a failed attempt never
  // fires it - so without this the stale callback survives and the banner gets
  // printed once per attempt, naming a port we are not actually on.
  server.removeAllListeners("error");
  server.removeAllListeners("listening");

  server.once("error", function (err) {
    if (err.code === "EADDRINUSE" && attemptsLeft > 0) {
      console.log("  port " + port + " is in use, trying " + (port + 1));
      return listen(port + 1, attemptsLeft - 1);
    }
    console.error("Could not start the preview server: " + err.message);
    process.exit(1);
  });

  server.once("listening", function () {
    var target = "http://127.0.0.1:" + port + "/";
    console.log("");
    console.log("  2 Solutions - local preview");
    console.log("  " + target);
    console.log("");
    console.log("  Saving a file reloads the browser.");
    console.log("  Press Ctrl+C to stop.");
    console.log("");
    watch();
    if (OPEN_BROWSER) openBrowser(target);
  });

  server.listen(port, "127.0.0.1");
}

listen(START_PORT, 10);
