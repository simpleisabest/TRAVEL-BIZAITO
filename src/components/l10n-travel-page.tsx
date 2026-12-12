import type { Metadata } from "next";
import { L10nBudget } from "@/components/l10n-budget";
import type { TravelL10n } from "@/data/l10n-travel";

/**
 * 여행 예산 계산기 — 독일어·스페인어·일본어판 렌더러.
 * /fr/ 페이지와 같은 구조·같은 CSS(.frp/.frb)를 그대로 쓰고 문구만 각 언어로 둔다.
 */

const siteUrl = "https://travel.bizaito.com";

export function travelMetadata(cfg: TravelL10n): Metadata {
  const url = `${siteUrl}${cfg.basePath}/`;
  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: `${cfg.title} | ${cfg.siteName}` },
    description: cfg.description,
    applicationName: cfg.siteName,
    authors: [{ name: "BIZAITO", url: "https://bizaito.com" }],
    creator: "BIZAITO",
    publisher: "BIZAITO",
    appleWebApp: { capable: true, title: cfg.siteName, statusBarStyle: "default" },
    alternates: { canonical: `${cfg.basePath}/`, languages: { [cfg.lang]: `${cfg.basePath}/` } },
    openGraph: {
      type: "website",
      locale: cfg.ogLocale,
      url,
      siteName: cfg.siteName,
      title: cfg.title,
      description: cfg.description,
      images: [{ url: "/logo/trip-og.png", width: 1200, height: 630, alt: cfg.siteName }],
    },
    twitter: { card: "summary_large_image", title: cfg.title, description: cfg.description },
    robots: { index: true, follow: true },
  };
}

export function TravelL10nPage({ cfg }: { cfg: TravelL10n }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: cfg.title,
        applicationCategory: "TravelApplication",
        operatingSystem: "Any browser",
        isAccessibleForFree: true,
        inLanguage: cfg.lang,
        url: `${siteUrl}${cfg.basePath}/`,
        description: cfg.description,
      },
      {
        "@type": "FAQPage",
        mainEntity: cfg.faq.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <div className="frp" lang={cfg.lang}>
      <header className="frp-head">
        <div className="frp-wrap">
          <a className="frp-brand" href={`${cfg.basePath}/`}>
            BIZAITO <span>Trip</span> · {cfg.code}
          </a>
          <nav aria-label="Sections">
            <a href={`https://bestpickjournal.com${cfg.basePath}/`} hrefLang={cfg.lang}>
              {cfg.footerNav[1].label}
            </a>
            <a href={`https://neostools.com/${cfg.code}/`} hrefLang={cfg.lang}>
              {cfg.code === "ja" ? "計算機" : cfg.code === "de" ? "Rechner" : "Calculadoras"}
            </a>
          </nav>
        </div>
      </header>

      <main className="frp-main">
        <div className="frp-wrap">
          <p className="frp-eyebrow">{cfg.eyebrow}</p>
          <h1 className="frp-h1">{cfg.h1}</h1>
          <p className="frp-lead">{cfg.lead}</p>
          <p className="frp-disclosure">{cfg.updated}</p>

          <div className="frp-card">
            <L10nBudget pack={cfg.pack} />
          </div>

          <section className="frp-section" aria-labelledby="l10n-read">
            <h2 id="l10n-read">{cfg.readTitle}</h2>
            {cfg.readBody.map((paragraph) => (
              <p key={paragraph.slice(0, 30)}>{paragraph}</p>
            ))}
          </section>

          <section className="frp-aff" aria-labelledby="l10n-aff">
            <h2 id="l10n-aff">{cfg.affTitle}</h2>
            <p>{cfg.affNote}</p>
            <div>
              {cfg.aff.map((item) => (
                <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer sponsored" title={item.note}>
                  {item.label}
                </a>
              ))}
            </div>
            <p className="frp-disclosure">{cfg.affNote}</p>
          </section>

          <section className="frp-section" aria-labelledby="l10n-next">
            <h2 id="l10n-next">{cfg.nextTitle}</h2>
            <ul className="frp-links">
              {cfg.next.map((item) => (
                <li key={item.href}>
                  <a href={item.href} hrefLang={cfg.lang}>
                    <strong>{item.label}</strong>
                    <span>{item.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section className="frp-section frp-faq" aria-labelledby="l10n-faq">
            <h2 id="l10n-faq">{cfg.faqTitle}</h2>
            {cfg.faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
        </div>
      </main>

      <footer className="frp-foot">
        <div className="frp-wrap">
          <nav aria-label="Footer">
            {cfg.footerNav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          {cfg.footerLegal.map((line) => (
            <p key={line.slice(0, 24)} className="frp-operator">
              {line}
            </p>
          ))}
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
