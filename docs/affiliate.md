# 여행 포털 제휴·API 수익화 (2026-12-12 조사·준비)

`travel.bizaito.com` 에 **API·제휴가 있는 여행 회사를 실제로 연결해 수익을 내는 일**의 조사 결과와,
계정 승인만 나면 바로 켜지는 코드를 정리한 문서. 대표님 지시: "여행 포털에 API 있는 회사들 다 연결해서,
라이선스 따고, 돈 벌어"(2026-12-12 00:05).

## 0. 한 줄 결론

**연결 코드는 다 준비했다. 지금 막고 있는 것은 ① 대표님 계정으로 받아야 하는 제휴 승인 ② 트래픽이다.**
사이트는 이미 승인 심사에 필요한 요건(여행 콘텐츠 400쪽대·사업자 정보·개인정보·제휴 고지·HTTPS)을 갖췄으므로,
가장 먼저 **Travelpayouts 무료 가입 1건**만 하면 부킹·아고다·트립닷컴·클룩·겟유어가이드와 eSIM 3종(예심·세일리·에어알로)이
한꺼번에 켜진다(코드 수정 0줄, 명령 1줄).

## 1. 실측 현황 (2026-12-12 00:0x KST)

| 항목 | 상태 | 근거 |
| --- | --- | --- |
| 제휴 추적 링크 | **0건** | `src/data/deals.ts` 20건 전부 제휴처 **홈 주소만**(`https://www.agoda.com/` 등). 추적 파라미터·ID 없음 |
| 제휴 코드(쿠폰) | 0건 | `deal.code` 전부 비어 있음(지어내지 않음) |
| 애드센스 | **0건** | `src` 전체 `ca-pub` 0건. `travel.bizaito.com/ads.txt` **404** |
| 애드센스 게시자 ID | 있음 | 루트 `www.bizaito.com/ads.txt` 200 → `google.com, pub-6775676862232694, DIRECT, f08c47fec0942fa0` |
| 애드센스 하위도메인 | **루트 파일로 커버됨** | AdSense 문서: 하위도메인 게시자 ID가 루트와 같으면 `subdomain=` 선언도, 하위 ads.txt도 필요 없음 |
| 공공데이터 3종 | `key_missing` | `TOURAPI_SERVICE_KEY`·`GOCAMPING_SERVICE_KEY`·`KOPIS_SERVICE_KEY` 미설정(수집기 코드는 완성) |
| 라이브 | 200 | https://travel.bizaito.com/ (정적 405~414쪽, sitemap·rss 정상) |

→ 지금 사이트는 **"제휴처 공식 페이지로 보내는 정보 사이트"**다. 수익은 0원. 이 문서는 그 0을 깨는 절차다.

## 2. 프로그램 카탈로그 (2026-12-11~12 확인)

수수료·쿠키·정산 조건은 각 사가 언제든 바꾼다. **계약 전 대시보드에서 최종 확인**해야 한다.

### 2-1. 한 번에 여러 브랜드를 여는 길 — Travelpayouts

| 항목 | 내용 |
| --- | --- |
| 정체 | 90~100여 개 여행 브랜드를 묶은 제휴 플랫폼(라트비아). 무료 가입, 가입비·월비 없음 |
| 연결 방식 | 2026-04-27부터 **프로젝트를 만들면 관련 프로그램에 자동 연결**. 일부 브랜드만 검수(보통 며칠) |
| 사이트 소유 확인 | **Drive 스크립트 설치**가 필수(미설치 시 프로젝트 미확인) |
| 정산 | PayPal **$50**, 외화계좌 송금 **$400**, WebMoney $10. 확정 예약 기준 월 단위 자동 지급 |
| API | 브랜드별로 다름. **파트너 링크 API**(`POST /links/v1/create`)는 토큰만 있으면 바로 사용, 링크 10개/요청·100요청/분. 항공 검색 API는 5만 MAU 요건으로 사실상 불가 |

Travelpayouts 안에서 우리 사이트에 바로 붙는 브랜드(공개된 요율):

