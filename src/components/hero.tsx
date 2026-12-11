import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n";

/** 풀블리드 여행 실사 히어로. 사진 위에 얇게 얹는 헤드라인. */
export function Hero({
  locale,
  dict,
  stats,
}: {
  locale: Locale;
  dict: Dictionary;
  stats: { countries: number; deals: number; festivals: number };
}) {
  return (
    <section className="relative isolate flex min-h-[560px] flex-col justify-end overflow-hidden pt-24 md:min-h-[640px]">
      <Image
        src="/blog-images/it-2.jpg"
        alt={locale === "ko" ? "해질 무렵 베네치아 대운하" : "The Grand Canal in Venice at dusk"}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/25 to-black/80" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_15%_10%,transparent_20%,rgba(0,0,0,0.45)_100%)]" />

      <div className="shell pb-28 md:pb-32">
        <p className="fade-up text-[11px] font-extrabold uppercase tracking-[0.28em] text-white/75">
          {dict.hero.eyebrow}
        </p>
        <h1 className="display fade-up mt-4 max-w-[19ch] text-[38px] leading-[0.98] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] sm:text-[52px] md:max-w-[24ch] md:text-[66px]">
          {dict.hero.title}
          <span className="mt-1 block text-[#f0cf94]">{dict.hero.titleAccent}</span>
        </h1>
        <p className="fade-up mt-5 max-w-[46ch] text-[14.5px] leading-relaxed text-white/85 md:text-[16px]">
          {dict.hero.subtitle}
        </p>

        <div className="fade-up mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12px] font-semibold text-white/75">
          <span className="flex items-center gap-2">
            <span className="text-[15px] font-extrabold text-white">{stats.countries}</span>
            {locale === "ko" ? "개국 가이드" : "country guides"}
          </span>
          <span className="h-3 w-px bg-white/30" aria-hidden="true" />
          <span className="flex items-center gap-2">
            <span className="text-[15px] font-extrabold text-white">{stats.deals}</span>
            {locale === "ko" ? "개 제휴·할인 안내" : "partner offers"}
          </span>
          <span className="h-3 w-px bg-white/30" aria-hidden="true" />
          <span className="flex items-center gap-2">
            <span className="text-[15px] font-extrabold text-white">{stats.festivals}</span>
            {locale === "ko" ? "개 축제·캠핑 정보" : "festival & camping notes"}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link href={`/${locale}/guides/`} className="btn border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20">
            {dict.hero.secondary}
          </Link>
          <Link href="/blog/" className="btn text-white/85 hover:text-white">
            {dict.blog.title} →
          </Link>
        </div>
      </div>
    </section>
  );
}
