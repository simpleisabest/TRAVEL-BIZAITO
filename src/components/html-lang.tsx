"use client";

import { useEffect } from "react";

/** 정적 내보내기에서는 페이지별 <html lang> 을 서버에서 못 바꾸므로 클라이언트에서 맞춘다. */
export function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    if (document.documentElement.lang !== lang) document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
