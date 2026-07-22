const fs = require("node:fs");
const path = require("node:path");

const files = ["index.html", "styles.css", "script.js", "README.md", "DESIGN.md"];
const root = __dirname;
const dist = path.join(root, "dist");
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml"
};

function walkFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walkFiles(fullPath) : [fullPath];
  });
}

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, ".openai"), { recursive: true });
fs.mkdirSync(path.join(dist, "server"), { recursive: true });

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

fs.cpSync(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true });
fs.copyFileSync(path.join(root, ".openai", "hosting.json"), path.join(dist, ".openai", "hosting.json"));

const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");
const stylesCss = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const scriptJs = fs.readFileSync(path.join(root, "script.js"), "utf8");
const assetMap = Object.fromEntries(
  walkFiles(path.join(root, "assets")).map((filePath) => {
    const relativePath = `/${path.relative(root, filePath).replaceAll(path.sep, "/")}`;
    const mime = mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    return [relativePath, { mime, body: fs.readFileSync(filePath).toString("base64") }];
  })
);

fs.writeFileSync(
  path.join(dist, "server", "index.js"),
  `const INDEX_HTML = ${JSON.stringify(indexHtml)};
const STYLES_CSS = ${JSON.stringify(stylesCss)};
const SCRIPT_JS = ${JSON.stringify(scriptJs)};
const ASSET_MAP = ${JSON.stringify(assetMap)};

function base64ToBytes(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/status") {
      return Response.json({ hasRiotApiKey: false });
    }
    if (url.pathname === "/api/summoner") {
      return Response.json({ error: "RIOT_API_KEY is not set", code: "NO_RIOT_KEY" }, { status: 503 });
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(INDEX_HTML, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-cache"
        }
      });
    }
    if (url.pathname === "/styles.css") {
      return new Response(STYLES_CSS, {
        headers: {
          "content-type": "text/css; charset=utf-8",
          "cache-control": "no-cache"
        }
      });
    }
    if (url.pathname === "/script.js") {
      return new Response(SCRIPT_JS, {
        headers: {
          "content-type": "text/javascript; charset=utf-8",
          "cache-control": "no-cache"
        }
      });
    }
    if (url.pathname === "/favicon.ico") {
      return new Response(null, { status: 204 });
    }
    const asset = ASSET_MAP[decodeURIComponent(url.pathname)];
    if (asset) {
      return new Response(base64ToBytes(asset.body), {
        headers: {
          "content-type": asset.mime,
          "cache-control": "public, max-age=31536000, immutable"
        }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
`,
  "utf8"
);