| 브랜드 | 수수료 | 쿠키 | 평균 결제 | 클릭당 기대수익(eCPC) |
| --- | --- | --- | --- | --- |
| 아고다 | 숙소 결제액(세금 제외) **6%** | 1일 | $200+ | **$0.10~0.20** |
| 부킹닷컴 | 숙박 **5%** (직접 제휴는 부킹 수수료의 25~40%) | 1세션 | $131 | **$0.17** |
| 트립닷컴 | 호텔 **5.5%**, 국제선 1%, 투어·티켓 1.36%, 액티비티 3.6%, 렌터카·픽업 4.5% | 30일 | $202 | $0.02 |
| 클룩 | 일반 **5%**, 스페셜 액티비티 2% | 30일(호텔 7일) | $120 | $0.03 |
| 겟유어가이드 | **8%** | 31일 | $140 | $0.02 |
| 바이어터 | **8%** (2026-01-31까지 10% 프로모) | 30일 | $220 | $0.01 |

(eSIM 3종은 아래 2-2에서 따로 정리한다.)

eCPC는 Travelpayouts가 공개한 "클릭 1회당 평균 기대 수익"이다. 실제 값은 유입 국가·상품에 따라 크게 달라진다.
**바이어터는 영어 사이트만 받는다**(국문 우선 사이트라 후순위).

### 2-2. 해외 eSIM·유심 제휴 (건당 10~20% 달러 커미션)

| 브랜드 | 수수료 | 쿠키 | 평균 결제 | 정산 | 가입 경로 |
| --- | --- | --- | --- | --- | --- |
| **예심 Yesim** | **18%** (충전 포함 — 공식 약관 재확인) | **90일** | €25 | Travelpayouts(PayPal $50/계좌 $400) | Travelpayouts |
| **세일리 Saily** | **15%** (웹·앱 주문 전부) | 30일 | — | 구매 **40일 후** 확정 → Travelpayouts 정산 | Travelpayouts |
| **에어알로 Airalo** | **12%**(TP) / 직접 10% | 30일 | $15 | TP $50 / 직접 Impact 최소 **$15**, PayPal +2% | **Travelpayouts가 유리** |
| 노매드 Nomad | 10%부터(티어) | 30일 | — | Impact 월 정산 | Impact 직접 |
| 유비지 Ubigi | 10% | 60일 | — | Impact | Impact 직접 |
| 홀라플라이 Holafly | 비공개(신청 후 안내) | 비공개 | — | 자체 파트너 | 신청 폼 |

읽는 법:

1. **같은 브랜드도 네트워크가 더 준다.** 에어알로 10%→**12%**, 예심 10%→**18%**, 긱스카이 15%→20%.
   Travelpayouts 한 번 가입으로 **예심·세일리·에어알로 3종이 한꺼번에** 켜진다(추가 가입 0건).
2. **eSIM은 건당 금액이 작다** — €25의 18% = €4.5, $15의 12% = $1.8. 호텔 1건(6% × $200 = $12)보다 작으므로
   **건수로 버는 상품**이다. 유심·로밍·"출국 전 준비" 글에서 전환을 만들고, 나라별 가이드의 준비물 체크리스트에서 링크한다.
3. **쿠키가 길다** — 예심 90일. 여행자는 몇 주 전에 알아보고 사므로 30일보다 90일이 실제 적립률이 높다.
4. **주의**: 에어알로는 Travelpayouts 경유 시 **앱 결제가 수익에서 빠진다**(웹 결제만). 직접(Impact)은 앱 결제도 추적(Adjust 연동)하지만 요율이 10%다.
   노매드·유비지는 **첫 구매만** 수익. 에어알로·클룩은 **브랜드명으로 검색광고 금지**.

연동 방식(기술):

- eSIM 브랜드도 호텔·항공과 똑같이 **Travelpayouts 링크 API**로 변환된다(`targets.mjs`의 `airalo-esim`·`yesim-esim`·`saily-esim`,
  `sub_id`가 상품 id라 브랜드별 성과가 대시보드에서 갈린다). 별도 SDK·서버는 필요 없다.
