"use client";

import { useState } from "react";

/**
 * 공유 버튼 — 사이트 공통 규칙대로 우측 상단의 글자 없는 원형 세 점.
 * 폰에서는 OS 공유창, 안 되면 링크 복사(순수 텍스트).
 */
export function ShareButton({
  title,
  url,
  label = "공유",
  className = "",
}: {
  title?: string;
  url?: string;
  label?: string;
  className?: string;
}) {
  const [done, setDone] = useState(false);

  async function onShare() {
    const absolute = url ? (url.startsWith("http") ? url : `${window.location.origin}${url}`) : window.location.href;
    const shareTitle = title || document.title;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareTitle, url: absolute });
        return;
      } catch {
        /* 사용자가 취소했으면 복사로 넘어간다. */
      }
    }
    try {
      await navigator.clipboard.writeText(absolute);
      setDone(true);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      window.prompt("아래 주소를 복사해 주세요", absolute);
    }
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onShare}
        aria-label={label}
        title={label}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition hover:bg-surface-2 ${className}`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="12" r="1.9" />
          <circle cx="12" cy="12" r="1.9" />
          <circle cx="19" cy="12" r="1.9" />
        </svg>
      </button>
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute right-0 top-12 z-50 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs font-semibold text-paper transition-opacity ${
          done ? "opacity-100" : "opacity-0"
        }`}
      >
        링크를 복사했어요
      </span>
    </div>
  );
}
