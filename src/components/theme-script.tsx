/**
 * 첫 페인트 전에 테마를 정한다(깜빡임 방지).
 * 저장값 → 없으면 OS 설정.
 */
const script = `
(function(){
  try {
    var stored = localStorage.getItem('trip-theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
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
