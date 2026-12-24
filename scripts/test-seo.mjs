import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const origin = "https://webmailagent.com";
const read = (file) => readFileSync(new URL("../public/" + file, import.meta.url), "utf8");
const sitemap = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const robots = read("robots.txt");
assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
const blocked = [...robots.matchAll(/^Disallow:[ \t]*(\/\S*)/gmi)].map((m) => m[1]);

for (const file of readdirSync(new URL("../public/", import.meta.url), { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const html = read(file);
  if (html.includes('http-equiv="refresh"')) continue;
  const path = "/" + file.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "");
  assert.ok(!blocked.some((prefix) => path.startsWith(prefix)), file + " must be crawlable");
  const noindex = /name="robots" content="[^"]*noindex/i.test(html);
  if (html.includes('data-site="app"') || file.startsWith("hero/") || ["get-key.html", "upgrade.html"].includes(file)) {
    assert.ok(noindex, file + " must be excluded from search");
  }
  if (noindex) continue;
  const url = origin + path;
  pages.set(url, html);
  const one = (pattern) => {
    const matches = [...html.matchAll(pattern)];
    assert.equal(matches.length, 1, file + " expected one " + pattern);
    assert.ok(matches[0][1]?.trim(), file + " empty " + pattern);
    return matches[0][1];
  };
  assert.equal(one(/<link rel="canonical" href="([^"]*)"/g), url);
  assert.equal(one(/property="og:url" content="([^"]*)"/g), url);
  const image = new URL(one(/property="og:image" content="([^"]*)"/g));
  assert.equal(image.origin, origin);
  assert.ok(read(image.pathname.slice(1)).length);
  const title = one(/<title>(.*?)<\/title>/g);
  const description = one(/name="description" content="([^"]*)"/g);
  assert.equal(one(/property="og:title" content="([^"]*)"/g), title);
  assert.equal(one(/property="og:description" content="([^"]*)"/g), description);
  assert.ok(!titles.has(title) && !descriptions.has(description), file + " duplicate metadata");
  titles.add(title);
  descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, file);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    JSON.parse(match[1]);
  }
}

assert.deepEqual(sitemap.sort(), [...pages.keys()].sort());
const resendSpec = readFileSync(
  new URL("../examples/qa-pilot-starter/tests/otp-resend.spec.ts", import.meta.url),
  "utf8"
).trim().replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
assert.ok(
  pages.get(origin + "/playwright-otp-testing")?.includes("<code>" + resendSpec + "</code>"),
  "Keep the OTP guide in sync with tests/otp-resend.spec.ts"
);

const reached = new Set([origin + "/"]);
for (const url of reached) {
  for (const [, href] of pages.get(url).matchAll(/<a\s[^>]*?href="([^"]+)"/g)) {
    const link = new URL(href, url);
    const target = link.origin + link.pathname;
    if (pages.has(target.replace(/\.html$/, ""))) {
      assert.ok(pages.has(target), url + " links through a redirect to " + href);
      if (link.hash) assert.ok(pages.get(target).includes('id="' + link.hash.slice(1) + '"'), url + " broken anchor " + href);
      reached.add(target);
    }
  }
}
assert.deepEqual([...reached].sort(), sitemap, "Indexable pages reachable via static links");
console.log("SEO checks passed for " + pages.size + " public pages");
