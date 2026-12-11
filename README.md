# 비자이토 트립 (travel.bizaito.com)

11개국 여행 가이드 · 예산 계산 · 날짜별 일정 · 제휴·할인 안내 · 축제/캠핑 정보를 한 흐름에 담은 여행 포털입니다.
Next.js 정적 내보내기(`out/`)로 Cloudflare Pages(무료)에 그대로 올릴 수 있습니다.

## 스택

- Next.js 16 (App Router, `output: "export"`), React 19, TypeScript 5
- Tailwind CSS 4 (`@tailwindcss/postcss`)
- PWA: `public/manifest.webmanifest`(route) + `public/sw.js`
- 테스트: Vitest 5 · 확인 스크립트: Playwright 1.64

## 화면 구조 (12단계)

| 단계 | 위치 |
| --- | --- |
| ① 메인 | `components/hero.tsx` — 풀블리드 실사 히어로 |
| ② 조건 입력 | `components/plan-experience.tsx` — 히어로에 걸치는 검색 바 |
| ③ 경비 계산(도넛) | 같은 파일, SVG 도넛 + 항목 막대 |
| ④ 추천 여행지 | 같은 파일의 가로 스크롤 피드 |
| ⑤ 상세 일정 | 같은 파일, 날짜별 타임라인 |
| ⑥⑧ 액티비티·할인코드·항공·숙소 | 같은 파일 `#booking` 카드 |
| ⑦ 체크리스트 | 같은 파일 `#checklist` (localStorage 저장) |
| ⑨ 다국어 | `/{lang}` · `/{lang}/{country}` (`ko`, `en`) |
| ⑩ /blog | `app/blog` (글 6편, 각 3~4장 실사) |
| ⑪ FAQ | `components/sections.tsx` `Faq` |
| ⑫ 푸터 | `components/site-footer.tsx` — 패밀리 카드 + 사업자 정보 |

## 경로

```
/                     한국어 홈
/ko, /en              언어별 홈
/ko/guides            나라별 가이드 목록
/ko/jp                나라별 가이드 (11개국 × 2개 언어)
/ko/deals             제휴·할인
/ko/events            축제·캠핑·등산
/blog, /blog/{slug}   여행 칼럼 (한국어)
/login                로그인 UI (구글·애플·이메일)
/about /privacy /terms /disclosure
/ko/radar                  여행 DB 레이더(수집 현황·출처 상태)
/ko/radar/{시도}            시도별 데이터(축제·산·사찰·해수욕장 …)
/ko/radar/{시도}/{분류}      시도×분류 전체 목록
/ko/theme/{분류}            전국 분류별 목록
/ko/spot/{ID}              개별 상세(좌표·지도·주변 항목·FAQ)
/sitemap.xml /robots.txt /rss.xml /manifest.webmanifest
```

## 여행 DB 레이더 (자동 수집)

매일 06:30(KST) GitHub Actions 가 공개 데이터를 다시 받아 `src/data/radar/latest.json` 을 갱신하고,
그 스냅샷으로 지역·테마·상세 페이지를 정적 생성합니다. 서버·DB 비용 0원.

| 출처 | 상태 |
| --- | --- |
| 위키데이터(CC0) | 매일 수집 |
| TourAPI · 고캠핑 · KOPIS | 인증키를 넣으면 자동 수집(지금은 `key_missing` 표기) |

```bash
npm run radar        # 수집 → 스냅샷 갱신
npm run radar:dry    # 파일 쓰지 않고 결과만 확인
npm run test:radar   # 수집기 단위 테스트
npm run qa:radar     # 390×844 실화면 QA
```

자세한 구조·키 발급 방법·한계는 [docs/radar.md](docs/radar.md) 에 적었습니다.

## 데이터

| 파일 | 내용 |
| --- | --- |
| `src/data/countries.ts` | 11개국 가이드·예산 단가·일정 시드·체크리스트·입국 안내 |
| `src/data/deals.ts` | 제휴 20건 (공식 링크, 코드는 발급 전이라 비움) |
| `src/data/festivals.ts` | 축제 33건 (월 단위) |
| `src/data/camping.ts` | 국내 캠핑장 6곳 · 등산로 5곳 |
| `src/data/posts.ts` | 칼럼 6편 |
| `src/data/credits.ts` | 사진 출처 (스크립트로 생성) |
| `src/lib/trip-engine.ts` | 예산·일정·체크리스트·추천·복사 문자열 엔진 |

### 예산 계산식

```
항공 = 왕복 기준 단가 × 출발지 계수
숙소 = 1박 단가 × 스타일계수 × (일수-1)
식비·교통·액티비티 = 1일 단가 × 스타일계수 × 일수
예비비 = 소계의 8%
스타일: 알뜰(0.6~0.75) · 균형(1) · 여유(1.3~1.8)
```

## 사진

`public/blog-images/` 의 44장은 전부 위키미디어 공용의 **CC0 / 퍼블릭 도메인** 실사입니다.
`scripts/fetch-photos-exact.py` 가 라이선스를 다시 확인한 뒤 내려받고, 출처를 `credits.json` 에 남깁니다.
인물이 주 피사체인 사진은 쓰지 않았습니다.

```bash
npm run photos   # 사진 재수집 + 리사이즈
```

## 브랜드 자산

대표님이 주신 지구본+나침반 이미지에서 바깥 흰 배경만 투명하게 따서 파비콘·PWA 아이콘·로고를 만듭니다.

```bash
npm run assets   # scripts/build-brand-assets.py
```

## 검증

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run test         # vitest (47 테스트)
npm run build        # next build → out/ (+ out/en/** 의 html lang 보정)
#   로컬에서 시간이 모자라면 NEXT_SKIP_TYPE_CHECK=1 npm run build (타입 검사는 npm run typecheck 로 따로)
npm run verify:ui    # 브라우저 동작 10항목 (서버 자동 기동)
npm run shots        # 모바일 390×844 · 데스크톱 스크린샷 → .work/shots/
```

`verify:ui` 는 조건 변경 → 예상 경비 갱신, 스타일 전환, localStorage 유지, 복사 문자열에 마크다운 기호 없음,
체크리스트 유지, 테마 전환, 모바일 메뉴, 축제 탭, 영문 페이지를 확인합니다.
(Playwright 실행 시 `LD_LIBRARY_PATH=/workspace/chromium-libs/usr/lib/x86_64-linux-gnu:...` 필요)

## 배포 (Cloudflare Pages)

```
빌드 명령: npm run build
출력 디렉터리: out
```

정적 파일만 쓰므로 서버·DB·유료 API 비용은 0원입니다. `public/_headers`, `public/_redirects` 가 함께 배포됩니다.

## 의도적으로 비워 둔 것

- **할인 코드**: 제휴처가 발급한 코드만 표시하는 원칙이라, 발급 전에는 코드 칸이 비어 있습니다.
  대신 공식 할인 페이지 링크와 마크다운 기호 없는 '예약 메모 복사'를 제공합니다.
- **계정 서버**: `/login` 은 UI 만 있고 서버를 연결하지 않았습니다. 화면에도 그 사실을 적었습니다.
- **후기·별점**: 확인할 수 없는 평가는 넣지 않습니다.
- **추적 파라미터**: 제휴 승인 후 `src/data/deals.ts` 의 `url` 에만 붙이면 됩니다.
