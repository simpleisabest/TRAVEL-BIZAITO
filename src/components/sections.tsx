import Link from "next/link";
import type { Country } from "@/data/countries";
import type { Deal } from "@/data/deals";
import { dealCopyText } from "@/data/deals";
import type { Festival } from "@/data/festivals";
import type { Post } from "@/data/posts";
import type { Dictionary, Locale } from "@/i18n";
import { formatKrwShort, monthLabel } from "@/lib/format";
import { CopyButton } from "@/components/copy-button";
import { site } from "@/config/site";
import { dealUrl } from "@/lib/affiliate";

export function SectionHead({
  eyebrow,
  title,
  desc,
  href,
  hrefLabel,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-2 text-[26px] md:text-[34px]">{title}</h2>
        {desc && <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{desc}</p>}
      </div>
      {href && hrefLabel && (
        <Link href={href} className="shrink-0 text-[13px] font-bold text-gold hover:underline">
          {hrefLabel} →
        </Link>
      )}
    </div>
  );
}

/** 2열(모바일)~4열 포토 카드 그리드 — 여행 플랫폼 기본형 */
export function CountryGrid({ locale, countries }: { locale: Locale; countries: readonly Country[] }) {
  return (
    <ul className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {countries.map((country) => (
        <li key={country.code}>
          <Link href={`/${locale}/${country.code}/`} className="group block">
            <div className="photo photo-zoom aspect-[4/5] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={country.photos[0]}
                alt={`${country.name[locale]} — ${country.capital[locale]}`}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-white/85 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]">
                  {country.nameLocal}
                </p>
                <p className="mt-1 text-[16px] font-extrabold leading-tight text-white">{country.name[locale]}</p>
                <p className="mt-1 line-clamp-1 text-[11.5px] text-white/75">{country.tagline[locale]}</p>
              </div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 가로 스크롤 여행지 피드 */
export function DestinationFeed({
  locale,
  dict,
  countries,
  month,
}: {
  locale: Locale;
  dict: Dictionary;
  countries: readonly Country[];
  month: number;
}) {
  const ordered = [...countries].sort((a, b) => {
    const sa = a.bestMonths.includes(month) ? 1 : 0;
    const sb = b.bestMonths.includes(month) ? 1 : 0;
    return sb - sa || a.name.ko.localeCompare(b.name.ko);
  });
  return (
    <div className="feed -mx-4 mt-6 px-4 md:mx-0 md:px-0">
      {ordered.map((country) => {
        const est = 4 * (country.budget.lodging + country.budget.food + country.budget.transport + country.budget.activity) + country.budget.flight;
        const season = country.bestMonths.includes(month);
        return (
          <Link key={country.code} href={`/${locale}/${country.code}/`} className="group w-[210px] md:w-[248px]">
            <div className="photo photo-zoom aspect-[3/4] w-full">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={country.photos[1] ?? country.photos[0]} alt={country.name[locale]} loading="lazy" decoding="async" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              {season && (
                <span className="absolute left-2 top-2 bg-gold px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                  {monthLabel(month, locale)}
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 p-2.5">
                <p className="text-[15px] font-extrabold leading-tight text-white">{country.name[locale]}</p>
                <p className="mt-0.5 text-[11px] text-white/75">
                  {dict.guides.fromBudget} · {formatKrwShort(est, locale)}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/** 할인·제휴 가로 스크롤 피드(원클릭 순수 텍스트 복사) */
export function DealsFeed({ locale, dict, deals }: { locale: Locale; dict: Dictionary; deals: readonly Deal[] }) {
  return (
    <div className="feed -mx-4 mt-6 px-4 md:mx-0 md:px-0">
      {deals.map((deal) => (
        <article key={deal.id} className="panel flex w-[290px] flex-col p-4 md:w-[320px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">
              {dict.deals.categories[deal.category]}
            </span>
            <span className="tag">{deal.partner[locale]}</span>
          </div>
          <h3 className="mt-2 line-clamp-2 text-[15px] font-extrabold leading-snug">{deal.title[locale]}</h3>
          <p className="mt-1.5 line-clamp-3 flex-1 text-[12.5px] leading-relaxed text-muted">{deal.benefit[locale]}</p>
          <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
            <a href={dealUrl(deal)} target="_blank" rel="noopener noreferrer sponsored" className="btn btn-ink !min-h-9 !px-3 !text-[12px]">
              {dict.deals.open}
            </a>
            <CopyButton text={dealCopyText(deal, locale)} label={dict.deals.copy} copiedLabel={dict.deals.copied} compact />
          </div>
        </article>
      ))}
    </div>
  );
}

/** 축제·캠핑 달력 스트립 */
export function FestivalStrip({
  locale,
  festivals,
  month,
}: {
  locale: Locale;
  festivals: readonly Festival[];
  month: number;
}) {
  const next = [month, month + 1 > 12 ? 1 : month + 1, month + 2 > 12 ? month + 1 - 12 : month + 2];
  const rows = next.flatMap((m) =>
    festivals.filter((f) => f.months.includes(m)).map((f) => ({ month: m, festival: f })),
  );
  return (
    <ul className="mt-6 divide-y divide-line border-y border-line">
      {rows.slice(0, 6).map(({ month: m, festival }) => (
        <li key={`${m}-${festival.id}`}>
          <Link href={`/${locale}/events/`} className="group grid grid-cols-[52px_1fr_auto] items-center gap-3 py-3.5 md:grid-cols-[64px_1fr_auto]">
            <span className="text-[13px] font-extrabold uppercase tracking-[0.06em] text-gold">{monthLabel(m, locale)}</span>
            <span className="min-w-0">
              <span className="block truncate text-[14.5px] font-bold group-hover:text-gold">{festival.name[locale]}</span>
              <span className="mt-0.5 block truncate text-[12px] text-muted">
                {festival.place[locale]} · {festival.period[locale]}
              </span>
            </span>
            <span className="text-[14px] text-muted" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** 블로그 피드 */
export function BlogFeed({ locale, dict, posts }: { locale: Locale; dict: Dictionary; posts: readonly Post[] }) {
  return (
    <div className="mt-7 grid gap-6 md:grid-cols-3">
      {posts.slice(0, 3).map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}/`} className="group block">
          <div className="photo photo-zoom aspect-[16/10] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.images[0]} alt={post.title[locale]} loading="lazy" decoding="async" />
          </div>
          <p className="mt-3 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">{post.category[locale]}</p>
          <h3 className="mt-1.5 text-[17px] font-extrabold leading-snug tracking-[-0.02em] group-hover:text-gold">
            {post.title[locale]}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted">{post.deck[locale]}</p>
          <p className="mt-2 text-[11.5px] text-muted">
            {post.publishedAt} · {post.minutes}
            {dict.blog.minutes}
          </p>
        </Link>
      ))}
    </div>
  );
}

/** 스폰서·광고 슬롯(0원 준비). 비어 있는 상태를 숨기지 않고 그대로 보여 준다. */
export function SponsorSlot({ dict }: { dict: Dictionary }) {
  return (
    <aside className="border-y border-line bg-surface-2/60">
      <div className="shell flex flex-col gap-4 py-7 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">{dict.sponsor.label}</p>
          <p className="mt-2 text-[15px] font-extrabold">{dict.sponsor.title}</p>
          <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-muted">{dict.sponsor.body}</p>
        </div>
        <a href={`mailto:${site.business.email}?subject=${encodeURIComponent("광고·제휴 문의 (travel.bizaito.com)")}`} className="btn btn-line shrink-0">
          {dict.sponsor.cta}
        </a>
      </div>
    </aside>
  );
}

/** ⑪ FAQ */
export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <div className="mt-6 divide-y divide-line border-y border-line">
      {dict.faq.items.map((item) => (
        <details key={item.q} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[14.5px] font-bold">
            {item.q}
            <span className="text-gold transition group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-2.5 max-w-3xl text-[13.5px] leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
