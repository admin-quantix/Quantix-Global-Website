// Post-build step for the static export (next.config.ts: output "export").
//
// `next build` writes per-segment prefetch data in nested folders, e.g.
//   out/about/__next.about/__PAGE__.txt
// but the client router requests the flat name, e.g.
//   out/about/__next.about.__PAGE__.txt
// On a static host the flat request 404s, so every link prefetch misses and navigation falls back to
// slower full fetches. This copies each nested file to its flat name (the nested copy is kept).
import { copyFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
let copied = 0;

/** Walk `dir`; inside a `__next.*` folder, join the path below the page folder with dots. */
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.startsWith("__next.")) flatten(dir, path);
      else walk(path);
    }
  }
}

function flatten(pageDir, dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      flatten(pageDir, path);
    } else if (entry.isFile()) {
      const flat = relative(pageDir, path).split(sep).join(".");
      copyFileSync(path, join(pageDir, flat));
      copied++;
    }
  }
}

walk(OUT);
console.log(`flatten-prefetch: ${copied} prefetch files copied to their flat names`);
