// Builds index.html (the hub) from hub.src.html + specs.json. Run: node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const specs = JSON.stringify(JSON.parse(readFileSync(new URL("specs.json", import.meta.url), "utf8")));
const src = readFileSync(new URL("hub.src.html", import.meta.url), "utf8");
writeFileSync(new URL("index.html", import.meta.url), src.replace("__SPECS__", specs.replace(/</g, "\u003c")));
console.log("index.html written");
