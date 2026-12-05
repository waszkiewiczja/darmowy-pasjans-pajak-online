import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homeUrl = "https://darmowy-pasjans-pajak-online.pl/";
const keyword = "darmowy pasjans pająk online";
const readDist = (path, encoding) =>
  readFile(new URL(`../dist/${path}`, import.meta.url), encoding);

test("landing page jest zawarty w wygenerowanym HTML", async () => {
  const html = await readDist("index.html", "utf8");

  assert.match(html, /<div id="root"><div class="landing-page">/);
  assert.equal(html.match(/<h1\b[^>]*>/g)?.length, 1);
  assert.equal(html.match(/<h1>(.*?)<\/h1>/)?.[1].toLowerCase(), keyword);
  assert.match(html, /<h2 id="zasady">Jak grać w pasjansa pająka\?<\/h2>/);
  assert.match(html, /<h3>Ile kart ma pasjans pająk\?<\/h3>/);
  assert.match(html, /href="\/graj\/"/);
  assert.match(
    html,
    /<a href="https:\/\/darmowy-pasjans-online\.pl\/">darmowy pasjans online<\/a>/,
  );
  assert.match(html, /<script type="module"/);
  assert.match(html, /<link rel="stylesheet"/);
});

test("strona główna jest jedynym celem indeksacji dla głównej frazy", async () => {
  const [home, game, sitemap, robots] = await Promise.all([
    readDist("index.html", "utf8"),
    readDist("graj/index.html", "utf8"),
    readDist("sitemap.xml", "utf8"),
    readDist("robots.txt", "utf8"),
  ]);

  assert.ok(
    home
      .match(/<title>(.*?)<\/title>/)?.[1]
      .toLowerCase()
      .startsWith(keyword),
  );
  assert.equal(
    home.match(/<link rel="canonical" href="([^"]+)"/)?.[1],
    homeUrl,
  );
  assert.doesNotMatch(home, /<meta name="robots"[^>]*noindex/i);

  assert.match(game, /<title>/);
  assert.ok(!game.toLowerCase().includes(keyword));
  assert.match(game, /<meta name="robots" content="noindex"/);
  assert.equal(
    game.match(/<link\s+rel="canonical"\s+href="([^"]+)"/)?.[1],
    `${homeUrl}graj/`,
  );
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]),
    [homeUrl],
  );
  assert.ok(robots.split(/\r?\n/).includes(`Sitemap: ${homeUrl}sitemap.xml`));
  assert.doesNotMatch(robots, /^Disallow:\s*\S/im);
});

test("dane strukturalne i grafika udostępniania wskazują właściwe zasoby", async () => {
  const html = await readDist("index.html", "utf8");
  const jsonLd = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  )?.[1];
  assert.ok(jsonLd);
  const schema = JSON.parse(jsonLd);
  assert.equal(schema["@context"], "https://schema.org");
  const website = schema["@graph"].find((node) => node["@type"] === "WebSite");
  const game = schema["@graph"].find(
    (node) => node["@type"] === "WebApplication",
  );
  assert.equal(website.url, homeUrl);
  assert.equal(game.url, homeUrl);
  assert.equal(game.isPartOf["@id"], website["@id"]);
  assert.equal(game.isAccessibleForFree, true);
  assert.equal(game.offers.price, 0);

  assert.equal(
    html.match(/property="og:url"\s+content="([^"]+)"/)?.[1],
    homeUrl,
  );
  assert.equal(
    html.match(/property="og:image"\s+content="([^"]+)"/)?.[1],
    `${homeUrl}og-card.png`,
  );
  const png = await readDist("og-card.png");
  assert.equal(png.toString("hex", 0, 8), "89504e470d0a1a0a");
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
});

test("gra pozostaje renderowana w przeglądarce", async () => {
  const html = await readDist("graj/index.html", "utf8");

  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /<script type="module"/);
});
