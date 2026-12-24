/**
 * 수집기 공통 HTTP 유틸 — 재시도·타임아웃·User-Agent.
 */
const USER_AGENT = "BIZAITO-TRAVEL-RADAR/1.0 (+https://travel.bizaito.com; support@travel.bizaito.com)";

export async function fetchText(url, { timeout = 30_000, attempts = 3, accept = "*/*" } = {}) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    if (attempt > 0) await new Promise((done) => setTimeout(done, 1500 * attempt));
    try {
      const response = await fetch(url, {
        headers: { Accept: accept, "User-Agent": USER_AGENT },
        signal: AbortSignal.timeout(timeout),
        redirect: "follow",
      });
      const text = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status} ${text.slice(0, 120)}`);
      return text;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError ?? new Error("fetch failed");
}

export async function fetchJson(url, options) {
  const text = await fetchText(url, { accept: "application/json", ...options });
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`JSON 이 아닌 응답: ${text.slice(0, 120)}`);
  }
}

/** 공공데이터포털 공통 응답에서 items 배열을 꺼낸다. 결과가 없으면 빈 배열. */
export function dataGoKrItems(payload) {
  const resultCode = payload?.response?.header?.resultCode;
  if (resultCode && resultCode !== "00" && resultCode !== "0000") {
    throw new Error(`resultCode ${resultCode}: ${payload?.response?.header?.resultMsg ?? ""}`);
  }
  const raw = payload?.response?.body?.items;
  if (!raw) return [];
  const item = raw.item ?? raw;
  if (Array.isArray(item)) return item;
  if (item && typeof item === "object") return [item];
  return [];
}

export function dataGoKrTotal(payload) {
  return Number(payload?.response?.body?.totalCount ?? 0);
}

/** KOPIS XML 에서 <db> 블록들을 꺼낸다(외부 라이브러리 없이). */
export function kopisRecords(xml) {
  const blocks = [...String(xml).matchAll(/<db>([\s\S]*?)<\/db>/g)].map((m) => m[1]);
  return blocks.map((block) => {
    const record = {};
    for (const [, tag, value] of block.matchAll(/<([a-zA-Z0-9]+)>([\s\S]*?)<\/\1>/g)) {
      record[tag] = value
        .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .trim();
    }
    return record;
  });
}
