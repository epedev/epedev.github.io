import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { paths, render } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const site = (process.env.SITE_URL ?? "").replace(/\/$/, ""); // e.g. https://user.github.io/repo
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// style-src-attr is needed for the bar widths. frame-ancestors is ignored in <meta>, so it is omitted.
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; base-uri 'none'; form-action 'none'";

for (const path of [...paths, "404"]) {
  const { title, description, html } = render(path);
  const head = [
    `<meta http-equiv="Content-Security-Policy" content="${csp}">`,
    `<meta name="referrer" content="strict-origin-when-cross-origin">`,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    site && path !== "404" ? `<link rel="canonical" href="${site}/${path ? path + "/" : ""}">` : "",
  ].join("\n    ");
  const file = join("dist", path === "404" ? "404.html" : join(path, "index.html"));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, template.replace("<!--head-->", () => head).replace("<!--app-->", () => html));
}
rmSync("dist-ssr", { recursive: true });
