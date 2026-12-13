/**
 * 첫 페인트 전에 테마를 정한다(깜빡임 방지).
 * 대표님 확정(2026-12-13): 기본 오픈은 항상 밝은 라이트. OS(휴대폰 다크 모드)는 무시하고,
 * 사용자가 상단 토글로 고른 저장값이 dark 일 때만 다크로 연다.
 */
const script = `
(function(){
  try {
    var stored = localStorage.getItem('trip-theme');
    var theme = stored === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
