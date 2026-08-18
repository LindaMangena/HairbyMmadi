const fs = require("fs");
const path = require("path");

const target = path.join(__dirname, "dist");
const assetsSource = path.join(__dirname, "assets");
const assetsTarget = path.join(target, "assets");

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });
fs.copyFileSync(path.join(__dirname, "index.html"), path.join(target, "index.html"));
fs.copyFileSync(path.join(__dirname, "styles.css"), path.join(target, "styles.css"));
fs.copyFileSync(path.join(__dirname, "script.js"), path.join(target, "script.js"));
fs.cpSync(assetsSource, assetsTarget, { recursive: true });
