"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { LogoMark, Wordmark } from "@/components/logo";
import { ShareButton } from "@/components/share-button";
import { ThemeToggle } from "@/components/theme-toggle";

export type NavLabels = {
  home: string;
  guides: string;
  deals: string;
  events: string;
  blog: string;
  login: string;
  search: string;
  searchPlaceholder: string;
  searchEmpty: string;
  menu: string;
  language: string;
  theme: string;
  radar?: string;
};

export type SearchTarget = {
  code: string;
  name: string;
  nameLocal: string;
  flag: string;
};

export function SiteHeader({
  locale,
  labels,
  targets,
  variant = "page",
}: {
  locale: "ko" | "en";
  labels: NavLabels;
  targets: SearchTarget[];
  variant?: "home" | "page";
}) {
  const [solid, setSolid] = useState(variant === "page");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (variant !== "home") return;
    // 스크롤 콜백에서만 상태를 바꾼다(첫 호출은 다음 프레임으로 미룬다).
    const onScroll = () => setSolid(window.scrollY > 64);
    const frame = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [variant]);

  function closeAll() {
    setMenuOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const base = `/${locale}`;
  const links = [
    { href: `${base}/`, label: labels.home },
    { href: `${base}/guides/`, label: labels.guides },
    { href: `${base}/deals/`, label: labels.deals },
    { href: `${base}/events/`, label: labels.events },
    { href: "/blog/", label: labels.blog },
    ...(labels.radar ? [{ href: `${base}/radar/`, label: labels.radar }] : []),
  ];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return targets
      .filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.nameLocal.toLowerCase().includes(q) ||
          t.code.includes(q),
      )
      .slice(0, 5);
  }, [query, targets]);

  function submitSearch() {
    if (results.length > 0) {
      router.push(`${base}/${results[0].code}/`);
      setQuery("");
      setSearchOpen(false);
    }
  }

  const dark = !solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-line bg-paper/95 backdrop-blur-md" : "bg-gradient-to-b from-black/55 to-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center gap-3">
        <Link href={`${base}/`} className="flex shrink-0 items-center gap-2.5" aria-label={locale === "ko" ? "비자이토 트립 홈" : "BIZAITO TRIP home"}>
          <LogoMark size={34} />
          <Wordmark locale={locale} tone={dark ? "light" : "ink"} />
        </Link>

        <nav aria-label="primary" className="ml-6 hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active =
              link.href === `${base}/` ? pathname === `${base}/` || pathname === "/" : pathname.startsWith(link.href.replace(/\/$/, ""));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeAll}
                className={`relative px-3 py-2 text-[13.5px] font-semibold transition ${
                  dark ? "text-white/85 hover:text-white" : "text-muted hover:text-ink"
                } ${active ? (dark ? "text-white" : "text-ink") : ""}`}
              >
                {link.label}
                {active && <span className={`absolute inset-x-3 bottom-0 h-[2px] ${dark ? "bg-white" : "bg-gold"}`} />}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          <div className={dark ? "[&_button]:!border-white/30 [&_button]:!bg-transparent [&_button]:!text-white" : ""}>
            <ShareButton title={locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP"} label={locale === "ko" ? "공유" : "Share"} />
          </div>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={labels.search}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
              dark ? "border-white/30 text-white hover:border-white" : "border-line text-ink hover:border-gold"
            }`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m16.5 16.5 4 4" strokeLinecap="round" />
            </svg>
          </button>

          <Link
            href={locale === "ko" ? "/en/" : "/ko/"}
            onClick={closeAll}
            className={`hidden h-10 items-center rounded-full border px-3 text-[12px] font-bold tracking-[0.08em] sm:flex ${
              dark ? "border-white/30 text-white hover:border-white" : "border-line text-ink hover:border-gold"
            }`}
            aria-label={labels.language}
          >
            {locale === "ko" ? "EN" : "KO"}
          </Link>

          <div className={dark ? "[&_button]:!border-white/30 [&_button]:!text-white" : ""}>
            <ThemeToggle label={labels.theme} />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={labels.menu}
            aria-expanded={menuOpen}
            className={`flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              dark ? "border-white/30 text-white" : "border-line text-ink"
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {menuOpen ? <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className={`border-t ${solid ? "border-line bg-paper" : "border-white/20 bg-black/70 backdrop-blur-md"}`}>
          <div className="shell py-3">
            <label className="relative block">
              <span className="sr-only">{labels.search}</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") submitSearch();
                  if (e.key === "Escape") setSearchOpen(false);
                }}
                placeholder={labels.searchPlaceholder}
                className={`field ${solid ? "" : "!border-white/30 !bg-white/95 !text-ink"}`}
              />
            </label>
            {query.trim() !== "" && (
              <ul className={`mt-2 divide-y ${solid ? "divide-line bg-surface" : "divide-white/15 bg-white text-ink"}`}>
                {results.length === 0 && <li className="px-3 py-3 text-sm text-muted">{labels.searchEmpty}</li>}
                {results.map((r) => (
                  <li key={r.code}>
                    <Link
                      href={`${base}/${r.code}/`}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm font-semibold hover:text-gold"
                      onClick={closeAll}
                    >
                      <span aria-hidden="true">{r.flag}</span>
                      {r.name}
                      <span className="text-xs font-normal text-muted">{r.nameLocal}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-line bg-paper lg:hidden">
          <nav className="shell grid py-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="py-3 text-[15px] font-semibold text-ink">
                {link.label}
              </Link>
            ))}
            <Link href="/login/" onClick={closeAll} className="py-3 text-[15px] font-semibold text-ink">
              {labels.login}
            </Link>
            <Link href={locale === "ko" ? "/en/" : "/ko/"} onClick={closeAll} className="py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-gold">
              {locale === "ko" ? "English" : "한국어"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
