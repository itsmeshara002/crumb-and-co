const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

execFileSync(process.execPath, ["scripts/check.js"], { stdio: "inherit" });
const dist = path.join(process.cwd(), "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const file of ["index.html", "style.css"]) {
  fs.copyFileSync(path.join(process.cwd(), file), path.join(dist, file));
}
console.log("Build complete: static site copied to dist/.");
