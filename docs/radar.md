# 여행 DB 레이더 (자동 수집 · 데이터형 SEO)

`travel.bizaito.com` 의 지역·테마 데이터 페이지는 **매일 아침 자동 수집한 스냅샷**으로 만들어진다.
서버·DB·유료 API 없이 정적 파일만 쓰므로 비용은 0원이다.

## 1. 흐름

```
공개 데이터 ──▶ scripts/radar/collect.mjs ──▶ src/data/radar/latest.json (커밋)
                                                    │
                                        next build (정적 export)
                                                    │
        /ko/radar/ · /ko/radar/{시도}/ · /ko/radar/{시도}/{분류}/ · /ko/theme/{분류}/ · /ko/spot/{ID}/
```

매일 06:30(KST) 수집기가 돌아 스냅샷을 새로 만들고, `next build` 로 `out/` 을 만든 뒤 Cloudflare Pages(`travel-bizaito`)에 바로 올린다.
실행 경로는 두 가지다.

- 워크스페이스 예약 작업 `scheduled-actions/travel-radar-daily` (현재 쓰는 경로)
- GitHub Actions `.github/workflows/travel-radar.yml` (저장소 `simpleisabest/TRAVEL-BIZAITO`, 수집·커밋·빌드·배포까지 같은 순서)
  — 2026-12-12 기준 이 계정의 **private 저장소에서는 Actions 작업이 시작되지 않는다**(0 step 즉시 실패, 실행 분 부족).
  저장소를 공개로 전환하거나 Actions 분을 확보하면 워크플로만으로 돌릴 수 있다.

## 2. 수집 출처

| 출처 | 라이선스 | 인증키 | 지금 상태 |
| --- | --- | --- | --- |
| 위키데이터 (Wikimedia) | CC0 | 불필요 | **매일 수집 중** (4,541건) |
| KOPIS 공연예술통합전산망 | 공공데이터포털(출처 표시) | `KOPIS_SERVICE_KEY` | **수집 중** (2026-12-12 인증키 발급, 600건) |
| 한국관광공사 TourAPI 4.0 | 공공데이터포털(출처 표시) | `TOURAPI_SERVICE_KEY` | 인증키 대기 |
| 고캠핑 캠핑장 정보 | 공공데이터포털(출처 표시) | `GOCAMPING_SERVICE_KEY` | 인증키 대기 |

키가 없는 출처는 **요청 자체를 보내지 않고** 스냅샷에 `key_missing` 으로 남는다. 화면에도 &lsquo;인증키 대기&rsquo;로
표시되며, 0건을 정상 수집처럼 꾸미지 않는다.

### 인증키를 넣는 방법