- eSIM은 **상품 단위 딥링크**의 가치가 크다(예: "일본 3일 1GB"). 승인 후 대시보드에서 상품 URL을 복사해
  `npm run affiliate:set -- yesim-esim "https://..."` 로 넣으면 카드가 그 상품으로 바로 보낸다.
- API가 따로 있는 곳(에어알로 직접=Impact 상품 피드)은 지금 단계에서 쓸 이유가 없다. 정적 사이트라 서버 호출이 없고,
  상품 목록을 직접 크롤링하는 것은 약관 위반이다.

### 2-3. 한국 고객에게 더 강한 국내 제휴

| 프로그램 | 수수료 | 쿠키 | 정산 | 가입 조건 |
| --- | --- | --- | --- | --- |
| **마이리얼트립 마케팅 파트너** | 상품별, **최대 7%** (eSIM 프로모 20% 사례) | 7일 | 여행 완료 기준 **월 1회**, 10만원 초과 시 지급(최대 6개월 이월) | 대한민국 국적 + SNS·채널, **개인/사업자 모두 가능**, 신분증·통장사본, 심사 1~3일. 개인은 3.3% 원천징수 |
| **여기어때 마케팅 파트너** | 국내숙소 **6%**, 해외숙소 5%, 레저·티켓·패키지 4%, 해외투어 **7%**(2027-02-28까지) | 7일 | 월 정산, **최소금액 없음**, 월 50만원 이상이면 인센티브 5~15%(월 최대 300만원) | 파트너 가입·심사 후 링크 발급 |
| **야놀자** | 약 **2.8%** | 24시간 | 네트워크 정산 | 자체 센터 없음 → **링크프라이스·세시간전 등 대행 네트워크** 경유 |
| **스카이스캐너** | 공급사 수수료의 일부(성과형) | — | impact.com | **월 순방문자 5,000 이상** + HTTPS + 최신 여행 콘텐츠 → **지금은 신청 불가** |
| 코레일·레일유럽·헤르츠 | 제휴 프로그램 없음/불명 | — | — | 지금은 일반 링크 유지 |

### 2-4. 직접 계약(수수료는 조금 더 주지만 관리가 늘어난다)

| 프로그램 | 수수료 | 쿠키 | 최소 지급 | 요건 |
| --- | --- | --- | --- | --- |
| 아고다 파트너스(직접) | 완료 예약 수 기준 **4~7%** 티어(월 리셋) | — | **$200** | 웹사이트 필수, **도메인 인증**(메타태그/HTML/수동) |
| 트립닷컴 제휴(직접) | 호텔 최대 **7%**(0~199건 5%) | 웹 30일·앱 7일 | **$200** | 개인·기업 모두, 가입 후 프로필 입력해야 활성화 |
| 클룩 제휴(직접) | **5%**(스페셜 2%) | 30일(호텔 7일) | **$150** | 웹사이트 주소만 있으면 **승인 대기 없이 즉시**, 예약 3개월 후 정산 |
| 부킹닷컴(직접) | 부킹 수수료의 25~40% | 1일 | €100 | 직접 계약은 조건이 더 까다로움 |

**판단**: 아고다·부킹·트립닷컴·클룩은 **Travelpayouts 경유가 유리**(아고다 6% > 직접 4~5%, 최소지급 $50 < $200).
클룩만 직접(5%)과 Travelpayouts(5%)가 같으므로 **한 곳으로 통일**한다(중복 연결 시 귀속 충돌).
국내 3사(마이리얼트립·여기어때·야놀자)는 Travelpayouts에 없으므로 **직접 가입이 답**이다.

## 3. 대표님이 직접 하셔야 하는 것 (우선순위 순)

