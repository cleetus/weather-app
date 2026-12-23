// Copies only the public site files into dist/ (never publish the repo root).
const fs = require("fs"), path = require("path"), root = path.join(__dirname, ".."), out = path.join(root, "dist");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of ["index.html", "favicon.svg", "og.png", "ga.js"]) fs.copyFileSync(path.join(root, f), path.join(out, f));
console.log("dist: " + fs.readdirSync(out).join(", "));
