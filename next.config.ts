import type { NextConfig } from "next";

/**
 * travel.bizaito.com — 비자이토 트립.
 * Cloudflare Pages(무료) 정적 배포: 모든 페이지를 정적 HTML 로 내보내 서버비 0원.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  // 타입 검사는 `npm run typecheck`(tsc --noEmit)로 따로 돌린다.
  // 정적 페이지가 700장이라 빌드 안에서 한 번 더 검사하면 시간이 20초 넘게 더 든다.
  typescript: { ignoreBuildErrors: true },
  experimental: { cpus: 4 },
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://travel.bizaito.com",
  },
};

export default nextConfig;
