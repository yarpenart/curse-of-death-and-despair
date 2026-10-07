import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const manifest = JSON.parse(
  await readFile(new URL("../module.json", import.meta.url), "utf8")
);
const moduleSource = await readFile(
  new URL("../scripts/module.js", import.meta.url),
  "utf8"
);

test("module socket channel is enabled for player chat actions", () => {
  assert.equal(manifest.socket, true);
});

test("a player saving throw is rolled locally and relayed to the GM", () => {
  assert.match(moduleSource, /action === "save" && !game\.user\.isGM/);
  assert.match(moduleSource, /requestAction\("saveResult", message\.id/);
  assert.match(moduleSource, /payload\.action === "saveResult"/);
});
