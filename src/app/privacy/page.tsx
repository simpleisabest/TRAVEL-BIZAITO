import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { getDict } from "@/i18n";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "비자이토 트립의 개인정보처리방침 — 서버로 수집하는 개인정보가 없고, 여행 조건은 브라우저에만 저장됩니다.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  const dict = getDict("ko");
  return (
    <PageShell locale="ko" dict={dict}>
      <div className="shell max-w-3xl py-12 md:py-16">
        <p className="eyebrow">Privacy</p>
        <h1 className="display mt-2 text-[32px] md:text-[40px]">개인정보처리방침</h1>
        <p className="mt-2 text-[12.5px] text-muted">시행일 2026년 12월 8일</p>

        <div className="body-copy mt-8 text-[15px]">
          <h2 className="mt-2 text-[20px] font-extrabold">1. 수집하는 개인정보</h2>
          <p>
            비자이토 트립은 회원가입·로그인 없이 이용할 수 있으며, 서버로 개인정보를 전송하거나 저장하지 않습니다.
            이름·전화번호·이메일을 입력받는 칸은 사이트 안에 없습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">2. 브라우저에만 저장되는 정보</h2>
          <p>다음 정보는 이용자의 기기(브라우저 로컬 저장소)에만 남고, 외부로 전송되지 않습니다.</p>
          <ul className="mt-2 space-y-1.5 border-l border-line pl-4 text-[14px] text-muted">
            <li>· 여행 조건(출발·도착·일수·인원·스타일·관심 테마)</li>
            <li>· 출발 전 체크리스트 체크 상태</li>
            <li>· 화면 테마(라이트·다크) 선택</li>
          </ul>
          <p className="mt-3">
            이 값은 브라우저 설정에서 사이트 데이터를 지우면 함께 삭제됩니다. 서버에 사본이 없으므로 복구되지 않습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">3. 쿠키와 분석 도구</h2>
          <p>
            자체 쿠키를 사용하지 않습니다. 방문자 분석 도구(구글 애널리틱스 등)도 넣지 않았습니다. 다만 정적 호스팅
            사업자(Cloudflare)는 서비스 운영을 위해 접속 기록을 처리할 수 있으며, 이는 해당 사업자의 정책을 따릅니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">4. 제휴 링크를 눌렀을 때</h2>
          <p>
            항공·숙소·액티비티 링크는 제휴처의 웹사이트로 이동합니다. 이동한 뒤에는 그 사이트의 개인정보처리방침이
            적용됩니다. 예약 과정에서 입력하는 이름·여권 정보·결제 정보는 제휴처가 처리하며, 비자이토는 이를 받지
            않습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">5. 이메일로 문의하신 경우</h2>
          <p>
            {site.business.email} 로 보내신 내용은 문의 응대 목적으로만 확인하고, 응대가 끝나면 필요한 기간 뒤
            삭제합니다. 광고·제휴 문의도 같은 기준을 따릅니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">6. 아동의 개인정보</h2>
          <p>
            이 사이트는 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 별도로 수집하지 않습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">7. 이용자의 권리</h2>
          <p>
            브라우저에 저장된 정보는 이용자가 직접 삭제할 수 있습니다. 사이트 안의 “체크 초기화” 버튼으로 체크리스트를,
            브라우저 설정에서 사이트 데이터 삭제로 전체를 지울 수 있습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">8. 방침 변경</h2>
          <p>
            내용이 바뀌면 이 화면에 변경 사항과 시행일을 적어 공지합니다. 계정 기능이 열려 개인정보를 서버에 저장하게
            되는 경우에는 시행 전에 수집 항목과 보유 기간을 이 방침에 먼저 적습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">9. 개인정보 보호책임자와 문의처</h2>
          <p>
            {site.business.company} · 대표 {site.business.owner}
            <br />
            개인정보 보호책임자: {site.business.owner} (대표) · 연락처 {site.business.phone}
            <br />
            {site.business.address}
            <br />
            이메일{" "}
            <a href={`mailto:${site.business.email}`} className="font-bold text-sea hover:underline">
              {site.business.email}
            </a>
          </p>
        </div>
      </div>
    </PageShell>
  );
}
