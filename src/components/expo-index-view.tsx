import Link from "next/link";
import { ExpoLegalBar, ExpoLegalFooterBand } from "@/components/expo-legal";
import { ExpoFilter, type ExpoCardItem } from "@/components/expo-filter";
import { EXPO_CHECK_LINE, EXPO_LEGAL_LINE, EXPO_LANG_LINE } from "@/config/expos";
import {
  expoGuides,
  expoMonths,
  expoVenueList,
  expoPathEn,
  type ExpoGuide,
} from "@/data/expo-guides";

export function toCardItem(guide: ExpoGuide): ExpoCardItem {
  return {
    slug: guide.slug,
    name: guide.name,
    nameEn: guide.nameEn,
    venueCode: guide.venueCode,
    venueShort: guide.venueShort,
    venue: guide.venue,
    region: guide.region,
    month: guide.month,
    monthKo: guide.monthKo,
    category: guide.category,
    hall: guide.hall,
    dates2027: guide.dates2027,
    datesShort: guide.datesShort,
    datesConfirmed: guide.datesConfirmed,
    cover: guide.cover,
    tagline: guide.tagline,
  };
}

export function ExpoIndexView() {
  const items = expoGuides.map(toCardItem);
  const venueOptions = expoVenueList.map((venue) => ({
    code: venue.code,
    label: `${venue.short} · ${venue.region}`,
    region: venue.region,
  }));
  const confirmed = expoGuides.filter((expo) => expo.datesConfirmed).length;
  const venueCounts = expoVenueList.map((venue) => ({
    ...venue,
    count: expoGuides.filter((expo) => expo.venueCode === venue.code).length,
  }));

  return (
    <div>
      <ExpoLegalBar locale="ko" />
      <div className="shell py-7 md:py-11">
        <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[12px] text-muted">
          <Link href="/ko/" className="hover:text-ink hover:underline">
            비자이토 트립
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">전시회 가이드</span>
        </nav>

        <header className="mt-4">
          <p className="eyebrow">전국 주요 전시회·박람회 가이드 · 2027 1~3월</p>
          <h1 className="display mt-2 max-w-[24ch] text-[32px] leading-[1.12] sm:text-[42px] md:text-[54px]">
            새해 첫 전시, 어디서 볼까
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-ink md:text-[16.5px]">
            킨텍스·코엑스·벡스코·엑스코·김대중컨벤션센터·대전컨벤션센터 6대 전시장의 공식 일정과 주최측 공개 자료를 바탕으로,
            2027년 1~3월 전시회·박람회 {expoGuides.length}곳의 일정·장소·관람 시간·입장 방식·교통·주차·주변 편의를 정리했습니다.
            전시회마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.
          </p>
          <p className="mt-2 text-[13px] font-bold text-muted">{EXPO_LEGAL_LINE}</p>
        </header>

        <section aria-label="수록 현황" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{expoGuides.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">수록 전시회</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{expoVenueList.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">전국 6대 전시장</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{confirmed}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">공식 일정 확인</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{expoGuides.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">고유 QR 코드</p>
          </div>
        </section>
        <p className="mt-2 text-[12px] font-semibold text-muted">
          {venueCounts.map((venue) => `${venue.short} ${venue.count}곳`).join(" · ")} ·{" "}
          {expoMonths.map((month) => `${month.ko} ${expoGuides.filter((expo) => expo.month === month.code).length}곳`).join(" · ")}
        </p>

        <ExpoFilter items={items} venues={venueOptions} />

        <section className="mt-10 grid gap-3 md:grid-cols-3">
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">일정은 이렇게 확인하세요</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">
              각 전시장 공식 일정과 주최측 공식 홈페이지에 공개된 날짜만 실었습니다. 공개되지 않은 항목은 지어내지 않고
              &lsquo;주최측 공지 확인&rsquo;으로 표시했습니다. {EXPO_CHECK_LINE}
            </p>
          </div>
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">자료 출처</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">
              킨텍스·코엑스·벡스코·엑스코·김대중컨벤션센터·대전컨벤션센터 공식 행사 일정과 주최측 공식 홈페이지를 2026년
              12월 21일 기준으로 확인해 정리했습니다. 교통·주차·주변 편의는 각 전시장 공식 안내를 따랐습니다.
            </p>
          </div>
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">고유 QR 코드</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">
              전시회마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 전시회 페이지에서 PNG·SVG로
              내려받을 수 있습니다.
            </p>
          </div>
        </section>

        <p className="mt-6 text-[13px] leading-relaxed text-muted">
          English basic outline:{" "}
          <Link href="/en/expos/" className="font-bold text-gold underline underline-offset-2 hover:text-ink">
            Exhibition guide (EN)
          </Link>
          . {EXPO_LANG_LINE}.
        </p>

        <ExpoLegalFooterBand locale="ko" />
      </div>
    </div>
  );
}

export function ExpoIndexViewEn() {
  return (
    <div>
      <ExpoLegalBar locale="en" />
      <div className="shell py-7 md:py-11">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
          <Link href="/en/" className="hover:text-ink hover:underline">
            BIZAITO TRIP
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">Exhibition guide</span>
        </nav>

        <header className="mt-4">
          <p className="eyebrow">Korea exhibition &amp; expo guide · Jan–Mar 2027</p>
          <h1 className="display mt-2 max-w-[22ch] text-[32px] leading-[1.12] sm:text-[42px] md:text-[50px]">
            Korea&rsquo;s major expos, one screen
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-ink">
            A travel information guide to {expoGuides.length} exhibitions and expos across Korea&rsquo;s six major venues —
            KINTEX, COEX, BEXCO, EXCO, Kimdaejung Convention Center and Daejeon Convention Center — from January to March
            2027. Each expo has its own QR code. This is an English outline — the full guide is in Korean.
          </p>
          <p className="mt-2 text-[13px] font-bold text-muted">
            This is an exhibition information guide, not the official organizer.
            <span className="mt-0.5 block">{EXPO_LEGAL_LINE}</span>
            <span className="mt-0.5 block">{EXPO_CHECK_LINE}</span>
          </p>
        </header>

        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {expoGuides.map((guide) => (
            <li key={guide.slug} className="min-w-0">
              <Link
                href={expoPathEn(guide.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface transition hover:border-gold"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.cover}
                  alt={`${guide.venueEn} photo`}
                  width={600}
                  height={338}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/9] w-full object-cover"
                />
                <div className="p-3.5">
                  <p className="text-[11px] font-extrabold tracking-[0.08em] text-gold">
                    {guide.regionEn} · {guide.monthKo} · {guide.category}
                  </p>
                  <h2 className="mt-1 text-[15.5px] font-extrabold leading-snug text-ink group-hover:text-gold">
                    {guide.nameEn}
                  </h2>
                  <p className="mt-0.5 break-words text-[12px] text-muted">{guide.name}</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {guide.startISO} ~ {guide.endISO} · {guide.venueEn}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[13px] text-muted">
          <Link href="/expos/" className="font-bold text-gold underline underline-offset-2 hover:text-ink">
            한국어 전체 가이드 보기 →
          </Link>
        </p>

        <ExpoLegalFooterBand locale="en" />
      </div>
    </div>
  );
}
