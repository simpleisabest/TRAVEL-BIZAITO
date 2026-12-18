"use client";

import Link from "next/link";
import { useState } from "react";

import { travelCtaHref, travelCtaKey, type TravelCtaSpec } from "@/data/post-cta";

/**
 * 여행 블로그 2단 CTA 카드 (2026-12-15).
 *
 *  · 본문 45% 지점(mid)과 글 끝(end)에서, 그 글의 금액·조건을 인용한 질문 + 행동 버튼
 *  · 카드마다 '내 조건 1줄 요약' 순수 텍스트 복사와 카톡·문자 보내기 — 재방문·공유 유도
 *  · 색은 사이트 토큰(--gold·--sea·--surface·--ink)만 써서 라이트 기본 / 다크 토글이 그대로 따라간다
 */
export function BlogCtaCard({
  slug,
  title,
  position,
  spec,
}: {
  slug: string;
  title: string;
  position: "mid" | "end";
  spec: TravelCtaSpec;
}) {
  const block = spec[position];
  const [status, setStatus] = useState<"" | "copied" | "shared" | "failed">("");
  const shareText = `${spec.summary}\n\n${title}\nhttps://travel.bizaito.com/blog/${slug}/`;

  async function copySummary() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const area = document.createElement("textarea");
        area.value = shareText;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setStatus("copied");
      window.setTimeout(() => setStatus(""), 1800);
    } catch {
      setStatus("failed");
    }
  }

  async function shareKakao() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: spec.summary, url: `https://travel.bizaito.com/blog/${slug}/` });
        setStatus("shared");
        window.setTimeout(() => setStatus(""), 1800);
        return;
      } catch {
        /* 취소·미지원 → 복사로 넘어간다 */
      }
    }
    await copySummary();
  }

  return (
    <aside
      aria-label={position === "mid" ? "본문 중간 경비 계산 안내" : "이 글의 경비 계산 안내"}
      className={`${position === "mid" ? "my-8" : "mt-8"} rounded-2xl border border-gold/40 bg-surface p-4 shadow-[var(--shadow-lift)] sm:p-5`}
    >
      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-gold">{block.kicker}</p>
      <p className="mt-1.5 break-keep text-[17px] font-extrabold leading-[1.42] tracking-[-0.01em] text-ink sm:text-[18px]">
        {block.hook}
      </p>
      <p className="mt-1.5 break-keep text-[13.5px] leading-[1.75] text-muted">{block.body}</p>

      <div className="mt-3.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Link
          href={travelCtaHref(block.target)}
          data-cta={travelCtaKey(position, slug, block.target)}
          className="btn btn-gold w-full !text-[13.5px] sm:w-auto"
        >
          <span className="break-keep">{block.action}</span>
          <span aria-hidden>→</span>
        </Link>
        {block.alt ? (
          <Link
            href={travelCtaHref(block.alt.target)}
            data-cta={travelCtaKey(position, slug, block.alt.target)}
            className="btn btn-line w-full !text-[12.5px] sm:w-auto"
          >
            <span className="break-keep">{block.alt.label}</span>
          </Link>
        ) : null}
      </div>

      <div className="mt-3.5 flex flex-col gap-2 border-t border-line pt-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => void copySummary()}
          data-cta={`travel:${position}:${slug}:copy`}
          className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-line bg-surface-2 px-3.5 text-[12.5px] font-extrabold text-ink"
        >
          {status === "copied" ? "복사했어요" : "내 조건 1줄 요약 복사"}
        </button>
        <button
          type="button"
          onClick={() => void shareKakao()}
          data-cta={`travel:${position}:${slug}:share`}
          className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#FEE500] px-3.5 text-[12.5px] font-extrabold text-[#191600]"
        >
          {status === "shared" ? "보냈어요" : "카톡·문자로 보내기"}
        </button>
      </div>
      <p className="mt-2 break-keep text-[11.5px] leading-relaxed text-muted">
        {status === "failed" ? "복사가 안 되면 아래 문구를 길게 눌러 복사해 주세요." : spec.summary}
      </p>
    </aside>
  );
}
