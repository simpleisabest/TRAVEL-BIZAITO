import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { LoginCard } from "@/components/login-card";
import { getDict } from "@/i18n";

export const metadata: Metadata = {
  title: "로그인 · 회원가입",
  description: "비자이토 트립 계정은 구글·애플·이메일 세 가지로만 엽니다. 지금은 로그인 없이 모든 기능을 쓸 수 있습니다.",
  alternates: { canonical: "/login/" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  const dict = getDict("ko");
  return (
    <PageShell locale="ko" dict={dict}>
      <div className="shell grid gap-10 py-12 md:grid-cols-[1fr_1.1fr] md:gap-16 md:py-16">
        <div>
          <p className="eyebrow">{dict.login.step}</p>
          <h1 className="display mt-2 max-w-[18ch] text-[32px] md:text-[40px]">{dict.login.title}</h1>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">{dict.login.subtitle}</p>
          <div className="mt-6 border-t border-line pt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold">이런 걸 저장할 수 있게 됩니다</p>
            <ul className="mt-2 space-y-1.5 text-[13px] text-muted">
              <li>· 여행 조건(출발·도착·일수·스타일)을 기기 간에 이어서</li>
              <li>· 체크리스트 진행 상태</li>
              <li>· 저장한 일정과 나중에 볼 제휴</li>
            </ul>
          </div>
        </div>
        <LoginCard dict={dict} locale="ko" />
      </div>
    </PageShell>
  );
}
