"use client";

import { useMemo } from "react";
import type { Locale } from "@/i18n";
import { writeKey, useStoredJson } from "@/lib/storage";
import { toPlainText } from "@/lib/trip-engine";
import {
  jpCheckAlways,
  jpCheckDefaults,
  jpCheckExtra,
  jpCheckLabels,
  jpCheckOptions,
  jpOfficialLinks,
  type JpCheckAnswers,
} from "@/data/japan";
import { CopyButton } from "@/components/copy-button";

const KEY = "jp-check-v1";
const LINK_BY_ID = new Map(jpOfficialLinks.map((l) => [l.id, l]));

type Verdict = {
  tone: "ok" | "check" | "verify";
  badge: { ko: string; en: string };
  title: { ko: string; en: string };
  body: { ko: string; en: string };
  links: string[];
};

function judge(a: JpCheckAnswers): Verdict {
  const longOrWork = a.stay === "long" || a.purpose === "study" || a.purpose === "work";

  if (a.nationality === "kr") {
    if (!longOrWork) {
      return {
        tone: "ok",
        badge: { ko: "무비자 단기 체류", en: "Visa-free short stay" },
        title: {
          ko: "대한민국 여권 소지자 — 단기 체류(90일 이내) 무비자 대상입니다",
          en: "Republic of Korea passport — visa-free for short stays up to 90 days",
        },
        body: {
          ko: "관광·상용 등 단기 체류는 비자 없이 입국할 수 있습니다. 규정은 바뀔 수 있으니 출발 전 주한일본대사관과 일본 외무성 공지로 확인하세요. 여권 유효기간과 귀국 항공권, 숙소 주소도 함께 챙기세요.",
          en: "Short tourism or business stays are visa-free. Rules can change — confirm with the Embassy of Japan and MOFA before you fly. Bring a valid passport, return ticket and your accommodation address.",
        },
        links: ["embassy", "mofa", "vjw"],
      };
    }
    return {
      tone: "check",
      badge: { ko: "재류자격(비자) 확인 필요", en: "Status of residence / visa needed" },
      title: {
        ko: "90일 초과·유학·취업은 사전에 재류자격(비자)이 필요합니다",
        en: "Stays over 90 days, study or work need a status of residence (visa) in advance",
      },
      body: {
        ko: "출발 전 주한일본대사관과 출입국재류관리청에서 재류자격 종류와 신청 절차를 확인하세요. 목적에 맞는 자격 없이 취업·유학 활동을 하면 입국이 거절될 수 있습니다.",
        en: "Check the status of residence and application steps with the Embassy of Japan and the Immigration Services Agency before departure. Entering for work or study without the right status can be refused.",
      },
      links: ["embassy", "isa", "mofa"],
    };
  }

  if (!longOrWork) {
    return {
      tone: "verify",
      badge: { ko: "국적별 확인 필요", en: "Check by nationality" },
      title: {
        ko: "국적에 따라 비자 면제 여부가 다릅니다",
        en: "Visa exemption depends on your nationality",
      },
      body: {
        ko: "일본 외무성의 비자 안내와 주한일본대사관에서 국적별 단기 체류 조건을 확인하세요. 비자가 필요하면 출발 전에 미리 신청해야 합니다.",
        en: "Check the short-stay conditions for your nationality with MOFA Japan's visa pages and the Embassy of Japan. If a visa is required, apply well before departure.",
      },
      links: ["mofa", "embassy", "vjw"],
    };
  }

  return {
    tone: "check",
    badge: { ko: "재류자격(비자) 확인 필요", en: "Status of residence / visa needed" },
    title: {
      ko: "장기 체류·유학·취업은 사전에 재류자격(비자)이 필요합니다",
      en: "Long stays, study and work need a status of residence (visa) in advance",
    },
    body: {
      ko: "출발 전 주한일본대사관과 출입국재류관리청에서 재류자격 종류와 신청 절차를 확인하세요. 비자 없이 취업·유학 활동을 하면 입국이 거절될 수 있습니다.",
      en: "Check the status of residence and application steps with the Embassy of Japan and the Immigration Services Agency before departure. Working or studying without the right status can be refused.",
    },
    links: ["mofa", "embassy", "isa"],
  };
}

