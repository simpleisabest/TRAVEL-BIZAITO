import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { CopyButton } from "@/components/copy-button";
import { BlogCtaCard } from "@/components/blog-cta-card";
import { BlogAeo } from "@/components/blog-aeo";
import { TRAVEL_AEO } from "@/data/post-aeo";
import { travelCtaFor, travelMidSectionIndex } from "@/data/post-cta";
import { postBySlug, postSlugs, posts } from "@/data/posts";
import { countries, getCountry } from "@/data/countries";
import { dealById, dealCopyText } from "@/data/deals";
import { getDict } from "@/i18n";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format";
import { dealUrl } from "@/lib/affiliate";

export const dynamicParams = false;

/** 본문 안의 주소를 누를 수 있는 링크로 만든다(주소가 없는 글은 출력이 같다). */
function withLinks(text: string) {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, index) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={index}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="font-extrabold underline decoration-gold underline-offset-4"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) return {};
  return {
    title: post.title.ko,
    description: post.deck.ko,
    alternates: { canonical: `/blog/${post.slug}/`, languages: { ko: `/blog/${post.slug}/` } },
    openGraph: {
      type: "article",
      title: post.title.ko,
      description: post.deck.ko,
      url: `${site.url}/blog/${post.slug}/`,
      siteName: site.name,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      images: [{ url: post.images[0], width: 1400, height: 900, alt: post.title.ko }],
    },
    twitter: { card: "summary_large_image", title: post.title.ko, description: post.deck.ko, images: [post.images[0]] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postBySlug(slug);
  if (!post) notFound();
  const dict = getDict("ko");

  const relatedCountries = post.relatedCountries.map((code) => getCountry(code)).filter(Boolean);
  const relatedDeals = post.relatedDeals.map((id) => dealById(id)).filter(Boolean);
  const nextPosts = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const bodyImages = post.images.slice(1);
  /** 글마다 다른 2단 CTA — 본문 45% 지점과 글 끝(2026-12-15 2단계). */
  const ctaSpec = travelCtaFor(post.slug, post.title.ko, post.deck.ko);
  const midSection = travelMidSectionIndex(post.sections);
  const aeo = TRAVEL_AEO[post.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title.ko,
    description: post.deck.ko,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    image: `${site.url}${post.images[0]}`,
    inLanguage: "ko",
    author: { "@type": "Organization", name: site.business.company },
    publisher: { "@type": "Organization", name: site.business.company, url: "https://bizaito.com" },
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
  };

  return (
    <PageShell locale="ko" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="relative isolate flex min-h-[380px] items-end overflow-hidden md:min-h-[460px]">
          <Image src={post.images[0]} alt={post.title.ko} fill priority sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/92 via-black/60 to-black/35" />
          <div className="shell pb-8">
            <nav aria-label="breadcrumb" className="text-[11.5px] font-semibold text-white/70">
              <Link href="/blog/" className="hover:text-white">
                {dict.blog.title}
              </Link>
            </nav>
            <p className="mt-3 text-[10.5px] font-extrabold uppercase tracking-[0.22em] text-[#f0cf94]">
              {post.category.ko} · {formatDate(post.publishedAt, "ko")}
            </p>
            <h1 className="display mt-2 max-w-[30ch] text-[30px] leading-[1.06] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] md:text-[42px]">{post.title.ko}</h1>
          </div>
        </header>

        <div className="shell grid gap-10 py-9 md:grid-cols-[1fr_300px] md:gap-14 md:py-12">
          <div className="min-w-0">
            <p className="border-l-2 border-gold pl-4 text-[15px] font-semibold leading-relaxed text-ink/90">{post.deck.ko}</p>

            <div className="body-copy mt-8">
              {post.sections.map((section, index) => (
                <section key={section.heading}>
                  <h2 className="text-[21px] font-extrabold tracking-[-0.02em]">{section.heading}</h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="mt-3">
                      {withLinks(paragraph)}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-3 space-y-1.5 border-l border-line pl-4">
                      {section.list.map((item, i) => (
                        <li key={i} className="text-[14px] leading-relaxed text-muted">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {bodyImages[index] && (
                    <div className="photo mt-5 aspect-[16/9] w-full">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={bodyImages[index]} alt={`${post.title.ko} — 사진 ${index + 2}`} loading="lazy" decoding="async" />
                    </div>
                  )}
                  {index === midSection && (
                    <BlogCtaCard slug={post.slug} title={post.title.ko} position="mid" spec={ctaSpec} />
                  )}
                </section>
              ))}
            </div>

            <p className="mt-10 border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted">{dict.blog.photoCredits}</p>

            {aeo ? <BlogAeo data={aeo} /> : null}

            {relatedDeals.length > 0 && (
              <section className="mt-8">
                <p className="eyebrow">이 글에 나온 제휴</p>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {relatedDeals.map((deal) =>
                    deal ? (
                      <li key={deal.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                        <div className="min-w-0">
                          <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold">
                            {deal.partner.ko} · {dict.deals.categories[deal.category]}
                          </p>
                          <p className="mt-0.5 text-[13.5px] font-bold">{deal.title.ko}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <CopyButton text={dealCopyText(deal, "ko")} label={dict.deals.memoTitle} copiedLabel={dict.deals.copied} compact />
                          <a
                            href={dealUrl(deal)}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className="text-[12px] font-bold text-sea hover:underline"
                          >
                            {dict.deals.open} →
                          </a>
                        </div>
                      </li>
                    ) : null,
                  )}
                </ul>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">{site.affiliateNote.ko}</p>
              </section>
            )}

            <BlogCtaCard slug={post.slug} title={post.title.ko} position="end" spec={ctaSpec} />
          </div>

          <aside className="md:sticky md:top-24 md:self-start">
            <div className="border-t border-line pt-4">
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">{dict.blog.toc}</p>
              <ol className="mt-2 space-y-1.5 text-[12.5px] text-muted">
                {post.sections.map((section, i) => (
                  <li key={section.heading} className="flex gap-2">
                    <span className="text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <span>{section.heading.replace(/^\d+\.\s*/, "")}</span>
                  </li>
                ))}
              </ol>
            </div>

            {relatedCountries.length > 0 && (
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">관련 가이드</p>
                <ul className="mt-2 space-y-2">
                  {relatedCountries.map((country) =>
                    country ? (
                      <li key={country.code}>
                        <Link href={`/ko/${country.code}/`} className="flex items-center gap-2 text-[13px] font-bold hover:text-gold">
                          
                          {country.name.ko}
                          <span className="text-[11px] font-normal text-muted">가이드</span>
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              </div>
            )}

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">바로 계산</p>
              <Link href="/ko/#plan" className="btn btn-gold mt-2 w-full !text-[13px]">
                내 조건으로 경비 계산
              </Link>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                {countries.length}개국 데이터로 항공·숙소·식비·교통·액티비티를 나눠 계산합니다.
              </p>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-line bg-surface-2/40">
        <div className="shell py-10">
          <h2 className="display text-[22px]">{dict.blog.related}</h2>
          <ul className="mt-4 grid gap-6 md:grid-cols-3">
            {nextPosts.map((next) => (
              <li key={next.slug}>
                <Link href={`/blog/${next.slug}/`} className="group block">
                  <div className="photo photo-zoom aspect-[16/10]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={next.images[0]} alt={next.title.ko} loading="lazy" decoding="async" />
                  </div>
                  <p className="mt-2.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-gold">{next.category.ko}</p>
                  <p className="mt-1 text-[14.5px] font-bold leading-snug group-hover:text-gold">{next.title.ko}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog/" className="btn btn-line mt-6">
            {dict.blog.back}
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
