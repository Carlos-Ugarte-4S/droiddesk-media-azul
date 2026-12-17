"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("Azul conserva la estructura de página y navegación de Rojo", () => {
  for (const id of ["inicio", "hero", "catalogo", "catalog-title", "result-count", "search", "category-filters", "catalog-grid", "empty-state", "detail-dialog", "detail-content", "load-error"]) {
    assert.match(html, new RegExp(`id="${id}"`), `${id} debe existir en la página`);
  }
  assert.match(html, /data-type="all"[^>]*>Inicio/);
  assert.match(html, /data-type="pelicula"[^>]*>Películas/);
  assert.match(html, /data-type="series"[^>]*>Series/);
  assert.match(app, /\.main-nav"\)\.addEventListener\("click"/);
  assert.match(app, /elements\.search\.addEventListener\("input"/);
  assert.match(app, /elements\.dialog\.addEventListener\("click"/);
  assert.match(app, /event\.key === "\/"/);
});

test("all category, card, detail-close, clear and featured controls have actions", () => {
  assert.match(app, /button\.addEventListener\("click"/);
  assert.match(app, /if \(catalogId === CURRENT_CATALOG_ID\) openDetails\(item\)/);
  assert.match(app, /if \(state\.returnTo\) \{[\s\S]*?window\.location\.assign\(state\.returnTo\)/);
  assert.match(app, /else elements\.dialog\.close\(\)/);
  assert.match(app, /\$\("#clear-filters"\)\.addEventListener\("click"/);
  assert.match(app, /elements\.heroDetails\.addEventListener\("click"/);
  assert.match(app, /elements\.dialog\.showModal\(\)/);
  assert.match(app, /if \(event\.target === elements\.dialog\) elements\.dialog\.close\(\)/);
});

test("detail views keep the metadata, taxonomy and safe source rows used by Rojo", () => {
  for (const marker of ["Categorías", "Géneros", "Fuentes disponibles", "detail-sources", "source-row", "source-link", "source.language", "source.quality"]) {
    assert.ok(app.includes(marker), `falta el dato de detalle ${marker}`);
  }
  assert.match(app, /\["http:", "https:"\]\.includes\(url\.protocol\)/);
  assert.match(app, /link\.rel = "noopener noreferrer"/);
  assert.match(app, /link\.referrerPolicy = "no-referrer"/);
});

test("the global menu remains a three-catalog keyboard-accessible menu", () => {
  const selector = fs.readFileSync(path.join(root, "catalog-selector.js"), "utf8");
  assert.match(html, /data-catalog-current="azul"/);
  assert.match(html, /aria-haspopup="menu"/);
  assert.match(html, /role="menu"[^>]*hidden/);
  for (const catalog of ["droiddesk-media-catalog", "droiddesk-media-rojo", "droiddesk-media-azul"]) {
    assert.ok(selector.includes(`https://carlos-ugarte-4s.github.io/${catalog}/`));
  }
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "pointerdown"]) {
    assert.ok(selector.includes(key), `falta soporte para ${key}`);
  }
  assert.equal((selector.match(/url:\s*"https:/g) || []).length, 3, "los tres destinos deben estar disponibles");
});

test("responsive layout keeps one horizontally scrollable category row and card/detail breakpoints", () => {
  assert.match(css, /\.filter-chips\s*\{[^}]*display:\s*flex/s);
  assert.match(css, /\.filter-chips\s*\{[^}]*flex-wrap:\s*nowrap/s);
  assert.match(css, /\.filter-chips\s*\{[^}]*overflow-x:\s*auto/s);
  assert.match(css, /\.filter-chips\s*\{[^}]*overflow-y:\s*hidden/s);
  assert.match(css, /\.filter-chip\s*\{[^}]*flex:\s*0\s+0\s+auto/s);
  assert.doesNotMatch(css, /\.filter-chips\s*\{[^}]*grid-template-rows/s);
  assert.match(css, /@media\s*\(max-width:\s*680px\)/);
  assert.match(css, /@media\s*\(min-width:\s*760px\)/);
  assert.match(css, /@media\s*\(min-width:\s*1080px\)/);
  assert.match(css, /@media\s*\(min-width:\s*1380px\)/);
});
