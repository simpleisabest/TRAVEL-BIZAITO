import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { locales } from "@/i18n";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.tagline.ko}`,
    short_name: site.name,
    description: site.description.ko,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: site.backgroundColor,
    theme_color: site.themeColor,
    lang: "ko",
    dir: "ltr",
    categories: ["travel", "lifestyle", "navigation"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "나라별 가이드", short_name: "가이드", url: `/${locales[0]}/guides/`, description: "11개국 여행 가이드" },
      { name: "할인코드", short_name: "할인", url: `/${locales[0]}/deals/`, description: "제휴·할인 안내" },
      { name: "축제·캠핑", short_name: "축제", url: `/${locales[0]}/events/`, description: "축제 달력과 캠핑장" },
      { name: "여행 칼럼", short_name: "블로그", url: "/blog/", description: "예산·예약·캠핑 칼럼" },
    ],
  };
}
