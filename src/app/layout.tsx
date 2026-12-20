import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { ThemeScript } from "@/components/theme-script";
import { TravelpayoutsDrive } from "@/components/travelpayouts-drive";
import { PwaRegister } from "@/components/pwa-register";

/**
 * 2026-12-20 대표님 긴급 지시 — 2027-01-01 00:00 공개 전까지 돌피니 위젯 스크립트 비노출.
 * 2027-01-01 00:00 정시에 이 값만 true로 바꾸면 위젯이 그대로 다시 켜진다.
 */
const SHOW_DOLPHINY_SCRIPT = false;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline.ko}`,
    template: `%s | ${site.name}`,
  },
  description: site.description.ko,
  applicationName: site.name,
  keywords: [
    "여행",
    "여행 가이드",
    "해외여행 예산",
    "여행 경비 계산",
    "할인코드",
    "축제",
    "캠핑",
    "비자이토 트립",
    "travel guide",
  ],
  authors: [{ name: site.business.company, url: "https://bizaito.com" }],
  creator: site.business.company,
  publisher: site.business.company,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline.ko}`,
    description: site.description.ko,
    images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline.ko}`,
    description: site.description.ko,
    images: ["/icons/icon-512.png"],
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: site.name, statusBarStyle: "default" },
  category: "travel",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.backgroundColor },
    { media: "(prefers-color-scheme: dark)", color: "#1e2433" },
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.business.company,
  url: "https://bizaito.com",
  email: site.business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.business.address,
    addressCountry: "KR",
  },
  brand: { "@type": "Brand", name: site.name, url: site.url },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "ko",
  description: site.description.ko,
  publisher: { "@type": "Organization", name: site.business.company },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-theme="light" suppressHydrationWarning>
      <head>
        <script async src="https://stats.bizaito.com/t.js" data-site="travel" />
        <ThemeScript />
        <TravelpayoutsDrive />
        <link rel="alternate" type="application/rss+xml" title={`${site.name} 블로그`} href="/rss.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd]) }}
        />
      </head>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        {children}
        <PwaRegister />
        {SHOW_DOLPHINY_SCRIPT && (<script src="https://autoaction.site/dolphiny.js" data-site="travel.bizaito.com" data-theme="auto" defer />)}
      </body>
    </html>
  );
}
