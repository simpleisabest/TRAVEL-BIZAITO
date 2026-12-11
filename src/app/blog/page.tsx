import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { posts } from "@/data/posts";
import { getDict } from "@/i18n";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "여행 칼럼 — 예산·예약·축제·캠핑",
  description:
    "겨울 여행지 선택부터 일본 예산 계산, 예약 순서, 동계 캠핑 장비, 축제 달력까지 — 실제로 준비할 때 필요한 순서로 쓴 여행 칼럼입니다.",
  alternates: { canonical: "/blog/", languages: { ko: "/blog/" } },
  openGraph: {
    type: "website",
    title: "여행 칼럼 — 비자이토 트립",
    description: "예산·예약·축제·캠핑을 준비 순서대로 정리한 여행 칼럼.",
    url: `${site.url}/blog/`,
    images: [{ url: posts[0].images[0], width: 1400, height: 900, alt: posts[0].title.ko }],
  },
};

export default function BlogIndexPage() {
  const dict = getDict("ko");
  const [lead, ...rest] = posts;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "비자이토 트립 여행 칼럼",
    url: `${site.url}/blog/`,
    inLanguage: "ko",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title.ko,
      datePublished: post.publishedAt,
      url: `${site.url}/blog/${post.slug}/`,
      image: `${site.url}${post.images[0]}`,
    })),
  };

  return (
    <PageShell locale="ko" dict={dict}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="shell py-10 md:py-14">
        <p className="eyebrow">{dict.blog.step}</p>
        <h1 className="display mt-2 max-w-[24ch] text-[34px] md:text-[46px]">{dict.blog.title}</h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{dict.blog.subtitle}</p>

        {/* 대표 글 */}
        <Link href={`/blog/${lead.slug}/`} className="group mt-8 grid gap-5 border-y border-line py-6 md:grid-cols-[1.15fr_1fr] md:gap-10">
          <div className="photo photo-zoom aspect-[16/10] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lead.images[0]} alt={lead.title.ko} />
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-gold">
              {lead.category.ko} · {lead.publishedAt}
            </p>
            <h2 className="display mt-2 text-[26px] leading-tight group-hover:text-gold md:text-[32px]">{lead.title.ko}</h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{lead.deck.ko}</p>
            <p className="mt-3 text-[12px] font-bold text-gold">
              {dict.blog.readMore} · {lead.minutes}
              {dict.blog.minutes}
            </p>
          </div>
        </Link>

        <ul className="mt-2 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}/`} className="group block">
                <div className="photo photo-zoom aspect-[16/10] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.images[0]} alt={post.title.ko} loading="lazy" decoding="async" />
                </div>
                <p className="mt-3 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">
                  {post.category.ko} · {post.publishedAt}
                </p>
                <h2 className="mt-1.5 text-[17.5px] font-extrabold leading-snug tracking-[-0.02em] group-hover:text-gold">
                  {post.title.ko}
                </h2>
                <p className="mt-1.5 line-clamp-3 text-[12.5px] leading-relaxed text-muted">{post.deck.ko}</p>
                <p className="mt-2 text-[11.5px] text-muted">
                  {post.minutes}
                  {dict.blog.minutes}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-12 border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted">{dict.blog.photoCredits}</p>
      </div>
    </PageShell>
  );
}
