import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-gold">404</p>
      <h1 className="display mt-3 text-[30px]">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-muted">
        주소가 바뀌었거나 아직 없는 페이지입니다. 나라별 가이드나 블로그에서 다시 찾아보세요.
      </p>
      <div className="mt-6 flex gap-2">
        <Link href="/" className="btn btn-gold">
          홈으로
        </Link>
        <Link href="/ko/guides/" className="btn btn-line">
          나라별 가이드
        </Link>
      </div>
    </main>
  );
}
