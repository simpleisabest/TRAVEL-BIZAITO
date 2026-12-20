import Link from "next/link";
import { FestivalLegalBar, FestivalLegalFooterBand } from "@/components/festival-legal";
import { FestivalFilter, type FestivalCardItem } from "@/components/festival-filter";
import { FESTIVAL_CHECK_LINE, FESTIVAL_LEGAL_LINE, FESTIVAL_LANG_LINE } from "@/config/festivals";
import { festivalGuides, festivalSeasons, festivalPathEn, type FestivalGuide } from "@/data/festival-guides";

export function toCardItem(guide: FestivalGuide): FestivalCardItem {
  return {
    slug: guide.slug,
    name: guide.name,
    nameEn: guide.nameEn,
    region: guide.region,
    season: guide.season,
    seasonKo: guide.seasonKo,
    months: guide.months,
    dates2027: guide.dates2027,
    datesConfirmed: guide.datesConfirmed,
    lastKnownDates: guide.lastKnownDates,
    cover: guide.cover,
    tagline: guide.tagline,
  };
}

export function FestivalIndexView() {
  const items = festivalGuides.map(toCardItem);
  const confirmed = festivalGuides.filter((festival) => festival.datesConfirmed).length;
  const seasonCounts = festivalSeasons.map((season) => ({
    ...season,
    count: festivalGuides.filter((festival) => festival.season === season.code).length,
  }));

  return (
    <div>
      <FestivalLegalBar locale="ko" />
      <div className="shell py-7 md:py-11">
        <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[12px] text-muted">
          <Link href="/ko/" className="hover:text-ink hover:underline">
            비자이토 트립
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">축제 가이드</span>
        </nav>

        <header className="mt-4">
          <p className="eyebrow">전국 대표 축제 가이드 · 2027</p>
          <h1 className="display mt-2 max-w-[22ch] text-[32px] leading-[1.12] sm:text-[42px] md:text-[54px]">
            한 해의 축제를, 한 화면에
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-ink md:text-[16.5px]">
            한국관광공사 TourAPI와 주최측 공개 자료를 바탕으로 전국 대표 축제 {festivalGuides.length}곳의 일정·장소·교통·주차·주변
            정보를 한곳에 정리했습니다. 축제마다 고유 QR 코드가 붙어 있어 현장에서 바로 열어 볼 수 있습니다.
          </p>
          <p className="mt-2 text-[13px] font-bold text-muted">{FESTIVAL_LEGAL_LINE}</p>
        </header>

        <section aria-label="수록 현황" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{festivalGuides.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">수록 축제</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{confirmed}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">2027 일정 등록</p>
          </div>
          {seasonCounts.slice(0, 2).map((season) => (
            <div key={season.code} className="rounded-[8px] border border-line bg-surface px-4 py-3">
              <p className="text-[26px] font-extrabold leading-none text-ink">{season.count}</p>
              <p className="mt-1 text-[12px] font-bold text-muted">{season.ko} 축제</p>
            </div>
          ))}
        </section>
        <p className="mt-2 text-[12px] font-semibold text-muted">
          {seasonCounts.map((season) => `${season.ko} ${season.count}곳`).join(" · ")} · 2027년 일정이 발표되지 않은 축제는 2026년
          개최일과 통상 개최 시기를 함께 적었습니다.
        </p>

        <FestivalFilter items={items} />

        <section className="mt-10 grid gap-3 md:grid-cols-3">
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">일정은 이렇게 확인하세요</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">
              2027년 일정이 등록·공개된 축제는 날짜를 그대로 적었고, 아직 발표되지 않은 축제는 &lsquo;2027년 일정 미발표&rsquo;로
              표시했습니다. {FESTIVAL_CHECK_LINE}
            </p>
          </div>
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">자료 출처</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">
              일정·장소·좌표·홈페이지는 한국관광공사 TourAPI 4.0(공공누리 제1유형)과 주최측·지자체 공개 자료를 바탕으로
              정리했고, 교통·주차·우천 팁은 편집부가 작성했습니다.
            </p>
          </div>
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">고유 QR 코드</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">
              축제마다 페이지 주소가 다르고, QR 코드도 모두 따로 만들어 두었습니다. 각 축제 페이지에서 PNG·SVG로 내려받을 수
              있습니다.
            </p>
          </div>
        </section>

        <p className="mt-6 text-[13px] leading-relaxed text-muted">
          English basic outline:{" "}
          <Link href="/en/festivals/" className="font-bold text-gold underline underline-offset-2 hover:text-ink">
            Festival guide (EN)
          </Link>
          . {FESTIVAL_LANG_LINE}.
        </p>

        <FestivalLegalFooterBand locale="ko" />
      </div>
    </div>
  );
}

export function FestivalIndexViewEn() {
  return (
    <div>
      <FestivalLegalBar locale="en" />
      <div className="shell py-7 md:py-11">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
          <Link href="/en/" className="hover:text-ink hover:underline">
            BIZAITO TRIP
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">Festival guide</span>
        </nav>

        <header className="mt-4">
          <p className="eyebrow">Korea festival guide · 2027</p>
          <h1 className="display mt-2 max-w-[22ch] text-[32px] leading-[1.12] sm:text-[42px] md:text-[50px]">
            Korea&rsquo;s major festivals, one screen
          </h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-ink">
            A travel information guide to {festivalGuides.length} representative festivals across Korea, based on Korea Tourism
            Organization (TourAPI) public data and organizer notices. Each festival has its own QR code. This is an English
            outline — the full guide is in Korean.
          </p>
          <p className="mt-2 text-[13px] font-bold text-muted">
            This is a travel information guide, not the official organizer.
            <span className="mt-0.5 block">{FESTIVAL_LEGAL_LINE}</span>
            <span className="mt-0.5 block">{FESTIVAL_CHECK_LINE}</span>
          </p>
        </header>

        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {festivalGuides.map((guide) => (
            <li key={guide.slug} className="min-w-0">
              <Link
                href={festivalPathEn(guide.slug)}
                className="group flex h-full flex-col overflow-hidden rounded-[8px] border border-line bg-surface transition hover:border-gold"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={guide.cover}
                  alt={`${guide.nameEn} photo`}
                  width={600}
                  height={338}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/9] w-full object-cover"
                />
                <div className="p-3.5">
                  <p className="text-[11px] font-extrabold tracking-[0.08em] text-gold">
                    {guide.regionEn} · {guide.seasonKo}
                  </p>
                  <h2 className="mt-1 text-[16px] font-extrabold leading-snug text-ink group-hover:text-gold">{guide.nameEn}</h2>
                  <p className="mt-0.5 text-[12px] text-muted">{guide.name}</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                    {guide.datesConfirmed ? `${guide.startISO} ~ ${guide.endISO}` : "2027 dates not announced yet"}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[13px] text-muted">
          <Link href="/festivals/" className="font-bold text-gold underline underline-offset-2 hover:text-ink">
            한국어 전체 가이드 보기 →
          </Link>
        </p>

        <FestivalLegalFooterBand locale="en" />
      </div>
    </div>
  );
}
