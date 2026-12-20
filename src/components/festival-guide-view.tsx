import Link from "next/link";
import { FestivalLegalBar, FestivalLegalFooterBand } from "@/components/festival-legal";
import {
  FESTIVAL_BASE_URL,
  FESTIVAL_CHECK_LINE,
  FESTIVAL_CHECK_LINE_EN,
} from "@/config/festivals";
import {
  festivalGuides,
  festivalPath,
  festivalPathEn,
  type FestivalGuide,
} from "@/data/festival-guides";

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function Breadcrumb({
  trail,
}: {
  trail: { href?: string; label: string }[];
}) {
  return (
    <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
      {trail.map((entry, index) => (
        <span key={`${entry.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
          {index > 0 && <span aria-hidden="true">/</span>}
          {entry.href ? (
            <Link href={entry.href} className="hover:text-ink hover:underline">
              {entry.label}
            </Link>
          ) : (
            <span className="break-words text-ink">{entry.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

function FactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-line/70 py-2.5 last:border-b-0 sm:flex-row sm:gap-3">
      <dt className="w-[92px] shrink-0 text-[12px] font-extrabold text-muted">{label}</dt>
      <dd className="min-w-0 flex-1 break-words text-[13.5px] font-semibold leading-relaxed text-ink">{children}</dd>
    </div>
  );
}

function MapButtons({ guide }: { guide: FestivalGuide }) {
  const query = encodeURIComponent(`${guide.name} ${guide.region}`);
  const maps = [
    { label: "네이버지도", href: `https://map.naver.com/p/search/${query}` },
    { label: "카카오맵", href: `https://map.kakao.com/?q=${query}` },
    { label: "구글지도", href: `https://www.google.com/maps/search/?api=1&query=${guide.lat},${guide.lng}` },
  ];
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <span className="text-[12px] font-extrabold text-muted">위치 · 지도</span>
      {maps.map((map) => (
        <a
          key={map.label}
          href={map.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line bg-surface px-3.5 py-2 text-[12.5px] font-bold text-ink transition hover:border-gold hover:text-gold"
        >
          {map.label}에서 보기
        </a>
      ))}
    </div>
  );
}

function QrBlock({ guide, locale }: { guide: FestivalGuide; locale: "ko" | "en" }) {
  const url = `${FESTIVAL_BASE_URL}${festivalPath(guide.slug)}`;
  return (
    <section className="panel mt-10 grid gap-5 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
      <div className="mx-auto w-[156px] max-w-full rounded-[6px] border border-line bg-white p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={guide.qrPng}
          alt={`${guide.name} 안내 페이지 QR 코드`}
          width={144}
          height={144}
          loading="lazy"
          decoding="async"
          className="block aspect-square w-full"
        />
      </div>
      <div className="min-w-0 text-center sm:text-left">
        <h2 className="text-[17px] font-extrabold text-ink">
          {locale === "ko" ? "이 페이지 QR 코드" : "QR code for this page"}
        </h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
          {locale === "ko"
            ? "현장에서 휴대폰 카메라로 스캔하면 이 축제 안내가 바로 열립니다. 포스터·전단지에 그대로 인쇄해도 됩니다."
            : "Scan with a phone camera to open this festival guide. The Korean guide holds the full details."}
        </p>
        <p className="mt-2 break-all rounded-[4px] bg-surface-2 px-2.5 py-1.5 text-[12px] font-semibold text-ink">{url}</p>
        <p className="mt-2 flex flex-wrap justify-center gap-3 text-[12px] font-bold text-gold sm:justify-start">
          <a href={guide.qrPng} download className="underline underline-offset-2 hover:text-ink">
            QR PNG 받기
          </a>
          <a href={guide.qrSvg} download className="underline underline-offset-2 hover:text-ink">
            QR SVG 받기
          </a>
          <Link href={locale === "ko" ? festivalPathEn(guide.slug) : festivalPath(guide.slug)} className="underline underline-offset-2 hover:text-ink">
            {locale === "ko" ? "English" : "한국어 전체 가이드"}
          </Link>
        </p>
      </div>
    </section>
  );
}

function RelatedFestivals({ guide }: { guide: FestivalGuide }) {
  const same = festivalGuides.filter((festival) => festival.season === guide.season);
  const idx = same.findIndex((festival) => festival.slug === guide.slug);
  const related = [1, 2, 3].map((step) => same[(idx + step) % same.length]).filter(Boolean);
  return (
    <section className="mt-10">
      <h2 className="text-[17px] font-extrabold text-ink">같은 계절, 함께 볼 축제</h2>
      <ul className="mt-3 grid gap-4 sm:grid-cols-3">
        {related.map((festival) => (
          <li key={festival.slug} className="min-w-0">
            <Link
              href={festivalPath(festival.slug)}
              className="group block overflow-hidden rounded-[8px] border border-line bg-surface transition hover:border-gold"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={festival.cover}
                alt={`${festival.name} 대표 사진`}
                width={600}
                height={338}
                loading="lazy"
                decoding="async"
                className="block aspect-[16/9] w-full object-cover"
              />
              <div className="p-3">
                <p className="text-[11px] font-extrabold tracking-[0.08em] text-gold">
                  {festival.region} · {festival.seasonKo}
                </p>
                <p className="mt-1 text-[14.5px] font-extrabold leading-snug text-ink group-hover:text-gold">{festival.name}</p>
                <p className="mt-1 text-[12px] text-muted">{festival.months}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FestivalGuideView({ guide, locale }: { guide: FestivalGuide; locale: "ko" | "en" }) {
  if (locale === "en") return <FestivalGuideViewEn guide={guide} />;

  const sections: { title: string; body: string }[] = [
    { title: "대중교통", body: guide.transit },
    { title: "주차", body: guide.parking },
    { title: "편의시설", body: guide.facilities },
    { title: "우천·날씨 팁", body: guide.rain },
    { title: "주변 숙소·맛집", body: guide.nearby },
  ];

  return (
    <div>
      <FestivalLegalBar locale="ko" />
      <article className="shell py-7 md:py-11">
        <Breadcrumb
          trail={[
            { href: "/ko/", label: "비자이토 트립" },
            { href: "/festivals/", label: "축제 가이드" },
            { label: guide.name },
          ]}
        />

        <header className="mt-4">
          <p className="eyebrow">
            {guide.region} · {guide.seasonKo}
          </p>
          <h1 className="display mt-2 text-[32px] leading-[1.12] sm:text-[42px] md:text-[52px]">{guide.name}</h1>
          <p className="mt-1.5 text-[13px] font-semibold text-muted">{guide.nameEn}</p>
          <p className="mt-3 max-w-2xl text-[16px] font-semibold leading-relaxed text-ink md:text-[18px]">{guide.tagline}</p>
        </header>

        <figure className="mt-6 overflow-hidden rounded-[10px] border border-line bg-surface-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={guide.cover}
            alt={`${guide.name} 현장 대표 사진`}
            width={1200}
            height={675}
            fetchPriority="high"
            decoding="async"
            className="block aspect-[16/9] w-full object-cover"
          />
          <figcaption className="px-3 py-2 text-[11px] leading-relaxed text-muted">
            대표 사진 · {guide.imageCredit}
          </figcaption>
        </figure>

        <section className="mt-6 rounded-[8px] border border-line bg-surface p-4 sm:p-5">
          <h2 className="text-[17px] font-extrabold text-ink">한눈에 보기</h2>
          <dl className="mt-2 border-t border-line">
            <FactRow label="2027년 일정">
              {guide.datesConfirmed ? (
                <>
                  <span className="text-ink">{guide.dates2027}</span>
                  <span className="mt-0.5 block text-[12px] font-medium text-muted">
                    공개·등록된 일정 기준 · 변경될 수 있습니다.
                  </span>
                </>
              ) : (
                <>
                  <span className="text-ink">2027년 일정 미발표</span>
                  <span className="mt-0.5 block text-[12px] font-medium text-muted">
                    보통 {guide.months.replace(/^매년\s*/, "")} 개최 · {guide.lastKnownDates}
                  </span>
                </>
              )}
            </FactRow>
            <FactRow label="장소">{guide.venue}</FactRow>
            <FactRow label="주소">{guide.address}</FactRow>
            <FactRow label="입장료">{guide.fee}</FactRow>
            <FactRow label="운영 시간">{guide.hours}</FactRow>
            <FactRow label="주최·주관">{guide.organizer}</FactRow>
            <FactRow label="문의">{guide.phone || "주최측 공지 확인"}</FactRow>
            <FactRow label="홈페이지">
              {guide.homepage ? (
                <a
                  href={guide.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-gold underline underline-offset-2 hover:text-ink"
                >
                  {hostOf(guide.homepage)} 열기 ↗
                </a>
              ) : (
                "주최측 공지 확인"
              )}
            </FactRow>
          </dl>
          <p className="mt-3 rounded-[5px] border border-gold/40 bg-gold-soft px-3 py-2.5 text-[12.5px] font-extrabold leading-relaxed text-ink">
            일정·요금·주차·셔틀 등 변동될 수 있는 정보입니다. {FESTIVAL_CHECK_LINE}
          </p>
        </section>

        <MapButtons guide={guide} />
        <p className="mt-2 text-[11.5px] text-muted">
          좌표 {guide.lat.toFixed(4)}, {guide.lng.toFixed(4)} · 지도 링크는 검색 결과로 연결됩니다.
        </p>

        <section className="mt-9">
          <h2 className="text-[19px] font-extrabold text-ink">축제 소개</h2>
          <div className="mt-3 space-y-3">
            {guide.summary.map((paragraph, index) => (
              <p key={index} className="text-[15px] leading-[1.85] text-ink">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-9">
          <h2 className="text-[19px] font-extrabold text-ink">놀거리 한눈에</h2>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {guide.highlights.map((item, index) => (
              <li key={item} className="flex min-w-0 items-start gap-2.5 rounded-[6px] border border-line bg-surface px-3.5 py-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-soft text-[12px] font-extrabold text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 break-words text-[14px] font-semibold leading-relaxed text-ink">{item}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-9">
          <h2 className="text-[19px] font-extrabold text-ink">실전 안내</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            현장 상황에 따라 달라질 수 있는 내용을 정리했습니다. 확정 정보는 주최측 안내를 기준으로 확인하세요.
          </p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {sections.map((section) => (
              <div key={section.title} className="panel min-w-0 p-4">
                <h3 className="text-[13px] font-extrabold tracking-[0.04em] text-gold">{section.title}</h3>
                <p className="mt-1.5 break-words text-[14px] leading-[1.8] text-ink">{section.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[12.5px] font-extrabold leading-relaxed text-ink">{FESTIVAL_CHECK_LINE}</p>
        </section>

        <QrBlock guide={guide} locale="ko" />
        <RelatedFestivals guide={guide} />

        <section className="mt-9">
          <h2 className="text-[19px] font-extrabold text-ink">자주 묻는 질문</h2>
          <div className="mt-3 divide-y divide-line rounded-[8px] border border-line bg-surface">
            {guide.faq.map((entry, index) => (
              <details key={index} className="group px-4 py-3" open={index === 0}>
                <summary className="cursor-pointer list-none text-[14.5px] font-extrabold leading-relaxed text-ink marker:hidden">
                  <span className="mr-1.5 text-gold">Q.</span>
                  {entry.q}
                </summary>
                <p className="mt-2 text-[14px] leading-[1.8] text-ink">
                  <span className="mr-1.5 font-extrabold text-gold">A.</span>
                  {entry.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-7 text-[11.5px] leading-relaxed text-muted">
          자료 출처: {guide.source}. 대표 사진: {guide.imageCredit}. 이 페이지는 공식 주최측이 아닌 여행 정보 안내이며,
          게시된 내용은 사전 통지 없이 변경될 수 있습니다.
        </p>

        <FestivalLegalFooterBand locale="ko" slug={guide.slug} />
      </article>
    </div>
  );
}

function FestivalGuideViewEn({ guide }: { guide: FestivalGuide }) {
  return (
    <div>
      <FestivalLegalBar locale="en" />
      <article className="shell py-7 md:py-11">
        <Breadcrumb
          trail={[
            { href: "/en/", label: "BIZAITO TRIP" },
            { href: "/en/festivals/", label: "Festival guide" },
            { label: guide.nameEn },
          ]}
        />

        <header className="mt-4">
          <p className="eyebrow">
            {guide.regionEn} · {guide.seasonKo}
          </p>
          <h1 className="display mt-2 text-[30px] leading-[1.14] sm:text-[40px] md:text-[48px]">{guide.nameEn}</h1>
          <p className="mt-1.5 text-[14px] font-semibold text-muted">{guide.name}</p>
          <p className="mt-3 max-w-2xl text-[16px] font-semibold leading-relaxed text-ink">{guide.en.summary}</p>
        </header>

        <figure className="mt-6 overflow-hidden rounded-[10px] border border-line bg-surface-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={guide.cover}
            alt={`${guide.nameEn} photo`}
            width={1200}
            height={675}
            fetchPriority="high"
            decoding="async"
            className="block aspect-[16/9] w-full object-cover"
          />
          <figcaption className="px-3 py-2 text-[11px] leading-relaxed text-muted">Photo · {guide.imageCredit}</figcaption>
        </figure>

        <section className="mt-6 rounded-[8px] border border-line bg-surface p-4 sm:p-5">
          <h2 className="text-[17px] font-extrabold text-ink">At a glance</h2>
          <dl className="mt-2 border-t border-line">
            <FactRow label="2027 dates">
              {guide.datesConfirmed
                ? `${guide.startISO} ~ ${guide.endISO} (as registered)`
                : "Not announced yet — see the Korean guide for the latest known dates."}
            </FactRow>
            <FactRow label="Venue">{guide.venue}</FactRow>
            <FactRow label="Address">{guide.address}</FactRow>
            <FactRow label="Admission">{guide.fee}</FactRow>
            <FactRow label="Organizer">{guide.organizer}</FactRow>
            <FactRow label="Website">
              {guide.homepage ? (
                <a
                  href={guide.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all text-gold underline underline-offset-2 hover:text-ink"
                >
                  {hostOf(guide.homepage)} ↗
                </a>
              ) : (
                "See the organizer's notice"
              )}
            </FactRow>
          </dl>
          <p className="mt-3 rounded-[5px] border border-gold/40 bg-gold-soft px-3 py-2.5 text-[12.5px] font-extrabold leading-relaxed text-ink">
            Dates, fees, parking and shuttle details may change. {FESTIVAL_CHECK_LINE_EN}
            <span className="mt-1 block">{FESTIVAL_CHECK_LINE}</span>
          </p>
          <p className="mt-3">
            <Link
              href={festivalPath(guide.slug)}
              className="inline-flex min-h-[44px] items-center rounded-[6px] bg-ink px-4 text-[13.5px] font-extrabold text-paper hover:opacity-90"
            >
              한국어 전체 가이드 보기 →
            </Link>
          </p>
        </section>

        <QrBlock guide={guide} locale="en" />
        <p className="mt-6 text-[12px] leading-relaxed text-muted">
          This page is a basic English outline. The full guide (transport, parking, facilities, rain tips, nearby stays and
          food) is written in Korean and linked above. Source: {guide.source}.
        </p>

        <FestivalLegalFooterBand locale="en" slug={guide.slug} />
      </article>
    </div>
  );
}
