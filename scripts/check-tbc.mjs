// Lists every unconfirmed placeholder still in the source, so nothing ships
// as "[TBC]" by accident. Warns only; never fails the build.
// Run with `node scripts/check-tbc.mjs`. Also runs automatically before `pnpm build`.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const patterns = [/<TbcText\b[^>]*note="([^"]+)"/g, /TODO\(client\):?\s*([^\n*]*)/g, /"\[TBC\]"/g];
const skip = new Set(["node_modules", ".next", ".git", "TbcText.tsx"]);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|mdx?)$/.test(name)) out.push(p);
  }
  return out;
}

const hits = [];
for (const file of walk(join(root, "src"))) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    for (const re of patterns) {
      re.lastIndex = 0;
      const m = re.exec(line);
      if (m) {
        hits.push(`${relative(root, file)}:${i + 1}  ${(m[1] || line).trim().replace(/^\/\/\s*/, "")}`);
        break;
      }
    }
  });
}

if (hits.length) {
  console.warn(`\n⚠  ${hits.length} client placeholder(s) still in src/ (see docs/TODO-CLIENT.md):`);
  for (const h of hits) console.warn("   " + h);
  console.warn("");
}
