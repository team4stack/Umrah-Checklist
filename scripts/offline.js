import { readFileSync, writeFileSync } from "node:fs";
const file = (path) => readFileSync("personal" + path);
const inline = (path, type) =>
  "data:" + type + ";base64," + file(path).toString("base64");
let page = file("/index.html").toString();
page = page.replace(
  /<script [^>]*src="([^"]+)"[^>]*><\/script>/,
  (_, path) =>
    '<script type="module">' +
    file(path).toString().replaceAll("</script", "<\\/script") +
    "</script>",
);
page = page.replace(
  /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
  (_, path) =>
    "<style>" +
    file(path)
      .toString()
      .replace(/\/assets\/[\w-]+\.woff2/g, (f) => inline(f, "font/woff2")) +
    "</style>",
);
for (const svg of ["/mark.svg", "/haram.svg"])
  page = page.replaceAll(svg, inline(svg, "image/svg+xml"));
writeFileSync("Umrah-Ki-Tayyari.html", page);