| # | 할 일 | 주소 | 준비물 | 소요 | 이것만 되면 |
| --- | --- | --- | --- | --- | --- |
| 1 | **Travelpayouts 가입** → 프로젝트 `travel.bizaito.com` 등록 → Drive 설치 확인 | travelpayouts.com | 이메일 하나(무료) | 10분 + 검수 며칠 | **5개 브랜드 + eSIM 3종 동시 가동** |
| 2 | 가입 후 **marker · trs · API token** 3개를 지니에게 전달 | 프로필/프로젝트 화면 | — | 2분 | `npm run affiliate:links` 1회로 링크 생성 |
| 3 | **마이리얼트립 마케팅 파트너**(사업자) 신청 | partner.myrealtrip.com | 사업자등록증, 통장사본 | 1~3일 | 국내 투어·티켓 최대 7% |
| 4 | **여기어때 마케팅 파트너** 신청 | yeogimktpartner.oopy.io | 파트너 정보 | 심사 | 국내숙소 6% |
| 5 | **data.go.kr 활용신청 3종**(TourAPI·고캠핑·KOPIS) | data.go.kr | 공공데이터 계정 | 자동승인 | 레이더 데이터 확장(수익 아님, 트래픽) |
| 6 | (선택) 클룩 직접 제휴 — Travelpayouts 검수 지연 시 대안 | affiliate.klook.com | 웹사이트 | 즉시 | 클룩 5% |
| 7 | (선택) 야놀자 — 링크프라이스/세시간전 가입 | 링크프라이스 | — | 1~3일 | 국내숙소 2.8% |

3번·4번은 **사업자 명의 가입**을 권한다(개인은 3.3% 원천징수, 사업자는 비용 처리 가능).
마이리얼트립 안내에는 "개인만"과 "개인/사업자 모두"가 섞여 있으므로, 신청 화면에서 사업자 유형이 보이면
사업자로, 없으면 개인으로 신청하고 지니에게 알려 주면 된다.

## 4. 코드에 준비해 둔 것 (승인 전에도 안전하게 배포 가능)

| 파일 | 역할 |
| --- | --- |
| `src/lib/affiliate.ts` | `dealUrl(deal)` — 추적 링크가 있으면 그것, 없으면 기존 공식 주소. https가 아닌 값은 무시 |
| `src/data/affiliate-links.json` | 링크 저장소. **지금은 비어 있음 = 동작 변화 0** |
| `scripts/affiliate/targets.mjs` | 제휴 24건 전체의 대상 URL·경로(Travelpayouts/직접) 정의 |
| `scripts/affiliate/build-links.mjs` | Travelpayouts 링크 API 호출 + 직접 링크 등록 CLI |
| `tests/affiliate.test.ts` | 대상 누락·유령 id·URL 불일치·비https 차단 등 8개 검사 |
| `tests/deals.test.ts` | 나라별 큐레이션 id 유효성·큐레이션 우선 배치 검사 2개 추가(총 67건 통과) |
| `src/data/deals.ts` | **트립닷컴(숙소)·겟유어가이드(액티비티)·예심·세일리(eSIM) 4건 추가**(20 → 24건) |
| 컴포넌트 5곳 | 딜 목록·홈 피드·일정 화면·블로그 글·**나라 가이드**의 링크를 `dealUrl()`로 교체 + `rel="… sponsored"`(구글 링크 스팸 정책 대응) |
| `dealsForCountry()` | 나라 가이드가 `countries.ts`의 **큐레이션 제휴 id를 먼저** 쓰도록 수정. 전에는 공통 6건만 나와서 나라 페이지에 클룩·에어알로 등이 빠져 있었다 |
| `src/config/site.ts` | 제휴 고지 문구를 **"받습니다"**(확정형)로 수정 — 공정위·제휴사 규정이 조건부 표현("받을 수 있습니다")을 금지 |

명령:

```bash
# ① Travelpayouts 링크 생성 (토큰·marker·trs 필요)
TRAVELPAYOUTS_TOKEN=... TRAVELPAYOUTS_MARKER=... TRAVELPAYOUTS_TRS=... npm run affiliate:links
# 미리 보기
npm run affiliate:links -- --dry

# ② 직접 승인받은 링크 등록(마이리얼트립·여기어때·야놀자 등)
npm run affiliate:set -- myrealtrip-stay "https://제휴링크"
npm run affiliate:set -- goodchoice-domestic "https://제휴링크"

# ③ 검사·배포
npm run typecheck && npm run lint && npm run test && npm run build
```

## 5. 켜는 순서와 되돌리기

