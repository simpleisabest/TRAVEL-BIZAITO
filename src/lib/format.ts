/** 금액·날짜 표기 공통 함수 */

export function formatKrw(value: number, locale: "ko" | "en" = "ko"): string {
  const n = new Intl.NumberFormat("en-US").format(Math.round(value));
  return locale === "ko" ? `${n}원` : `₩${n}`;
}

/** 만원 단위 요약(예: 110만원) */
export function formatKrwShort(value: number, locale: "ko" | "en" = "ko"): string {
  if (value >= 10000) {
    const man = value / 10000;
    const rounded = Math.round(man * 10) / 10;
    const text = Number.isInteger(rounded) ? `${rounded}` : rounded.toFixed(1);
    return locale === "ko" ? `${text}만원` : `₩${text}0k`;
  }
  return formatKrw(value, locale);
}

export function formatDate(iso: string, locale: "ko" | "en" = "ko"): string {
  const [y, m, d] = iso.split("-");
  return locale === "ko" ? `${y}년 ${Number(m)}월 ${Number(d)}일` : `${y}-${m}-${d}`;
}

export function monthLabel(month: number, locale: "ko" | "en" = "ko"): string {
  return locale === "ko" ? `${month}월` : `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][month - 1]}`;
}
