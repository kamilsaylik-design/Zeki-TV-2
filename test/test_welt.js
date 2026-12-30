// node --test test/test_welt.js
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const { alleSender, alsM3u, leseFavoriten, schalteFavorit, gueltigeFavoriten } = require("../web/welt.js");
const alle = alleSender("2026-12-30");

test("Liste: vollständig, nur https, nichts doppelt", () => {
  assert.ok(alle.length > 100);
  for (const s of alle) assert.ok(["tv", "radio"].includes(s.art) && /^(DE|AT|CH|TR|WW)$/.test(s.land) && s.name && s.gruppe && /^https:\/\//.test(s.url), s.name);
  assert.strictEqual(new Set(alle.map((s) => s.url)).size, alle.length);
  assert.strictEqual(new Set(alle.map((s) => s.art + s.name)).size, alle.length);
});

test("Sender mit Werbung stehen nur im Bereich „Mit Werbung“", () => {
  const verboten = /^(das erste|zdf$|trt|1live|wdr [24]\b|bayern [13]\b|br24|swr ?[134]\b|hr ?[134]\b|you fm|ndr 2|mdr jump|radioeins|rbb 88|antenne|fritz|orf|hitradio|fm4|radio swiss pop)/i;
  assert.deepStrictEqual(alle.filter((s) => !s.werbung && verboten.test(s.name)).map((s) => s.name), []);
});

test("Sender mit Enddatum verschwinden von selbst", () => {
  const da = (tag, name) => alleSender(tag).some((s) => s.name === name);
  assert.ok(da("2027-03-31", "COSMO") && !da("2027-04-01", "COSMO"));
  assert.ok(da("2027-06-30", "Radio Swiss Jazz") && !da("2027-07-01", "Radio Swiss Jazz"));
});

test("VLC-Liste enthält genau diese Sender", () => {
  const datei = fs.readFileSync(__dirname + "/../web/sender.m3u", "utf8");
  assert.deepStrictEqual(datei.match(/^https.*$/gm), alle.map((s) => s.url));
  assert.strictEqual(datei, alsM3u(alle));
});

test("Favoriten: kaputte Einträge stören nicht, setzen und entfernen", () => {
  for (const t of [null, "", "kein json", "{}", "null"]) assert.deepStrictEqual(leseFavoriten(t), []);
  const l = schalteFavorit([], alle[0]);
  assert.strictEqual(leseFavoriten(JSON.stringify([l[0], l[0], null, { ...l[0], url: "javascript:1" }])).length, 1);
  assert.deepStrictEqual(schalteFavorit(l, alle[0]), []);
});

test("Favoriten: nur geprüfte Sender, neue Adresse wird übernommen", () => {
  const fremd = { art: "tv", land: "TR", name: "Fremd 1", url: "https://x.example/1", gruppe: "", hls: true };
  const alt = { ...alle[1], url: "https://alt.example/1" };
  assert.deepStrictEqual(gueltigeFavoriten([fremd, alt, alle[1]], alle), [alle[1]]);
});
