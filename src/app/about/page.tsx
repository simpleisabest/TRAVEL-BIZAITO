import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { getDict } from "@/i18n";
import { site } from "@/config/site";
import { countries } from "@/data/countries";
import { deals } from "@/data/deals";
import { familySites } from "@/config/family-sites";

export const metadata: Metadata = {
  title: "사이트 소개",
  description: "비자이토 트립은 11개국 여행 가이드와 예산 계산기, 축제·캠핑 정보를 한 곳에 모은 무료 여행 포털입니다.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const dict = getDict("ko");
  return (
    <PageShell locale="ko" dict={dict}>
      <div className="shell max-w-3xl py-12 md:py-16">
        <p className="eyebrow">About</p>
        <h1 className="display mt-2 text-[32px] md:text-[40px]">비자이토 트립 소개</h1>

        <div className="body-copy mt-8">
          <p>
            비자이토 트립은 여행을 준비할 때 실제로 필요한 것부터 순서대로 놓은 무료 포털입니다. 어디로 갈지 고르고,
            얼마가 들지 계산하고, 날짜별로 무엇을 할지 정하고, 예약 링크와 출발 전 체크리스트까지 한 화면 흐름 안에서
            끝나도록 만들었습니다.
          </p>

          <h2 className="mt-8 text-[21px] font-extrabold">무엇이 들어 있나</h2>
          <ul className="mt-2 space-y-1.5 border-l border-line pl-4 text-[14px] leading-relaxed text-muted">
            <li>· {countries.length}개국 가이드 — 수도·통화·시차·전압, 가기 좋은 달, 먼저 볼 곳, 입국 안내</li>
            <li>· 예산 계산기 — 항공·숙소·식비·교통·액티비티·예비비를 나눠 1인 기준으로 계산</li>
            <li>· 날짜별 일정 뼈대 — 나라별 3일 시드에 관심 테마를 붙여 늘려 주는 방식</li>
            <li>· {deals.length}개 제휴·할인 안내 — 공식 페이지 링크와 순수 텍스트 예약 메모 복사</li>
            <li>· 축제 달력과 국내 캠핑장·등산로</li>
            <li>· 여행 칼럼 — 예산·예약 순서·동계 캠핑·준비물</li>
          </ul>

          <h2 className="mt-8 text-[21px] font-extrabold">숫자는 어떻게 계산하나</h2>
          <p>
            예상 경비는 나라별 1인 기준 단가(숙소 1박, 식비·교통·액티비티 1일)에 여행 일수와 스타일 계수를 곱해
            계산합니다. 알뜰·균형·여유 세 가지 스타일은 숙소 등급과 식사·이동 방식을 기준으로 한 배수입니다.
            여기에 예비비 8%를 더하고, 1,000원 단위로 반올림합니다.
          </p>
          <p>
            이 값은 예상치입니다. 항공권 성수기 요금, 숙소 등급, 환율에 따라 실제 결제 금액은 달라집니다. 계산식과
            항목을 모두 화면에 공개하는 이유는, 숫자를 숨기지 않고 비교에 쓰실 수 있게 하기 위해서입니다.
          </p>

          <h2 className="mt-8 text-[21px] font-extrabold">사진과 정보의 출처</h2>
          <p>
            사진은 위키미디어 공용의 퍼블릭 도메인·CC0 실사만 씁니다. 라이선스를 확인하지 않은 이미지는 쓰지 않고,
            각 글 아래에 출처 표기를 남깁니다. 축제 날짜처럼 해마다 바뀌는 정보는 날짜를 단정하지 않고 “매년 몇 월”
            수준으로 적은 뒤 주최 측 공지 확인을 안내합니다.
          </p>

          <h2 className="mt-8 text-[21px] font-extrabold">수익 구조</h2>
          <p>
            사이트 운영비는 제휴 프로그램 수수료와 광고 슬롯으로 충당할 계획입니다. 항공·숙소·액티비티 링크에는
            제휴 고지를 표시하고, 어떤 링크가 제휴인지 숨기지 않습니다. 대가를 받고 쓰는 글에는 그 사실을 글 안에
            밝힙니다.
          </p>

          <h2 className="mt-8 text-[21px] font-extrabold">운영</h2>
          <p>
            {site.business.company} · 대표 {site.business.owner} · 사업자등록번호 {site.business.businessNumber} ·{" "}
            {site.business.mailOrderNumber}
            <br />
            {site.business.address}
            <br />
            문의{" "}
            <a href={`mailto:${site.business.email}`} className="font-bold text-sea hover:underline">
              {site.business.email}
            </a>
          </p>

          <p className="mt-6 text-[13px] text-muted">
            같은 사람이 운영하는 사이트 {familySites.length}곳은 푸터의 패밀리 카드에서 볼 수 있습니다.{" "}
            <Link href="/disclosure/" className="font-bold text-sea hover:underline">
              제휴 고지
            </Link>
            와{" "}
            <Link href="/privacy/" className="font-bold text-sea hover:underline">
              개인정보처리방침
            </Link>
            도 함께 확인해 주세요.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
