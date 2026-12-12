#!/usr/bin/env node
/**
 * Édition française — nettoyage du HTML exporté (BIZAITO Trip).
 *
 * Le layout racine est pensé pour le site coréen : il injecte un schéma
 * Organization/WebSite en coréen (`inLanguage: "ko"`), un lien RSS intitulé en
 * coréen, et des métadonnées de marque coréennes. Sur `/fr/`, ces restes
 * desservent la page : ce script les retire ou les traduit après l'export.
 *
 *   node scripts/fix-fr-page.mjs
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const OUT = fileURLToPath(new URL("../out/fr/", import.meta.url));

function walk(dir, files = []) {
  let names;
  try {
    names = readdirSync(dir);
  } catch {
    return files;
  }
  for (const name of names) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

/** Supprime les blocs <script type="application/ld+json"> dont le JSON contient `needle`. */
function dropJsonLd(html, needle) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, body) =>
    body.includes(needle) ? "" : whole,
  );
}

let changed = 0;
for (const file of walk(OUT)) {
  const before = readFileSync(file, "utf8");
  let html = before;

  // 1. Schéma du site coréen (Organization / WebSite inLanguage ko).
  html = dropJsonLd(html, '"inLanguage":"ko"');
  // 2. Lien RSS intitulé en coréen.
  html = html.replace(/title="비자이토 트립 블로그"/g, 'title="Blog BIZAITO Trip"');
  // 3. Noms de marque coréens restants dans les métadonnées.
  html = html.replace(/content="비자이토 트립"/g, 'content="BIZAITO Trip"');
  html = html.replace(/content="비자이토"/g, 'content="BIZAITO"');

  if (html !== before) {
    writeFileSync(file, html);
    changed += 1;
  }
}

console.log(`nettoyage fr : ${changed} fichier(s)`);
