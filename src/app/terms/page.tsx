import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getDict } from "@/i18n";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "이용약관",
  description: "비자이토 트립 이용약관 — 정보의 성격, 예약 계약의 당사자, 책임 범위를 정리했습니다.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  const dict = getDict("ko");
  return (
    <PageShell locale="ko" dict={dict}>
      <div className="shell max-w-3xl py-12 md:py-16">
        <p className="eyebrow">Terms</p>
        <h1 className="display mt-2 text-[32px] md:text-[40px]">이용약관</h1>
        <p className="mt-2 text-[12.5px] text-muted">시행일 2026년 12월 8일</p>

        <div className="body-copy mt-8 text-[15px]">
          <h2 className="mt-2 text-[20px] font-extrabold">1. 목적</h2>
          <p>
            이 약관은 {site.business.company}(이하 “운영자”)가 운영하는 {site.domain} (이하 “사이트”)의 이용 조건과
            운영자·이용자의 책임을 정합니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">2. 서비스의 내용</h2>
          <p>
            사이트는 여행지 정보, 예상 경비 계산, 날짜별 일정 초안, 축제·캠핑 정보, 제휴처 링크를 무료로 제공합니다.
            운영자는 서비스 내용을 변경하거나 중단할 수 있으며, 중대한 변경은 사이트에 미리 공지합니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">3. 정보의 성격과 한계</h2>
          <p>
            사이트의 예상 경비·일정·소요 시간은 참고용 추정치입니다. 항공권 요금, 숙소 가격, 환율, 운영 시간, 입국
            규정은 수시로 바뀌며, 운영자는 그 정확성을 보증하지 않습니다. 예약·출발 전에 반드시 항공사·숙소·대사관 등
            공식 안내를 확인해 주세요.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">4. 예약 계약의 당사자</h2>
          <p>
            사이트는 여행 상품을 직접 판매하지 않습니다. 제휴 링크를 통해 이동한 제휴처에서 예약이 이루어지는 경우,
            그 계약의 당사자는 이용자와 해당 제휴처입니다. 결제·취소·환불·일정 변경은 제휴처의 약관을 따릅니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">5. 제휴 및 광고</h2>
          <p>
            사이트의 항공·숙소·액티비티 링크는 제휴 프로그램을 통해 연결되며, 예약이 이루어지면 운영자가 수수료를 받을
            수 있습니다. 광고·제휴 사실은 화면에 표시합니다. 자세한 내용은{" "}
            <Link href="/disclosure/" className="font-bold text-sea hover:underline">
              제휴 고지
            </Link>
            에 있습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">6. 이용자의 의무</h2>
          <ul className="mt-2 space-y-1.5 border-l border-line pl-4 text-[14px] text-muted">
            <li>· 사이트의 정보를 자동화된 방법으로 대량 수집하는 행위</li>
            <li>· 사이트를 통해 얻은 정보를 사실과 다르게 편집해 유포하는 행위</li>
            <li>· 서비스 운영을 방해하는 행위</li>
          </ul>
          <p className="mt-3">위 행위로 문제가 생기면 운영자는 이용을 제한할 수 있습니다.</p>

          <h2 className="mt-8 text-[20px] font-extrabold">7. 지식재산권</h2>
          <p>
            사이트의 글과 편집물에 대한 권리는 운영자에게 있습니다. 사진은 위키미디어 공용의 퍼블릭 도메인·CC0
            이미지를 사용하며, 각 이미지의 라이선스는 해당 저장소의 조건을 따릅니다. 사진을 재사용하려면 원 출처의
            라이선스를 직접 확인해 주세요.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">8. 책임의 범위</h2>
          <p>
            운영자는 사이트 정보를 이용해 내린 결정과 그 결과에 대해 책임을 지지 않습니다. 다만 운영자의 고의 또는
            중대한 과실로 이용자에게 손해가 발생한 경우에는 관련 법령이 정한 범위에서 책임을 집니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">9. 준거법 및 관할</h2>
          <p>이 약관은 대한민국 법률에 따르며, 분쟁이 생기면 관련 법령이 정한 절차에 따릅니다.</p>

          <h2 className="mt-8 text-[20px] font-extrabold">10. 문의</h2>
          <p>
            {site.business.company} · 대표 {site.business.owner} · 사업자등록번호 {site.business.businessNumber} ·{" "}
            {site.business.mailOrderNumber}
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
