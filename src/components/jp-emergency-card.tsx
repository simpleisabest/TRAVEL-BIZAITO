import { jpEmergency } from "@/data/japan";

/**
 * 🇯🇵 일본 긴급 도움 번호 카드 — 나라 허브·가이드·도구 페이지 상단에 고정으로 둔다.
 * `tel:` 로 바로 걸 수 있고, 번호는 현지 사정으로 바뀔 수 있다는 고지문을 항상 함께 단다.
 */
export function JpEmergencyCard({ locale, compact = false }: { locale: "ko" | "en"; compact?: boolean }) {
  const e = jpEmergency;
  const quick = [
    { number: e.police.number, label: e.police.label[locale], tel: e.police.number },
    { number: e.fire.number, label: e.fire.label[locale], tel: e.fire.number },
    { number: e.maritime.number, label: e.maritime.label[locale], tel: e.maritime.number },
  ];

  return (
    <section id="emergency" aria-labelledby="jp-emergency-heading" className="panel mt-8 overflow-hidden">
      <div className="border-b border-line bg-gold-soft/60 px-4 py-3 md:px-5">
        <p className="eyebrow">EMERGENCY</p>
        <h2 id="jp-emergency-heading" className="mt-1.5 text-[20px] font-extrabold leading-snug text-ink md:text-[22px]">
          {locale === "ko" ? "일본에서 긴급할 때 — 한 번에 거는 번호" : "Emergency numbers in Japan — tap to call"}
        </h2>
      </div>

      <div className="px-4 py-4 md:px-5 md:py-5">
        <ul className="grid grid-cols-3 gap-2 md:gap-3">
          {quick.map((row) => (
            <li key={row.number}>
              <a
                href={`tel:${row.tel}`}
                className="flex h-full flex-col items-center justify-center gap-1 rounded-[6px] border border-line bg-surface px-2 py-3 text-center transition hover:border-gold"
              >
                <span className="text-[26px] font-extrabold leading-none tabular-nums tracking-[-0.02em] text-ink md:text-[32px]">
                  {row.number}
                </span>
                <span className="text-[13px] font-bold text-muted md:text-[14px]">{row.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <ul className={`mt-2.5 grid gap-2 md:mt-3 ${compact ? "" : "md:grid-cols-2"}`}>
          <li>
            <a
              href={`tel:${e.jnto.tel}`}
              className="flex items-center justify-between gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-3 transition hover:border-gold"
            >
              <span className="min-w-0">
                <span className="block text-[14px] font-extrabold text-ink">{e.jnto.label[locale]}</span>
                <span className="mt-0.5 block text-[12.5px] text-muted">{e.jnto.note[locale]}</span>
              </span>
              <span className="shrink-0 text-[19px] font-extrabold tabular-nums text-gold md:text-[21px]">{e.jnto.number}</span>
            </a>
          </li>
          <li>
            <a
              href={`tel:${e.consular.tel}`}
              className="flex items-center justify-between gap-3 rounded-[6px] border border-line bg-surface px-3.5 py-3 transition hover:border-gold"
            >
              <span className="min-w-0">
                <span className="block text-[14px] font-extrabold text-ink">{e.consular.label[locale]}</span>
                <span className="mt-0.5 block text-[12.5px] text-muted">{e.consular.note[locale]}</span>
              </span>
              <span className="shrink-0 text-[18px] font-extrabold tabular-nums text-gold md:text-[20px]">{e.consular.number}</span>
            </a>
          </li>
        </ul>

        <p className="mt-3 text-[12px] leading-relaxed text-muted">{e.disclaimer[locale]}</p>
      </div>
    </section>
  );
}
