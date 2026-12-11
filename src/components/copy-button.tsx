"use client";

import { useState } from "react";

/**
 * 순수 텍스트 복사 버튼.
 * 클립보드에 들어가는 값은 마크다운 기호(#, *, _, `, >)가 없는 문자열만이다.
 */
export function CopyButton({
  text,
  label,
  copiedLabel = "복사했어요",
  className = "btn btn-line",
  compact = false,
}: {
  text: string;
  label: string;
  copiedLabel?: string;
  className?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const payload = sanitize(text);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(payload);
      } else {
        const area = document.createElement("textarea");
        area.value = payload;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("아래 내용을 복사해 주세요", payload);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`${className} ${compact ? "!min-h-9 !px-3 !text-[12.5px]" : ""}`}
      aria-live="polite"
    >
      {copied ? (
        copiedLabel
      ) : (
        <>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="1.6" />
            <path d="M6.5 15H5.4A1.4 1.4 0 0 1 4 13.6V5.4A1.4 1.4 0 0 1 5.4 4h8.2A1.4 1.4 0 0 1 15 5.4V6.5" strokeLinecap="round" />
          </svg>
          {label}
        </>
      )}
    </button>
  );
}

/** 복사 직전 한 번 더 기호를 걷어낸다(붙여넣었을 때 별표·샵이 따라붙지 않게). */
export function sanitize(input: string): string {
  return input
    .replace(/[*_`#>~|]/g, "")
    .replace(/\[([^\]]*)\]\(([^)]*)\)/g, "$1 $2")
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
