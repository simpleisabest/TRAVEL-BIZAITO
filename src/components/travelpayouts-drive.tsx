/**
 * Travelpayouts Drive 스크립트.
 *
 * Travelpayouts 는 프로젝트(사이트) 소유 확인과 브랜드별 연결을 이 스크립트로 한다.
 * 설치하지 않으면 프로젝트가 "미확인"으로 남아 제휴 링크 API 가 막힌다.
 * 정적 HTML 에 그대로 들어가야 대시보드의 `Check Drive connection` 이 통과하므로
 * next/script 대신 `<head>` 인라인 스크립트로 넣는다(루트 레이아웃 → 전 페이지).
 *
 * marker: 615785 (2026-12-12 발급, work/travelpayouts-setup.md)
 */
const MARKER = "615785";

const loader = `
(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab", "2");
  script.src = 'https://emrldtp.com/NjE1Nzg1.js?t=${MARKER}';
  document.head.appendChild(script);
})();
`;

export function TravelpayoutsDrive() {
  return (
    <script
      id="travelpayouts-drive"
      data-noptimize="1"
      data-cfasync="false"
      data-wpfc-render="false"
      data-no-defer="1"
      data-cmp-ab="2"
      dangerouslySetInnerHTML={{ __html: loader }}
    />
  );
}
