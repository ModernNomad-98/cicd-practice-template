// Build check: copies the page into dist/ and stops with an error if a needed file is missing.
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const needed = ["index.html", "src/latest.js", "src/page.js", "src/seats.js"];
const missing = needed.filter((file) => !existsSync(file));
if (missing.length > 0) {
  console.error(`Build check stopped. Missing: ${missing.join(", ")}`);
  process.exit(1);
}

const page = readFileSync("index.html", "utf8");
if (!page.includes('from "./src/latest.js"')) {
  console.error("Build check stopped. index.html does not load src/latest.js");
  process.exit(1);
}

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
cpSync("index.html", "dist/index.html");
cpSync("src", "dist/src", { recursive: true });

// The revision shown at the bottom of the page. GitHub Actions sets GITHUB_SHA.
const revision = process.env.GITHUB_SHA ?? "local";
writeFileSync("dist/revision.txt", `${revision}\n`);
console.log(`Build check finished. dist/ holds revision ${revision}`);
