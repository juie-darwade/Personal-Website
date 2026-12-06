import { existsSync, readFileSync, writeFileSync } from "node:fs";

// GitHub Pages serves 404.html for unknown URLs. Keep that one document static:
// hydrating HTML generated for /404 against an unknown router URL still mismatches.
// Its normal anchors and stylesheet work without JavaScript.
const output = new URL("../dist/client/", import.meta.url);
const notFoundPage = new URL("404/index.html", output);
if (!existsSync(notFoundPage)) {
  throw new Error("Static build did not produce dist/client/404/index.html");
}
const html = readFileSync(notFoundPage, "utf8")
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "");
writeFileSync(new URL("404.html", output), html);
console.log("Created dist/client/404.html for GitHub Pages.");
