"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("Azul ofrece los tres destinos y conserva la exploración solo por categorías", () => {
  const html = read("index.html");
  const script = read("catalog-selector.js");
  const app = read("app.js");
  assert.match(html, /data-catalog-current="azul"/);
  assert.match(html, /<button class="catalog-selector-trigger"[^>]*aria-haspopup="menu"/);
  assert.match(script, /droiddesk-media-catalog\//);
  assert.match(script, /droiddesk-media-rojo\//);
  assert.match(script, /droiddesk-media-azul\//);
  assert.equal(script.includes("url: null"), false);
  assert.equal(html.includes("genre-filters"), false);
  assert.equal(app.includes("elements.genres"), false);
  assert.match(app, /item\.genres/, "los géneros se conservan en las fichas");
});
