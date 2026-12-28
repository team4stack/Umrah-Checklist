import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
const file = (path) => readFileSync("dist/" + path.replace(/^\.\//, ""));
const inline = (path, type) =>
  "data:" + type + ";base64," + file(path).toString("base64");
let page = file("index.html")
  .toString()
  .replace(/<link rel="(?:manifest|apple-touch-icon)"[^>]+>/g, "")
  .replace(
    /<script [^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, path) =>
      '<script type="module">' +
      file(path).toString().replaceAll("</script", "<\\/script") +
      "</script>",
  )
  .replace(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
    (_, path) =>
      "<style>" +
      file(path)
        .toString()
        .replace(
          /url\(["']?([^"')]+\.woff2)["']?\)/g,
          (_, font) =>
            "url(" + inline("assets/" + basename(font), "font/woff2") + ")",
        ) +
      "</style>",
  );
for (const svg of ["mark.svg"])
  page = page.replaceAll("./" + svg, inline(svg, "image/svg+xml"));
page = page.replaceAll("./makkah.webp", inline("makkah.webp", "image/webp"));
writeFileSync("Umrah-Ki-Tayyari.html", page);
