"use client";

import { useEffect } from "react";

/** PWA 서비스워커 등록. 실패해도 사이트 동작에는 영향이 없다. */
export function PwaRegister() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    if (window.location.protocol !== "https:" && window.location.hostname !== "localhost") return;
    const timer = window.setTimeout(() => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* 등록 실패는 무시한다. */
      });
    }, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
