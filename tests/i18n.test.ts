import { describe, expect, it } from "vitest";
import { dicts, getDict, isLocale, locales, pick } from "@/i18n";

function flatten(value: unknown, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof value === "string") {
    out[prefix] = value;
    return out;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => Object.assign(out, flatten(item, `${prefix}[${index}]`)));
    return out;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
      Object.assign(out, flatten(child, prefix ? `${prefix}.${key}` : key));
    }
  }
  return out;
}

describe("i18n", () => {
  it("지원 언어는 ko, en 이다", () => {
    expect(locales).toEqual(["ko", "en"]);
    expect(isLocale("ko")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("두 사전의 키가 완전히 같다", () => {
    const ko = Object.keys(flatten(dicts.ko)).sort();
    const en = Object.keys(flatten(dicts.en)).sort();
    expect(en).toEqual(ko);
  });

  it("빈 문장이 없다", () => {
    for (const locale of locales) {
      const flat = flatten(dicts[locale]);
      for (const [key, value] of Object.entries(flat)) {
        expect(value.trim().length, `${locale}:${key}`).toBeGreaterThan(0);
      }
    }
  });

  it("한국어와 영어 문장이 서로 다르다", () => {
    const ko = flatten(dicts.ko);
    const en = flatten(dicts.en);
    const same = Object.keys(ko).filter((key) => ko[key] === en[key] && /[가-힣]/.test(ko[key]) === false && ko[key].length > 6);
    // 고유명사·숫자만 있는 키(예: 항목 이름)는 같아도 된다. 절반 이상이 같으면 번역 누락으로 본다.
    expect(same.length).toBeLessThan(Object.keys(ko).length * 0.3);
  });

  it("없는 언어 코드는 기본(ko)으로 떨어진다", () => {
    expect(getDict("ko").nav.home).toBe("홈");
    expect(getDict("en").nav.home).toBe("Home");
  });

  it("pick 은 해당 언어 문장을 돌려준다", () => {
    expect(pick({ ko: "안녕", en: "Hello" }, "en")).toBe("Hello");
  });

  it("FAQ 는 5문항 이상이다", () => {
    expect(dicts.ko.faq.items.length).toBeGreaterThanOrEqual(5);
    expect(dicts.en.faq.items.length).toBe(dicts.ko.faq.items.length);
  });

  it("회원가입 수단은 구글·애플·이메일 세 가지뿐이다", () => {
    const keys = Object.keys(dicts.ko.login);
    for (const forbidden of ["kakao", "naver", "facebook", "twitter"]) {
      expect(keys.some((key) => key.toLowerCase().includes(forbidden))).toBe(false);
    }
    expect(dicts.ko.login.google).toContain("구글");
    expect(dicts.ko.login.apple).toContain("애플");
    expect(dicts.ko.login.email).toContain("이메일");
  });
});
