import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { getDict } from "@/i18n";
import { site } from "@/config/site";
import { credits } from "@/data/credits";

export const metadata: Metadata = {
  title: "제휴 고지",
  description: "비자이토 트립의 제휴 링크 고지, 가짜 후기·가짜 할인율을 쓰지 않는 원칙, 사진 라이선스를 밝힙니다.",
  alternates: { canonical: "/disclosure/" },
};

export default function DisclosurePage() {
  const dict = getDict("ko");
  const photoCount = credits.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <PageShell locale="ko" dict={dict}>
      <div className="shell max-w-3xl py-12 md:py-16">
        <p className="eyebrow">Disclosure</p>
        <h1 className="display mt-2 text-[32px] md:text-[40px]">제휴 고지</h1>

        <div className="body-copy mt-8 text-[15px]">
          <h2 className="mt-2 text-[20px] font-extrabold">1. 제휴 링크</h2>
          <p>
            이 사이트의 항공·숙소·액티비티·유심·렌터카 링크는 각 서비스의 공식 페이지로 연결됩니다. 비자이토는 제휴
            프로그램 승인 후 추적 링크를 붙일 예정이며, 그때부터 예약이 이루어지면 일정액의 수수료를 받습니다.
          </p>
          <p>{site.affiliateNote.ko}</p>
          <p>
            제휴 링크에는 화면에 “제휴” 표시를 붙입니다. 표시가 없는 링크는 제휴 관계가 없는 공식 안내 페이지입니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">2. 가짜 후기·가짜 할인율을 쓰지 않습니다</h2>
          <p>
            이 사이트에는 사용자 후기, 별점, “○○명이 예약했어요” 같은 표시가 없습니다. 확인할 수 없는 평가나 수치를
            만들어 붙이지 않는 것이 원칙입니다. 할인율을 표시할 때는 제휴처가 공지한 조건만 그대로 옮기고, 조건이
            붙는 할인은 조건을 함께 적습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">3. 할인 코드 정책</h2>
          <p>
            코드는 제휴처가 실제로 발급한 것만 표시합니다. 지금은 발급된 코드가 없어 코드 칸이 비어 있고, 대신 공식
            할인 페이지 링크와 예약에 필요한 메모(순수 텍스트)를 복사할 수 있게 했습니다. 코드를 지어내지 않습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">4. 사진 라이선스</h2>
          <p>
            사진 {photoCount}장은 모두 위키미디어 공용의 퍼블릭 도메인 또는 CC0 이미지입니다. 파일별 출처와 라이선스는
            아래 목록에 적었습니다. 초상권 문제를 피하기 위해 인물이 주 피사체인 사진은 쓰지 않았습니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">5. 스폰서 슬롯</h2>
          <p>
            홈의 “스폰서 자리”는 광고·제휴 슬롯입니다. 지금은 비어 있으며, 광고가 들어가면 그 사실을 해당 영역에
            표시합니다.
          </p>

          <h2 className="mt-8 text-[20px] font-extrabold">6. 사진 출처 목록</h2>
          <div className="mt-2 space-y-4">
            {credits.map((group) => (
              <div key={group.key}>
                <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-gold">{group.key}</p>
                <ul className="mt-1 space-y-1 text-[12px] leading-relaxed text-muted">
                  {group.items.map((item) => (
                    <li key={item.file}>
                      {item.file} — {item.title} ({item.license}){" "}
                      {item.page && (
                        <a href={item.page} target="_blank" rel="noopener noreferrer" className="text-sea hover:underline">
                          원본
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
