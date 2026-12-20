import Link from "next/link";
import { PlaceLegalBar, PlaceLegalFooterBand } from "@/components/place-legal";
import { PlaceFilter, type PlaceCardItem } from "@/components/place-filter";
import { HOTSPOT_CHECK_LINE, HOTSPOT_LANG_LINE, HOTSPOT_LEGAL_LINE } from "@/config/hotspots";
import { hubFor, type PlaceHubEntry } from "@/data/place-categories";
import type { PlaceCategory, PlaceGuide } from "@/data/place-guide";

function toCardItem(guide: PlaceGuide): PlaceCardItem {
  return {
    slug: guide.slug,
    name: guide.name,
    nameEn: guide.nameEn,
    region: guide.region,
    regionGroup: guide.regionGroup,
    typeLabel: guide.typeLabel,
    typeGroup: guide.typeGroup,
    tagline: guide.tagline,
    cover: guide.cover,
    address: guide.address,
    hours: guide.hours,
  };
}

export function PlaceIndexView({ category }: { category: PlaceCategory }) {
  const hub: PlaceHubEntry = hubFor(category);
  const copy = hub.ko;
  const guides = hub.guides;
  const items = guides.map(toCardItem);
  const regions = hub.regions.filter((region) => guides.some((guide) => guide.regionGroup === region));
  const typeGroups = hub.typeGroups.filter((group) => guides.some((guide) => guide.typeGroup === group));
  const regionCounts = regions.map((region) => ({
    region,
    count: guides.filter((guide) => guide.regionGroup === region).length,
  }));
  const typeCounts = typeGroups.map((group) => ({
    group,
    count: guides.filter((guide) => guide.typeGroup === group).length,
  }));

  return (
    <div>
      <PlaceLegalBar locale="ko" />
      <div className="shell py-7 md:py-11">
        <nav aria-label="현재 위치" className="flex items-center gap-1.5 text-[12px] text-muted">
          <Link href="/ko/" className="hover:text-ink hover:underline">
            비자이토 트립
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{copy.crumb}</span>
        </nav>

        <header className="mt-4">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 className="display mt-2 max-w-[24ch] text-[32px] leading-[1.12] sm:text-[42px] md:text-[54px]">{copy.h1}</h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-ink md:text-[16.5px]">{copy.intro}</p>
          <p className="mt-2 text-[13px] font-bold text-muted">{HOTSPOT_LEGAL_LINE}</p>
        </header>

        <section aria-label="수록 현황" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{guides.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">{copy.statLabels[0]}</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{regions.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">{copy.statLabels[1]}</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{typeGroups.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">{copy.statLabels[2]}</p>
          </div>
          <div className="rounded-[8px] border border-line bg-surface px-4 py-3">
            <p className="text-[26px] font-extrabold leading-none text-ink">{guides.length}</p>
            <p className="mt-1 text-[12px] font-bold text-muted">{copy.statLabels[3]}</p>
          </div>
        </section>
        <p className="mt-2 text-[12px] font-semibold text-muted">
          {regionCounts.map((entry) => `${entry.region} ${entry.count}곳`).join(" · ")} ·{" "}
          {typeCounts.map((entry) => `${entry.group} ${entry.count}곳`).join(" · ")}
        </p>

        <PlaceFilter category={category} items={items} regions={regions} typeGroups={typeGroups} copy={copy} />

        <section className="mt-10 grid gap-3 md:grid-cols-3">
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">{copy.hoursTitle}</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">{copy.hoursBody}</p>
          </div>
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">{copy.sourceTitle}</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">{copy.sourceBody}</p>
          </div>
          <div className="panel min-w-0 p-4">
            <h2 className="text-[14px] font-extrabold text-gold">{copy.qrTitle}</h2>
            <p className="mt-1.5 text-[13.5px] leading-[1.8] text-ink">{copy.qrBody}</p>
          </div>
        </section>

        <p className="mt-6 text-[13px] leading-relaxed text-muted">
          {copy.enLinkLabel.split(":")[0]}:{" "}
          <Link href={`/en/${category}/`} className="font-bold text-gold underline underline-offset-2 hover:text-ink">
            {copy.enLinkLabel.split(":").slice(1).join(":").trim()}
          </Link>
          . {HOTSPOT_LANG_LINE}.
        </p>
        <p className="mt-2 text-[12.5px] font-extrabold leading-relaxed text-ink">{HOTSPOT_CHECK_LINE}</p>

        <PlaceLegalFooterBand locale="ko" />
      </div>
    </div>
  );
}

export function PlaceIndexViewEn({ category }: { category: PlaceCategory }) {
  const hub = hubFor(category);
  const copy = hub.en;
  const guides = hub.guides;

  return (
    <div>
      <PlaceLegalBar locale="en" />
      <div className="shell py-7 md:py-11">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
          <Link href="/en/" className="hover:text-ink hover:underline">
            BIZAITO TRIP
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{copy.crumb}</span>
        </nav>

        <header className="mt-4">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 className="display mt-2 max-w-[22ch] text-[32px] leading-[1.12] sm:text-[42px] md:text-[50px]">{copy.h1}</h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-[1.8] text-ink">{copy.intro}</p>
          <p className="mt-2 text-[13px] font-bold text-muted">
            This is a visitor information guide, not the official operator.
            <span className="mt-0.5 block">{HOTSPOT_LEGAL_LINE}</span>
            <span className="mt-0.5 block">{HOTSPOT_CHECK_LINE}</span>
          </p>
        </header>

        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <li key={guide.slug} className="min-w-0">
              <Link
                href={`/en/${category}/${guide.slug}/`}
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
                    {guide.regionEn} · {guide.typeLabel}
                  </p>
                  <h2 className="mt-1 text-[15.5px] font-extrabold leading-snug text-ink group-hover:text-gold">{guide.nameEn}</h2>
                  <p className="mt-0.5 break-words text-[12px] text-muted">{guide.name}</p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{guide.address}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[13px] text-muted">
          <Link href={`/${category}/`} className="font-bold text-gold underline underline-offset-2 hover:text-ink">
            {copy.enLinkLabel}
          </Link>
        </p>

        <PlaceLegalFooterBand locale="en" />
      </div>
    </div>
  );
}