1. 대표님이 1번(Travelpayouts) 완료 → marker·trs·token 회신.
2. 지니가 `npm run affiliate:links` 실행 → `src/data/affiliate-links.json`에 15건 기록(현재 대상 중 Travelpayouts 몫: 숙소·액티비티·eSIM).
3. `--set`으로 국내 3사 링크 3~4건 추가.
4. 검사(typecheck·lint·test 65건·build) 후 배포 → 링크 클릭이 제휴 대시보드에 찍히는지 확인.
5. 되돌리기: `src/data/affiliate-links.json`을 `{"links":{}}`로 되돌리면 즉시 이전 상태(공식 주소)로 복귀.

## 6. 돈 계산 (기대치, 보장 아님)

클릭 1회당 기대수익(eCPC)로 계산한 월 수익:

| 월 아웃바운드 클릭 | 아고다 중심($0.15) | 부킹($0.17) | 클룩($0.03) | 국내(마이리얼트립 7%) |
| --- | --- | --- | --- | --- |
| 1,000 | $150 (약 21만원) | $170 | $30 | 투어 10건 21만원 |
| 5,000 | $750 (약 105만원) | $850 | $150 | 투어 50건 105만원 |
| 20,000 | $3,000 (약 420만원) | $3,400 | $600 | 투어 200건 420만원 |

- 환율 1,400원/USD 가정. **eCPC는 플랫폼 평균**이라 국내 유입 위주면 아고다·부킹은 실제로 더 낮게 나올 수 있다.
- eSIM은 금액이 작다: €25 × 18%(예심) = **건당 €4.5**(약 7,000원). 월 100건이면 €450 ≈ 68만원.
  대신 **한 사람이 여행마다 반복 구매**하고 전환 문턱이 낮아, 호텔 제휴가 안 되는 트래픽에서도 수익이 난다.
- 지금 사이트의 월 아웃바운드 클릭은 **사실상 0에 가깝다**(2026-12-08 공개, 검색 유입 이력 없음).
  즉 **병목은 프로그램이 아니라 트래픽**이고, 그 트래픽은 ①레이더 414쪽 ②매일 1편 블로그 ③공공데이터 확장으로 만든다.
- 수익이 처음 찍히는 시점: 최소지급(아고다 직접 $200, Travelpayouts PayPal $50)에 못 미치면 이월된다.
  **Travelpayouts(PayPal $50)가 가장 빨리 현금화**되는 경로다.

## 7. 도메인: `travel.bizaito.com` 유지 vs `travelnova.app`

- **심사 요건**: 대부분 "완성된 사이트 + 여행 콘텐츠 + HTTPS + 연락처·사업자 정보 + 개인정보·제휴 고지"다.
  우리 사이트는 이미 충족(11개국 가이드·레이더 414쪽·블로그·약관·고지). 스카이스캐너만 **월 5,000 순방문자 하드 요건**으로 지금 불가.
- **지금은 `travel.bizaito.com`으로 승인받는 것이 정답**이다. 이유:
  1. 이미 콘텐츠·색인·도메인 평판이 쌓였고, AdSense 게시자 ID가 루트 `bizaito.com` ads.txt로 커버된다.
  2. `travelnova.app`은 새 도메인이라 **각 프로그램에 사이트를 새로 등록**해야 하고(아고다 도메인 인증, 클룩 사이트별 AID,
     Travelpayouts 프로젝트 URL 변경), 실적 이력이 0에서 다시 시작한다.
  3. `.app`은 HSTS preload TLD라 https만 허용 — 우리는 이미 https라 문제는 없지만 이점도 없다.
- **이전한다면 순서**: ① 승인 먼저(현 도메인) → ② `travelnova.app` 등록·사이트 복제 → ③ 각 프로그램에 도메인 추가·인증
  → ④ `travel.bizaito.com` → `travelnova.app` **301** → ⑤ 서치콘솔·AdSense 사이트 추가(새 도메인 심사).
  승인 전에 옮기면 심사가 두 번, 이전 후에 옮기면 재심사가 한 번 더 붙는다.
