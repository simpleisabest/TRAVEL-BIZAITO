import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { countries } from "@/data/countries";
import { posts } from "@/data/posts";
import { locales } from "@/i18n";
import { categoriesWithData, categoriesWithPlaced, detailItems, provinces, radar, spotPath } from "@/lib/radar";
import { jp } from "@/lib/japan";
import { festivalGuides } from "@/data/festival-guides";
import { expoGuides } from "@/data/expo-guides";
import { placeHubs } from "@/data/place-categories";
import { HOTSPOT_UPDATED_ISO } from "@/config/hotspots";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-08T09:00:00+09:00");
  const radarUpdated = new Date(radar.generatedAt);
  const jpUpdated = new Date(jp.generatedAt);
  const entries: MetadataRoute.Sitemap = [];

  const localized = ["", "guides/", "deals/", "events/"];
  for (const lang of locales) {
    for (const path of localized) {
      entries.push({
        url: `${site.url}/${lang}/${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(locales.map((code) => [code, `${site.url}/${code}/${path}`])),
        },
      });
    }
    for (const country of countries) {
      entries.push({
        url: `${site.url}/${lang}/${country.code}/`,
        lastModified: country.code === "jp" ? jpUpdated : now,
        changeFrequency: country.code === "jp" ? "daily" : "monthly",
        priority: country.code === "jp" ? 0.9 : 0.7,
        alternates: {
          languages: Object.fromEntries(locales.map((code) => [code, `${site.url}/${code}/${country.code}/`])),
        },
      });
    }
    // 🇯🇵 일본 5종 그물망 도구 — 실제로 연 주소만 넣는다.
    for (const sub of ["budget/", "check/", "compare/", "checklist/", "guide/"]) {
      entries.push({
        url: `${site.url}/${lang}/jp/${sub}`,
        lastModified: jpUpdated,
        changeFrequency: "weekly",
        priority: 0.8,
        alternates: {
          languages: Object.fromEntries(locales.map((code) => [code, `${site.url}/${code}/jp/${sub}`])),
        },
      });
    }
  }

  entries.push({ url: `${site.url}/blog/`, lastModified: now, changeFrequency: "weekly", priority: 0.8 });
  for (const post of posts) {
    entries.push({
      url: `${site.url}/blog/${post.slug}/`,
      lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T09:00:00+09:00`),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  // ── 여행 DB(수집 데이터) — 실제 항목이 있는 주소만 넣는다.
  entries.push({ url: `${site.url}/ko/radar/`, lastModified: radarUpdated, changeFrequency: "daily", priority: 0.9 });
  for (const province of provinces) {
    entries.push({
      url: `${site.url}/ko/radar/${province.code}/`,
      lastModified: radarUpdated,
      changeFrequency: "daily",
      priority: 0.8,
    });
    for (const category of categoriesWithData(province.code)) {
      entries.push({
        url: `${site.url}/ko/radar/${province.code}/${category.code}/`,
        lastModified: radarUpdated,
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  }
  for (const category of categoriesWithPlaced()) {
    entries.push({
      url: `${site.url}/ko/theme/${category.code}/`,
      lastModified: radarUpdated,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }
  for (const item of detailItems) {
    entries.push({
      url: `${site.url}${spotPath(item)}`,
      lastModified: new Date(item.collectedAt),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const path of ["about/", "privacy/", "terms/", "disclosure/"]) {
    entries.push({ url: `${site.url}/${path}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 });
  }
  // Édition française (écrite en français) : calculateur de budget voyage.
  entries.push({
    url: `${site.url}/fr/`,
    lastModified: new Date("2026-12-12T00:00:00+09:00"),
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: { languages: { fr: `${site.url}/fr/`, ko: `${site.url}/ko/`, en: `${site.url}/en/` } },
  });
  // Éditions allemande, espagnole et japonaise : calculateur écrit dans chaque langue.
  for (const code of ["de", "es", "ja"] as const) {
    entries.push({
      url: `${site.url}/${code}/`,
      lastModified: new Date("2026-12-13T00:00:00+09:00"),
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { [code]: `${site.url}/${code}/`, fr: `${site.url}/fr/`, en: `${site.url}/en/` } },
    });
  }
  // 🎪 전국 대표 축제 가이드 (/festivals/ · /en/festivals/) — 한국어 전체 가이드 + 영어 기본 틀
  const festivalsUpdated = new Date("2026-12-21T09:00:00+09:00");
  entries.push({
    url: `${site.url}/festivals/`,
    lastModified: festivalsUpdated,
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: { languages: { ko: `${site.url}/festivals/`, en: `${site.url}/en/festivals/` } },
  });
  entries.push({
    url: `${site.url}/en/festivals/`,
    lastModified: festivalsUpdated,
    changeFrequency: "weekly",
    priority: 0.7,
    alternates: { languages: { ko: `${site.url}/festivals/`, en: `${site.url}/en/festivals/` } },
  });
  for (const festival of festivalGuides) {
    entries.push({
      url: `${site.url}/festivals/${festival.slug}/`,
      lastModified: festivalsUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          ko: `${site.url}/festivals/${festival.slug}/`,
          en: `${site.url}/en/festivals/${festival.slug}/`,
        },
      },
    });
    entries.push({
      url: `${site.url}/en/festivals/${festival.slug}/`,
      lastModified: festivalsUpdated,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          ko: `${site.url}/festivals/${festival.slug}/`,
          en: `${site.url}/en/festivals/${festival.slug}/`,
        },
      },
    });
  }

  // 🏢 전국 주요 전시회·박람회 가이드 (/expos/ · /en/expos/) — 한국어 전체 가이드 + 영어 기본 틀
  const exposUpdated = new Date("2026-12-21T10:00:00+09:00");
  entries.push({
    url: `${site.url}/expos/`,
    lastModified: exposUpdated,
    changeFrequency: "weekly",
    priority: 0.9,
    alternates: { languages: { ko: `${site.url}/expos/`, en: `${site.url}/en/expos/` } },
  });
  entries.push({
    url: `${site.url}/en/expos/`,
    lastModified: exposUpdated,
    changeFrequency: "weekly",
    priority: 0.7,
    alternates: { languages: { ko: `${site.url}/expos/`, en: `${site.url}/en/expos/` } },
  });
  for (const expo of expoGuides) {
    entries.push({
      url: `${site.url}/expos/${expo.slug}/`,
      lastModified: exposUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          ko: `${site.url}/expos/${expo.slug}/`,
          en: `${site.url}/en/expos/${expo.slug}/`,
        },
      },
    });
    entries.push({
      url: `${site.url}/en/expos/${expo.slug}/`,
      lastModified: exposUpdated,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          ko: `${site.url}/expos/${expo.slug}/`,
          en: `${site.url}/en/expos/${expo.slug}/`,
        },
      },
    });
  }

  // 🏘️ 고밀집 핫플 1·2차 (/markets/ · /hotspots/ · /venues/ · /hubs/ · /parks/ · /campus/) — 한국어 전체 가이드 + 영어 기본 틀
  const hotspotsUpdated = new Date(HOTSPOT_UPDATED_ISO);
  for (const hub of Object.values(placeHubs)) {
    entries.push({
      url: `${site.url}/${hub.key}/`,
      lastModified: hotspotsUpdated,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { ko: `${site.url}/${hub.key}/`, en: `${site.url}/en/${hub.key}/` } },
    });
    entries.push({
      url: `${site.url}/en/${hub.key}/`,
      lastModified: hotspotsUpdated,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: { languages: { ko: `${site.url}/${hub.key}/`, en: `${site.url}/en/${hub.key}/` } },
    });
    for (const guide of hub.guides) {
      entries.push({
        url: `${site.url}/${hub.key}/${guide.slug}/`,
        lastModified: hotspotsUpdated,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            ko: `${site.url}/${hub.key}/${guide.slug}/`,
            en: `${site.url}/en/${hub.key}/${guide.slug}/`,
          },
        },
      });
      entries.push({
        url: `${site.url}/en/${hub.key}/${guide.slug}/`,
        lastModified: hotspotsUpdated,
        changeFrequency: "monthly",
        priority: 0.5,
        alternates: {
          languages: {
            ko: `${site.url}/${hub.key}/${guide.slug}/`,
            en: `${site.url}/en/${hub.key}/${guide.slug}/`,
          },
        },
      });
    }
  }

  return entries;
}
