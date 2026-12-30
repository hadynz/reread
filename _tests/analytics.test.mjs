// Run with node --test _tests/analytics.test.mjs. No browser or network needed.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";
import { webcrypto } from "node:crypto";

const script = readFileSync(new URL("../assets/analytics.js", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const home = "https://hady.geek.nz/reread/";

function visit({
  url = home,
  referrer = "",
  privacy = {},
  configured = true,
  prerendering = false,
} = {}) {
  const requests = [];
  const clicks = new Map();
  const placements = [
    ...html.matchAll(/data-beta="([^"]+)" href="https:\/\/testflight\.apple\.com\/join\/fwNcsH4p"/g),
  ];
  let activate;
  runInNewContext(script, {
    location: new URL(url),
    URL,
    URLSearchParams,
    innerWidth: 390,
    crypto: webcrypto,
    window: { crypto: webcrypto },
    navigator: { language: "en-NZ", ...privacy },
    document: {
      referrer,
      prerendering,
      querySelector: (selector) =>
        selector === 'link[rel="canonical"]'
          ? { href: home }
          : { content: configured ? "test-only" : "" },
      querySelectorAll: () =>
        placements.map(([, beta]) => ({
          dataset: { beta },
          addEventListener: (type, fn) => {
            if (type === "click") clicks.set(beta, fn);
          },
        })),
      addEventListener: (type, fn) => {
        if (type === "prerenderingchange") activate = fn;
      },
    },
    fetch: (endpoint, options) => {
      const { events } = JSON.parse(options.body);
      assert.equal(events.length, 1);
      requests.push({ endpoint, options, event: events[0] });
      return Promise.reject(new Error("Analytics blocked"));
    },
  });
  return { requests, clicks, activate };
}

test("previews, redirects, privacy signals and an unconfigured site send nothing", () => {
  for (const settings of [
    { url: "http://localhost:4000/reread/" },
    { url: "https://example.org/reread/" },
    { url: home + "privacy/" },
    { url: home + "#what-to-try" },
    { configured: false },
    { privacy: { doNotTrack: "1" } },
    { privacy: { globalPrivacyControl: true } },
  ]) {
    const { requests, clicks } = visit(settings);
    assert.equal(requests.length, 0);
    assert.equal(clicks.size, 0);
  }
});

test("prerendered pages wait until activation", () => {
  const { requests, activate } = visit({ prerendering: true });
  assert.equal(requests.length, 0);
  activate();
  assert.equal(requests.length, 1);
});

test("a view and the five beta links use a fresh page ID and send only fixed properties to the EU", () => {
  const { requests, clicks } = visit({
    url: home + "?utm_source=obsidian&private=unsafe#unsafe",
    referrer: "https://example.com/unsafe",
  });
  assert.deepEqual([...clicks.keys()], ["header", "hero", "pricing", "faq", "footer"]);
  assert.equal(requests.length, 1);
  const view = requests[0].event;
  assert.equal(view.event_type, "web.page.viewed");
  assert.deepEqual(view.event_properties, {
    environment: "website",
    source: "obsidian",
    screen: "small",
    language: "en",
    localeRegion: "NZ",
  });
  for (const [placement, click] of clicks) {
    click();
    const { event } = requests.at(-1);
    assert.equal(event.event_type, "web.testflight.clicked");
    assert.deepEqual(event.event_properties, { ...view.event_properties, placement });
  }
  assert.equal(requests.length, 6);
  for (const { endpoint, options, event } of requests) {
    assert.equal(endpoint, "https://api.eu.amplitude.com/2/httpapi");
    assert.equal(options.keepalive, true);
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    assert.equal(options.redirect, "error");
    assert.equal(event.device_id, view.device_id);
    assert.equal(event.platform, "Web");
    assert.equal(event.user_id, undefined);
    assert.equal(event.ip, undefined);
    assert.doesNotMatch(options.body, /unsafe|https?:/);
  }
  assert.equal(new Set(requests.map(({ event }) => event.insert_id)).size, 6);
  assert.notEqual(visit().requests[0].event.device_id, view.device_id);
});

test("unknown sources and private referrer paths cannot become analytics labels", () => {
  for (const [referrer, expected] of [
    ["", "direct"],
    ["https://forum.obsidian.md/unsafe", "obsidian"],
    ["https://github.com/unsafe", "github"],
    ["https://www.google.com/?q=unsafe", "search"],
    ["https://notgithub.com/unsafe", "other"],
    ["invalid", "other"],
    [home + "support/", "internal"],
  ]) {
    const { requests } = visit({ url: home + "?utm_source=unsafe", referrer });
    assert.equal(requests[0].event.event_properties.source, expected);
    assert.doesNotMatch(requests[0].options.body, /unsafe/);
  }
});
