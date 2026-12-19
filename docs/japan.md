# 🇯🇵 일본 여행 레이더 (무키 6종) + 5종 그물망 도구

> `travel.bizaito.com/{lang}/jp/` — API 키 0건, 공식 오픈데이터만 수집. 2026-12-19 Phase 0 배포.

## 1. 구조

| 경로 | 내용 |
| --- | --- |
| `/{lang}/jp/` | 일본 허브 — 5종 도구 진입 카드 · 긴급 번호 · 돌피니/모모씨 · 오픈데이터 레이더(날씨·관광 포인트·표고·위키데이터·데이터셋·도도부현) |
| `/{lang}/jp/budget/` | ① 예산·일정 계산기 (trip-engine `planBudget` + Frankfurter 환율) |
| `/{lang}/jp/check/` | ② 입국·준비물 자가진단 (공식 링크 중심, localStorage `jp-check-v1`) |
| `/{lang}/jp/compare/` | ③ 도시 비교기 — 도쿄·오사카·교토 (경비·위키데이터 건수·기상청 날씨·기차) |
| `/{lang}/jp/checklist/` | ④ 맞춤 체크리스트 (localStorage `jp-checklist-v1`) |
| `/{lang}/jp/guide/` | ⑤ 현지 가이드 + 긴급 번호 + 출처 표기 + 돌피니/모모씨 버튼 |

- 언어: `ko` · `en` (`generateStaticParams` = locales)
- 기존 `app/[lang]/[country]/page.tsx` 는 `jp` 를 제외한다(같은 정적 경로 중복 방지).
- 사이트맵: `src/app/sitemap.ts` 에 허브(변경) + 5개 도구 URL 추가.

## 2. 수집기 — `scripts/travel-global/collect-jp.mjs`

```
npm run radar:jp     # == node scripts/travel-global/collect-jp.mjs
```

출력: `src/data/travel-global/jp.json` (스냅샷 · 85KB)

| # | 출처 | 엔드포인트 | 라이선스 | 실측 |
| --- | --- | --- | --- | --- |
| 1 | HeartRails Geo API | `geoapi.heartrails.com/api/json?method=getPrefectures` | 출처 표기(국토교통성 위치참조정보 가공) | 도도부현 47 |
| 2 | 도쿄도 오픈데이터 카탈로그 (CKAN) | `catalog.data.metro.tokyo.lg.jp/api/3/action/package_search` | CC BY 4.0 | 전체 9,790 · 관광 검색 164 |
| 3 | 도쿄도 오픈 API | `service.api.metro.tokyo.lg.jp/api/{id}/json` (POST `{}`, 6개 자치구) | CC BY 4.0 | 관광 포인트 199 (좌표 179) |
| 4 | e-Gov 데이터 포털 (CKAN) | `data.e-gov.go.jp/data/api/action/package_search` | 정부표준이용규약 | 전체 18,964 · 運輸・観光 1,948 |
| 5 | 국토지리원 표고 API | `cyberjapandata2.gsi.go.jp/.../getelevation.php` | 出典：国土地理院 | 산 12곳 (위키데이터 좌표 기준) |
| 6 | 기상청(JMA) 예보 JSON | `www.jma.go.jp/bosai/forecast/data/forecast/{130000,270000,260000}.json` | 出典：気象庁 | 도쿄·오사카·교토 3일 예보 |
| 7 | Wikidata (WDQS) | `query.wikidata.org/sparql` — `wikibase:around` 60/24/22km · 관광 클래스 32종 | CC0 | 도쿄 29 · 오사카 14 · 교토 40 |
| 8 | Frankfurter (ECB) | `api.frankfurter.dev/v1/latest?base=JPY&symbols=KRW,USD` | ECB 기준환율 | 1엔 = 8.3285원 (2026-12-18) |

**쓰지 않은 것**: Open-Meteo · BOM · 공개 Overpass · OSM 표준 타일 · 키가 필요한 API(키 신청 0건).

- 실패한 출처는 `sources[].status = "failed"` 와 `failures[]` 에 이유를 남긴다(0건이면 0건대로 표시).
- 화면 숫자는 전부 스냅샷 그대로라, 다시 돌리면 수집일과 함께 갱신된다.
- 자동 스케줄(`travel-radar-daily`) 연결은 아직 하지 않았다 — 필요하면 같은 명령을 추가하면 된다.

## 3. 화면 부품

- `src/lib/japan.ts` — 스냅샷 타입·헬퍼(날씨 요약, 지도 링크, 자치구 라운드로빈 선택)
- `src/data/japan.ts` — 도구 카드 문구, 긴급 번호, 자가진단 선택지·공식 링크, 도시 비교 시드, 체크리스트 풀, FAQ
- `src/components/source-note.tsx` — `SourceNote` (출처·라이선스·수집일 공통 표기)
- `src/components/jp-emergency-card.tsx` — 경찰 110 · 구급/소방 119 · 해상 118 · JNTO 050-3816-2787 · 영사콜센터 +82-2-3210-0404 (`tel:`)
- `src/components/jp-field-assist.tsx` — 돌피니 현장 비서(`window.dolphiny.ask`) + 모모씨 일정표(`chatdolpini.com/planner/`)
- `src/components/jp-budget.tsx` · `jp-check.tsx` · `jp-compare.tsx` · `jp-checklist.tsx` (client)
- `src/app/[lang]/jp/shared.tsx` — 빵길·도구 헤더·도구 간 크로스 링크

## 4. 검증 (2026-12-19)

- 빌드: `NEXT_TURBO=1 NEXT_SKIP_TYPE_CHECK=1 node node_modules/next/dist/bin/next build` → `set-html-lang.mjs` → `fix-fr-page.mjs` → `wrangler pages deploy out --project-name travel-bizaito --branch main`
- 정적 페이지 562 → **572** (ko/en × 6 = 12), `out/` 파일 2,886 → **2,943**
- `/ko/radar/` 본문 텍스트 동일(빌드 해시만 변경) — 회귀 0
- `seo100point.com` 감사 엔진(`work/seo100/audit.mjs`): ko/en 12개 페이지 전부 **100점**
- 390×844 실브라우저 QA(`scripts/qa-jp.mjs`): 12개 페이지 가로 넘침 0px · h1 1개 · broken link 0 · 도구 상호작용(입력→결과) 정상 · localStorage 유지
  - 콘솔 오류는 사이트 공통 스크립트 Travelpayouts Drive(`emrldtp.com/entrypoint_config` CORS) 3건뿐이며, 손대지 않은 `/ko/radar/` 에서도 동일하게 나타남(기존 현상). 새 코드에서 나온 오류는 0건.
- 스크린샷: `screenshots/jp-pilot-1219/` (390px, ko/en)
