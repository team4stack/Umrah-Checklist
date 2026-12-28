import { createHash } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter(
    (f) =>
      f.isFile() &&
      /\.(js|css|html|png|webp|svg|woff2|webmanifest)$/.test(f.name) &&
      f.name !== "sw.js",
  )
  .map((f) =>
    (f.parentPath + "/" + f.name).replaceAll("\\", "/").replace(/^dist\//, ""),
  )
  .sort();
const source = readFileSync("scripts/service-worker.js", "utf8");
const hash = createHash("sha256").update(source);
for (const file of files)
  hash.update(file).update(readFileSync("dist/" + file));
writeFileSync(
  "dist/sw.js",
  "const version=" +
    JSON.stringify(hash.digest("hex").slice(0, 20)) +
    ", files=" +
    JSON.stringify(files) +
    ";\n" +
    source,
);
writeFileSync("dist/.nojekyll", "");
