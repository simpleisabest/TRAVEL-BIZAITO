import { posts } from "@/data/posts";
import { site } from "@/config/site";
import { detailItems, formatCoord, provinceByCode, spotPath } from "@/lib/radar";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const postItems = posts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title.ko)}</title>
      <link>${site.url}/blog/${post.slug}/</link>
      <guid isPermaLink="true">${site.url}/blog/${post.slug}/</guid>
      <pubDate>${new Date(`${post.publishedAt}T09:00:00+09:00`).toUTCString()}</pubDate>
      <description>${escapeXml(post.deck.ko)}</description>
      <category>${escapeXml(post.category.ko)}</category>
    </item>`,
    )
    .join("\n");

  // 여행 DB — 마지막 수집에서 새로 올라온 항목 중 문서·홈페이지가 확인된 곳.
  const dataItems = [...detailItems]
    .sort((a, b) => Date.parse(b.collectedAt) - Date.parse(a.collectedAt) || b.sitelinks - a.sitelinks)
    .slice(0, 30)
    .map((item) => {
      const province = provinceByCode.get(item.province);
      const facts = [
        province?.ko,
        item.elevation !== null ? `해발 ${item.elevation.toLocaleString("ko-KR")}m` : "",
        item.lat !== null && item.lng !== null ? `좌표 ${formatCoord(item)}` : "",
      ]
        .filter(Boolean)
        .join(" · ");
      return `    <item>
      <title>${escapeXml(item.name)}${province ? ` — ${escapeXml(province.ko)}` : ""}</title>
      <link>${site.url}${spotPath(item)}</link>
      <guid isPermaLink="true">${site.url}${spotPath(item)}</guid>
      <pubDate>${new Date(item.collectedAt).toUTCString()}</pubDate>
      <description>${escapeXml(facts)}</description>
      <category>여행 DB</category>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.name)} — 여행 칼럼 · 여행 DB</title>
    <link>${site.url}/blog/</link>
    <description>${escapeXml("예산·예약·축제·캠핑을 준비 순서대로 정리한 여행 칼럼과, 매일 갱신되는 전국 여행 데이터")}</description>
    <language>ko</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml" />
${postItems}
${dataItems}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
