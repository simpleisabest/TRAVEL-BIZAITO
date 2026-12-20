"use client";

import { useCallback } from "react";

type DolpinyCallButtonProps = {
  /** 버튼 앞에 붙는 사이트 이름 (예: 비자이토 트립 → "비자이토 트립 안내봇 돌피니 호출하기") */
  siteName: string;
  className?: string;
};

/**
 * 2026-12-20 대표님 지시 — 공개 전화번호(0507-0179-3889) 바로 옆에 놓는 고대비 버튼.
 * 누르면 이 사이트의 돌피니 안내봇(window.dolphiny.open)이 바로 열린다.
 */
export function DolpinyCallButton({ siteName, className }: DolpinyCallButtonProps) {
  const open = useCallback(() => {
    const w = (window as unknown as { dolphiny?: { open?: () => void } }).dolphiny;
    if (w && typeof w.open === "function") {
      w.open();
      return;
    }
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      const again = (window as unknown as { dolphiny?: { open?: () => void } }).dolphiny;
      if (again && typeof again.open === "function") {
        window.clearInterval(timer);
        again.open();
      } else if (tries >= 12) {
        window.clearInterval(timer);
      }
    }, 250);
  }, []);

  return (
    <button
      type="button"
      onClick={open}
      data-cta="dolphiny-call"
      className={
        "inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0b2a6b] px-3.5 py-2 text-[14px] font-extrabold leading-tight text-white shadow-[0_4px_14px_rgba(11,42,107,0.28)] transition hover:bg-[#123a8c] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" +
        (className ? ` ${className}` : "")
      }
    >
      <span aria-hidden="true">🐬</span>
      <span>{siteName} 안내봇 돌피니 호출하기</span>
    </button>
  );
}
