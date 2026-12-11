import Image from "next/image";

/** 대표님이 주신 지구본+나침반 로고(흰 배경만 투명 처리). 새로 그린 SVG 는 쓰지 않는다. */
export function LogoMark({ size = 36, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src="/logo/trip-mark-256.png"
      alt=""
      width={size}
      height={size}
      priority
      className={`breathe object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function Wordmark({ locale = "ko", tone = "ink" }: { locale?: "ko" | "en"; tone?: "ink" | "light" }) {
  const color = tone === "light" ? "text-white" : "text-ink";
  return (
    <span className={`leading-none ${color}`}>
      <span className="block text-[10px] font-bold uppercase tracking-[0.28em] opacity-70">
        {locale === "ko" ? "BIZAITO TRIP" : "비자이토 트립"}
      </span>
      <span className="mt-1 block text-[17px] font-extrabold tracking-[-0.02em]">
        {locale === "ko" ? "비자이토 트립" : "BIZAITO TRIP"}
      </span>
    </span>
  );
}
