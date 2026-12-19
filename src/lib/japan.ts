import snapshot from "@/data/travel-global/jp.json";
import type { Locale } from "@/i18n";

/**
 * 🇯🇵 일본 여행 레이더 데이터 접근 계층.
 *
 * `src/data/travel-global/jp.json` 은 `scripts/travel-global/collect-jp.mjs` 가
 * 무키(API 키 0건) 공식 오픈데이터에서 수집해 만든 스냅샷이다.
 * 화면은 이 파일만 읽고, 수집처·실패 이유는 스냅샷의 `sources`·`failures` 를 그대로 보여 준다.
 */

export type JpSourceStatus = "ok" | "partial" | "failed";

export type JpSource = {
  id: string;
  name: string;
  url: string;
  license: string;
  status: JpSourceStatus;
  count: number;
  note?: string;
};

export type JpPrefecture = { ja: string; ko: string; en: string; region: string };

export type JpPoint = {
  id: string;
  name: string;
  nameEn: string;
  ward: string;
  wardJa: string;
  category: string;
  address: string;
  lat: number | null;
  lng: number | null;
  desc: string;
  descEn: string;
  url: string;
  datasetTitle: string;
};

export type JpDataset = {
  id: string;
  title: string;
  org: string;
  modified: string;
  license?: string;
  url: string;
};

export type JpMountain = {
  id: string;
  qid: string;
  ja: string;
  ko: string;
  en: string;
  lat: number;
  lng: number;
  elevation: number;
  hsrc: string;
  sourceUrl: string;
};

export type JpWeatherDay = {
  date: string;
  weather: string;
  weatherKo: string;
  weatherEn: string;
  code: string;
};

export type JpWeather = {
  cityId: string;
  code: string;
  ko: string;
  en: string;
  area: string;
  office: string;
  reportDatetime: string;
  weathers: JpWeatherDay[];
  pops: { time: string; pop: string }[];
  temps: { time: string; temp: string }[];
};

export type JpWikiItem = {
  qid: string;
  name: string;
  lat: number;
  lng: number;
  sitelinks: number;
  sourceUrl: string;
};

export type JpRate = {
  base: string;
  krw: number;
  usd: number;
  date: string;
  source: string;
  sourceUrl: string;
};

export type JpAttribution = { id: string; ko: string; en: string; url: string };

export type JpStats = {
  prefectures: number;
  tokyoPoints: number;
  tokyoPointsWithCoords: number;
  tokyoDatasetsTotal: number;
  tokyoTourismDatasets: number;
  egovDatasetsTotal: number;
  egovTourismDatasets: number;
  wikidata: number;
  wikidataByCity: { tokyo: number; osaka: number; kyoto: number };
  mountains: number;
  weatherCities: number;
  sourcesOk: number;
  sourcesTotal: number;
};

export type JpSnapshot = {
  version: number;
  generatedAt: string;
  stats: JpStats;
  sources: JpSource[];
  prefectures: JpPrefecture[];
  points: JpPoint[];
  perDataset: Record<string, { title: string; ward: string; total: number; kept: number }>;
  datasets: { tokyo: JpDataset[]; egov: JpDataset[] };
  mountains: JpMountain[];
  weather: JpWeather[];
  wikidata: { tokyo: JpWikiItem[]; osaka: JpWikiItem[]; kyoto: JpWikiItem[] };
  rate: JpRate | null;
  failures: { id: string; reason: string }[];
  attribution: JpAttribution[];
};

export const jp = snapshot as unknown as JpSnapshot;

/** "2026-12-19T..." → "2026년 12월 19일" / "19 Dec 2026" */
export function jpDateLabel(iso: string, locale: Locale): string {
  const date = iso.slice(0, 10);
  const [y, m, d] = date.split("-");
  if (!y || !m || !d) return date;
  if (locale === "ko") return `${y}년 ${Number(m)}월 ${Number(d)}일`;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(d)} ${months[Number(m) - 1]} ${y}`;
}

/** "2026-12-19T11:00:00+09:00" → "12월 19일 11:00" */
export function jpTimeLabel(iso: string, locale: Locale): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso);
  if (!match) return iso;
  const [, , m, d, hh, mm] = match;
  if (locale === "ko") return `${Number(m)}월 ${Number(d)}일 ${hh}:${mm}`;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(d)} ${months[Number(m) - 1]} ${hh}:${mm}`;
}

