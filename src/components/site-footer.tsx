import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { site } from "@/config/site";
import { familySites } from "@/config/family-sites";
import { B2bPromo } from "@/components/b2b-promo";
import { SupportMail } from "@/components/support-mail";
import { DolpinyCallButton } from "@/components/dolphiny-call-button";
import type { Dictionary, Locale } from "@/i18n";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const f = dict.footer;
  const links = [
    { href: `/${locale}/guides/`, label: dict.nav.guides },
    { href: `/${locale}/deals/`, label: dict.nav.deals },
    { href: `/${locale}/events/`, label: dict.nav.events },
    { href: "/blog/", label: dict.nav.blog },
    ...(locale === "ko" ? [{ href: "/ko/radar/", label: "여행 데이터 레이더" }] : []),
    { href: "/about/", label: f.links.about },
    { href: "/disclosure/", label: f.links.disclosure },
    { href: "/terms/", label: f.links.terms },
    { href: "/privacy/", label: f.links.privacy },
    { href: "/login/", label: f.links.login },
  ];

  return (
    <footer className="mt-0 border-t border-line bg-surface">
      {/* ⑫ 패밀리 카드 — 각 사이트의 실제 공식 투명 PNG */}
      <section className="border-b border-line bg-paper">
        <div className="shell py-10">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-[12px] font-extrabold uppercase tracking-[0.22em] text-gold">{f.family}</h2>
            <p className="text-[11.5px] text-muted">{f.familyNote}</p>
          </div>
          <ul className="mt-5 grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
            {familySites.map((family, index) => (
              <li key={family.id}>
                <a
                  href={family.url}
                  target={family.self ? undefined : "_blank"}
                  rel={family.self ? undefined : "noopener noreferrer"}
                  className="group flex flex-col items-center gap-1.5 text-center"
                  aria-current={family.self ? "page" : undefined}
                >
                  <span className="flex h-11 w-11 items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={family.icon === "travel" ? "/logo/trip-mark-256.png" : `/family-icons/${family.icon}.png`}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="family-breathe h-11 w-11 object-contain"
                      style={{ animationDelay: `${(index % 5) * 0.35}s` }}
                    />
                  </span>
                  <span className={`block text-[11.5px] font-bold leading-tight ${family.self ? "text-gold" : "text-ink"}`}>
                    {family.name}
                  </span>
                  <span className="-mt-1 block text-[10px] leading-tight text-muted">{family.tag}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2026-12-20 대표님 최종 확정(`[#133112]`) — 푸터 법적 고지 바로 위, 운영사 안내 박스 1장. */}
      <div className="shell pt-8">
        <B2bPromo />
      </div>

      <div className="shell grid gap-10 py-10 md:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark size={30} />
            <span className="text-[15px] font-extrabold tracking-[-0.02em]">
              {locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP"}
            </span>
          </div>
          <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted">{f.about}</p>
          <p className="mt-3 max-w-md text-[11.5px] leading-relaxed text-muted">{site.affiliateNote[locale]}</p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[12.5px] text-muted">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-ink hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic text-[12px] leading-relaxed text-muted">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">{f.business}</p>
          <p>
            {f.company} {site.business.company} · {f.owner} {site.business.owner}
          </p>
          <p>
            {f.businessNumber} {site.business.businessNumber}
          </p>
          <p>
            {f.mailOrder} {site.business.mailOrderNumber}
          </p>
          <p>{site.business.address}</p>
          <p>
            {f.phone} {site.business.phone}
          </p>
          <div className="mt-3">
            <DolpinyCallButton siteName="비자이토 트립" />
          </div>
        </address>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-5 text-[11.5px] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.since} {locale === "ko" ? site.name : site.nameEn}. {f.rights}
          </p>
          <p className="max-w-xl sm:text-right">{f.disclaimer}</p>
        </div>
        <div className="shell pb-5 text-[11.5px] leading-relaxed text-muted">
          <SupportMail email={site.supportEmail} />
        </div>
      </div>
    </footer>
  );
}
