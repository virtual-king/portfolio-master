// Run after npm run build and npm run start -- -H 127.0.0.1 -p 3191
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const origin = "http://127.0.0.1:3191";
const canonical = "https://www.dipendrabhatta.com";
const get = (path) => fetch(origin + path, { redirect: "manual" });
const sitemap = await (await get("/sitemap.xml")).text();
const pages = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]),
);
assert.equal(pages.length, 17);
assert(
  (await (await get("/robots.txt")).text()).includes(
    canonical + "/sitemap.xml",
  ),
);
const titles = new Set(),
  descriptions = new Set(),
  targets = new Set(),
  anchors = new Set();
for (const { origin: site, pathname: path } of pages) {
  assert.equal(site, canonical);
  const res = await get(path);
  assert.equal(res.status, 200, path);
  const html = await res.text();
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const desc = html.match(/name="description" content="(.*?)"/)?.[1];
  assert(title && desc && !titles.has(title) && !descriptions.has(desc), path);
  titles.add(title);
  descriptions.add(desc);
  assert(
    html.includes(
      'rel="canonical" href="' + canonical + (path === "/" ? "" : path) + '"',
    ),
    path,
  );
  assert(!html.includes("noindex"), path);
  const graphs = [
    ...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs),
  ].flatMap((m) => JSON.parse(m[1])["@graph"]);
  assert(
    graphs.some(
      (n) => n["@type"] === "Person" && n["@id"] === canonical + "/#person",
    ),
    path,
  );
  if (path.startsWith("/projects/"))
    assert(
      graphs.some((n) => n["@type"] === "BreadcrumbList"),
      path,
    );
  for (const [, id] of html.matchAll(/\sid="([^"]+)"/g))
    anchors.add(path + "#" + id);
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const url = new URL(href, origin + path);
    if (url.origin === origin) targets.add(url.pathname + url.hash);
  }
}
for (const target of targets) {
  if (target.includes("#")) assert(anchors.has(target), target);
  else if (!pages.some((p) => p.pathname === target))
    assert.equal((await get(target)).status, 200, target);
}
const redirect = await get("/blog");
assert.equal(redirect.status, 308);
assert.equal(redirect.headers.get("location"), "/insights");
assert.equal((await get("/projects/invalid")).status, 404);
const pdf = "/Dipendra_Bhatta_Data_Driven_Digital_Marketing_Resume.pdf";
assert(targets.has(pdf));
assert.deepEqual(
  Buffer.from(await (await get(pdf)).arrayBuffer()),
  await readFile("public" + pdf),
);
console.log(
  pages.length,
  "pages and",
  targets.size,
  "unique internal targets passed",
);
