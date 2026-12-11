import Link from "next/link";
import type { RadarCategory, RadarItem, RadarSource } from "@/lib/radar";
import {
  categoryByCode,
  categoryPhoto,
  formatCoord,
  formatDistance,
  mapLinks,
  provinceByCode,
  radar,
  sourceStatusLabel,
  spotPath,
  spotBySlug,
} from "@/lib/radar";

const statusTone: Record<string, "ok" | "wait" | "fail"> = {
  ok: "ok",
  partial: "wait",
  key_missing: "wait",
  failed: "fail",
  skipped: "wait",
};

export function StatusBadge({ status }: { status: string }) {
  const tone = statusTone[status] ?? "wait";
  const cls =
    tone === "ok"
      ? "border-gold/40 bg-gold-soft text-gold"
      : tone === "fail"
        ? "border-danger/40 bg-danger/10 text-danger"
        : "border-line bg-surface-2 text-muted";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold ${cls}`}>
      {sourceStatusLabel[status] ?? status}
    </span>
  );
}

export function RadarBreadcrumb({ trail }: { trail: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="현재 위치" className="flex flex-wrap items-center gap-1.5 text-[12px] text-muted">
      {trail.map((entry, index) => (
        <span key={`${entry.label}-${index}`} className="flex items-center gap-1.5">
          {index > 0 && <span aria-hidden="true">/</span>}
          {entry.href ? (
            <Link href={entry.href} className="hover:text-ink">
              {entry.label}
            </Link>
          ) : (
            <span className="text-ink">{entry.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** 숫자 하나짜리 지표 */
export function StatCell({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="border-l border-line pl-3 first:border-l-0 first:pl-0">
      <p className="font-serif text-[24px] font-bold leading-none text-ink md:text-[28px]">{value}</p>
      <p className="mt-1.5 text-[11.5px] text-muted">{label}</p>
    </div>
  );
}

/** 항목 한 줄 — 폰에서는 두 줄로 자연스럽게 접힌다. */
export function ItemRow({ item, showProvince = false }: { item: RadarItem; showProvince?: boolean }) {
  const province = provinceByCode.get(item.province);
  const detail = spotBySlug(item.sourceId.toLowerCase());
  const maps = mapLinks(item);

  return (
    <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line/70 py-2.5 last:border-b-0">
      <span className="min-w-0 flex-1 text-[14.5px] font-semibold text-ink">
        {detail ? (
          <Link href={spotPath(item)} className="hover:text-gold">
            {item.name}
          </Link>
        ) : (
          item.name
        )}
        {item.nameEn && <span className="ml-2 text-[11.5px] font-normal text-muted">{item.nameEn}</span>}
      </span>

      {item.elevation !== null && (
        <span className="text-[12.5px] font-semibold text-gold">해발 {item.elevation.toLocaleString("ko-KR")}m</span>
      )}
      {showProvince && province && <span className="text-[12px] text-muted">{province.short}</span>}
      {item.period && <span className="text-[12px] text-muted">{item.period}</span>}
      {item.venue && <span className="text-[12px] text-muted">{item.venue}</span>}
      {item.lat !== null && item.lng !== null && (
        <span className="hidden text-[11.5px] tabular-nums text-muted sm:inline">{formatCoord(item)}</span>
      )}
      <span className="flex items-center gap-2 text-[11.5px] text-muted">
        {item.website && (
          <a href={item.website} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            홈페이지
          </a>
        )}
        <a href={maps[0].href} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          지도
        </a>
        {detail && (
          <Link href={spotPath(item)} className="font-semibold text-gold hover:underline">
            상세
          </Link>
        )}
      </span>
    </li>
  );
}

export function ItemList({
  itemsSignal,
  showProvince = false,
  emptyText = "해당 조건의 항목이 아직 없습니다.",
}: {
  itemsSignal: RadarItem[];
  showProvince?: boolean;
  emptyText?: string;
}) {
  if (itemsSignal.length === 0) return <p className="py-6 text-[13px] text-muted">{emptyText}</p>;
  return (
    <ul className="mt-1">
      {itemsSignal.map((item) => (
        <ItemRow key={item.id} item={item} showProvince={showProvince} />
      ))}
    </ul>
  );
}

/** 분류 띠 — 지역 페이지 상단에서 분류별 건수와 이동 링크를 같이 보여 준다. */
export function CategoryChips({
  provinceCode,
  chips,
}: {
  provinceCode: string;
  chips: { code: RadarCategory; ko: string; noun: string; count: number }[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <Link
          key={chip.code}
          href={`/ko/radar/${provinceCode}/${chip.code}/`}
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] font-semibold text-ink transition hover:border-gold hover:text-gold"
        >
          {chip.ko}
          <span className="text-[11.5px] font-normal text-muted">{chip.count}</span>
        </Link>
      ))}
    </div>
  );
}

/** 출처 카드 — 키가 없는 출처는 '인증키 대기'로 사실대로 보여 준다. */
export function SourceCard({ source }: { source: RadarSource }) {
  return (
    <article className="border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-[15px] font-bold text-ink">{source.name}</h3>
        <StatusBadge status={source.status} />
      </div>
      <p className="mt-1.5 text-[12px] text-muted">
        {source.operator} · {source.license}
      </p>
      <p className="mt-3 font-serif text-[22px] font-bold leading-none text-ink">
        {source.items.toLocaleString("ko-KR")}
        <span className="ml-1 text-[12px] font-normal text-muted">건</span>
      </p>
      {source.note && <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{source.note}</p>}
      {source.status === "key_missing" && source.keyEnv && (
        <p className="mt-2 border-l-2 border-gold pl-2 text-[11.5px] leading-relaxed text-muted">
          인증키 변수 <code className="font-mono text-[11px] text-ink">{source.keyEnv}</code> 를 넣으면 다음 수집부터
          자동으로 켜집니다.
        </p>
      )}
      {source.lastSuccessAt && (
        <p className="mt-2 text-[11.5px] text-muted">마지막 정상 수집 {source.lastSuccessAt.slice(0, 10)}</p>
      )}
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-[11.5px] font-semibold text-gold hover:underline"
      >
        원본 데이터 보기
      </a>
    </article>
  );
}

/** 카테고리 이름 — 목록·배지에서 공통으로 쓴다. */
export function categoryName(code: string): string {
  return categoryByCode.get(code as RadarCategory)?.ko ?? code;
}

export function RadarFooterNote() {
  return (
    <section className="mt-12 border-t border-line pt-6 text-[12px] leading-relaxed text-muted">
      <h2 className="text-[13px] font-bold text-ink">데이터를 대하는 원칙</h2>
      <p className="mt-2 max-w-3xl">
        이 화면의 숫자는 {radar.generatedAt.slice(0, 10)} 수집 결과 그대로입니다. 확인되지 않은 값은 비워 두고, 없는
        출처는 &lsquo;인증키 대기&rsquo;로 표시합니다. 항목의 이름·좌표·해발 같은 사실 정보만 옮겨 적고 남의 설명문은
        복제하지 않습니다. 위키데이터는 CC0(퍼블릭 도메인)라 출처만 밝히면 됩니다.
      </p>
      <p className="mt-2 max-w-3xl">
        방문 전 시설 운영 여부·주차·요금은 바뀔 수 있으니, 아래 원본 링크나 지도에서 한 번 더 확인하세요. 이 사이트는
        예약을 중개하지 않습니다.
      </p>
    </section>
  );
}

export function NearbyList({
  entries,
  title,
}: {
  entries: { item: RadarItem; metres: number }[];
  title: string;
}) {
  if (entries.length === 0) return null;
  return (
    <section className="mt-8">
      <h2 className="text-[15px] font-bold text-ink">{title}</h2>
      <ul className="mt-2">
        {entries.map(({ item, metres }) => {
          const province = provinceByCode.get(item.province);
          return (
            <li key={item.id} className="flex items-baseline gap-2 border-b border-line/70 py-2 last:border-b-0">
              <span className="text-[13.5px] font-semibold text-ink">
                <Link href={spotPath(item)} className="hover:text-gold">
                  {item.name}
                </Link>
              </span>
              <span className="text-[11.5px] text-muted">{categoryName(item.category)}</span>
              {province && <span className="text-[11.5px] text-muted">{province.short}</span>}
              <span className="ml-auto text-[11.5px] tabular-nums text-gold">{formatDistance(metres)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function CategoryHero({ category }: { category: RadarCategory }) {
  const photo = categoryPhoto[category];
  if (!photo) return null;
  return (
    <div className="relative mt-6 h-[180px] overflow-hidden md:h-[240px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo} alt="" aria-hidden="true" className="h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
    </div>
  );
}