- AdSense: 하위도메인은 루트 `ads.txt`(같은 게시자 ID)로 충분하다(확인 완료). `travelnova.app`으로 옮기면
  그 도메인에 `ads.txt`를 새로 두고 AdSense에 사이트를 추가해야 한다.

## 8. 규정·리스크 체크리스트

- **공정위 표시**: 링크 근처에 "수수료를 받습니다"를 **확정형**으로. "받을 수 있습니다"는 제휴사 규정 위반 소지 → 수정 완료.
  본문보다 눈에 띄게, 접히는 영역·푸터에만 두지 않는다(`affiliateNote`·`/disclosure`에 상시 노출).
- **클룩**: 브랜드 키워드 유료검색·SEO 금지, 6개월 무실적 시 정지, 예약화면 긁기·후기 복사 금지.
- **여기어때**: 콘텐츠 **제목에 '여기어때' 금지**, 상품과 다른 이미지·정보 사용 시 수익 몰수·링크 만료.
- **마이리얼트립**: 7일 쿠키, 여행 완료 후 정산, 해외 렌터카·여행자보험은 수익 제외.
- **트립닷컴**: 쿠폰·바우처·트립코인 사용분은 수수료 계산에서 제외, 노쇼·취소 제외.
- **애드센스**: 승인 전에는 광고 코드를 넣지 않는다. 넣을 때도 **본문이 충분한 페이지(블로그·레이더 상세)** 에만.
  레이더 목록처럼 항목만 나열된 화면에는 붙이지 않는다.
- **중복 연결 금지**: 같은 브랜드를 직접 제휴와 Travelpayouts에 동시에 붙이면 귀속이 갈린다. 브랜드별로 한 경로만.

## 9. 남은 결정 (대표님)

1. Travelpayouts 가입을 지금 할지(무료, 10분) — 지니가 화면 안내·입력 대행 가능. **계정 생성·약관 동의는 대표님 확인 후**.
2. 마이리얼트립·여기어때를 **사업자 명의**로 갈지(권장) 개인 명의로 갈지.
3. `travelnova.app` 등록 여부(지금 등록 가능, 2026-12-11 조회) — 승인 후 이전 권장.
4. 애드센스 코드를 여행 사이트에 넣을 시점(현재 0건, 루트 승인 상태에 종속).

---

### 참고 링크

- Travelpayouts 가입·프로젝트: https://support.travelpayouts.com/hc/en-us/articles/11395179019538
- Travelpayouts 파트너 링크 API: https://support.travelpayouts.com/hc/en-us/articles/25289759198226
- Travelpayouts 지급 최소금액: https://support.travelpayouts.com/hc/en-us/articles/360012173160
- 아고다(TP 6%): https://www.travelpayouts.com/en/offers/agoda-affiliate-program/
- 부킹(TP 5%): https://www.travelpayouts.com/en/offers/bookingcom-affiliate-program/
- 트립닷컴(TP): https://www.travelpayouts.com/en/offers/trip-com-affiliate-program/ · 직접: https://kr.trip.com/partners/
- 클룩(TP): https://www.travelpayouts.com/en/offers/klook-affiliate-program/ · 직접: https://affiliate.klook.com/ko/home
- 예심: https://www.travelpayouts.com/en/offers/yesim-affiliate-program/
- 세일리: https://www.travelpayouts.com/en/offers/saily-partner-program/ · 직접: https://saily.com/affiliate/
- 에어알로 직접(Impact, 10%): https://www.airalo.com/m/resources/airalo-affiliate-program · https://partners.airalo.com/solutions/affiliates
- 겟유어가이드: https://www.travelpayouts.com/en/offers/getyourguide-affiliate-program/
- 에어알로: https://www.travelpayouts.com/en/offers/airalo-partner-program/
- 마이리얼트립 파트너: https://partner.myrealtrip.com/welcome/marketing_partner
- 여기어때 파트너: https://yeogimktpartner.oopy.io/
- 아고다 파트너스 수수료: https://agodapartners.zohodesk.com/portal/en/kb/articles/commissions
- 스카이스캐너 심사 기준: https://www.partners.skyscanner.net/product/affiliates
- AdSense ads.txt(하위도메인): https://support.google.com/adsense/answer/9785052
