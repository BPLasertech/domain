// Serves the exported site the way nginx does, so run `npm run build` first.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { after, before, test } from "node:test";
import { runInNewContext } from "node:vm";

const OUT = join(import.meta.dirname, "..", "out");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };

const server = createServer(async (req, res) => {
  let file = join(OUT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (req.url.split("?")[0].endsWith("/")) file = join(file, "index.html");
  let status = 200;
  const body = await readFile(file).catch(() => {
    status = 404;
    file = join(OUT, "404.html");
    return readFile(file).catch(() => "");
  });
  res.writeHead(status, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
});
let base;

before(async () => {
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const LANGS = ["de", "en"];
const PAGES = LANGS.flatMap((l) => [`/${l}/`, `/${l}/impressum/`, `/${l}/datenschutz/`]);

const cache = new Map();
function read(path) {
  if (!cache.has(path)) {
    cache.set(path, fetch(base + path).then((res) => {
      assert.equal(res.status, 200, `${path} answered ${res.status}`);
      return res.text();
    }));
  }
  return cache.get(path);
}
const attrs = (html, name) => [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, "g"))].map((m) => m[1]);

for (const page of PAGES) {
  test(`${page} has the right language, one h1 and both legal links`, async () => {
    const html = await read(page);
    const lang = page.split("/")[1];
    assert.match(html, new RegExp(`<html[^>]* lang="${lang}"`));
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    const links = attrs(html, "href");
    assert.ok(links.includes(`/${lang}/impressum/`), "imprint link");
    assert.ok(links.includes(`/${lang}/datenschutz/`), "privacy link");
  });

  test(`${page} links to the same page in the other language`, async () => {
    const other = page.startsWith("/de/") ? page.replace("/de/", "/en/") : page.replace("/en/", "/de/");
    assert.match(await read(page), new RegExp(`<a[^>]* href="${other}"`));
  });

  test(`${page} has no broken internal links or anchors`, async () => {
    const own = await read(page);
    for (const url of [...attrs(own, "href"), ...attrs(own, "src")]) {
      if (!url.startsWith("/") && !url.startsWith("#")) continue;
      const [path, hash] = url.split("#");
      const target = path.split("?")[0] || page;
      const html = await read(target);
      if (hash) assert.ok(attrs(html, "id").includes(hash), `${url} has no target`);
    }
  });

  test(`${page} loads nothing from third parties`, async () => {
    const html = await read(page);
    const loaded = [
      ...attrs(html, "src"),
      ...[...html.matchAll(/<link[^>]*rel="(?:stylesheet|preload|preconnect|icon)"[^>]*>/g)].flatMap((m) => attrs(m[0], "href")),
    ];
    assert.ok(loaded.length > 0);
    for (const url of loaded) assert.match(url, /^\/(?!\/)/);
    for (const css of loaded.filter((u) => u.split("?")[0].endsWith(".css"))) {
      assert.doesNotMatch(await read(css.split("?")[0]), /url\(["']?(?:https?:)?\/\//);
    }
  });

  test(`${page} contains no sample data`, async () => {
    assert.doesNotMatch(await read(page), /mustermann|123 456|lorem ipsum|TODO|TBD|bp-lasertech\.de/i);
  });
}

for (const page of PAGES) {
  test(`${page} tells Next.js that scrolling is smooth`, async () => {
    assert.match(await read(page), /<html[^>]* data-scroll-behavior="smooth"/);
  });

  test(`${page} has no endless animation`, async () => {
    const sheets = attrs(await read(page), "href").map((u) => u.split("?")[0]).filter((u) => u.endsWith(".css"));
    assert.ok(sheets.length > 0);
    for (const css of sheets) assert.doesNotMatch(await read(css), /\binfinite\b/);
  });
}

for (const lang of LANGS) {
  test(`/${lang}/ shows working contact links`, async () => {
    const links = attrs(await read(`/${lang}/`), "href");
    assert.ok(links.includes("tel:+491798290076"));
    assert.ok(links.includes("mailto:info@bplasertech.com"));
  });

  test(`/${lang}/impressum/ carries the company details`, async () => {
    const html = await read(`/${lang}/impressum/`);
    for (const fact of ["Bessy Papagiannopoulou", "Brunhamstraße 21", "81249 München", "+49 179 8290076", "info@bplasertech.com", "DE330208796"]) {
      assert.ok(html.includes(fact), `missing ${fact}`);
    }
  });
}

test("/ sends visitors to their browser language", async () => {
  const scripts = [...(await read("/")).matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  const visit = (languages, hash = "") => {
    let target;
    runInNewContext(scripts[0][1], { navigator: { languages }, location: { hash, replace: (url) => { target = url; } } });
    return target;
  };
  assert.equal(visit(["de-DE", "en"]), "/de/");
  assert.equal(visit(["de-AT"]), "/de/");
  assert.equal(visit(["en-GB", "de"]), "/en/");
  assert.equal(visit(["EN-us"]), "/en/");
  assert.equal(visit(["fr-FR", "de"]), "/de/", "first supported language wins");
  assert.equal(visit(["fr-FR"]), "/en/", "unsupported languages get English");
  assert.equal(visit(["den"]), "/en/", "prefix must be the whole language code");
  assert.equal(visit([]), "/en/");
  assert.equal(visit(undefined), "/en/");
  assert.equal(visit(["de"], "#kontakt"), "/de/#kontakt");
});

test("/ links to both languages without JavaScript", async () => {
  const html = await read("/");
  assert.match(html, /<a[^>]* href="\/de\/"/);
  assert.match(html, /<a[^>]* href="\/en\/"/);
});

for (const path of ["/missing/", "/fr/", "/de/missing/"]) {
  test(`${path} answers 404 in both languages with links back`, async () => {
    const res = await fetch(base + path);
    const html = await res.text();
    assert.equal(res.status, 404);
    assert.match(html, /<html[^>]* lang="de"/);
    assert.match(html, /Seite nicht gefunden/);
    assert.match(html, /<a[^>]*href="\/de\/"/);
    assert.match(html, /<section[^>]* lang="en"/);
    assert.match(html, /<a[^>]*href="\/en\/"/);
  });
}
