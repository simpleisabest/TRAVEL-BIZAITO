import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "오프라인",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold">Offline</p>
      <h1 className="display mt-3 text-[28px]">오프라인 상태입니다</h1>
      <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
        연결이 끊겼습니다. 저장해 둔 페이지는 연결되면 다시 열립니다.
      </p>
      <Link href="/" className="btn btn-gold mt-6">
        홈으로
      </Link>
    </main>
  );
}