export function JpCheck({ locale }: { locale: Locale }) {
  const saved = useStoredJson<Partial<JpCheckAnswers>>(KEY);
  const answers: JpCheckAnswers = useMemo(
    () => ({
      nationality: saved?.nationality === "other" ? "other" : jpCheckDefaults.nationality,
      purpose: (["tourism", "business", "study", "work"] as const).includes(saved?.purpose as never)
        ? (saved!.purpose as JpCheckAnswers["purpose"])
        : jpCheckDefaults.purpose,
      stay: saved?.stay === "long" ? "long" : jpCheckDefaults.stay,
      drive: Boolean(saved?.drive),
      pet: Boolean(saved?.pet),
    }),
    [saved],
  );

  const update = (patch: Partial<JpCheckAnswers>) => writeKey(KEY, JSON.stringify({ ...answers, ...patch }));
  const verdict = judge(answers);
  const linkById = LINK_BY_ID;

  const copyText = useMemo(() => {
    const lines = [
      locale === "ko" ? "일본 입국·준비물 자가진단 결과" : "Japan entry & preparation self-check",
      `${locale === "ko" ? "판정" : "Result"}: ${verdict.title[locale]}`,
      verdict.body[locale],
      locale === "ko" ? "준비물" : "To prepare",
      ...jpCheckAlways.map((item) => `- ${item[locale]}`),
      ...(answers.drive ? [`- ${jpCheckExtra.drive[locale]}`] : []),
      ...(answers.pet ? [`- ${jpCheckExtra.pet[locale]}`] : []),
      locale === "ko" ? "공식 확인 링크" : "Official links",
      ...verdict.links.map((id) => {
        const link = linkById.get(id);
        return link ? `- ${link.label[locale]} ${link.url}` : "";
      }),
      locale === "ko" ? "규정은 바뀔 수 있으니 출발 전 공식 안내로 최종 확인하세요." : "Rules change — confirm before departure.",
    ].filter(Boolean);
    return toPlainText(lines.join("\n"));
  }, [answers.drive, answers.pet, linkById, locale, verdict]);

  const toneClass =
    verdict.tone === "ok"
      ? "border-gold/50 bg-gold-soft/70"
      : verdict.tone === "check"
        ? "border-danger/40 bg-danger/10"
        : "border-line bg-surface-2";

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
      <form className="panel p-4 md:p-5" onSubmit={(e) => e.preventDefault()}>
        <p className="eyebrow">{locale === "ko" ? "STEP 1 · 조건 선택" : "STEP 1 · YOUR CONDITIONS"}</p>

        <fieldset className="mt-4">
          <legend className="label">{jpCheckLabels.nationality[locale]}</legend>
          <div className="grid grid-cols-2 gap-1.5">
            {jpCheckOptions.nationality.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={answers.nationality === opt.value}
                onClick={() => update({ nationality: opt.value })}
                className={`min-h-11 rounded-[4px] border px-2 text-[14px] font-bold transition ${
                  answers.nationality === opt.value ? "border-gold bg-gold-soft text-ink" : "border-line bg-surface text-muted hover:border-ink"
                }`}
              >
                {opt.label[locale]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="label">{jpCheckLabels.purpose[locale]}</legend>
          <div className="grid grid-cols-2 gap-1.5">
            {jpCheckOptions.purpose.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={answers.purpose === opt.value}
                onClick={() => update({ purpose: opt.value })}
                className={`min-h-11 rounded-[4px] border px-2 text-[14px] font-bold transition ${
                  answers.purpose === opt.value ? "border-gold bg-gold-soft text-ink" : "border-line bg-surface text-muted hover:border-ink"
                }`}
              >
                {opt.label[locale]}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="label">{jpCheckLabels.stay[locale]}</legend>
          <div className="grid grid-cols-2 gap-1.5">
            {jpCheckOptions.stay.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={answers.stay === opt.value}
                onClick={() => update({ stay: opt.value })}
                className={`min-h-11 rounded-[4px] border px-2 text-[14px] font-bold transition ${
                  answers.stay === opt.value ? "border-gold bg-gold-soft text-ink" : "border-line bg-surface text-muted hover:border-ink"
                }`}
              >
                {opt.label[locale]}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 border-t border-line pt-3.5">
          <label className="flex cursor-pointer items-center justify-between gap-3 py-2">
            <span className="text-[14px] font-bold text-ink">{jpCheckLabels.drive[locale]}</span>
            <input
              type="checkbox"
              checked={answers.drive}
              onChange={(e) => update({ drive: e.target.checked })}
              className="h-5 w-5 accent-[var(--gold)]"
            />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3 border-t border-line py-2">
            <span className="text-[14px] font-bold text-ink">{jpCheckLabels.pet[locale]}</span>
            <input
              type="checkbox"
              checked={answers.pet}
              onChange={(e) => update({ pet: e.target.checked })}
              className="h-5 w-5 accent-[var(--gold)]"
            />
          </label>
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-muted">
          {locale === "ko"
            ? "이 자가진단은 공식 안내를 찾기 쉽게 정리한 도구입니다. 최종 규정은 링크된 공식 기관에서 확인하세요."
            : "This self-check points you to the official guidance. The linked authorities are the final word."}
        </p>
      </form>

      <section aria-live="polite" className="min-w-0">
        <div className={`rounded-[8px] border p-4 md:p-5 ${toneClass}`}>
          <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-1 text-[12px] font-bold text-ink">
            {verdict.badge[locale]}
          </span>
          <h2 className="mt-2.5 text-[20px] font-extrabold leading-snug text-ink md:text-[23px]">{verdict.title[locale]}</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-ink/90">{verdict.body[locale]}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {verdict.links.map((id) => {
              const link = linkById.get(id);
              if (!link) return null;
              return (
                <li key={id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-line !min-h-10 !bg-surface !px-3 !text-[13px]"
                  >
                    {link.label[locale]} ↗
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="panel mt-4 p-4 md:p-5">
          <h3 className="text-[17px] font-extrabold text-ink">
            {locale === "ko" ? "누구나 챙기는 준비물" : "What everyone packs"}
          </h3>
          <ul className="mt-3 grid gap-x-6 gap-y-0 sm:grid-cols-2">
            {jpCheckAlways.map((item, i) => (
              <li key={i} className="flex gap-2 border-t border-line py-2.5 text-[13.5px] leading-snug text-ink first:border-t-0 sm:first:border-t">
                <span className="mt-[3px] text-gold" aria-hidden="true">·</span>
                <span>{item[locale]}</span>
              </li>
            ))}
          </ul>

          {(answers.drive || answers.pet) && (
            <ul className="mt-2 space-y-2 border-t border-line pt-3">
              {answers.drive && (
                <li className="rounded-[4px] bg-surface-2 px-3 py-2.5 text-[13.5px] leading-snug text-ink">
                  <span className="mr-1.5 font-extrabold text-gold">운전</span>
                  {jpCheckExtra.drive[locale]}{" "}
                  <a href={linkById.get("npa")?.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
                    {linkById.get("npa")?.label[locale]} ↗
                  </a>
                </li>
              )}
              {answers.pet && (
                <li className="rounded-[4px] bg-surface-2 px-3 py-2.5 text-[13.5px] leading-snug text-ink">
                  <span className="mr-1.5 font-extrabold text-gold">{locale === "ko" ? "반려동물" : "Pet"}</span>
                  {jpCheckExtra.pet[locale]}{" "}
                  <a href={linkById.get("aqs")?.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
                    {linkById.get("aqs")?.label[locale]} ↗
                  </a>
                </li>
              )}
            </ul>
          )}

          <div className="mt-4">
            <CopyButton text={copyText} label={locale === "ko" ? "진단 결과 복사" : "Copy result"} copiedLabel={locale === "ko" ? "복사했어요" : "Copied"} />
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-[15px] font-extrabold text-ink">
            {locale === "ko" ? "공식 확인 링크 모음" : "Official links"}
          </h3>
          <ul className="mt-2 grid gap-x-5 gap-y-0 sm:grid-cols-2">
            {jpOfficialLinks.map((link) => (
              <li key={link.id} className="border-t border-line py-2">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13.5px] font-semibold text-ink underline decoration-line underline-offset-2 hover:text-gold"
                >
                  {link.label[locale]} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
