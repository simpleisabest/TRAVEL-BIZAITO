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

/** 여행 칼럼 목록 하단 질문·안내(2026-12-26) — 검색·AI가 바로 답할 수 있는 질문형 요약과 주제별 표. */
const guideFaq = [
  {
    q: "여행 칼럼은 어떤 순서로 읽으면 좋나요?",
    a: "처음 해외여행을 준비한다면 여권 유효기간과 eSIM·인터넷 준비 글을 먼저 보고, 이어서 항공·숙소 예약 순서와 예산 글을 읽는 순서를 권합니다. 축제·캠핑처럼 시기에 맞는 글은 출발 한 달 전에 보면 됩니다.",
  },
  {
    q: "여행 예산은 어떻게 계산하나요?",
    a: "비자이토 트립의 경비 계산기에서 나라와 기간, 숙소 등급을 고르면 항공·숙박·식비·교통·액티비티를 항목별로 나눠 1인 기준 예상 경비를 확인할 수 있습니다. 칼럼의 예산 글도 같은 기준으로 계산한 금액을 정리한 것입니다.",
  },
  {
    q: "글에 나오는 요금과 기준은 언제 기준인가요?",
    a: "글마다 기준일을 적어 두었고 2026년 12월 기준으로 정리한 글이 많습니다. 항공권·숙소 요금과 나라별 입국 요건은 바뀔 수 있으므로 예약 전에 공식 안내를 다시 확인하세요.",
  },
];

const guideSteps = [
  { name: "서류·통신 준비", text: "여권 유효기간과 eSIM·인터넷 준비 글을 읽고 출발 전에 확인할 것을 적어 둡니다." },
  { name: "예산 계산", text: "경비 계산기에서 나라와 기간, 숙소 등급을 넣어 항목별 1인 예상 경비를 확인합니다." },
  { name: "예약 순서 정리", text: "항공·숙소 예약 순서 글을 보고 무엇을 먼저 확정할지 정합니다." },
  { name: "출발 전날 점검", text: "준비물 체크리스트와 수하물·공항 대응 글을 다시 보고 짐을 쌉니다." },
];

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

  const guideJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${site.url}/blog/#faq`,
        mainEntity: guideFaq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${site.url}/blog/#howto`,
        name: "여행 칼럼으로 여행을 준비하는 4단계",
        description: "서류·통신 준비부터 예산 계산, 예약 순서, 출발 전날 점검까지 칼럼을 활용하는 순서입니다.",
        step: guideSteps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        "@type": "Service",
        "@id": `${site.url}/blog/#service`,
        name: "비자이토 트립 여행 칼럼",
        serviceType: "여행 정보·가이드",
        description: "출발 전 준비·예산·예약·축제·캠핑을 준비 순서대로 정리한 무료 여행 가이드 모음입니다.",
      },
    ],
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

        {/* 여행 칼럼 안내 — 질문형 요약 + 주제별 표 (2026-12-26) */}
        <section className="mt-12 border-t border-line pt-8">
          <p className="eyebrow">TRAVEL COLUMN GUIDE</p>
          <h2 className="display mt-2 text-[24px] md:text-[28px]">여행 칼럼, 자주 묻는 질문</h2>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">
            비자이토 트립 여행 칼럼은 출발 전 준비부터 예산·예약·축제·캠핑까지 준비 순서대로 정리한 글 모음입니다. 2026년 12월
            기준 {posts.length}편을 주제별로 나눠 두었습니다.
          </p>
          <div className="mt-6 grid gap-5">
            {guideFaq.map((item) => (
              <div key={item.q}>
                <h3 className="text-[16px] font-bold">{item.q}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px]">
              <caption className="pb-2 text-left text-[13px] font-bold text-muted">
                2026년 12월 기준 · 여행 칼럼 주제별 안내
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th className="py-2 pr-3 font-bold" scope="col">
                    주제
                  </th>
                  <th className="py-2 pr-3 font-bold" scope="col">
                    다루는 내용
                  </th>
                  <th className="py-2 font-bold" scope="col">
                    먼저 읽기 좋은 글
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line">
                  <td className="py-2 pr-3 font-bold">여행 준비</td>
                  <td className="py-2 pr-3">여권 유효기간, eSIM·유심·로밍, 아이 동반 여행, 수하물 지연 대응</td>
                  <td className="py-2">
                    <Link className="underline" href="/blog/passport-validity-six-months-reissue/">
                      여권 유효기간 6개월 규칙
                    </Link>
                  </td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-2 pr-3 font-bold">예산·예약</td>
                  <td className="py-2 pr-3">항목별 1인 경비 계산, 항공·숙소 예약 순서</td>
                  <td className="py-2">
                    <Link className="underline" href="/blog/booking-order/">
                      항공·숙소·투어 예약 순서
                    </Link>
                  </td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-2 pr-3 font-bold">축제·캠핑</td>
                  <td className="py-2 pr-3">월별 축제 달력, 동계 캠핑 장비와 철수 시간</td>
                  <td className="py-2">
                    <Link className="underline" href="/blog/festival-calendar/">
                      축제 달력 1월~12월
                    </Link>
                  </td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-2 pr-3 font-bold">국내 걷기</td>
                  <td className="py-2 pr-3">코리아둘레길 4,500km 284코스, DMZ 평화의 길 예약</td>
                  <td className="py-2">
                    <Link className="underline" href="/blog/korea-dulle-trail-4500km-complete-guide/">
                      코리아둘레길 완전 가이드
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-bold">안전·보험</td>
                  <td className="py-2 pr-3">수하물 분실 보상, 해외에서 아플 때 첫 대응</td>
                  <td className="py-2">
                    <Link className="underline" href="/blog/baggage-delay-lost-airport-pir-steps/">
                      수하물 지연 PIR 접수
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd).replaceAll("<", "\\u003c") }}
          />
        </section>

        <p className="mt-12 border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted">{dict.blog.photoCredits}</p>
      </div>
    </PageShell>
  );
}
