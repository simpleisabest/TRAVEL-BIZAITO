#!/usr/bin/env node
/**
 * 정적 내보내기에는 페이지별 <html lang> 을 서버에서 바꿀 방법이 없어
 * 영어 경로(out/en/**)와 불어 경로(out/fr/**)의 정적 HTML 의 lang 만 다시 쓴다.
 * (런타임에는 HtmlLang 컴포넌트가 한 번 더 맞춘다.)
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

let changed = 0;
for (const lang of ["en", "fr", "de", "es", "ja"]) {
  const root = join(OUT, lang);
  let files = [];
  try {
    files = walk(root);
  } catch {
    continue;
  }
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    const next = html.replace(/<html lang="ko"/, `<html lang="${lang}"`);
    if (next !== html) {
      writeFileSync(file, next);
      changed += 1;
    }
  }
}

console.log(`html lang fixed: ${changed} file(s)`);