1. [data.go.kr](https://www.data.go.kr) 로그인 → 아래 데이터를 **활용신청**(개발계정은 자동승인).
   - 국문 관광정보 서비스(GW): https://www.data.go.kr/data/15101578/openapi.do
   - 고캠핑 정보 조회서비스(GW): https://www.data.go.kr/data/15101933/openapi.do
2. KOPIS 는 로그인 없이 https://www.kopis.or.kr/por/cs/openapi/openApiUseSend.do 에서 신청하면
   입력한 이메일로 **인증키가 바로 발급**된다(2026-12-12 발급분은 vault `KOPIS_SERVICE_KEY` 에만 저장).
3. 발급된 **일반 인증키(Encoding)** 는 커밋하지 않고 vault named secret 으로만 보관한다.
   수집기·배포를 돌리는 실행 환경에 같은 이름의 환경변수로 넣으면 켜진다.

로컬에서 시험할 때는 같은 이름의 환경변수를 주면 된다.

이 워크스페이스에는 시스템 node 가 없어서 `/workspace/.runtime/node-v22.14.0-linux-x64/bin` 을 PATH 에 넣어 쓴다.

```bash
TOURAPI_SERVICE_KEY=... node scripts/radar/collect.mjs --only=tourapi
```

### 하루 호출 예산 (개발계정 1,000회/일)

| 출처 | 한 회차 호출 | 방식 |
| --- | --- | --- |
| TourAPI | 6~30회 | 축제 90일치(최대 3쪽) + 시도 2곳(9일 주기 순환) × 분류 6종 × 최대 2쪽 |
| 고캠핑 | 최대 40회 | 100건씩 전국 한 바퀴(약 3,100건) |
| KOPIS | 최대 6회 | 오늘~30일 뒤 공연 100건씩 |

TourAPI 는 전국(약 26만 건)을 하루에 받을 수 없어 **9일에 한 바퀴** 돌도록 설계했다. 순환 상태는
날짜에서 계산하므로 별도 상태 파일이 필요 없다(`rotationFor`). 한 회차에 받지 않은 지역의 이전 수집분은
스냅샷에서 지우지 않고 그대로 남긴다(`scope.provinces`).

## 3. 스냅샷 구조 (`src/data/radar/latest.json`)

```jsonc
{
  "schema": 1,
  "generatedAt": "2026-12-11T12:22:13.953Z",
  "sources": [{ "id": "wikidata", "status": "ok", "items": 4541, "keyEnv": null, "lastSuccessAt": "…" }],
  "stats": { "total": 4541, "withCoords": 3495, "withProvince": 2993,
             "byCategory": { "mountain": 2663 }, "byProvince": { "gangwon": 578 } },
  "categories": [{ "code": "mountain", "ko": "산·등산", "noun": "산" }],
  "provinces": [{ "code": "gangwon", "ko": "강원특별자치도", "short": "강원", "intro": "…" }],
  "items": [
    { "id": "wd:Q482644", "source": "wikidata", "sourceId": "Q482644", "category": "mountain",
      "name": "설악산", "nameEn": "Seoraksan", "province": "gangwon",
      "lat": 38.11944, "lng": 128.46556, "elevation": 1708, "sitelinks": 25,
      "sourceUrl": "https://www.wikidata.org/wiki/Q482644", "collectedAt": "…" }
  ]
}
```

- 지역(P131) 사슬이 끊긴 항목은 `province` 가 비어 있고, 지역 페이지에서 빠진다. 이 건수는 화면의
  &lsquo;지역·좌표 확인&rsquo; 수치와 전체 수치의 차이로 그대로 드러난다(숨기지 않는다).
- 한 출처가 실패하면 **그 출처의 이전 수집분을 남기고** `status: "failed"` 와 이유를 적는다.
- `runs.jsonl` 에 회차별 실행 기록(시각·총계·출처별 상태)이 한 줄씩 쌓인다.

## 4. 페이지 규칙

| 주소 | 수 | 내용 |
| --- | --- | --- |
| `/ko/radar/` | 1 | 수집 현황·출처 상태·시도/테마 진입 |
| `/ko/radar/{시도}/` | 17 | 지역 개요 + 분류별 요약 + 대표 항목 + 큐레이션 축제/캠핑 |
| `/ko/radar/{시도}/{분류}/` | 106 | 그 지역·분류 **전체 목록**(높이·좌표·지도 링크) |
| `/ko/theme/{분류}/` | 9 | 전국 목록 + 시도별 건수 |
| `/ko/spot/{ID}/` | 220 | 개별 상세(기본 정보·지도 3종·주변 항목·FAQ) |

상세 페이지는 **지역·좌표가 있고 문서 연결이나 홈페이지가 확인된 항목**을 분류별 상한 안에서 연다
(`src/lib/radar.ts` 의 `DETAIL_RULE`). 나머지 항목도 지역×분류 목록 표에 빠짐없이 실린다.
모든 수집 항목에 페이지를 찍어내면 내용이 얇아져 검색 품질에 해가 되고 빌드도 무거워지기 때문이다.

사이트맵(`/sitemap.xml`)에는 실제로 열린 주소 405개만 넣는다. RSS(`/rss.xml`)에는 칼럼과 함께
최근 수집 항목 30건이 들어간다.

## 5. 검사

```bash
node --test scripts/radar/test/     # 수집기 단위 테스트(파서·중복 제거·순환·XML)
npm run typecheck                   # tsc --noEmit (빌드에서는 타입 검사를 끄고 여기서 한다)
npm run test                        # vitest — 스냅샷 수치·중복·좌표 범위 검사 포함
npm run build                       # next build → out/
node scripts/qa-radar.mjs           # 390×844 실화면 QA(콘솔 오류 0·가로 넘침 0·공유 버튼·JSON-LD)
```

## 6. 알려진 한계

- 위키데이터의 한국 산·사찰 항목은 상당수(전체의 약 1/3)가 상위 행정구역(`P131`)이 비어 있어 지역 목록에
  들어오지 못한다. 원본 데이터가 채워지면 자동으로 편입된다.
- TourAPI·KOPIS 는 인증키가 없어 아직 0건이다. 키를 넣으면 코드 수정 없이 켜진다.
- 사진은 사이트에 이미 있는 CC0 실사만 쓴다. 항목별 사진을 붙이려면 CC0/퍼블릭 도메인만 골라
  내려받는 별도 스크립트가 필요하다(초상권·라이선스 확인 필수).