export const JP_REGIONS: { id: string; ko: string; en: string }[] = [
  { id: "hokkaido", ko: "홋카이도", en: "Hokkaido" },
  { id: "tohoku", ko: "도호쿠", en: "Tohoku" },
  { id: "kanto", ko: "간토", en: "Kanto" },
  { id: "chubu", ko: "주부", en: "Chubu" },
  { id: "kansai", ko: "간사이", en: "Kansai" },
  { id: "chugoku", ko: "주고쿠", en: "Chugoku" },
  { id: "shikoku", ko: "시코쿠", en: "Shikoku" },
  { id: "kyushu", ko: "규슈·오키나와", en: "Kyushu & Okinawa" },
];

export function jpWeatherOf(cityId: string): JpWeather | null {
  return jp.weather.find((w) => w.cityId === cityId) ?? null;
}

/**
 * 기상청 예보 JSON의 기온 배열은 [오늘 최고, 오늘 최저, 내일 최저, 내일 최고] 순서다
 * (timeDefines가 09:00·00:00·00:00·09:00).
 */
export function jpWeatherToday(w: JpWeather): {
  today: { weather: string; weatherKo: string; weatherEn: string; max: string; min: string };
  tomorrow: { weather: string; weatherKo: string; weatherEn: string; max: string; min: string };
  popToday: string;
  popTomorrow: string;
} | null {
  if (!w.weathers.length) return null;
  const t = w.temps.map((x) => x.temp);
  const today = w.weathers[0];
  const tomorrow = w.weathers[1] ?? w.weathers[0];
  const popValues = w.pops.map((p) => Number(p.pop)).filter((n) => Number.isFinite(n));
  const todayPops = popValues.slice(0, 3);
  const tomorrowPops = popValues.slice(3, 6);
  const isTomorrowDifferent = tomorrow.date !== today.date;
  return {
    today: { weather: today.weather, weatherKo: today.weatherKo, weatherEn: today.weatherEn, max: t[0] ?? "", min: t[1] ?? "" },
    tomorrow: {
      weather: isTomorrowDifferent ? tomorrow.weather : "",
      weatherKo: isTomorrowDifferent ? tomorrow.weatherKo : "",
      weatherEn: isTomorrowDifferent ? tomorrow.weatherEn : "",
      max: t[3] ?? "",
      min: t[2] ?? "",
    },
    popToday: todayPops.length ? String(Math.max(...todayPops)) : "",
    popTomorrow: tomorrowPops.length ? String(Math.max(...tomorrowPops)) : "",
  };
}

export function jpPointMapUrl(point: { lat: number | null; lng: number | null; name: string }): string {
  if (point.lat !== null && point.lng !== null) {
    return `https://www.google.com/maps/search/?api=1&query=${point.lat},${point.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(point.name + " 日本")}`;
}

export function jpWikiByCity(cityId: "tokyo" | "osaka" | "kyoto"): JpWikiItem[] {
  return jp.wikidata[cityId] ?? [];
}

export function jpSourceStatusLabel(status: JpSourceStatus, locale: Locale): string {
  if (status === "ok") return locale === "ko" ? "정상" : "OK";
  if (status === "partial") return locale === "ko" ? "일부" : "Partial";
  return locale === "ko" ? "실패" : "Failed";
}

/** 자치구별로 골고루 돌아가며 관광 포인트를 고른다(앞쪽 자치구에 쏠리지 않게). */
export function jpPickPoints(points: JpPoint[], count: number): JpPoint[] {
  const buckets = new Map<string, JpPoint[]>();
  for (const point of points) {
    const bucket = buckets.get(point.ward) ?? [];
    bucket.push(point);
    buckets.set(point.ward, bucket);
  }
  const lists = [...buckets.values()];
  const out: JpPoint[] = [];
  let index = 0;
  while (out.length < count && lists.some((list) => list.length > 0)) {
    const list = lists[index % lists.length];
    const next = list.shift();
    if (next) out.push(next);
    index += 1;
  }
  return out;
}
