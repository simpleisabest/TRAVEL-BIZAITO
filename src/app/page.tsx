import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { getDict } from "@/i18n";
import { site } from "@/config/site";

/**
 * 루트(/)는 한국어 홈을 그대로 보여 주되, 검색엔진에는 /ko/ 를 정본으로 알린다.
 * 언어별 주소가 정본이므로 중복 색인을 만들지 않는다.
 */
export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline.ko}`,
  description: site.description.ko,
  alternates: {
    canonical: "/ko/",
    languages: { ko: "/ko/", en: "/en/", "x-default": "/ko/" },
  },
};

export default function RootPage() {
  return <HomePage locale="ko" dict={getDict("ko")} month={new Date().getMonth() + 1} />;
}
