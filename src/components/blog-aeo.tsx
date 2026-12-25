import type { TravelAeo } from "@/data/post-aeo";

/**
 * 여행 블로그 글 끝 안내 블록(2026-12-26).
 *
 * 검색·AI가 질문에 바로 답할 수 있도록 질문형 제목(h3)+직답, 비교표, 체크리스트,
 * 단계별 절차를 한곳에 정리하고 같은 문장으로 FAQPage·HowTo·Service JSON-LD를 함께 출력한다.
 * 기존 본문·디자인·순서는 그대로 두고 글 끝(관련 제휴 위)에만 더한다.
 */
export function BlogAeo({ data }: { data: TravelAeo }) {
  const { id, eyebrow, heading, intro, faq, table, bullets, howto, service } = data;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `#${id}-faq`,
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `#${id}-howto`,
        name: howto.name,
        description: howto.description,
        step: howto.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        "@type": "Service",
        "@id": `#${id}-service`,
        name: service.name,
        serviceType: service.serviceType,
        description: service.description,
      },
    ],
  };

  return (
    <section className="mt-10 border-t border-line pt-8" id={id}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c") }}
      />
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display mt-2 text-[24px] leading-[1.2] md:text-[28px]">{heading}</h2>
      <p className="mt-3 break-keep text-[14px] leading-relaxed text-muted">{intro}</p>

      <div className="mt-5 grid gap-2.5">
        {faq.map((item) => (
          <details className="group rounded-lg border border-line bg-surface px-4 py-3.5" key={item.q}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
              <h3 className="min-w-0 break-keep text-[15.5px] font-extrabold leading-snug text-ink">{item.q}</h3>
              <span aria-hidden className="mt-0.5 shrink-0 text-[18px] font-bold text-gold group-open:hidden">
                +
              </span>
              <span aria-hidden className="mt-0.5 hidden shrink-0 text-[18px] font-bold text-gold group-open:inline">
                −
              </span>
            </summary>
            <p className="mt-3 break-keep text-[13.5px] leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-line bg-surface">
        <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
          <caption className="px-4 pb-2 pt-4 text-left text-[13px] font-extrabold text-ink">{table.caption}</caption>
          <thead>
            <tr className="border-b border-line text-[12px] text-muted">
              {table.head.map((cell) => (
                <th className="px-4 py-2.5 font-extrabold" key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr className="border-b border-line last:border-0" key={rowIndex}>
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th className="px-4 py-2.5 align-top font-extrabold text-ink" key={cellIndex} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td className="px-4 py-2.5 align-top text-muted" key={cellIndex}>
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-5 grid gap-2 border-l-2 border-gold pl-4">
        {bullets.map((line) => (
          <li className="break-keep text-[13.5px] leading-relaxed text-ink/90" key={line}>
            {line}
          </li>
        ))}
      </ul>

      <h3 className="mt-8 text-[18px] font-extrabold tracking-[-0.02em] text-ink">{howto.name}</h3>
      <p className="mt-2 break-keep text-[13.5px] leading-relaxed text-muted">{howto.description}</p>
      <ol className="mt-3 grid gap-2">
        {howto.steps.map((step, index) => (
          <li className="flex gap-3 rounded-lg border border-line bg-surface px-4 py-3" key={step.name}>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[12.5px] font-extrabold text-paper">
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="block text-[14px] font-extrabold text-ink">{step.name}</span>
              <span className="mt-0.5 block break-keep text-[13px] leading-relaxed text-muted">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
