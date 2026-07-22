const fs = require("node:fs");
const path = require("node:path");

const files = ["index.html", "styles.css", "script.js", "README.md", "DESIGN.md"];
const root = __dirname;
const dist = path.join(root, "dist");

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, ".openai"), { recursive: true });
fs.mkdirSync(path.join(dist, "server"), { recursive: true });

for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

fs.cpSync(path.join(root, "assets"), path.join(dist, "assets"), { recursive: true });
fs.copyFileSync(path.join(root, ".openai", "hosting.json"), path.join(dist, ".openai", "hosting.json"));

const indexHtml = fs.readFileSync(path.join(root, "index.html"), "utf8");

fs.writeFileSync(
  path.join(dist, "server", "index.js"),
  `const INDEX_HTML = ${JSON.stringify(indexHtml)};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(INDEX_HTML, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-cache"
        }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
`,
  "utf8"
);
