import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const redirects = ["karta-haqida", "afzalliklar", "savollar", "buyurtma"];
for (const page of redirects) {
  const output = join(process.cwd(), "out");
  await mkdir(output, { recursive: true });
  const destination = `/khorezm-card/${page}/`;
  await writeFile(
    join(output, `${page}.html`),
    `<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${destination}"><link rel="canonical" href="${destination}"><title>Khorezm Card</title><script>location.replace("${destination}"+location.search+location.hash)</script></head><body><a href="${destination}">Khorezm Card sahifasiga o‘tish</a></body></html>`,
  );
}
