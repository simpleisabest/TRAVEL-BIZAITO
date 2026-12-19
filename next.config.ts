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
  // 타입 검사는 원칙적으로 `npm run typecheck`(tsc --noEmit)로 따로 돌린다.
  // 로컬처럼 실행 시간이 짧은 환경에서는 `NEXT_SKIP_TYPE_CHECK=1` 로 빌드 안 검사를 건너뛴다.
  // (CI·배포 빌드는 이 변수를 주지 않으므로 그대로 검사한다.)
  typescript: { ignoreBuildErrors: process.env.NEXT_SKIP_TYPE_CHECK === "1" },
  experimental: {
    cpus: Number(process.env.NEXT_BUILD_CPUS ?? 4),
    // 4GB 이하 머신·CI 에서 콜드 빌드가 OOM 으로 죽는 것을 막는다(출력은 동일, 빌드만 느려짐).
    webpackMemoryOptimizations: process.env.NEXT_LOW_MEM === "1",
    // 2GB RLIMIT_DATA 컨테이너·저메모리 빌드: 웹팩 워커 프로세스를 따로 띄우지 않고 본체에서 컴파일하고,
    // 정적 생성 동시성도 1로 낮춰 메모리 피크를 줄인다(2026-12-19, NEXT_LOW_MEM=1 일 때만).
    ...(process.env.NEXT_LOW_MEM === "1"
      ? { webpackBuildWorker: false, staticGenerationMaxConcurrency: 1 }
      : {}),
  },
  ...(process.env.NEXT_TURBO === "1" ? { turbopack: { root: "/workspace" } } : {}),
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "https://travel.bizaito.com",
  },
};

export default nextConfig;
