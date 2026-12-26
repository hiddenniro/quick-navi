# 모두의 이동

목적지를 입력하고 **자동차 · 대중교통 · 도보·자전거 · 공유이동** 탭에서 버튼을 누르면 설치된 지도·교통 앱이 바로 열리는 모바일용 웹앱입니다. (v65 — **대중교통 단계별 경로 카드(서울시 환승경로 API · 전체·버스·지하철·버스+지하철 필터 · 최적 뱃지 · 슬림 3D 캡슐 막대바 7px · 첫 승차 실시간 도착 자동 표시 · 카카오맵으로 바로 안내시작)** · v64 — **대중교통 통합 카드 ‘주변 정류장 · 지하철’(버스+지하철 거리순 혼합) · ‘🔍 도착지 주변 정류장’(도착지 좌표 기준 + `내 주변으로` 복귀) · ‘대중교통’ 탭 전용 스마트 예매 말풍선** · v63 — 실시간 자동 갱신 30초 · 최저가 알약 · 공유 버튼 이동 · v60 — **자동완성 우선 배치: 자주 가는 장소 `★`(`qn_place_favs_v1`) · 자주 간 곳 `↺ N회`(`qn_place_hits_v1`, 선택 횟수 누적)를 검색어 일치 시 카카오 결과보다 위에(100% 로컬 · 추가 API 0건 · 중복 제거) · `+ 경유지` 알약을 출발지 바 오른쪽 끝의 2줄 `경유지 / 추가` 버튼으로 이동 — 아래 `검색` 버튼과 같은 도안(`#2563EB`·흰 글씨 800·테두리 0·`border-radius:999px`·높이 46px)에 `width`·`height`·`right` 픽셀 단위 일치(차이 ≤1px, `syncWpAddWidth()`) · `#fav-row`는 `+ 자주 가는 장소 | ⚙ 내비·설정`만 · 출발지 바를 도착지 검색 바와 같은 높이 56px·패딩(16/4/4/4)으로, `#origin-q`↔`#nav-q` 글자 크기 18px/600·좌우 길이 동일(↻ 왼쪽 여백 = `음성` 버튼 폭 − 40px · `⇅` top 62px)**. 이전 v59 — **경유지(최대 5곳) `+ 경유지` 알약 · `출발지`와 `도착지` 사이 슬림 줄(초록 번호 + 카카오 자동완성 입력 + `↑`·`↓`·`×` 원형 버튼) · 네이버지도/카카오맵 공식 경유지 딥링크(`v1lat…v5` · `vp…vp5`) · 티맵·카카오맵 대중교통은 짧은 안내 + 대체 앱 선택 · 대중교통 탭 재배치: `주변 정류장` 바로 위 슬림 `🔍 도착지 정류장 검색` 바 + 폴더 탭 카드 `🎫 예매·호출(42%) | 💳 교통카드 (티머니·이즐·K-패스)(58%)` · 주유소 정유사 필터 칩(`전체|● SK|● GS|● S-OIL|● 현대|● 알뜰`, `qn_gas_brand_v1`) + 카드 정유사 컬러 뱃지(추가 API 0건) · `주변 지하철역` 실시간 미지원 역은 펼침 0px + 노란 `카카오맵 실시간` 알약·카드 탭으로 카카오맵 바로 열기**. 이전 v58 — **`자동차` 탭 `주유소`에 `가격순 | 거리순` 정렬 토글** — 유종 칩 줄(`휘발유 | 경유 | LPG`) 맨 오른쪽 끝(`margin-left:auto`)에 슬림 세그먼트, 활성은 선명한 주황(`#EA580C`·흰 글씨·연한 주황 테두리 `#FED7AA`), 기본 `가격순`, `localStorage qn_gas_sort_v1`, 이미 받은 `/gas` 응답(`price`·`dist`)을 클라이언트에서 즉시 재정렬(추가 오피넷 호출 0건) · `가격순` 1위 `최저가` 주황 뱃지 · `거리순`은 가까운 순 번호 + **실제 전체 최저가 주유소에 `최저가` 주황 뱃지 유지** · 390/360/320 한 줄·가로 넘침 0(좁으면 정렬칩만 2줄 허용) · 다크 모드 대비 유지** · **대중교통 탭 — 폴더/브라우저 탭 모양 카드(`#bus-book.book-card`): 상단 50:50 두 탭 `[🎫 바로 예매·호출 | 🔍 도착지 정류장 검색]`(활성 탭은 아래 테두리 없이 카드 본체와 한 덩어리) · 왼쪽 탭은 중복 제목 없이 5×2 차량·예매 10종 아이콘 · 오른쪽 탭은 같은 본체가 정류장 검색 UI로 전환(포커스·검색 → 실시간 버스 목록)**. 이전 v57 — **홈 화면 아이콘 30번 교체 · 클룩(Klook) 제휴 배너(1안 하단 고정 띠) · `⚙ 내비·설정`(글자 라벨) 모달 안 `❓ 사용법 보기`·`💬 의견·오류 보내기`(카카오 오픈채팅) · `자동차` 탭 검색 무반응 버그 수정(저장된 선호 내비가 없거나 ‘끔’이면 `어느 내비 앱으로 바로 열까요?` 선택 시트 → 고르면 바로 길찾기)**. 상단 4탭 3D 아이콘 56px 확대·둥근 활성 탭 · 대중교통 교통카드 3종(티머니·기후·이즐·K-패스) 한 줄 · 대중교통 토글 문구(택시호출·표예매 | 도착지 정류장 검색) · ⚙ 모달 안 글자 크기·화면 모드(다크)·시작 화면·내 차 유종·공유하기·버전. 변경 파일은 `index.html`·`sw.js`·`README.md` + 이미지 `icon-192.png`·`icon-512.png`·`icon-maskable-512.png`·`apple-touch-icon.png`(새 180px)·`klook-travel.webp`(새 여행 아이콘)·`icons3d.webp`(tab-walk 칸). 이전 v56 — **오피넷 실시간 주유소 최저가 연동 + `자동차` 탭 메뉴 `주유소(기본) · 관공서 · 은행 · 대형마트 · 축제·행사 · 문화시설` 개편**: Worker `quick-navi-bus` **`/gas`**(한국석유공사 오피넷 `aroundAll.do` · 인증키 파라미터 `certkey` · WGS84↔KATEC 변환 · 0.005°(~500m) 격자 60분 캐시로 일 300콜 보호) · `자동차` 탭 기본 칩 `주유소` 아래 유종 칩 `휘발유|경유|LPG`(`qn_gas_prod_v1`) · 순위 뱃지(`최저가` 1위 강조)·상표명·실시간 가격(크게)·거리 카드 · `출처: 한국석유공사 오피넷` · 실패 시 `오피넷에서 최저가 보기 ↗` 폴백 · 신규 `은행`(카카오 `BK9`)·`대형마트`(카카오 `MT1`) 5km 거리순. 변경 파일은 `index.html`·`sw.js`·`README.md` 3개(+ Worker `quick-navi-bus` `/gas`). 이전 v55 — **상단 3탭 3D 아이콘 교체 · 대중교통 탭 교통카드 4종 알약 한 줄을 `내 주변 정류장` 위로**: `icons3d.webp` 6×6 스프라이트의 `tab-car`(파란 3D 세단) · `tab-bus`(하늘·흰 3D 버스) · `tab-walk`(걷는 사람 + 민트 자전거, 서로 분리) 3칸만 교체(`tab-share` 포함 나머지 32칸 그대로) · `대중교통` 탭 맨 위에 교통카드 4종 알약 한 줄 `티머니 · 이즐 · 기후동행 · K-패스`(새 3D 카드 `card-climate.webp`·`card-kpass.webp`)를 놓고, `내 주변 정류장`은 다시 전체 너비 100% 풀폭 단독 버튼으로 복원 · K-패스는 공식 앱 `kr.or.kotsa.watc`(모두의카드 · 한국교통안전공단) 매니페스트에 BROWSABLE 딥링크 스킴이 없어 런처 intent + 공식 사이트 `https://korea-pass.kr/` 폴백 · 변경 파일은 `index.html`·`sw.js`·`README.md`·`icons3d.webp` 4개 + 새 이미지 `card-climate.webp`·`card-kpass.webp` 2개. 이전 v54 — **대중교통 탭 `내 주변 정류장` 줄 오른쪽에 티머니·이즐 3D 카드 알약 버튼 2개 · `주변 정류장` 옆 인라인 반경 스테퍼 `[− 500m ▾ +]` · 자동차 탭 추천 맨 앞 기본 칩 `관공서`**: 왼쪽 `내 주변 정류장` 버튼은 그대로 두고 오른쪽에 완전히 분리된 독립 알약 버튼 `[보라카드] 티머니`·`[노랑카드] 이즐` 추가(흰 배경 투명화 3D 카드 WebP 2장 · 공식 APK 매니페스트에서 확인한 `tmoney`·`cashbee` 스킴 `intent://` · 미설치 시에만 Google Play 폴백 · 행 높이는 44px 그대로) · 주변 정류장 반경은 `−`/`+` 한 번으로 즉시 100m 조절(100m·1.5km에서 비활성)하고 가운데 숫자를 누르면 기존 빠른 선택 시트(`300m·500m·1km·1.5km`)가 열림 · 자동차 탭 `내 근처 가볼 만한 곳` 칩이 `관공서 | 전체 | 명소 | 축제·행사 | 문화시설` 5개가 되고 기본 선택은 무료 카카오 로컬 `PO3`(반경 5km·거리순 15곳) 관공서 목록 · 상단 `공유이동` 탭 3D 아이콘(`icons3d.webp` `tab-share` 칸 3,0 1칸만 교체)을 모여 있는 3종(파란 차 + 자전거 + 킥보드)으로 변경. 변경 파일은 `index.html`·`sw.js`·`README.md`·`card-tmoney.webp`·`card-ezl.webp` 5개(`icons3d.webp`·다른 탭 무변경). 이전 v53 — **자동완성 ‘가까운 곳 우선’ 혼합 정렬 · 주변 정류장 반경 100m 단위 조절(100m~1.5km) · 500m 정류장 누락 수정**: 기본 정렬에서 내 위치/출발지가 있으면 거리순·정확도순 1페이지를 병렬 조회해 가까운 곳(5km 이내·최대 5곳)을 맨 앞에 + 전국 유명 장소를 그 아래에(기본 정확도순 모드만, 수동 거리순은 그대로) · `주변 정류장` 제목 바로 옆 반경 버튼 → 소형 시트에서 `− 100m` / `+ 100m` · 빠른 칩(`300m·500m·1km·1.5km`) · 300~500m도 동서남북 오프셋 조회 · 12곳 컷 해제(최대 60곳, 기본 15/20곳 + `N곳 더 보기`). 변경 파일은 `index.html`·`sw.js`·`README.md` 3개(`icons3d.webp`·다른 탭 무변경). 이전 v52 — **3D 아이콘 4칸 교체: 상단 `도보·자전거` 탭(`tab-walk`) = 하늘색 재킷으로 걷는 사람 + 민트 자전거, `공유이동` 탭 `카셰어링·렌터카` 6×1의 `lotterental`·`skrental`·`carmoa` = 차 + 여행 캐리어 3종(롯데 빨간 세단·SK 주황 SUV·카모아 보라 미니밴)** — 흰 배경·바닥 그림자 제거(투명), 바퀴·프레임·캐리어 바퀴 사이 흰 구멍까지 투명 처리. 나머지 31칸·앱 기능·레이아웃 무변경. 변경 파일은 `sw.js`·`icons3d.webp`·`README.md` 3개. 이전 v51 — **`자동차` 탭 `내 근처 가볼 만한 곳`에서 종료된 축제 숨김 + `바로 예매 · 호출` 택시 3D 아이콘 2종 브랜드판 교체**: `축제·행사`(15) 중 종료일(`end`)이 오늘보다 이전인 행사는 `전체`·`축제·행사` 목록 모두 제외(진행 중·예정만 표시) · 필터 칩 옆 개수(`전체 | 명소 | 축제·행사 | 문화시설` + 숫자)도 종료 제외 후 실제 노출 개수로 일치 · 진행 중·예정 축제가 0건이면 `현재 진행 중이거나 예정된 축제가 없어요.` 안내 · `icons3d.webp` `taxi` 칸 = 노란 kakao T 럭셔리 세단(`kakao` 표시등 + 옆문 `kakao T`), `uber` 칸 = 흰색 Uber 럭셔리 세단(파란 `Uber` 표시등 + 옆문 `Uber`). 변경 파일은 `index.html`·`sw.js`·`icons3d.webp`·`README.md` 4개(Worker·지도·앱 목록 무변경). 이전 v50 — **주변 정류장 반경 조절(200m·500m·1km·1.5km) · 자동차 탭 `내 근처 가볼 만한 곳` 한국관광공사 TourAPI 4.0 실제 사진 명소·축제·문화시설**: `주변 정류장` 옆 반경 알약(기본 `500m`, 누르면 `200m → 500m → 1km → 1.5km` 순환 · `localStorage qn_bus_radius_v1`) — 업스트림 500m 고정 한계를 500m 오프셋 중심 여러 곳 병렬 조회·중복 제거로 넘어 1km·1.5km까지 · 10분 캐시. `자동차` 탭 `내 근처 가볼 만한 곳`은 현재 위치(또는 출발지)의 **시·군·구 안** 명소(12)·축제·행사(15)·문화시설(14)을 사진 썸네일 카드로(필터 칩 `전체 | 명소 | 축제·행사 | 문화시설`, 진행 중 축제 뱃지, 거리, 누르면 선호 내비 직행) — Worker `quick-navi-bus` **`/tour`** 경유(TourAPI 15101578, 600초 캐시). 이전 v49 — 투명 3D 아이콘 · 여객선 2종(5×2 예매·호출) · 주변 지하철역 헤더 인라인 `미지원 N곳 ▾`.)

- 주소: https://hiddenniro.github.io/quick-navi/
- 설치형 웹앱(manifest + 서비스워커, `sw.js` 캐시 `quick-navi-v65` · v39부터 **stale-while-revalidate**: 같은 출처 정적 파일은 캐시에서 즉시 돌려주고 새 버전은 뒤에서 받아 갱신). 상단 헤더 오른쪽 **앱 설치** 버튼: Android Chrome 은 `beforeinstallprompt` → 네이티브 1-탭 설치 창, 그 외(iOS 등)는 `공유(□↑) → 홈 화면에 추가` / `⋮ → 홈 화면에 추가` 안내 시트. 이미 홈 화면 앱(`display-mode: standalone`)으로 열렸으면 버튼을 숨깁니다.

## v65 변경 (대중교통 단계별 경로 카드 · 슬림 3D 캡슐 막대바 · 실시간 도착 · TAGO 방면/지역명 · 도착지 주변 검색 모드 자동이동 차단)

- 서비스워커 캐시 이름은 `quick-navi-v65`(`sw.js`) · `#pickmap-version` = `모두의 이동 v65` · 공유 URL `?v=62` 그대로. 변경 파일은 `index.html`·`sw.js`·`README.md` 3개 + Worker `quick-navi-bus`(신규 `/thrgh-routes` 1개).
- **단계별 경로 카드**(`#bus-routes` · `대중교통` 탭 전용 · 출발지·도착지가 모두 확정됐을 때만): 기존 Worker `/route`(서울시 대중교통환승경로 `getPathInfoByBusNSub`)를 다시 호출해 최대 20개 경로를 정렬(도보 포함 총 소요시간 ▲ → 환승 적음 ▲ → 낮에는 심야 노선 뒤로)하고 처음 3개 카드 + `다른 경로 N개 더 보기`로 보여 줍니다. 맨 위 1번 카드에 파란 **`최적`** 뱃지, 오른쪽에 `직통`/`환승 N회`, `도보 N분 + 이동 M분`(API는 총 소요시간만 줘서 노선별 시간은 구간 직선거리 비중으로 배분), `전체 | 버스 | 지하철 | 버스+지하철` 필터 칩.
- **슬림 3D 캡슐 막대바**: 높이 **7px** 둥근 캡슐 구간 바(도보 회색 · 광역/직행 빨강 · 간선 파랑 · 지선 초록 · 지하철 노선색)에 위→아래 그라데이션 광택·얇은 하단 그림자를 넣고, 막대 안에 글자를 넣지 않고 아래에 `도보 5분 · 27분 · 15분 · 1분` 라벨을 띄웁니다.
- **단계별 안내**: `도보 N분 → {승차 정류장} 승차` → `[노선 뱃지] N분 → {하차/환승 정류장}`(환승 시 `환승` 칩) → `도보 N분 → {도착지} 도착`, 맨 아래 풀폭 **`카카오맵으로 바로 안내시작`** 버튼(⚙ 설정에서 대중교통 지도 앱을 직접 고른 경우에만 네이버지도로 바뀜 · 사용자의 “다른 카카오맵으로 하면 되지” 반영).
- **첫 승차 실시간 도착 자동 표시**: 보이는 카드의 첫 승차 정류장·노선을 기존 Worker(`/gg-arrivals` 경기 · `/subway` 서울 · 25초 캐시)로 자동 조회해 `● 실시간 · 6분 뒤 도착` / `곧 도착` / `운행 종료` 배지를 탭 없이 바로 표시. 1초마다 남은 시간 글자만 갱신하고 기존 30초 자동 갱신(`countdownTick` · 화면 비활성 시 정지)에 연동, `더 보기`로 펼친 카드도 조회합니다. 첫 승차 버스는 종점명(`routeDestName`)이 하차 정류장과 다를 때만 `→ ○○ 방면`을 함께 표시합니다.
- **미지원 구간 폴백**: 서울시 API가 못 찾는 구간(경기→경기·지방)은 `이 구간은 지도 앱에서 상세 경로를 확인하세요` + `카카오맵` · `네이버지도` 바로 열기 버튼(기존 v64 통합 카드·스마트 예매 말풍선 유지).
- **도착지 주변 TAGO 정류소 방면·지역명**(`Worker /thrgh-routes` 신규 · `getSttnThrghRouteList` · 24시간 캐시): TAGO 도착정보에는 방면·종점 필드가 없어, 정류소별 경유 노선 목록의 종점명(`endnodenm`)으로 `(○○ 외 방면)`과 펼친 도착 행의 `○○ 방면`을 보강합니다(업스트림은 파라미터명이 소문자 `nodeid`여야 정류소별로 걸러짐 — 2026-12-26 실측). TAGO 정류소 지역명(`광주 · 정류소 2084`)은 `/city-codes`의 도시명으로 채우고, nodeId가 `GGB{경기 stationId}`인 정류소는 경기 stationId를 살려 `/gg-arrivals`의 종점명(`routeDestName`)을 씁니다(김포 애기봉 등).
- **‘도착지 주변 정류장’ 검색 모드에서만 자동 이동 차단**: `#stop-search-bar`를 누른 상태(`state.destNearbyMode`)에서 도착지를 입력해 엔터/검색·후보 선택을 하면 외부 지도 앱으로 자동 이동하지 않고 앱 안에서 그 도착지 주변 버스·지하철 목록(`도착지 주변 · {장소}`)을 보여 줍니다. 평소 대중교통 검색의 자동 열기 동작은 기존 그대로이며, 외부 이동은 `바로 안내시작`·`도보이동`·`버스이동` 같은 명시적 버튼을 눌렀을 때만 일어납니다.
- 검증: `work/qn-test/test_v65_live.py` (`live` / `preview`) · 스크린샷 `v65_route_cards_390.png` · `v65_route_filter_390.png` · `v65_route_fallback_390.png` · `v65_tago_gwangju_390.png`.

## v64 변경 (대중교통 통합 카드 ‘주변 정류장 · 지하철’ · ‘도착지 주변 정류장’ · 스마트 예매 말풍선)

- 서비스워커 캐시 이름은 `quick-navi-v64`(`sw.js`) · `#pickmap-version` = `모두의 이동 v64` · 공유 URL `?v=62` 그대로. 변경 파일은 `index.html`·`sw.js`·`README.md` 3개(Worker·이미지 무변경).
- **통합 카드**: 따로 있던 `주변 정류장`(버스) · `주변 지하철역` 두 섹션을 하나의 둥근 카드(`#bus-live.transit-card` · 흰 배경·테두리·20px 라운드)로 합치고, 버스 정류장과 지하철역을 **직선거리 오름차순 한 목록에 섞어** 표시. 머리글은 `주변 정류장 · 지하철` + 인라인 반경 스테퍼 `[− 500m ▾ +]` + `운행 중만` + 단일 `● 실시간`(버스·지하철 함께 일시정지/재개) + `↻` 하나뿐(지하철 머리글의 중복 실시간·새로고침 줄 제거). 390/360/320px 한 줄·가로 넘침 0. 버스 카드(도착정보·도보이동·운행 중만)와 지하철 카드(수도권 실시간 펼침·에버라인 등 미지원 역 노란 `카카오맵 실시간` 알약·도보이동·버스이동·`미지원 N곳 ▾`)는 그대로. `#sub-live`는 더 이상 그리지 않고 숨김.
- **`🔍 도착지 주변 정류장`**: 예전 `도착지 정류장 검색`(정류장 이름 키워드 검색) 버튼을 이름 변경 — 평소엔 내 위치(출발지) 주변 통합 목록을 유지하고, 이 버튼을 누를 때만 도착지 좌표(`lat`,`lng`) 기준 주변 버스 정류장 + 지하철역을 `/gg-stops`·`/stops`·`/subway`로 조회해 통합 카드에 거리순 표시. 제목 줄이 `도착지 주변 · {장소명}` + `[내 주변으로]` 알약으로 바뀌고, `[내 주변으로]`를 누르면 내 위치(출발지) 기준 통합 목록으로 즉시 복귀. 도착지를 바꾸면 도착지 주변 모드 종료. 옛 `· 아래 지도 앱으로 확인` 문구 삭제.
- **스마트 예매 말풍선**(`#book-bubble` · `대중교통` 탭 전용 · 도착지 기준 · 출발지/현재 위치 무관 · 오른쪽 `✕` 닫기): ① 실제 기차역(주요 일반열차 정차역 목록 또는 이름/카테고리 `기차역`·`KTX`·`SRT`, 일반 지하철역은 제외) → `🚄 혹시 기차 예매를 원하시나요?` + `KTX 코레일+`·`SRT` ② `터미널` → `🚌 혹시 고속·시외버스 예매를 원하시나요?` + `고속·시외` ③ `공항`(공항버스만, 항공권 아님) → `🚌 혹시 공항버스 예매를 원하시나요?` + `공항·고속버스 티머니GO` ④ 그 밖에 출발지↔도착지 직선거리 50km 이상 → `🚄 기차·고속버스 예매를 원하시나요?` + `KTX`·`SRT`·`고속·시외`. 버튼은 기존 예매 딥링크 재사용·도착지 복사 토스트 유지. `✕` 닫으면 그 도착지에 대해 안 뜨고, 도착지를 바꾸면 다시 판별. `자동차`·`도보·자전거`·`공유이동` 탭에서는 표시되지 않음.
- 검증: `work/qn-test/test_v64_live.py` (`live` / `preview`) · 스크린샷 `v64_unified_mixed_390.png` · `v64_dest_nearby_390.png` · `v64_bubble_ktx_390.png` · `v64_bubble_airport_390.png`.

## v63 변경 (실시간 버스·지하철 자동 갱신 60초 → 30초)

- 서비스워커 캐시 이름은 `quick-navi-v63`(`sw.js`) · `#pickmap-version` = `모두의 이동 v63` · 공유 URL `?v=62` 그대로. 변경 파일은 `index.html`·`sw.js`·`README.md` 3개(Worker·이미지 무변경).
- 실시간 버스 자동 재동기화 `BUS_SYNC_MS` 60000 → 30000ms · `BUS_FRESH_MS` 55000 → 25000ms. 실시간 지하철(열려 있는 역) 자동 재동기화 `SUB_SYNC_MS` 60000 → 30000ms · `SUB_FRESH_MS` 55000 → 25000ms. 자동 갱신 배지 `title`도 `30초마다 자동 갱신`.
- 1초 프론트 카운트다운(추가 API 0회)과 `visibilitychange` 화면 비활성/백그라운드 시 타이머 완전 정지(`countdownPause`) 로직은 그대로—화면을 보고 있을 때만 30초마다 서버 재조회합니다.
- Worker `quick-navi-bus` 캐시 TTL은 `/arrivals`·`/gg-arrivals`·`/subway` 모두 25초라 30초 주기 재조회가 항상 새 값을 받습니다(Worker 수정 없음).
- `⚙ 내비·설정` 모달: `📤 친구에게 공유하기` 버튼을 모달 맨 아래(내 차 유종 아래)에서 **`닫기` 버튼 바로 아래·`❓ 사용법 보기` 위**로 이동 — `📤 공유하기 | ❓ 사용법 보기 | 💬 의견·오류 보내기` 3버튼이 한 묶음. 버튼 모양·동작·첫 방문 자동 선택 시트(숨김)는 그대로.
- 주유소 카드 최저가 표시: 왼쪽 순위 자리의 넓은 주황 `최저가` 뱃지(`.gas-rank.is-top`)를 없애고 **다른 순위와 같은 30px 동그란 숫자**(가격순 `1`, 거리순은 해당 순번)으로 통일(최저가 원만 은은한 주황 배경·테두리 `#FFF1E6`/`#FDBA74`/`#C2410C`). **주황 `최저가` 슬림 알약**(`.gas-lowest`, 18px · `#EA580C` · 11px/800 · pill 999px)은 **가격 바로 아래 오른쪽 정렬**(`.gas-right` 세로 묶음). 카드 오른쪽 구조: 가격(`1,769원` 21px/900) → 그 아래 `최저가` 알약. 거리순에서도 실제 최저가 카드에만 붙습니다.

## v62 변경 (첫 방문 소개 팝업 — `qn_intro_seen_v1` 없을 때 딱 1번 · 공유 URL `?v=62`)

- 서비스워커 캐시 이름은 `quick-navi-v62`(`sw.js`) · `#pickmap-version` = `모두의 이동 v62` · `og:image` / `twitter:image`는 `og-image.png?v=61`(새 30번 아이콘 배너) 그대로. 변경 파일은 `index.html`·`sw.js`·`README.md` 3개.

### 1. 첫 방문 소개 팝업 (`#intro-modal`)

- `localStorage qn_intro_seen_v1`이 없을 때 앱 첫 방문 시 **딱 1번** 가운데 흰 카드 모달로 노출(반투명 어두운 스크림 `rgba(0,0,0,.4)` · `z-index:140`).
- 구성: 상단 중앙 새 30번 앱 아이콘(`icon-192.png` · 96×96px · 둥근 모서리 22px · 은은한 그림자) → 제목 **`모두의 이동`**(24px/800) → 본문 3문단(14px/20px, 확정 문구 그대로) → 하단 버튼 2개 나란히(왼쪽 연회색 `#E6EBF1` **`다시 보지 않기`** · 오른쪽 파랑 `#2563EB` 흰 글씨 **`시작하기`**, pill 999px · 높이 44px · 16px/800).
- `시작하기` · `다시 보지 않기` 클릭 → `qn_intro_seen_v1 = '1'` 저장 후 닫기(다음 방문부터 자동 노출 안 함). `Esc` 키 · 배경 스크림 탭 → 저장 없이 이번만 닫기(다음 방문에 다시).
- 기존 첫 방문 ‘어느 내비 앱으로 바로 열까요?’ 바텀시트(`#pickmap-modal`)는 검색(도착지 선택) 때만 뜨는 구조라 팝업과 동시에 겹치지 않습니다. 메인 화면에는 새 버튼을 넣지 않았고 `⚙ 내비·설정 → ❓ 사용법 보기`는 그대로.
- 360/320px · 다크 모드(`html[data-theme="dark"]`) · 글자 크기 1.25배(`zoom`)에서 가로 넘침 0. 검증: `work/qn-test/test_v62_live.py` (`live` / `preview`) · 스크린샷 `v62_intro_popup_390.png` · `v62_intro_popup_dark_390.png`.

### 2. 카톡 공유 URL에 `?v=62`

- `⚙ 내비·설정 → 📤 친구에게 공유하기`(`APP_SHARE_URL`)가 `https://hiddenniro.github.io/quick-navi/?v=62`를 공유/복사합니다 — 카카오톡이 기존 캐시를 무시하고 새 30번 `og-image.png?v=61` 그림을 바로 읽도록.

### 3. `⚙ 내비·설정` 모달 다듬기 — 맨 아래 동그라미 `✕` 닫기 · `🌍 해외 길찾기 · 구글맵 열기` 풀폭 버튼

- `#pickmap-close-bottom`: 설정 모달 맨 아래(`#pickmap-version` 바로 위 · 가운데 정렬)에 44×44px 원형 `✕` 닫기 버튼(`aria-label="설정 닫기"`, 라이트 `#F1F5F9` 배경 + 2px `#1E293B` 테두리·굵은 `✕`, 다크 `#E2E8F0` 배경 + 흰 테두리·`#0F172A` ✕). 누르면 `closePickMap()` — 기존 ‘닫기’ 버튼(`#pickmap-close`)은 그대로 유지, 설정 모드에서만 표시.
- `#pickmap-google`: 작은 밑줄 링크(14px) → `display:flex; width:100%; min-height:44px; border-radius:14px; background:var(--field); border:1px solid var(--line); color:var(--text); font-size:15px; font-weight:800; text-decoration:none` 풀폭 버튼 + 앞에 `🌍` (다크 `#1F2631`/`#3A4558`/`#F3F4F6`). **위치: `⚙ 내비·설정` 모달의 `자동차 · 대중교통 · 도보·자전거` 지도 앱 선택 구역(`#pickmap-opts`) 맨 아래 줄**으로 포함(같은 묶음 · `border-radius:16px; min-height:48px`) — `pickMapRender`이 설정 모드일 때 `#pickmap-opts` 끝에 붙이고, 첫 방문 자동 선택 시트에서는 숨기고 시트 자리로 되돌립니다.
- 스크린샷: `work/qn-test/v62_settings_close_390.png`.

### 4. `자동차` 탭 `주유소` — 정유사 필터 칩 줄(`#near-gas-brands`) 제거 (3줄 → 2줄)

- 기존 3번째 줄 `#near-gas-brands`(`전체 | SK | GS | S-OIL | 현대 | 알뜰`)를 DOM·CSS·JS(`setGasBrand`·`GAS_BRAND_CHIPS`·`loadGasBrand`·`saveGasBrand`·`gasBrandFilter` 필터링)에서 제거했습니다. 이제 `유종(휘발유·경유·LPG) | 가격순·거리순` 줄 바로 아래 카드 목록 2줄.
- 항상 전체 정유사 표시: `nearState.car.gasBrand = 'all'` 고정 · `nearPaintGas`는 `var pool = items`(저장된 `qn_gas_brand_v1` 값은 읽지 않음 · 필터 비활성).
- 카드 안 컬러 정유사 뱃지(`.gas-badge`: SK 빨강 · GS 초록 · S-OIL 노랑 · 현대 파랑 · 알뜰 주황 · 자가 회색)는 그대로 유지합니다.
- 검증·스크린샷: `work/qn-test/test_v62_live.py` G 섹션 · `v62_gas_two_rows_390.png`.

## v60 변경 (출발지 바 오른쪽 끝 2줄 `경유지 / 추가` 버튼 — `검색` 버튼과 같은 도안·크기 · 출발지/도착지 입력칸 통일)

- 서비스워커 캐시 이름은 `quick-navi-v60`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` 3개. v59 기능(경유지 최대 5곳 펼침 `↑`/`↓`/`×` · 지도 앱 경유지 딥링크 · 티맵/카카오맵 대중교통 안내 시트 · 미지원 지하철역 `카카오맵 실시간` 알약 · 대중교통 `도착지 정류장 검색` 바 · 폴더 탭 `예매·호출 | 교통카드 (티머니·이즐·K-패스)` · 주유소 정유사 필터 칩/컬러 뱃지 · 클룩 고정 띠 · `⚙ 내비·설정` 모달)는 그대로.

### 1. `#fav-row` 정리 — `+ 자주 가는 장소`(왼쪽) · `⚙ 내비·설정`(오른쪽 끝)만

- v59에서 `+ 자주 가는 장소` 바로 옆에 붙어 있던 `+ 경유지` 알약(연한 파랑 `#EFF6FF`)을 `#fav-row`에서 빼고 `#myloc-bar`(출발지 바) 오른쪽 끝으로 옮겼습니다.

### 2. 출발지 바 오른쪽 끝 2줄 `경유지 / 추가` 버튼 — 아래 `검색` 버튼과 100% 같은 도안·크기

- `#wp-add.wp-add`: `background:var(--teal)`(`#2563EB`) · `color:#fff` · `font-weight:800` · `border:0` · `border-radius:999px` · `height:46px` · `padding:0` — `.go`(검색) 버튼과 같은 값. 텍스트만 2줄(`경유지` / `추가`, `font-size:12px`, `line-height:1.08`, 가운데 정렬, `white-space:nowrap`).
- 너비는 `syncWpAddWidth()`가 현재 탭의 `.go` 폭을 재어 `#wp-add.style.width`에 넣습니다 — 390/360/320px 모두 `width`·`height`·`right` 차이 ≤ 1px(`.myloc-bar`와 `.search-form` 모두 `padding-right:4px` · 높이 56px · 46px 버튼 세로 중앙 → 오른쪽 끝 x=370/340/300 동일). 탭 전환(`showTab`)·글자 크기 `zoom`(1.12/1.25, `applyFontScale`)·창 크기 변경 때마다 다시 맞추고, 음성 버튼이 표시된 뒤에도 한 번 더 맞춥니다.
- 경유지가 5곳(최대)이면 비활성(`disabled` · `.is-max`), `공유이동` 탭에서는 검색 영역과 함께 숨깁니다(`.sheet[data-tab="bike"] #wp-add{ display:none !important; }`).
- `↻`(`#btn-myloc-refresh`)는 `경유지 / 추가` 버튼 바로 왼쪽(6px)에 겹치지 않게 — 40px 원형 아이콘 그대로 두고 `margin-left`를 도착지 바 `음성` 버튼(`.mic-btn`) 폭 − 40px로 넣어(`syncWpAddWidth`) 오른쪽 끝을 음성 버튼과 같게 맞춥니다.


### 3. 출발지 입력칸 ↔ 도착지 입력칸 100% 통일

- `.myloc-bar`: `height:56px` · `min-height:56px` · `padding:4px 4px 4px 16px` · `gap:6px` · `border-radius:999px` · `background:var(--field)` — `.search-form`과 같은 값(핀 아이콘 x=32 · 입력칸 시작 x=62로 일치). 그만큼 `⇅` 중앙 스왑 버튼 `.myloc-swap`의 `top`을 `58px → 62px`.
- `#origin-q`(`.myloc-input`): `font-size:18px` · `font-weight:600` · `letter-spacing:-.01em` · `height:46px` · `padding:0 2px`, placeholder `16px/500` — `.field`(도착지)와 같게. `↻` 왼쪽 여백 = `음성` 버튼 폭 − 40px(`margin-left`)이라 `#origin-q`와 `#nav-q`의 왼쪽 끝(62px) · 오른쪽 끝 · 길이가 390px에서 151.3px로 일치(320px 117.6px), `↻` 오른쪽 끝은 음성 버튼 오른쪽 끝과 같습니다.
- 검증: `work/qn-test/test_v60_live.py` (`live` / `preview`) — `getBoundingClientRect()`로 두 버튼 `width`·`height`·`right` 차이 ≤ 1px, 두 입력칸 `x`·`width`·`right`·`font-size` 차이 확인.

### 4. 자동완성 우선 배치 — 자주 가는 장소 `★` · 자주 간 곳 `↺` (100% 로컬 · 추가 API 0건)

- 카카오 자동완성(`acRender`)에서 검색어와 이름/주소가 맞는 항목을 카카오 결과보다 먼저 보여 줍니다 — 출발지·도착지(자동차·대중교통·도보)·경유지 5줄 자동완성 모두 공통.
  1. **자주 가는 장소**(`qn_place_favs_v1`) 중 검색어가 이름/라벨에 포함된 곳 — 작은 노란 **`★`** 뱃지(`.ac-tag-fav`) · 부제 `자주 가는 장소 (표시이름)`
  2. **자주 간 곳**(`localStorage qn_place_hits_v1`) 중 검색어가 이름/주소에 포함된 곳 — 횟수 높은 순 → 최신순 · 작은 파란 **`↺ N회`** 뱃지(`.ac-tag-hit`) · 부제 = 저장 당시 주소(없으면 `자주 간 곳 · 최근 N회`)
  3. 나머지 카카오 자동완성 결과 (기존 `가까운 곳 우선` 혼합 정렬 그대로 · 이름/좌표가 같은 곳은 중복 제거 · 최대 6개 `AC_MAX`)
- 선택 횟수 누적: 자동완성 선택(`acPick`) · 검색 후보 선택(`chooseCandidate`) · 출발지 선택(`handleOriginPick`) · 경유지 선택(`handleWpPick`) 때마다 `recordPlaceHit()`가 `qn_place_hits_v1`에 `[{ name, sub, lat, lng, count, at }]`(최대 40곳 · 횟수 내림차순 → 최신순)으로 저장합니다.
- 카카오를 못 불러와도 로컬 일치 항목이 있으면 드롭다운을 보여 줍니다. 검증용 전역 `window.qnAcLocal = { hits, matches, record, same, merge, key }` · 뱃지 스타일 `.ac-name-row` · `.ac-tag` · `.ac-tag-fav` · `.ac-tag-hit`.

## v59 변경 (경유지 최대 5곳 · `↑`/`↓` 순서 · `×` 삭제 · 지도 앱 경유지 딥링크 · 실시간 미지원 지하철역 `카카오맵 실시간`)

- 서비스워커 캐시 이름은 `quick-navi-v59`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` 3개. v58 기능(주황 `가격순|거리순`, 대중교통 폴더 탭 카드, 교통카드 3종, 클룩 고정 띠, `⚙ 내비·설정` 모달, 사용법, 카톡 오픈채팅)은 그대로.

### 1. `+ 경유지` 알약(기본 화면 높이 그대로)
- `#fav-row` 안 **`+ 자주 가는 장소` 바로 오른쪽 옆**에 연한 파란 알약 **`#wp-add.wp-add`** (`#EFF6FF` 배경 · `#DBEAFE` 테두리 · `#2563EB` 글씨 · 높이 32px). `⚙ 내비·설정`은 오른쪽 끝 고정.
- 경유지 0개일 때는 `#wp-box`가 `hidden`이라 **기존 화면 세로 높이·배치가 그대로**(줄 추가 0px). 플로팅 `⇅` 스왑 버튼도 그대로 보이고 `+ 경유지` 알약과 겹치지 않습니다.
- `공유이동`(share) 탭에서는 `.sheet[data-tab="bike"] #wp-add, .sheet[data-tab="bike"] > .wp-box` 규칙으로 검색 영역과 함께 숨김.

### 2. 경유지 펼침 — 최대 5곳 · `↑` / `↓` 순서 교체 · `×` 삭제
- `#wp-add`를 누르면 `state.waypoints`에 빈 줄 `{ place_name:'', lat:null, lng:null }`을 추가(최대 5곳, 5개면 버튼 비활성)하고, **`출발지`와 `도착지` 사이** `#wp-box.wp-box`(`.sheet > .wp-box{ order:1 }`)에 `경유지 1 입력` … `경유지 5 입력` 줄이 펼쳐집니다.
- 각 줄 `.wp-row`: 왼쪽 **초록 원형 번호** `.wp-num`(`#22C55E` · 흰 글씨) + **카카오 자동완성 입력** `.wp-q`(기존 `AC_TAB_DEFS`에 `wp0`~`wp4`로 등록 · 2글자·280ms·거리 배지 그대로 · 드롭다운은 그 줄 바로 아래 `.wp-box > .ac-drop`) + 오른쪽 원형 버튼 3개 **`↑`**(`.wp-up`) · **`↓`**(`.wp-down`) · **`×`**(`.wp-del`).
- 자동완성에서 고르면 `place_name`·`lat`·`lng`를 저장(취소하면 빈 줄로 되돌림). `↑`/`↓`는 위·아래 경유지와 즉시 교체(맨 위 `↑` · 맨 아래 `↓`는 비활성), `×`는 삭제(0개가 되면 상자 숨김 · `⇅` 복원).
- 경유지가 1개 이상이면 플로팅 `⇅` 버튼은 `hidden`(`.myloc-swap[hidden]{ display:none !important }`)으로 숨겨 경유지 줄과 절대 겹치지 않습니다(확정 시안과 동일). 경유지 0개면 다시 나타납니다.
- 390/360/320px 가로 넘침 0 · 다크 모드(`.wp-add #172554/#93C5FD`, `.wp-num #16A34A`, `.wp-btn #1F2631/#2E3644`) · 글자 크기 확대(zoom)에서도 유지.

### 3. 지도 앱 경유지 딥링크 — `waypointLinks()` (공식 문서 기준 · 좌표 순서 주의)
- 경유지가 0곳이거나 좌표가 확정된 경유지가 없으면 `waypointLinks()`는 `null` → **기존 v58 빌더(`carLinks`/`walkLinks`/`transitLinks`/`bikeLinks`)를 100% 그대로** 사용.
- **네이버지도**(자동차·도보·자전거·대중교통 · 최대 5곳): `nmap://route/{car|walk|bicycle|public}?[slat&slng&sname&]dlat&dlng&dname&v1lat&v1lng&v1name…v5lat&v5lng&v5name&appname` (NCP Maps 공식 ‘경로 탐색 공통 파라미터’). 커스텀 출발지가 있을 때만 `slat·slng·sname` 포함. 웹 fallback `https://map.naver.com/p/directions/{출발}/{도착}/{경유지}/{car|walk|public|bicycle}` — 지점 `경도,위도,이름,,`, 경유지 여러 곳은 `:`로 연결(브라우저에서 도착/경유지 순서 확인).
- **카카오맵**(자동차·도보·자전거 · 최대 5곳): `kakaomap://route?[sp=위도,경도&]vp=위도,경도&vp2=…&vp5=…&ep=위도,경도&by=car|foot|bicycle` (KakaoMaps SDK URL Scheme 공식 문서 · 경유지 `vp`~`vp5`). 자동차의 카카오 선택은 평소 카카오내비(`kakaonavi-sdk://navigate`)이지만 **경유지가 있으면 카카오맵 `kakaomap://route?…&by=car`** 로 엽니다. 웹 fallback `https://map.kakao.com/link/by/{car|walk|bicycle}/{출발}/{경유지…}/{도착}` (지점 `이름,위도,경도`).
- **대중교통 + 카카오맵**: 카카오맵 공식 스킴이 대중교통 경유지를 지원하지 않으므로(문서: 경유지 최대 5곳 · 대중교통 제외) `#wp-modal` 시트로 **“카카오맵 대중교통은 경유지를 지원하지 않아요. 네이버지도로 열까요?”** + `네이버지도로 열기` 버튼.
- **티맵**: 공개된 외부 경유지 파라미터가 없으므로 `#wp-modal` 시트로 **“티맵은 경유지 자동 연동을 지원하지 않아요. 네이버지도/카카오맵으로 열까요?”** + `네이버지도로 열기` · `카카오맵으로 열기` 버튼.
- 구글맵은 Maps URLs 공식 `waypoints=` 파라미터로 경유지를 함께 넘깁니다. 검증용 전역 `window.qnWay`(state·add·remove·move·pick·links) · `window.qnWpModal`.

### 4. 대중교통 탭 재배치 — `🔍 도착지 정류장 검색` 바 + 폴더 탭 카드 `🎫 예매·호출 | 💳 교통카드 (티머니·이즐·K-패스)`
- 기존 교통카드 3종 알약 줄(`.card-row`) 자리(주변 정류장 바로 위 · `#panel-bus > .stop-search-bar{ order:6 }`)에 슬림한 **`#stop-search-bar.stop-search-bar`** (`🔍 도착지 정류장 검색` · 높이 52px · 연회색 알약 · 돋보기 `#i-search`)를 놓았습니다.
- 바를 누르면 `openStopSearch()` → 정류장 검색 모드(`state.busMode='stop'`)로 바뀌고 **상단 검색창 `#bus-q`**(placeholder `정류장·역 이름`)로 스크롤·포커스되며, 검색하면 기존 정류장 흐름(`loadStopsByKeyword`)으로 위 `실시간 버스` 목록에 정류장·도착 정보를 보여 줍니다. 검색 모드 동안 바는 파란 `is-on` 상태.
- v58 카드 안 정류장 검색 UI(`#stop-form`·`#stop-q`·`#bus-book-stop`)는 제거하고, 같은 폴더 탭 카드 `#bus-book`의 탭을 **왼쪽 ~42% `#bus-mode-route` `🎫 예매·호출`**(기본 활성 · 본체에 5×2 차량·예매 10종 아이콘 그대로) · **오른쪽 ~58% `#bus-mode-cards` `💳 교통카드 (티머니·이즐·K-패스)`**로 바꾸었습니다(`.book-tabs{ grid-template-columns:minmax(0,42fr) minmax(0,58fr) }`, 320px에서는 오른쪽 탭이 `교통카드`로 줄어 넘침 0).
- 오른쪽 탭을 누르면 같은 카드 본체 **`#bus-book-cards`**가 교통카드 3종 **큼직한 타일 버튼**(`#card-tmoney` 티머니·기후 · `#card-ezl` 이즐 · `#card-kpass` K-패스 · 높이 78px · 아이콘 34px)으로 전환됩니다 — 기존 딥링크·웹링크(`data-card-app` → `CARD_APPS`) 그대로.
- 왼쪽 `예매·호출` 탭을 누르면 5×2 그리드로 돌아오고 정류장 검색 모드도 종료됩니다. 탭 상태는 `bookTab`으로 `state.busMode`와 분리.

### 5. 주유소 정유사 필터 + 컬러 뱃지 (추가 `/gas` 호출 0건)
- 유종·정렬 줄(`#near-gas-bar`) 바로 아래 **`#near-gas-brands.gas-brands`** 단일 가로 칩 줄: **`전체`**(진한 다크 활성 알약 `#111827`·흰 글씨) | **`● SK`**(`#ef4444`) | **`● GS`**(`#10b981`) | **`● S-OIL`**(`#f59e0b`) | **`● 현대`**(`#2563eb`) | **`● 알뜰`**(`#f97316`). 선택값은 `localStorage qn_gas_brand_v1`(기본 `all`).
- 이미 받은 `/gas` 응답의 `brand`(오피넷 `POLL_DIV_CD`)·`brandName`으로 클라이언트에서 0ms 필터링(`gasBrandGroup()`): `SKE/SK` → SK · `GSC/GS` → GS · `SOL/S-OIL` → S-OIL · `HDO/현대` → 현대 · `RTX/NHO/RTE/RTO/알뜰` → 알뜰 · 그 외(`ETC` 자가 등)는 `전체`에서만 표시. `가격순`/`거리순` 정렬과 조합되며, 선택한 정유사가 0곳이면 `근처에 해당 정유사 주유소가 없어요` 안내.
- 각 주유소 카드 상표명 앞에 **컬러 뱃지 알약 `.gas-badge`** (높이 19px): 알뜰 `#f97316` · SK `#ef4444` · GS `#10b981` · S-OIL `#f59e0b` · 현대 `#2563eb`(흰 글씨) · 자가 `#e2e8f0`(진한 글씨, 다크 `#334155`).
- 390/360px 한 줄에 6칩 모두 보이고(가로 스크롤 0), 320px는 칩 줄만 `overflow-x:auto` 가로 스크롤(페이지 가로 넘침 0). 다크 모드 대비 유지.

### 6. 주변 지하철역 — 실시간 미지원 역은 펼침 0px · 노란 `카카오맵 실시간` 알약
- 실시간 미지원 역(에버라인 등)은 탭해도 아래 펼침 패널을 만들지 않습니다(**0px 추가 높이** — `buildSubPanel` 미생성 · `aria-expanded` 없음).
- 노선 배지(`에버라인`) 옆에 작은 노란 알약 **`.sub-kakao-pill`** (`카카오맵 실시간` · 배경 `#FEE500` · 글씨 `#191919` · 높이 19px = 배지와 같아 세로 증가 0px · `white-space:nowrap` · `aria-label="카카오맵 실시간 보기"`)을 두고, 카드 본체를 탭해도 **바로 카카오맵 해당 역 화면**(`https://map.kakao.com/link/map/{역이름},{lat},{lng}`)으로 연결합니다. `도보이동`·`버스이동` 버튼은 그대로.
- 실시간 지원 노선(서울·수원·기흥 등)은 기존 도착 정보·펼침·1초 카운트다운 그대로. 검증용 전역 `window.qnSubKakao`.

## v58 변경 (`자동차` 탭 `주유소` — `가격순 | 거리순` 정렬 토글 · `대중교통` 탭 바로 예매·호출 / 도착지 정류장 검색 탭 카드)

- 서비스워커 캐시 이름은 `quick-navi-v58`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` 3개. 이미지·Worker·다른 탭·v57 기능은 그대로.

### 1. 유종 칩 줄 맨 오른쪽 끝에 `가격순 | 거리순` 슬림 토글
- `자동차` 탭 `주유소` 모드에서 유종 칩 `휘발유 | 경유 | LPG` 줄을 `#near-gas-bar.gas-bar`(flex · `align-items:center` · `flex-wrap:wrap`)로 감싸고, 그 안 맨 오른쪽 끝(`margin-left:auto`)에 `#near-gas-sort.gas-sort` 세그먼트 토글을 두었습니다 — `data-gas-sort="price"` **`가격순`**(기본) | `data-gas-sort="dist"` **`거리순`**.
- 유종 칩(파랑/연파랑 활성)과 한눈에 구분되도록 정렬 토글은 **주황 계열**: 바깥 알약 `#FFF7ED` 배경 + 1px `#FED7AA` 테두리, 비활성 글자 `#9A3412`, **활성 버튼 `#EA580C` 배경 + 흰 글씨(`font-weight:800`) + 주황 그림자**. 높이는 유종 칩과 같은 30px 슬림.
- 다크 모드: 바깥 알약 `#2A1B10` + `#9A4A12` 테두리, 비활성 글자 `#FDBA74`, 활성은 `#EA580C` + 흰 글씨 그대로(대비 확보).
- 반응형: 390px 유종 칩(179px) + 정렬 토글(약 116px) 한 줄 · 360px(≤389px) 한 줄 · 320px(≤359px)는 유종 칩 패딩·글자(12.5px)·정렬 글자(11.5px)를 줄여 한 줄 우선이고, 더 좁으면 정렬 토글만 통째로 다음 줄 오른쪽 정렬(`flex-wrap`). 390/360/320 가로 넘침 0.
- 선택값은 `localStorage qn_gas_sort_v1`(`'price'` 기본 | `'dist'`)에 저장되어 새로고침·재방문에도 유지됩니다(`loadGasSort()`/`saveGasSort()` · `nearState.car.gasSort`).

### 2. 클라이언트 즉시 재정렬 — 추가 `/gas` 호출 0건
- `/gas` 응답의 각 주유소에 `price`와 `dist`(m, `haversine` 또는 `distance`)가 이미 있으므로 `setGasSort()`는 `nearPaintCar()`만 다시 그립니다 — Worker·오피넷 재호출 없음(하루 300콜 한도 보호).
- `gasSorted(items, mode)`: `가격순` = 가격 오름차순, 동률이면 거리 가까운 순 · `거리순` = 거리 오름차순(`m`/`km`), 동률이면 가격 낮은 순. 원본 `st.gas`(가격순)는 그대로 두고 사본만 정렬합니다.
- **`가격순`**: 1위에 주황 `최저가` 뱃지(`.gas-rank.is-top`, 가격 주황 강조 `.gas-card.is-first`), 2위부터 순번.
- **`거리순`**: 순번 뱃지는 거리순(1, 2, 3…), **실제 전체 중 최저가 주유소**(가격 동률이면 더 가까운 곳)에는 자리를 옮겨도 주황 `최저가` 뱃지와 주황 가격을 유지합니다. 맨 아래 출처 줄도 `가까운 순 · 주황 최저가 = 가장 싼 곳 · 출처: 한국석유공사 오피넷`으로 바뀌어 헷갈리지 않습니다. 다시 `가격순`을 누르면 원래 출처 문구로 돌아옵니다.
- `더 보기 · N곳`은 어느 정렬에서든 같은 순서로 이어서 펼칩니다.

### 3. 대중교통 탭 — 폴더/브라우저 탭 모양 카드 `[🎫 바로 예매·호출 | 🔍 도착지 정류장 검색]`
- v57의 `[택시호출·표예매 | 도착지 정류장 검색]` 토글 바(`.seg`)와 중복 섹션 제목 `🎫 바로 예매 · 호출`(`p.sec-label`)을 없애고, **`#bus-book.book-card`**를 폴더 탭 모양의 한 덩어리 카드로 만들었습니다.
- **상단 줄 `.book-tabs`**: `display:grid; grid-template-columns:1fr 1fr` — 50:50 균등한 두 탭(`min-height:44px`), 왼쪽 **`#bus-mode-route` `🎫 바로 예매·호출`**(`#i-ticket` 아이콘) · 오른쪽 **`#bus-mode-stop` `🔍 도착지 정류장 검색`**(새 `#i-search` 돋보기 아이콘).
- **활성 탭 `.book-tab.is-on`**: 흰 배경(`#FFFFFF`) + 위/좌/우 1px `#E2E8F0` 테두리 + `border-radius:16px 16px 0 0` + **아래 테두리 없음(`border-bottom-color:transparent`)** → 바로 아래 카드 본체와 끊김 없이 한 덩어리. **비활성 탭**: 연회색 `#F1F5F9` + `#64748B` 글씨 + 아래 1px 구분선 유지(뒤로 물러난 탭).
- **카드 본체 `.book-pane`**: 흰 배경 · 좌/우/아래 1px `#E2E8F0` · `border-top:0` · `border-radius:0 0 18px 18px` · `padding:8px`.
  - **왼쪽 탭(기본)** = `#bus-book-route` 안에 5×2 차량·예매 10종 아이콘(`app-grid.book5` — 택시·우버·고속·시외·KTX·SRT·네이버 항공·스카이스캐너·대한항공·국내 여객선·해외 배편) 바로 표시(중복 제목 없음).
  - **오른쪽 탭** = 같은 카드 본체 `#bus-book-stop`으로 전환 — 정류장 검색 폼 `#stop-form`(`.search-form.book-search` · `#stop-q` placeholder `정류장·역 이름` · `검색` 버튼) + 안내 한 줄. 누르면 `state.busMode = 'stop'`이 되어 검색창에 포커스가 가고, 검색하면 기존 정류장 검색 흐름(`setQuery` → `loadStopsByKeyword`)으로 위 `실시간 버스` 목록에 정류장·도착 정보를 보여 줍니다(상단 검색창도 정류장 검색 모드 동작 · placeholder `정류장·역 이름`). `바로 예매·호출` 탭을 누르면 5×2 그리드로 돌아옵니다.
- 390/360/320px 모두 50:50 두 탭 한 줄·가로 넘침 0(≤359px 글자 12.5px·패딩 4px).
- `#panel-bus > .book-card{ order:11; }` — 주변 정류장(9) → 주변 지하철역(10) → 바로 예매·호출 탭 카드(11) → `★ 자주 쓰는 메뉴`.
- 다크 모드: 비활성 탭 `#1F2631` + `#2A2F3A` 테두리 + `#9CA3AF` 글씨 · 활성 탭 = 본체와 같은 `#161B23` + `#F3F4F6` 글씨 · 본체 `#161B23` + `#2A2F3A` · 타일 `#1F2631` + `#2E3644` 테두리 · 카드 안 검색창 `#1F2631`.

## v57 변경 (홈 화면 아이콘 30번 · 클룩 제휴 배너 2안 · `⚙ 내비·설정` 안 `❓ 사용법 보기`·`💬 의견·오류 보내기` · `자동차` 탭 검색 무반응 수정)

- 서비스워커 캐시 이름은 `quick-navi-v57`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` + 새 이미지 `apple-touch-icon.png`·`klook-travel.webp` + 교체 아이콘 3개(`icon-192.png`·`icon-512.png`·`icon-maskable-512.png`) + `icons3d.webp`(`tab-walk` 칸만 재렌더). `manifest.json`의 `icons` purpose는 기존대로 `any`(192·512) / `maskable`(512) — `maskable`은 새 full-bleed 아이콘 그대로라 안드로이드 원형·둥근사각 마스크에서도 위치 핀·버스·기차·자동차·자전거·킥보드가 모두 남습니다.
- `sw.js` `ASSETS`에 `./apple-touch-icon.png`·`./klook-travel.webp` 추가.

### 1. 홈 화면 아이콘 30번 교체 (`downloads/icon-drafts/app-icon-30-fullbleed.png`, 1024×1024)
- `work/qn-test/make_icons_v57.py`가 원본에서 `Image.LANCZOS`로 고품질 리샘플링: `icon-512.png`(512, SHA-256 `0f5d029d737dbf16…`) · `icon-192.png`(192, `ae35cd0dcf3a824e…`) · `apple-touch-icon.png`(180, `f7b6da350bfebf2c…`) · `icon-maskable-512.png`(512, full-bleed).
- `index.html` `<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">` 그대로(새 파일) · `<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">`로 새 180px 파일 연결.

### 2. 클룩(Klook) 제휴 배너 — 1안(화면 맨 아래 고정 슬림 띠 · 사용자 최종 변경)
- 모든 탭 공통 **화면 맨 아래 고정 띠** `#klook-banner.klook-bar` — `position:fixed; left:0; right:0; bottom:0; z-index:40;`, 높이 약 50px(표시 실측 51~53px), 흰 배경 + 상단 1px `#E9EDF2` 테두리 + 은은한 그림자 + `env(safe-area-inset-bottom)` 대응(시안 `downloads/ui-drafts/klook-banner-1-sticky.png`).
- 내용: 왼쪽 여행(비행기·캐리어) 아이콘 `klook-travel.webp`(시안에서 추출한 투명 페더 WebP 136×114) + **`해외 투어·호텔·티켓 특가 · 클룩`**(한 줄) + 작은 회색 테두리 **`제휴`** + 오른쪽 주황 알약 **`보기`** + 맨 오른쪽 **`✕`** 닫기(`#klook-close`).
- 링크 `https://klook.tpx.gr/7vBCYOiT` · `target="_blank" rel="noopener noreferrer sponsored"`. **클룩 사용법 문구 없음**.
- `✕`를 누르면 그 세션 동안만 숨김(`sessionStorage qn_klook_hidden_v1` — 새로고침에도 유지, 새 탭/세션에선 다시 표시). 띠가 보이는 동안 `body.has-klook{padding-bottom:calc(58px + env(safe-area-inset-bottom))}`로 본문 하단 여백을 확보해 마지막 요소·출처 표기가 가리지 않습니다. (v57 초안의 2안 인라인 카드는 1안으로 교체)

### 3. `⚙ 내비·설정` 버튼(글자 라벨) + 모달 안 `❓ 사용법 보기` · `💬 의견·오류 보내기`
- `+ 자주 가는 장소` 줄 맨 오른쪽 끝 `#mapset-btn`을 톱니 아이콘만 있는 32px 원형 버튼에서 슬림 알약 **`⚙ 내비·설정`**(`padding:0 10px`·13px, 320px 이하 12px)으로 바꿨습니다 — 320/360/390px 모두 한 줄·가로 넘침 0.
- `⚙` 모달(설정 모드) 안에 기존 **`지도 선택 초기화`** 유지 + **`❓ 사용법 보기`**(`#pickmap-guide`) + **`💬 의견·오류 보내기`**(`#pickmap-feedback` → `https://open.kakao.com/o/slctq52i`, `target="_blank" rel="noopener noreferrer"`) 추가. 두 버튼은 설정 모드에서만 보이고 첫 방문 자동 선택 시트에는 숨깁니다.
- **`❓ 사용법 보기`**(`#guide-modal` 바텀시트) — 큰 글씨 5항목, 맨 위 `⭐ 다른 내비·지도 앱으로 바꾸기`를 파란 테두리 카드로 가장 강조:
  1. ⭐ **다른 내비·지도 앱으로 바꾸기** — `+ 자주 가는 장소` 줄 맨 오른쪽 `⚙` → `지도 선택 초기화` → 다음 검색 때 **네이버 · 티맵 · 카카오** 중 다시 고르면 됩니다.
  2. 📲 홈 화면에 앱처럼 추가 — 위쪽 파란 `앱 설치` 버튼 누르기
  3. 🚌 대중교통 — `[− 500m +]`로 반경 조절 · `운행 중만`으로 막차 끝난 정류장 숨김 · 교통카드 바로 열기
  4. 🚗 자동차 — 실시간 최저가 `주유소`(휘발유·경유·LPG) · 관공서 · 은행 · 대형마트 · 축제 · 문화시설
  5. 🛴 공유이동 — 위 지도에서 쏘카·따릉이·그린카 확인 + 앱 바로 열기
- 사용법 시트는 ⚙ 설정 모달 위에 겹쳐 뜨고(`z-index:130`), `닫기`·바깥 탭·`Esc`로 닫으면 ⚙ 설정 모달로 돌아옵니다.

### 4. `자동차` 탭 검색 무반응 버그 수정 (v48 이후 ‘끔’ 상태에서 선택 시트도 내비 버튼도 없던 문제)
- 원인: `자동차`(car)는 v41 기본값이 `off`이고, v48에서 탭 안 지도 버튼(`route-grid`)을 없앤 뒤로 `autoOpenJump()`가 `off`에서 빈 문자열을 돌려주면 아무것도 뜨지 않았습니다(저장된 선택이 `off`일 때 검색해도 반응 0).
- 수정: `autoOpenJump()`에서 `자동차` 탭은 `off`여도 **`openPickMap(car, …)`로 ‘어느 내비 앱으로 바로 열까요?’ 선택 시트를 즉시 띄웁니다**. 선택 시트에는 `네이버지도` · `티맵` · `카카오내비` 3개만(‘직접 고르기(끔)’ 숨김 — 고르면 반드시 바로 길찾기로 연결, ‘끔’은 ⚙ 내비·설정에서만).
- 저장된 선호 내비가 `naver`/`tmap`/`kakao`이면 기존처럼 그 앱으로 바로 열립니다(변경 없음). 자동완성 선택·후보 선택·근처 카드 탭도 같은 `autoOpenJump()`를 타서 함께 고칩니다.
- 15km 이상 먼 검색(예: 용인에서 `수원역` 19.0km)은 기존대로 후보 목록(`⚠️ 가까운 곳에 없음`) → 후보를 누르면 선택 시트(또는 저장된 앱으로 바로)로 이어집니다.

### 5. 상단 4탭 3D 아이콘 46px → 56px 확대 (`tab-walk` 균형 보정)
- `.tab-ic[data-i3]` 46×46px → **56×56px**(360px 이상) · 320px대(≤359px) **54×54px** — 4탭 한 줄 유지, 320/360/390px 가로 넘침 0. `.tab{min-height:98px}`(≤359px 94px)로 아이콘·라벨 간격·균형 조정.
- `tab-walk`(걷는 사람 + 민트 자전거, 가로 구도라 상대적으로 작게 보임)는 `work/qn-test/icons3d_build/build_icons_v57.py`로 **PAD 5(INNER 118) → PAD 0(INNER 128)**로 셀에 꽉 차게 다시 렌더(약 +8.5%, 128×91px) — 나머지 35칸 변화 없음(미변경 35칸 최대 premultiplied 평균차 0.74, tab-walk 22.6).
- **활성 탭 표시를 밑줄 → 둥근 모양으로 변경**(사용자 사진 참고 · 파란 `#2563EB` 테마 유지): `.tab`의 `border-bottom` 제거 · 아이콘을 `.tab-bub` 원 안에 넣어 활성 탭은 파란 원(`radial-gradient(#F2F7FF→#DCE9FF→#C4DAFF)` + `rgba(37,99,235,.2)` 그림자·2px 테두리), 비활성 탭은 연회백 원(`#F1F4F9`) · 라벨은 활성일 때만 파란 알약(`background:#2563EB; color:#fff; border-radius:999px`), 비활성은 회색 글자. 원 68px(≤359px 62px).

### 6. 대중교통 탭 교통카드 3종 균등 한 줄 (기후동행 → 티머니로 합침 · 상단 ‘주변 정류장’ 버튼 숨김)
- `.card-row`를 `grid-template-columns:repeat(3, minmax(0,1fr))` 3칸 균등 그리드로 바꿔 **`[보라카드] 티머니·기후` | `[노랑카드] 이즐` | `[파랑카드] K-패스`** 알약 3개만 한 줄로 배치(390: 115×52px · 360: 106×48px · 320: 93×60px 카드 위·이름 아래 타일). `card-climate.webp`는 더 이상 노출하지 않고(`CARD_APPS.climate` 제거 · `sw.js ASSETS`에서 제외, 파일은 롤백용으로 남김) `티머니·기후`는 기존 그대로 `data-card-app="tmoney"` → `com.lgt.tmoney` / `tmoney://`.
- 상단 중복 버튼 `#btn-nearby`(‘주변 정류장’)는 `hidden`으로 숨김(아래 ‘주변 정류장’ 섹션이 대중교통 탭을 열면 GPS로 자동 조회 + 헤더 `↻` 새로고침으로 같은 동작). JS가 `#btn-nearby`를 참조하므로(자주 쓰는 메뉴 ‘내 주변 정류장’ 등) 요소는 숨김 상태로 유지하고 `#btn-nearby[hidden]{display:none !important}`로 확실히 감춤.

### 7. 대중교통 탭 2버튼 토글 문구 변경
- `#bus-mode-route`: `대중교통 길찾기` → **`택시호출·표예매`** · `#bus-mode-stop`: `정류장·도착지 정류장 검색` → **`도착지 정류장 검색`** (기능·동작은 그대로 — 왼쪽 탭 = 바로 예매·호출 / 아래 주변 정류장, 오른쪽 탭 = 도착지 정류장 검색). 위치 권한 실패 안내 문구도 ‘도착지 정류장 검색’으로 맞춤. 390/360/320 한 줄 유지(글자 넘침 0).
- `바로 예매 · 호출` 제목 아래 **`누르면 검색어 복사 · 앱에 붙여넣기`** 안내 한 줄(`p.copy-hint`) 제거 — 클릭 시 검색어 자동 복사 + 토스트 기능은 그대로.

### 8. `⚙ 내비·설정` 모달 추가 — 글자 크기 · 화면 모드(다크) · 시작 화면 · 내 차 유종 · 공유하기 · 버전
- **🔍 글자 크기** (`#fontscale-wrap`, 설정 모드에서만 · 메인 화면 높이 추가 0px): `보통`(100%) · `크게`(112%) · `아주 크게`(125%) — `localStorage qn_font_scale_v1`, 루트 `documentElement.style.zoom`(1 / 1.12 / 1.25). 첫 렌더 전 `<head>` 인라인 스크립트로 바로 적용. 390/360/320 모두 가로 넘침 0(줌 1.25에서도), 모달 시트는 `max-height:100%` + 내부 스크롤.
- **🌙 화면 모드** (`#theme-wrap`): `밝게`(기본) | `어둡게` — `localStorage qn_theme_v1`(기본 `'light'`), `html[data-theme="dark"]` 속성으로 전환. **`prefers-color-scheme` 자동 적용 없음**(기본 라이트 고정, 사용자가 직접 고를 때만). 다크에서는 CSS 변수(배경 `#0F1115`·시트 `#191D24`·카드 `#1B2029`·테두리 `#2A2F3A`·글자 `#F3F4F6` 등) + 다크 전용 로고 `logo-title-dark.png`(헤더 일러스트 숨김) · 탭 원·알약 · 클룩 배너(짙은 웜톤 그라데이션) · 교통카드 알약 · 설정/사용법 시트 색을 따로 맞췄습니다. `<head>` 인라인 스크립트로 깜빡임 없이 복원.
- **🚀 앱 열 때 시작 화면** (`#starttab-wrap`): `마지막 쓴 탭`(기본) | `자동차` | `대중교통` | `도보·자전거` | `공유이동` — `localStorage qn_start_tab_v1`. ‘마지막 쓴 탭’이 아니면 앱을 열 때 `showTab(그 탭)`으로 시작.
- **⛽ 내 차 유종** (`#cargas-wrap`): `휘발유`(B027) | `경유`(D047) | `LPG`(K015) — 주유소 유종 칩과 **같은 `qn_gas_prod_v1`** 키 공유(`setGasProd()`), 바꾸면 자동차 탭 주유소 최저가도 즉시 그 유종으로 다시 불러옵니다.
- **📤 친구에게 공유하기** (`#pickmap-share`): `navigator.share` 지원 시 공유 시트, 아니면 `https://hiddenniro.github.io/quick-navi/` 복사 + **`링크가 복사됐어요`** 토스트.
- **버전 표시**: 모달 맨 아래 작은 회색 글씨 `모두의 이동 v57` (`#pickmap-version`).
- `sw.js ASSETS`에 `./logo-title-dark.png` 추가.

## v56 변경 (오피넷 실시간 주유소 최저가 연동 · `자동차` 탭 메뉴 `주유소 · 관공서 · 은행 · 대형마트 · 축제·행사 · 문화시설`)

- 서비스워커 캐시 이름은 `quick-navi-v56`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` 3개, Worker `quick-navi-bus`는 `/gas` 라우트 추가 + 시크릿 `OPINET_API_KEY` 등록(2026-12-26 09:35 KST `modified_on 2026-12-26T00:35:03Z`). `icons3d.webp`·카드 이미지·다른 탭 레이아웃/기능은 그대로.

### 1. Worker `quick-navi-bus` `/gas` — 오피넷(한국석유공사) 반경 내 주유소 실시간 최저가
- `GET /gas?lat=&lng=&prodcd=B027|D047|K015&radius=5000&sort=1`
  - 업스트림 `https://www.opinet.co.kr/api/aroundAll.do?certkey=…&out=json&x=&y=&radius=&prodcd=&sort=` — **실측 결과 인증키 파라미터는 `certkey`** (2026.10 가이드 PDF의 `code`로 보내면 오류 없이 `OIL: []`, 웹 문서의 `certkey`가 정답). `OPINET_API_KEY`는 Worker Secret(`env.OPINET_API_KEY`)으로만 보관하고 응답에 `[redacted]`로 가립니다.
  - 좌표: 앱의 WGS84 위·경도를 Worker 안 경량 투영 `katecFromWgs84`로 KATEC(Bessel 1841 TM128 · `+towgs84=-115.80,474.99,674.11,1.16,-2.31,-1.63,6.43`)으로 변환해 호출하고, 응답 `GIS_X_COOR`·`GIS_Y_COOR`는 `wgs84FromKatec`으로 WGS84로 되돌려 `lat`·`lng`에 담습니다(pyproj 결과와 0.05mm 이내 일치).
  - **일 300콜 보호 캐시**: `lat`·`lng`를 `0.005°`(~500m) 격자로 반올림한 키(`gas?glat=&glng=&p=&r=&s=`)로 `caches.default` **3600초(60분)** 캐시(`Cache-Control: public, max-age=3600` · `X-Cache: HIT|MISS`). 빈 결과·오류·한도 초과는 300초 실패 캐시(`X-Cache: FAIL|FAIL-HIT`)로 무한 재시도를 막습니다.
  - 응답 `{ok:true, source:"opinet", prodcd, grid:{lat,lng}, radius, sort, count, fetchedAt, oils:[{id, name, brand, brandName, price, distance, lat, lng}]}` (aroundAll 응답에는 주소가 없습니다) · `sort=1` 가격 낮은 순.
  - 빈 결과·오류·한도 초과: HTTP 200 `{ok:false, fallback:true, source:"opinet", prodcd, count:0, oils:[], reason:"empty|upstream_unreachable|…"}` → 앱은 `오피넷에서 최저가 보기 ↗` 폴백을 보여 줍니다.
  - 잘못된 파라미터 400 `invalid_params` · `OPTIONS` 200 · CORS `https://hiddenniro.github.io` 그대로 · `/health` endpoints에 `/gas` 추가.
  - 실측(2026-12-26 09:35 KST, 셸 → Worker): 용인 마평동(37.234,127.209) 휘발유 39곳 1위 `서창산업(주) 용인(인천방향)주유소/충전소` 1,769원(고속도로알뜰) → 같은 격자(37.2345,127.2094) 재호출 `X-Cache: HIT` · 경유 39곳 1위 `㈜오일로드` 1,763원 · LPG 13곳 1위 `용인웰컴LPG충전소` 1,114원 · 수원시청(37.2636,127.0286) 휘발유 71곳 1위 `동일석유㈜금호주유소` 1,739원 · 경유 71곳 1위 1,723원 · LPG 17곳 1위 `(주)북문가스` 1,102원.

### 2. `자동차` 탭 ‘내 근처’ 메뉴 개편 — `주유소`(기본) | `관공서` | `은행` | `대형마트` | `축제·행사` | `문화시설`
- 칩 순서를 위 6개로 바꾸고 기본 활성은 `주유소`(`data-near-cat="gas"` · `nearState.car.cat = 'gas'`), 섹션 제목은 `내 근처`로 줄였습니다. 6개 칩이 390/360/320px 모두 한 줄에 들어가도록 칩 옆 개수 숫자(`.near-chip-cnt`)는 숨겼습니다(글자 12.5 → 12 → 11px).
- **`주유소`**: 바로 아래 슬림한 유종 칩 `휘발유`(기본 B027) | `경유`(D047) | `LPG`(K015) — 선택값은 `localStorage qn_gas_prod_v1`. Worker `/gas` 결과를 가격 낮은 순으로 카드 목록 표시 — 1위는 주황 `최저가` 뱃지(가격도 주황 강조), 2위부터는 순번 원형 뱃지 · 주유소명 · 상표명(`POLL_DIV_CD`: SKE SK에너지 · GSC GS칼텍스 · HDO HD현대오일뱅크 · SOL S-OIL · RTE 자영알뜰 · RTX 고속도로알뜰 · NHO NH알뜰 · ETC 자가상표 · SKG SK가스 · E1G E1 · RTO 알뜰주유소) + 거리(`420m`/`2.7km`) · 오른쪽에 가격(`1,769원`) 크게, 처음 8곳 + `더 보기 · N곳`, 맨 아래 `출처: 한국석유공사 오피넷`. 카드를 탭하면 기존 자동차 탭 선호 지도 앱 길안내(`nearPickItem('car', it)` → `autoOpenJump`). Worker가 실패·빈 결과·한도를 돌려주면 `오피넷에서 최저가 보기 ↗`(`https://www.opinet.co.kr/searRgSelect.do`) 링크 폴백.
- **`은행`**(카카오 로컬 `BK9`) · **`대형마트`**(카카오 로컬 `MT1`): 반경 5km 거리순(무료 카카오 로컬 SDK `Places().categorySearch` · 새 API 키 없음). 은행은 ATM이 목록을 채워 `현금지급기·ATM`을 빼고 페이지 1~3(최대 45곳)까지 모아 진짜 지점만 추립니다(용인 마평동 기준 8곳 — 하나은행 용인금융센터지점 140m · KB국민은행 용인종합금융센터 269m · SC제일은행 구성지점 용인영업소 366m …). 대형마트는 12곳(롯데프레시&델리 용인점 477m · GS더프레시 용인점 · 이마트 용인점 …). 카드 구성·탭 동작은 관공서와 동일.
- **`관공서`**(카카오 `PO3`) · **`축제·행사`**·**`문화시설`**(TourAPI 4.0, 종료 축제 숨김 유지)는 그대로 — v51의 종료 축제 숨김, v54의 관공서 5km(없으면 10km) 동작 유지. 기존 `전체`·`명소` 칩은 메뉴에서 빠졌습니다.
- 출처 표기 `출처: 한국석유공사 오피넷` — 오피넷 저작권정책(출처 명시) 준수.

## v55 변경 (상단 3탭 3D 아이콘 교체 · 대중교통 탭 교통카드 4종 알약 한 줄을 `내 주변 정류장` 위로)

- 서비스워커 캐시 이름은 `quick-navi-v55`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md`·`icons3d.webp` 4개 + 새 이미지 `card-climate.webp`·`card-kpass.webp` 2개(`icons3d.webp`는 3칸만 교체 — 나머지 32칸 `tab-share` 포함 그대로, SHA-256 `64db3388…` · 다른 탭 레이아웃/기능·Worker는 그대로). `sw.js` `ASSETS`에 `card-climate.webp`·`card-kpass.webp` 추가.

### 1. 상단 메인 탭 3D 아이콘 3칸 교체 (`tab-car` · `tab-bus` · `tab-walk`)
- `tab-car`(칸 0,0) ← `downloads/icon-drafts/tab-car-draft-v2.png` (파란 3D 세단) · `tab-bus`(칸 1,0) ← `tab-bus-draft-v2.png` (하늘·흰 3D 버스) · `tab-walk`(칸 2,0) ← `tab-walk-draft-10-separated.png` (걷는 사람 + 민트 자전거, 서로 완전히 분리).
- v52·v54와 같은 파이프라인 `work/qn-test/icons3d_build/build_icons_v55.py` + `matte52.py`(gradient-minimax + GrabCut 마스크, `holes_on=True`로 바퀴·프레임 흰 구멍 투명, 외곽 2px un-blend) → 768×768 6×6 · 128 셀 · PAD 5 · INNER 118 규격. 개별 `work/quick-navi/icons3d/{tab-car,tab-bus,tab-walk}.webp`도 같이 갱신(gitignore 대상이라 저장소에는 스프라이트만).
- 검증: premultiplied 평균 절대차 = `tab-car` 33.1 · `tab-bus` 44.7 · `tab-walk` 53.0, 나머지 32칸(`tab-share` 포함) 최대 0.96(< 5 — 재인코딩 오차). `tab-share`(칸 3,0)는 v54 그대로.

### 2. 대중교통 탭 `내 주변 정류장` 위로 교통카드 4종 알약 한 줄 + 버튼은 풀폭 복원
- v54에서 `내 주변 정류장`과 티머니·이즐을 합쳐 두었던 `.nearby-row` 행을 없애고, `#btn-nearby`(`내 주변 정류장`)를 다시 **전체 너비 100% 풀폭 단독 버튼**(`.nearby` · 44px · `#panel-bus > .nearby{ order:7; }` · 320px에서도 줄이지 않고 '내 주변 정류장')으로 되돌렸습니다.
- 바로 위에 새 `.card-row`(`#panel-bus > .card-row{ order:6; }`) 한 줄 — 흰 둥근 알약 4개(1px `var(--line)` 테두리 · 옅은 그림자): **티머니**(`card-tmoney.webp` 보라 3D 카드) · **이즐**(`card-ezl.webp` 노랑 3D 카드) · **기후동행**(새 `card-climate.webp` 민트 3D 카드) · **K-패스**(새 `card-kpass.webp` 파랑 3D 카드).
- 반응형: 390px 카드 25px·글자 13px(알약 폭 76 / 64 / 88 / 79px · 간격 17px · 한 줄) · 360px대(≤389px) 카드 22px·글자 12px · 320px대(≤359px)는 균등 4칸(69px) 타일 — 카드 위(26px)·이름 아래(12px) 56px 높이. 390/360/320 모두 한 줄 · 가로 넘침 0 · 줄바꿈 0 · 겹침 0.
- 카드 이미지: `downloads/icon-drafts/card-climate-mint.png`·`card-kpass-blue.png`(1024×1024 흰 배경) → v54와 같은 플러드필 투명화(`work/qn-test/icons3d_build/build_card_pills_v55.py`) → 112px 투명 WebP. `card-climate.webp` 2.7KB · `card-kpass.webp` 2.9KB · `sw.js` `ASSETS`에 추가(오프라인 캐시).
- 딥링크:
  - **티머니** `com.lgt.tmoney` · scheme `tmoney`, **이즐** `com.ebcard.cashbee3` · scheme `cashbee` — v54 그대로(Google Play 폴백).
  - **기후동행** → 모바일티머니 (`com.lgt.tmoney` · scheme `tmoney`) — 서울 모바일 기후동행카드 발급·충전은 모바일티머니 앱 안에서 합니다.
  - **K-패스** — 공식 Google Play 앱은 `kr.or.kotsa.watc` (**모두의카드**, 구 K-패스·알뜰교통카드 · 개발자 한국교통안전공단 · 100만+ 다운로드 · 2026-12-21 업데이트 · https://play.google.com/store/apps/details?id=kr.or.kotsa.watc). APKPure 최신 APK 5.0.10(versionCode 77 · 8,679,997B · 2026-12-22)의 `AndroidManifest.xml`을 직접 디코드(androguard)한 결과 **intent-filter 9개 중 VIEW+BROWSABLE 딥링크 데이터가 0개** — `kr.or.kotsa.watc.MainActivity`(exported=true)는 MAIN+LAUNCHER뿐이고, 앱 본체는 `https://korea-pass.kr/m/v4/main/index.html`을 WebView로 감싼 구조입니다(`classes.dex` 문자열로 확인). Chrome은 `intent://`에 `CATEGORY_BROWSABLE`을 자동으로 붙이고 component를 지우므로(Chromium `ExternalNavigationHandler.sanitizeQueryIntentActivitiesIntent`) BROWSABLE 필터가 없는 앱은 intent로 열리지 않고 폴백으로 갑니다 → `intent://#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package=kr.or.kotsa.watc;S.browser_fallback_url=https%3A%2F%2Fkorea-pass.kr%2F;end`로 연결하고, 미해결 시 **공식 사이트 `https://korea-pass.kr/`(모두의카드 홈페이지)로 폴백**합니다(`CARD_APPS.kpass · launch:true`).

## v54 변경 (대중교통 탭 티머니·이즐 3D 카드 알약 버튼 2개 · 주변 정류장 인라인 반경 스테퍼 · 자동차 탭 기본 칩 `관공서` · `tab-share` 3D 아이콘 교체)

- 서비스워커 캐시 이름은 `quick-navi-v54`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md`·`icons3d.webp` 4개 + 새 이미지 `card-tmoney.webp`·`card-ezl.webp` 2개(`icons3d.webp`는 `tab-share` 1칸만 교체 — 나머지 34칸 그대로, SHA-256 `4859b231…` · 다른 탭 레이아웃/기능·Worker는 그대로).

- *(같은 v54에 함께 반영한 추가 요청)* **자동차 탭 `내 근처 가볼 만한 곳` 기본 칩 `관공서`** — 아래 3번 · **상단 `공유이동` 탭 3D 아이콘 `tab-share` 교체** — 아래 4번.

### 1. `내 주변 정류장` 줄 오른쪽에 티머니 · 이즐 3D 카드 알약 버튼 2개
- `대중교통` 탭 맨 위 `내 주변 정류장` 줄을 `.nearby-row` **flex 가로 행**으로 바꿨습니다. 왼쪽은 기존 `#btn-nearby`(`📍 내 주변 정류장`, 동작·`위치 확인 중…` 표시 그대로)와 **서로 완전히 분리된 독립 버튼 2개**(`#card-tmoney` `[보라 3D 카드] 티머니`, `#card-ezl` `[노랑 3D 카드] 이즐`)를 배치했습니다 — `내 주변 정류장` `<button>` 안에 중첩하지 않아(`<button>` 안에 `<a>`·`<button>` 0개) 탭 영역이 겹치지 않습니다.
- 행 높이는 기존과 같은 **44px**(`.nearby-row{ min-height:44px }`)입니다. 바깥은 연회색 둥근 알약(`var(--card)`), 안쪽 카드 버튼은 흰색 알약(`#fff` · 1px `var(--line)` 테두리 · 0 1px 3px 그림자 · 높이 32px)이고 3D 카드 이미지는 **27px**(360px대 26px · 320px 24px) 너비로 선명하게, 옆에 `티머니` · `이즐` 텍스트를 둡니다.
- 반응형: 390px 그대로(문구 `내 주변 정류장`), 360px대(≤389px) 알약 패딩·글자만 살짝 축소, **320px(≤359px)은 문구를 `주변 정류장`으로 줄이고**(`.nl-long` 숨김 · `.nl-short` 표시) 알약을 24px 카드·10px 패딩으로 줄여 한 줄을 유지합니다. 390/360/320 모두 가로 넘침 0.
- 3D 카드 이미지: 원본 `downloads/icon-drafts/card-tmoney-purple.png`·`card-ezl-yellow.png`(1024×1024 흰 배경)에서 테두리와 이어진 흰 배경만 투명 처리(플러드필 + 경계 un-blend)하고 카드만 타이트 크롭 → 가로 112px 투명 WebP로 저장했습니다(빌드 스크립트 `work/qn-test/icons3d_build/build_card_pills_v54.py`). `card-tmoney.webp` 3.0KB · `card-ezl.webp` 2.9KB, `sw.js` `ASSETS`에 추가(오프라인 캐시).
- 딥링크(공식 APK `AndroidManifest.xml` 직접 디코드 — APKPure 최신 APK · androguard 4.1.4):
  - **모바일티머니** — Google Play `https://play.google.com/store/apps/details?id=com.lgt.tmoney`(`모바일티머니 - 모두의카드, 기후동행카드` · (주)티머니 · 2026-12-09 업데이트). APKPure 8010G(versionCode 8010) `MainActivity` `exported=true` · `VIEW` + `DEFAULT` + `BROWSABLE` 필터: scheme-only **`tmoney`**(함께 `externaltm`·`tmoneyfido`·`tmoneytouchusim`·`tmoneytouchpay`, `apptoapptmoney://auth`). 구 티머니페이 `com.tmoney.tmpay`는 2024-01-03 Play에서 내려졌고(Play 404) 모바일티머니로 통합.
  - **이즐** — Google Play `https://play.google.com/store/apps/details?id=com.ebcard.cashbee3`(`모바일이즐(캐시비)-이즐교통카드 충전, 모바일 K패스` · (주)이동의즐거움 · 2026-11-04 업데이트). APKPure 4.0.5(versionCode 879) `MainActivity` `exported=true` · `VIEW` + `DEFAULT` + `BROWSABLE` 필터: scheme-only **`cashbee`**(함께 App Link `https://intgapp.myezlapp.com`·`https://myintgapp.onelink.me`). 구 캐시비 `com.ebcard.cashbee`·`com.locamobility.ezl`은 Play 404.
  - 둘 다 host가 없는 scheme-only 앱이라 실기기에서 확인된 카카오 T와 같은 `appIntent(pkg, scheme)` 형식으로 연결합니다: `intent://#Intent;scheme=tmoney;package=com.lgt.tmoney;S.browser_fallback_url=…;end` · `intent://#Intent;scheme=cashbee;package=com.ebcard.cashbee3;S.browser_fallback_url=…;end`. 앱이 설치돼 있으면 바로 앱이 열리고, **미설치 시에만** `S.browser_fallback_url`의 Google Play 스토어 페이지로 폴백합니다(`CARD_APPS` · `[data-card-app]`).

### 2. `주변 정류장` 반경 조절 — 인라인 스테퍼 `[− 500m ▾ +]`
- `주변 정류장` 제목 바로 옆 `.live-head-left` 안의 기존 `[500m ▾]` 알약을 **인라인 스테퍼** `.live-rad`(`#bus-radius-minus` `−` · `#bus-radius` `500m ▾` · `#bus-radius-plus` `+`)로 바꿨습니다.
  - `−` 탭: 즉시 −100m → `qn_bus_radius_v1` 저장 → 주변 정류장 재조회(100m에서 비활성).
  - `+` 탭: 즉시 +100m → 저장 → 재조회(1.5km에서 비활성).
  - 가운데 숫자(`500m ▾`) 탭: 기존 빠른 선택 시트 `#bus-rad-modal`(`− 100m` / `+ 100m` · 칩 `300m·500m·1km·1.5km`)을 열어 한 번에 점프. 시트의 큰 버튼·칩·바깥 탭·Esc·닫기는 그대로 동작합니다.
- 헤더 한 줄 유지: 기본(390px) `#bus-live .live-cap` 14.5px · 스테퍼 30px · `운행 중만` 11.5px · `실시간` 12px · `↻` 38px, 360px대(≤389px)는 살짝 더 줄이고, **320px(≤359px)은 `실시간` 글자(`.live-sync-txt`)를 숨겨 초록 점만** 남겨 `주변 정류장` 13.5px + `[− 500m ▾ +]` + `운행 중만` + `●` + `↻`가 288px 안에 한 줄로 들어옵니다(높이 40px · 겹침 0 · 390/360/320 가로 넘침 0, 일시정지(`일시정지`) 상태 포함).
- 반경 저장·조회 규칙(100m~1500m 100m 단위 · `busOffsetCenters` · 10분 캐시 · 60곳 컷 해제)은 v53 그대로입니다.

### 3. `자동차` 탭 추천 목록 맨 앞 기본 칩 `관공서` (카카오 로컬 `PO3` · 새 API 키·Worker 변경 0)
- `#near-car-chips` 칩을 **`관공서 | 전체 | 명소 | 축제·행사 | 문화시설`** 5개로 바꾸고 맨 앞 `관공서`(`data-near-cat="gov"`)를 기본 활성(`nearState.car.cat = 'gov'`)으로 둡니다.
- 데이터: 이미 연결된 무료 카카오 로컬 SDK **`Places().categorySearch('PO3', { location, radius: 5000, size: 15, sort: SortBy.DISTANCE })`**(공공기관 — 시청·구청·행정복지센터·파출소·경찰서·우체국·소방서·세무서·법원·도서관 등)를 현재 위치(또는 출발지, 위치가 없으면 수원시청 기준)로 조회합니다. `nearLoadGov()`가 `nearLoadCar()`와 함께 돕니다(5km 결과가 비어 있으면 10km로 한 번 더, 그래도 없으면 `근처 관공서를 찾지 못했어요.` 안내).
- 표시: 기존 추천 카드와 같은 톤의 `near-place` 카드 — **관공서명 + 분류(행정복지센터 · 경찰서 · 우체국 · 시청 · 구청 · 파출소 …) + 거리 배지(`43m`, `1.2km`)**, 가까운 순 정렬, 처음 8곳 + `더 보기 · N곳`. 카드를 탭하면 기존처럼 그 좌표로 목적지를 잡고 **자동차 길안내 직행**(`nearPickItem('car', it)` → `autoOpenJump('car', …)`).
- 칩 개수: `관공서`는 PO3 결과 개수(`st.gov.length`), 나머지는 기존 TourAPI(전체·명소·축제·행사·문화시설) 개수 그대로입니다. TourAPI 카드(사진 카드)는 `전체`·`명소`·`축제·행사`·`문화시설` 칩에서 그대로 동작합니다.
- 5개 칩이 390/360/320px에서 한 줄에 모두 보이도록 `#near-car-chips` 칩 글자·패딩을 조정했습니다(≤389px 12px·패딩 5, ≤339px 11.5px·패딩 4 — `scrollWidth == clientWidth`, 가로 스크롤 필요 시에도 `overflow-x:auto` + 스크롤바 숨김은 기존 그대로).

### 4. 상단 `공유이동` 탭 3D 아이콘 `tab-share` 교체 (모여 있는 3종 — 파란 차 + 자전거 + 킥보드)
- `icons3d.webp` 6×6 스프라이트에서 **`tab-share`(칸 3,0) 정확히 1칸만** 교체하고 나머지 34칸·좌표는 그대로 두었습니다(재인코딩 오차 수준 — premultiplied 평균 절대차 다른 34칸 최대 1.08, `tab-share` 61.6).
- 원본 `downloads/icon-drafts/tab-share-draft-2-cluster.png`(1024×1024 흰 배경) → v52와 같은 파이프라인 `work/qn-test/icons3d_build/build_icons_v54.py` + `matte52.py`(gradient-minimax + GrabCut 마스크, `holes_on=True`로 바퀴·프레임 사이 흰 구멍 투명, 외곽 2px un-blend) → 768×768 · 128 셀 · PAD 5 · INNER 118 규격으로 `work/quick-navi/icons3d/tab-share.webp`(7.7KB)와 스프라이트에 반영. 스프라이트 124,056B · SHA-256 `4859b231a3625821…`. 백업 `work/qn-test/icons3d_build/icons3d.v53.bak.webp`.

## v53 변경 (자동완성 ‘가까운 곳 우선’ 혼합 정렬 · 주변 정류장 반경 100m 단위 · 500m 정류장 누락 수정)

- 서비스워커 캐시 이름은 `quick-navi-v53`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` 3개(`icons3d.webp` 35종 3D 아이콘·다른 탭 레이아웃/기능은 그대로).

### 1. 자동완성 ‘가까운 곳 우선’ 혼합 정렬 (기본 정확도순 모드)
- 원인: 자동완성 `kakaoSuggestSearch`가 `SortBy.ACCURACY`(정확도순) 1페이지 6개만 조회해, `우성아파트`처럼 전국에 흔한 이름(또는 앞에 지역명이 붙은 단지명 — 예: `마평우성아파트`)은 내 옆 단지가 뒤로 밀리거나 첫 페이지에서 잘렸습니다.
- 이제 내 위치(또는 선택한 출발지, `loc`)가 있고 기본 정렬(`accuracy`) 모드면 **거리순(`SortBy.DISTANCE`) 1페이지 15개 + 정확도순(`SortBy.ACCURACY`) 1페이지 15개를 병렬 조회**해 `blendNearFirst()`로 합칩니다.
  - 검색어(공백 무시)가 이름에 들어 있는 가까운 장소(직선거리 **5km 이내**, 가까운 순 최대 **5곳**)를 맨 앞에 배치 — 가까운 곳 안에서는 검색어로 끝나는 이름(`…우성아파트`)을 `우성아파트 상가동` 같은 부속 시설보다 먼저.
  - 그 아래에 정확도순 1페이지(전국 대표·유명 장소 — `강남역`, `부산역` 등)를 id·좌표 기준 중복 제거해 이어 붙임.
  - `강남역`·`부산역`처럼 5km 안에 이름이 맞는 곳이 없으면 기존 정확도순 그대로 노출.
- 같은 혼합 정렬을 목록 검색(`lookupPlace` → `kakaoKeywordSearchBlended`)의 첫 페이지에도 적용하고, 수동 정렬 토글(`정확도순 | 거리순`)의 `거리순`은 기존과 동일한 순수 거리순을 유지합니다. 거리 배지(`340m`·`15.9km`)·`더 보기`(다음 페이지는 정확도순) 그대로.
- 검색 결과 캐시 키를 `qn_place_v6` → `qn_place_v7`로 올려 이전 정렬 결과 캐시를 버립니다.

### 2. `주변 정류장` 반경 내 누락 방지 — 12곳 컷 해제 + 300~500m 오프셋 조회
- 원인: `busRadiusLimit()`이 200m·500m를 12곳으로 잘라, 500m 안 정류장이 12곳을 넘으면 뒤쪽(예: 용인 마평동 `우성아파트` 정류장 — 중심에서 380m, 거리순 25위)이 목록에서 빠졌습니다.
- `busRadiusLimit()`(`BUS_NEAR_MAX`)을 **60곳**으로 올렸습니다(반경 안 정류장 최대 60곳 병합). 기본 화면은 15곳(1km 이상 20곳) + `[N곳 더 보기 ▾]` 버튼으로 전부 펼침(`#bus-more`, `접기 ▴`). 10분 캐시(`qn_bus_near_cache_v1`, 위치+반경 키) 유지.
- `busOffsetCenters(loc, radius)`:
  - 100~200m: 중앙 1곳
  - **300~500m: 중앙 + 동서남북 250m(500m는 300m) 오프셋 4곳** — TAGO `/stops` 병렬 조회로 경계 근처 누락 방지
  - 600~1000m: 중앙 + 동서남북 500m 4곳
  - 1100~1500m: 기존 13곳 그물망(중앙 + 500m·1000m 오프셋 + 대각 707m)
  - 경기도 `/gg-stops`는 기존처럼 중앙 1곳만(한도 보호).

### 3. `주변 정류장` 제목 옆 반경 버튼 + 100m 단위 조절(`100m ~ 1.5km`)
- `#bus-radius` 알약을 `주변 정류장` 제목 **바로 옆(왼쪽 그룹 `.live-head-left`, 5px 간격)**에 바짝 붙이고, 오른쪽 `운행 중만`·`실시간`·`↻` 도구와 겹치거나 줄바꿈하지 않게 390/360/320px 확인(헤더 40px 한 줄).
- 버튼을 누르면 소형 바텀시트 **`#bus-rad-modal`**(`주변 정류장 반경`)이 열립니다:
  - 큰 **`− 100m`** / 현재 값(`500m`, `1.2km` 식 — 100~900m는 `500m`, 1000~1500m는 `1km`·`1.1km`·`1.5km`) / **`+ 100m`** (100m 미만·1.5km 초과에서 비활성)
  - 빠른 선택 칩 **`300m` · `500m` · `1km` · `1.5km`**(현재 값 강조)
  - 바꾸면 즉시 `localStorage qn_bus_radius_v1`에 저장하고 주변 정류장을 재조회(시트는 열린 채로 값만 갱신). `닫기`·바깥 탭·Esc로 닫기.
- `BUS_RADII`는 100m~1500m 100m 단위 15개. 기존 저장값(200·500·1000·1500)은 그대로 읽습니다.

## v52 변경 (3D 아이콘 4칸 교체 — `도보·자전거` 탭 걷는 사람+자전거 · 렌터카 3종 차+여행 캐리어)

- 서비스워커 캐시 이름은 `quick-navi-v52`(`sw.js`) — 변경 파일은 `sw.js`·`icons3d.webp`·`README.md` 3개(`index.html`·Worker·지도·앱 목록·레이아웃은 그대로).
- `icons3d.webp` 6×6 스프라이트에서 **정확히 4칸만 교체**(나머지 31칸·좌표 그대로, 재인코딩 오차 수준):
  - `tab-walk`(칸 2,0) — 상단 `도보·자전거` 탭: **하늘색 재킷으로 옆모습으로 걷는 사람 + 민트 자전거** (`downloads/icon-drafts/tab-walk-draft-7-stylish-walker-bike.png`).
  - `lotterental`(칸 5,2) — **롯데렌터카**: 빨간 세단 + 빨간 캐리어 (`downloads/icon-drafts/rental-draft-2-luggage.png` 왼쪽).
  - `skrental`(칸 0,3) — **SK렌터카**: 주황 SUV + 주황 캐리어 (같은 원본 가운데).
  - `carmoa`(칸 1,3) — **카모아**: 보라 미니밴 + 보라 캐리어 (같은 원본 오른쪽).
  - 종전 열쇠 아이콘 3개(`#i-key` 폴백)는 `[data-i3]` 배경 그림이 덮어 그대로 그려져 마크업·좌표 변경 없음.
- 배경 투명 처리 파이프라인: `work/qn-test/icons3d_build/build_icons_v52.py` + `matte52.py`(v52 전용).
  - 경사 minimax 로 흰 배경·옅은 그림자를 판정 → 큰 덩어리만 물체 후보 → GrabCut 정련 → (렌터카) 진한 contact shadow 를 cost 로 깎고 opening 으로 그림자 테두리 실오라기 정리 → 남은 그림자 잔여분 폴리곤 정리 → 물체 안 흰 구멍(자전거 바퀴·프레임 삼각형) 투명 → 외곽 2px 띠는 색 혼합(un-blend)으로 반투명 alpha.
  - 결과: 흰 배경·바닥 그림자 제거, 회색·흰 잔여 테두리 없음(흰 신발·흰 헤드라이트·실버 그릴·타이어·캐리어 손잡이 보존), 128×128 셀·PAD 5·INNER 118 규격(v49~v51) 그대로.
  - 개별 WebP `work/quick-navi/icons3d/{tab-walk,lotterental,skrental,carmoa}.webp` 갱신, 백업 `work/qn-test/icons3d_build/icons3d.v51.bak.webp`.

## v51 변경 (`자동차` 탭 `내 근처 가볼 만한 곳` 종료 축제 숨김 · 칩 개수 일치 · 택시 3D 아이콘 2종 브랜드판)

- 서비스워커 캐시 이름은 `quick-navi-v51`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`icons3d.webp`·`README.md` 4개. Worker(`quick-navi-bus`)·공유이동 지도·앱 목록은 그대로.
- `축제·행사`(contentTypeId 15) 중 **종료된 행사(`end < 오늘`, `tourTodayYmd()`의 `YYYYMMDD` 비교)는 `전체` 목록과 `축제·행사` 칩 목록 모두에서 제외** — 진행 중(`start ≤ 오늘 ≤ end`)·예정(`오늘 < start`) 축제만 표시. `tourFestEnded()`가 `/tour` 응답을 카드 목록으로 바꾸는 `nearTourPrep()`에서 걸러 냅니다(종료 `종료` 뱃지가 붙던 카드가 더 이상 나오지 않음).
- `nearTourPrep()`의 `counts`(`sight`·`festival`·`culture`)도 **숨긴 뒤 남은 개수**로 다시 셈 — Worker `/tour` 원본 `counts`(종료 포함)와 다를 수 있음.
- 필터 칩(`전체 | 명소 | 축제·행사 | 문화시설`) 옆에 작은 개수(`.near-chip-cnt`)를 표시하고 `data-count`에도 같은 값을 기록. 칩 개수는 `all` = 전체 노출 개수, 나머지 = 각 `counts` 값으로 **실제 노출 개수와 항상 일치**. 목록을 불러오기 전(`loading`)에는 숫자 숨김.
- 현재 시·군·구에 진행 중·예정 축제가 0건이면 `축제·행사` 칩에서 목록 대신 **`현재 진행 중이거나 예정된 축제가 없어요.`** 안내(종전 `…에 등록된 축제·행사가 없어요.` 문구 교체). `전체` 목록에서는 종료 축제만 빠지고 명소·문화시설은 그대로.
- 카드 탭 길안내·10분 캐시(`nearTourCache`)·`더 보기`·진행 중/예정 뱃지·거리순 정렬은 v50 그대로.
- **`바로 예매 · 호출` 5×2 택시 3D 아이콘 2칸 교체**(`icons3d.webp` 스프라이트, 나머지 33칸·좌표 그대로):
  - `uber`(칸 5,0) — 종전 검정 차량 → **흰색 제네시스급 럭셔리 세단 + 파란 `Uber` 지붕 표시등 + 옆문 `Uber`** (`downloads/icon-drafts/modu-3d-uber-luxury.png`).
  - `taxi`(칸 4,0) — 종전 무지 노란 차량 → **노란 제네시스급 럭셔리 세단 + `kakao` 지붕 표시등 + 옆문 `kakao T`** (`downloads/icon-drafts/modu-3d-kakao-luxury.png`).
  - 기존 파이프라인(`work/qn-test/icons3d_build/build_icons_v51.py` → `extract_lib.matte`)으로 바깥 모서리에서 밝은 무채색만 flood-fill해 배경 투명 처리(안쪽 흰 차체·흰 지붕은 막혀 있어 그대로 불투명, 128×128 셀). 개별 WebP는 `work/quick-navi/icons3d/{taxi,uber}.webp`에 갱신.

## v50 변경 (주변 정류장 반경 200m~1.5km · TourAPI 4.0 사진 명소·축제·문화시설)

### 1. `대중교통` 탭 `주변 정류장` — 반경 조절 버튼 `200m | 500m | 1km | 1.5km`
- 서비스워커 캐시 이름은 `quick-navi-v50`(`sw.js`) — 변경 파일은 `index.html`·`sw.js`·`README.md` 3개.
- `주변 정류장` 헤더(캡션) 옆에 슬림 알약 버튼 **`.live-radius`** (`500m ▾`): 누를 때마다 `200m → 500m → 1km → 1.5km → 200m` 순환, 고른 값은 `localStorage qn_bus_radius_v1`에 저장(없으면 기본 **500m**).
- 업스트림(경기 `getBusStationAroundListv2` · TAGO `getCrdntPrxmtSttnList`)은 **500m 고정**이라 반경을 넓히면 500m 조회 중심을 여러 곳 돌려 합칩니다:
  - `200m`·`500m`: 중앙 1회 조회 후 Haversine `dist ≤ 반경`만 남김(200m는 지난 목록에서 그대로 추림).
  - `1km`: 중앙 + 동·서·남·북 500m 오프셋 4곳 = TAGO `/stops` 5회 병렬 → `stationId`/`nodeid`·이름+좌표(15m) 중복 제거 → `dist ≤ 1000` 거리순.
  - `1.5km`: 가운데 + 동·서·남·북 500m 4곳 + 동·서·남·북 1000m 4곳 + 대각 707m 4곳(±500m) = TAGO `/stops` 13회 병렬 → 중복 제거 → `dist ≤ 1500` 거리순.
  - 경기도 정류소 조회(일 1,000건)를 아끼려고 **오프셋은 TAGO `/stops`(일 10,000건)만** 호출하고 경기 `/gg-stops`는 중앙 1회만 부릅니다(오프셋 정류장은 TAGO `citycode/nodeid`로 도착정보 조회 → 기존 v38 자동 폴백 경로 그대로).
- 표시 한도: `200m`·`500m` 최대 **12곳** · `1km` 최대 **20곳** · `1.5km` 최대 **40곳**(처음 20곳 + `N곳 더` 접기/펼침). `운행 중만` 토글·실시간 카운트다운·60초 자동 갱신은 그대로 연동.
- **10분 캐시** (`localStorage qn_bus_near_cache_v1`, 최대 6개 · 위치+반경 키): 같은 위치·반경으로 다시 오면 네트워크 호출 없이 즉시 표시. 헤더 ↻ 새로고침은 캐시를 건너뛰고 새로 조회.
- 반경을 바꾸면 목록을 비우고 새 반경으로 다시 조회(`resetBusLive` → `loadNearbyStops`), `운행 중만`·열린 도착 패널 상태도 초기화.

### 2. `자동차` 탭 `내 근처 가볼 만한 곳` — TourAPI 4.0(한국관광공사 `15101578`) 실제 사진 카드
- Worker `quick-navi-bus`에 **`GET /tour?district=용인시&region=경기도[&cat=all|sight|festival|culture]`** 라우트 추가(600초 캐시 · `DATA_GO_KR_KEY` 비노출 · CORS는 기존과 동일).
  - TourAPI 신 `KorService2`의 `areaBasedList2`를 **법정동코드 `lDongRegnCd`(시도) + `lDongSignguCd`(시군구)** 로 조회 (기존 `areaCode/sigunguCode` 2자리 코드는 경기도 데이터가 16건뿐이라 사용 불가).
  - 구가 있는 시(용인시=처인 461·기흥 463·수지 465, 수원시=장안 111·권선 113·팔달 115·영통 117 등)는 **구 코드를 모두 합쳐** 시·군·구 전체를 조회(부모 코드에는 데이터가 없음). "용인이면 용인시 안 명소만" — 다른 시·군 땅은 섞이지 않습니다.
  - `contentTypeId` 12=관광지(명소) · 15=축제/행사 · 14=문화시설만 추림(숙박·음식·쇼핑 등 제외), `firstimage`(940×627) · `firstimage2`(300×200)를 https로 정규화해 `image`/`thumb`로 제공.
  - 축제 일정은 `searchFestival2`(eventStartDate=오늘-365일)를 contentid로 합쳐 `start`/`end`(YYYYMMDD) 부여.
  - 지역명→법정동코드 표는 `ldongCode2`(2026-12-26 조회) 269개 시·군·구를 worker.js 안에 내장. `district`가 여러 시·도에 중복(중구 등)인데 `region`이 없으면 `400 ambiguous_district`, 모르는 동은 `400 unknown_district`.
- 프런트: 현재 위치(또는 선택한 출발지)의 주소를 카카오 역지오코딩으로 받아 `시·도 / 시·군·구`를 뽑아(`tourParseDistrict`) `/tour`를 호출 — 위치가 없을 때만 수원시청 기본 좌표(수원시).
- 필터 칩 4개: **`전체` | `명소` | `축제·행사` | `문화시설`** (칩 전환은 이미 받아 둔 목록에서 즉시 필터, 추가 호출 0). 제목 오른쪽에 현재 시·군·구 표시(`용인시`, 기본 좌표면 `수원시 · 수원시청 기준`).
- 카드: **사진 썸네일 72×72**(없으면 분류 텍스트 플레이스홀더 · 이미지 로드 실패 시 자동 대체) + 장소명 + `분류 · 구` + 거리 배지. 축제는 `시작~종료` 날짜와 상태 뱃지(**진행 중** / 예정 / 종료) 표시. 거리순 정렬, 처음 8곳 + `더 보기 · N곳`(12곳씩 더).
- 카드 탭 → 그 장소 좌표로 도착지 확정 후 자동차 길안내 직행(선호 앱 미설정 시 첫 방문 `어느 지도 앱으로 바로 열까요?` 시트) — v48 동작 그대로.
- 10분 캐시(시·군·구 키, `nearTourCache`) · 위치가 바뀌면 새 시·군·구로 다시 조회(`nearOnMove`).

## v49 변경 (투명 3D 아이콘 · 여객선 2종 5×2 예매·호출 · 주변 지하철역 헤더 인라인 미지원 ▾)

### 1. 투명 3D 아이콘 35종 — 네모 칸·배경 박스 없이 그림만 (`icons3d.webp` 스프라이트 1장)
- 원본 시트(`downloads/icon-drafts/modu-3d-*.png`) 5장에서 아이콘 35개를 잘라 **바깥 모서리에서 flood-fill로 흰 배경을 알파 투명** 처리(안쪽 흰색 부품 — 창문·흰 차체·태극기/일본국기 흰 바탕 — 은 뚫리지 않음). 경계 2px 띠는 흰색 언블렌딩 안티앨리어싱, 바닥 그림자는 반투명 검정으로 자연스럽게.
- 각 아이콘을 `128×128` 셀로 리사이즈해 **6×6 스프라이트 `icons3d.webp` 1장**(768×768 · HTTP 요청 1회)으로 묶고, `[data-i3]` 속성에 `background-image` + `background-size:600% 600%` · `background-position`(`--i3c`/`--i3r` 열·행)으로 배치. 개별 WebP 35장은 작업 폴더 `work/quick-navi/icons3d/*.webp`에 보관(레포에는 스프라이트 `icons3d.webp` 1장만 올림).
- 적용: 상단 4탭(`tab-car·tab-bus·tab-walk·tab-share`) · `바로 예매 · 호출` 10개 · 공유자전거·전동킥보드 15개 · 카셰어링·렌터카 6개 · `★ 자주 쓰는 메뉴`·순서 모달 배지.
- `.badge[data-i3]` / `.tab-ic[data-i3]`: `background-color:transparent`로 브랜드 색 네모 칸 제거(안에 있던 SVG는 숨김). 비활성 탭 아이콘은 `opacity:.72; filter:grayscale(.25)`로 살짝 톤다운, 활성 탭은 100% 선명.
- **공유자전거·전동킥보드 15종 브랜드 컬러 매칭**(원본 3D 렌더의 음영·하이라이트·검은 타이어 보존, 색 부분만 HSV 변조):
  - 겸용 9종(자전거+킥보드 둘 다): 카카오 T `#F5C400` · 티머니GO `#6D4AFF` · 지쿠 `#10B981` · 빔 `#7C3AED` · 스윙 `#0D9488` · 씽씽 `#16A34A` · 킥고잉 `#F59E0B` · 디어 `#059669` · 알파카 `#F97316`
  - 자전거 전용 6종: 일레클 `#65A30D` · 에브리바이크 `#0EA5E9` · 따릉이 `#16A34A` · 타슈 `#2563EB` · 누비자 `#059669` · 어울링 `#EA580C`
- `★ 자주 쓰는 메뉴`의 지도 앱 4종(티맵·네이버지도·카카오내비·구글맵)과 `내 주변 정류장`은 원본 3D 그림이 없어 기존 벡터 배지를 그대로 씁니다.

### 2. `바로 예매 · 호출` 4×2 → **5×2 (10개, 빈칸 0)** + 여객선 2종
- 1줄: `택시`(카카오 T) · `우버` · `고속·시외`(티머니GO) · `KTX`(코레일+) · `SRT`
- 2줄: `네이버 항공` · `스카이스캐너` · `대한항공` · **`국내 여객선`**(`KSA 예매`) · **`해외 배편`**(`다이렉트페리`)
- `국내 여객선` → `https://island.theksa.co.kr/` (공식 KSA 여객선예매 모바일 웹 · 설치 없이 바로 예매, 앱 `ksa.ticket.sale`) · `해외 배편` → `https://www.directferries.co.kr/` (다이렉트페리 한국어 사이트) — 새 탭으로 열리고, 검색어가 있으면 목적지도 클립보드에 복사됩니다.
- `★ 자주 쓰는 메뉴`(`QF_ITEMS`)에 `ksaferry`(국내 여객선 · KSA 여객선예매) · `directferry`(해외 배편 · 다이렉트페리) 추가 — `QF_ORDER`에서 대한항공 바로 뒤.
- 390/360/320px 5열×2줄: 칸 글자 크기 `clamp()`로 줄여 가로 넘침 0px · 글자 잘림 0px.

### 3. `주변 지하철역` 헤더 가운데 작은 `미지원 N곳 ▾` 인라인 버튼
- 기존 풀폭 **`실시간 미지원 역 N곳 더 보기 ▾`** 버튼 줄 제거 → `주변 지하철역` 제목 바로 옆(헤더 가운데) **작은 알약 `.sub-more-inline`**(11.5px · 높이 26px)으로 이동: 접힘 `미지원 N곳 ▾` ↔ 펼침 `접기 ▴`(펼치면 연파랑).
- 동작은 v43 그대로 — 기본은 실시간 미지원 역 중 가장 가까운 1곳만 보이고, 알약을 누르면 나머지 N곳이 펼쳐지며, 다시 누르면 접힙니다(`subStationUnsupported` · `toggleSubMore`).

## v48 변경 (근처 가볼곳·공원 카드 · 중복 지도 버튼 제거 · 자주 가는 장소 줄 왼쪽 정렬)

### 1. `자동차 · 대중교통 · 도보·자전거` 탭의 중복 지도 버튼 그리드 제거
- `자동차` 탭: 기존 4개 버튼(`네이버지도 · 티맵 · 카카오내비 · 구글맵`) 제거.
- `대중교통` 탭: 기존 3개 버튼(`네이버지도 · 카카오맵 · 구글맵`) 제거 — `대중교통 길찾기 | 정류장·도착지 정류장 검색` 토글, `내 주변 정류장`, `주변 정류장(운행 중만) · 주변 지하철역`, `바로 예매 · 호출` 4×2(8개)는 그대로.
- `도보·자전거` 탭: 기존 `도보 길찾기` 3버튼과 `자전거 내비` 3버튼 제거 — 도착지를 검색하거나 후보·추천 카드를 누르면 선호 앱(`qn_auto_open_v1.walk`) 또는 첫 방문 `어느 지도 앱으로 바로 열까요?` 시트로 바로 길안내를 엽니다.
- 해외용 `구글맵`은 `★ 자주 쓰는 메뉴`(`QF_ITEMS.google`)에서 계속 추가·사용 가능하고, `⚙` 설정 모달 맨 아래에 작은 **`해외 길찾기 · 구글맵 열기 ↗`** 링크 1줄(설정 모드에서만 표시 · 도착지가 확정돼 있으면 그 목적지로 구글맵 길찾기, 아니면 구글맵 첫 화면)을 남겼습니다.

### 2. `자동차` 탭 — `내 근처 가볼 만한 곳` 카드 리스트 (무료 카카오 로컬 API)
- 기존 앱에 연결된 무료 카카오 로컬 카테고리 검색(`Places().categorySearch` · 새 API 키 0개)만 사용: `AT4`(관광명소) · `CT1`(문화시설) 반경 10km, `CE7`(카페) 반경 5km · 거리순(`SortBy.DISTANCE`) · size 15.
- 기준 좌표: 선택한 출발지 또는 내 위치 GPS(`searchLoc()`). 위치를 전혀 알 수 없을 때만 수원시청 기본 좌표(37.2635, 127.0286)로 폴백하고 제목 오른쪽에 작은 `수원시청 기준` 표시.
- 상단 필터 칩(한 줄): `전체` | `명소·문화` | `카페·휴식`
  - `전체` 9곳 = AT4·CT1·CE7 목록을 번갈아 섞어(한 분류가 독차지하지 않게) · `명소·문화` 8곳 = AT4·CT1 번갈아 · `카페·휴식` 8곳 = CE7 거리순.
  - 같은 건물(가까운 거리: 문화시설 100m · 카페 60m)이나 같은 이름 계열 지점(500m 안 같은 첫 단어)은 중복 제거. `골목형상점가` 지정명은 AT4에서, 보드카페·만화카페 같은 여가시설은 CE7(`음식점 > 카페`)에서 제외.
  - 짧은 분류 라벨(문화유적 · 테마거리 · 영화관 · 공연장 · 미술관 · 커피 · 디저트 카페 …) + 구(팔달구·권선구·영통구 …)를 장소명 아래에 표시.
- 카드: 연회색 `#F5F7FA` 라운드 16px 카드 · 그림자 0 · 장소명 + `분류 · 구` + 거리 배지(`538m` · `1.3km`) — 390×844 첫 화면에 카드 4장이 딱 맞고 5번째가 살짝 보입니다(360/320px 가로 넘침 0).
- 카드 탭 → 그 장소 좌표로 도착지 확정(검색창·상태 줄 갱신) 후 `자동차` 길안내 직행(`autoOpenJump(tab, q, place, 'nearby')`): `qn_auto_open_v1.car`가 있으면 그 앱(네이버지도·티맵·카카오내비)으로 바로, 없으면(첫 방문) `어느 지도 앱으로 바로 열까요?` 시트. `직접 고르기(끔)`이면 자동으로 열지 않고 선택만 유지.
- 수원시청 기준 실제 목록(전체): 나혜석거리(538m) · 나인아트홀(319m) · 새빛까페(7m) · 정글대탐험(543m) · CGV 동수원(332m) · 페블(86m) · 국제자매도시 테마거리(569m) · 메가박스 수원인계(438m) · 서동진의커피랩 수원시청점(94m).

### 3. `도보·자전거` 탭 — `내 근처 공원 · 산책로` 카드 리스트
- 무료 카카오 로컬 키워드 검색(`Places().keywordSearch`)으로 `공원` · `산책로` · `수변`을 반경 3km·거리순으로 조회 → `여행 > 공원`(공원시설물 제외)과 `하천`만 남겨 중복 제거 후 최대 8곳(3km 안에 거의 없으면 반경 6km로 한 번 더).
- 수원시청 기준: 수원올림픽공원(238m) · 효원공원 월화원(833m) · 예술공원(863m) · 청소년문화공원 · 권선중앙공원 · 매탄공원 · 수원천 · 매화어린이공원.
- 상단 작은 칩 `도보` | `자전거` — 고른 모드로 길안내 스킴 연결: `도보` = 기존 `walkLinks`(네이버 `route/walk` · 카카오 `by=foot`), `자전거` = 기존 `bikeLinks`(네이버 `route/bicycle` · 카카오 `by=bicycle` · 구글 `travelmode=bicycling`). 칩을 바꾸면 이후 검색·후보 선택·카드 탭의 자동 열기가 모두 그 모드로 연결됩니다(`autoOpenLinksFor`).
- 카드 디자인·동작은 자동차 탭과 동일 — 누르면 그 좌표로 `도보·자전거` 길안내 직행(선호 앱 `qn_auto_open_v1.walk` 미설정이면 첫 방문 시트).
- 출발지를 바꾸거나(출발지 자동완성 선택·⇅ 스왑) 내 위치가 새로 잡히면 새 기준 좌표로 목록을 다시 불러옵니다(위치가 같으면 캐시 재사용 · `window.qnNear`로 상태 공개).

### 4. 상단 `+ 자주 가는 장소` 줄 — 버튼을 왼쪽으로 · `⚙`만 오른쪽 끝 고정
- `#fav-row` 안에서 `+ 자주 가는 장소` 버튼을 저장 칩 줄 왼쪽으로 옮기고 왼쪽 정렬(`justify-content: flex-start`): `[+ 자주 가는 장소] [저장 칩…] … [⚙]`.
- 저장된 칩이 0개일 때도 `+ 자주 가는 장소`는 왼쪽, `⚙`(기본 지도 앱 설정)는 `flex-shrink: 0` · `margin-left: auto`로 오른쪽 끝 고정. 저장 칩이 있으면 `+` 아이콘만 남고(기존 `has-favs`), 칩 줄은 남은 폭에서 가로 스크롤.

## v47 변경 (운행 중만 토글 · 공유자전거 5개 접기 · 새 벡터 아이콘 · 렌터카 6열 · 상단 미니멀 · 첫 방문 지도 앱 선택)

### 1. `대중교통` 탭 `주변 정류장` — `운행 중만` 토글 (기본 켜짐)
- 헤더 오른쪽 슬림 토글 칩 `운행 중만` (`localStorage qn_bus_active_only_v1`, 기본 `true` · 저장값이 없으면 켜짐). 헤더 캡션은 `주변 정류장`으로 짧게(390/360/320px 모두 한 줄).
- **켜짐(`true`)**: 실시간 도착 버스가 0대(운행 대기/운행 종료)인 정류장은 기본 화면과 `N곳 더` 펼침 화면 **모두에서 숨김**. 아직 도착 정보를 불러오는 중인 정류장은 `도착 정보 불러오는 중…` 로딩 표시로 잠시 남겨 깜빡임을 막고, 조회 완료 후 0대면 즉시 제외. 주변 정류장이 전부 운행 종료면 한 줄 안내 — `지금 운행 중인 주변 정류장이 없어요. ‘운행 중만’을 끄면 전체 정류장을 볼 수 있어요.` 정류장 카드 안 도착 목록에서도 운행 대기/종료 노선은 숨기고, 전부 대기면 `운행 종료`.
- **꺼짐(`false`)**: 기존과 동일(전체 정류장 최대 12곳 · `운행 대기` 표시 그대로).
- 0대인 정류장을 가려내기 위해 주변 12곳의 도착 정보를 화면에 보이는 곳부터 순차 조회(기존 prefetch를 그대로 사용). 검색어 정류장 모드에는 적용하지 않음.

### 2. `공유자전거 · 전동킥보드` — 기본 5개(1줄) + `다른 앱 10개 더 보기 ▾`
- 기본 상태는 순서 앞 5개(1줄)만 표시(`.app-grid.bike-a.is-collapsed` → `:nth-child(n+6)` 숨김). 그리드 바로 아래 슬림 토글 `다른 앱 10개 더 보기 ▾` ↔ 펼치면 `접기 ▴`.
- `⇄ 순서` 모달에서 순서를 바꾸면 접힘 상태 그대로 새 순서 앞 5개가 첫 화면 1줄에 즉시 반영됩니다.
- 기존 15개 앱 `href`·기본 순서는 v46과 동일(변경 0).

### 3. `⇄ 순서` 모달 드래그(15개 전체) 검증
- Pointer Events 드래그 + `◀ ▶` 버튼 모두 동작하며 `.order-list`·`.order-item`에 `touch-action:none`(터치 드래그 시 스크롤 충돌 없음).
- Playwright로 10번째 `따릉이`를 1번째로 끌어올림 → DOM 순서·`qn_bike_order_v1` 저장·첫 화면 1줄 `[따릉이, 카카오 T, 티머니GO, 지쿠, 빔]` 즉시 반영 확인.

### 4. 깔끔한 벡터 아이콘 재제작 — 자전거 · 킥보드 · 자전거+킥보드
- 기존 Material 전동킥보드/자전거 경로(선이 뭉쳐 ‘엉망’)를 새로 그린 옆모습 선(`stroke`) 아이콘으로 교체.
  - `#i-scooter`: 바퀴 2개 · 데크 · 핸들바가 분명한 전동킥보드 단일 아이콘.
  - `#i-bike`: 바퀴 2개 · 프레임 · 안장 · 핸들바 자전거 단일 아이콘.
  - `#i-bikekick`(viewBox 42×24): 자전거(왼쪽) + 킥보드(오른쪽) 나란히 2종 겸용 아이콘.
- 자전거+킥보드 겸용 9개(카카오 T · 티머니GO · 지쿠 · 빔 · 스윙 · 씽씽 · 킥고잉 · 디어 · 알파카): `#i-bikekick`, 부제 `자전거·킥`.
- 자전거 전용 6개(일레클 · 에브리바이크 · 따릉이 · 타슈 · 누비자 · 어울링): `#i-bike` 단일 아이콘, 부제 유지(`자전거`/`서울`/`대전`/`창원`/`세종`).
- 배지 33px(≤359px 30px) · 단일 아이콘 20px(≤359px 18px) · 겸용 28×16px(≤359px 25×14px) — 순서 모달·`★ 자주 쓰는 메뉴` 칩/타일 크기도 맞춤.

### 5. `카셰어링 · 렌터카` 6열×1줄 컴팩트 타일
- `.app-grid.cols6` — 390/360/320px 모두 6개가 한 줄, 가로 넘침 0. 아이콘 위·짧은 이름 아래(부제 숨김). `롯데렌터카` · `SK렌터카`는 좁은 화면에서 `<wbr>`로 자연스럽게 두 줄.
- 6종 `href`·순서·`⇄ 순서` 모달(3열)은 v45/v46 그대로.

### 6. 상단 미니멀 — `+ 자주 가는 장소` 줄을 로고 바로 아래로 · 탭 `⇄ 순서` 제거
- 상단 4탭 옆/아래의 탭용 `⇄ 순서` 버튼 제거(마지막 이용 탭 `qn_last_tab_v1` 기억은 그대로 · 탭 순서는 기본 고정).
- `+ 자주 가는 장소`·저장된 1탭 장소 칩 줄을 `모두의 이동` 타이틀 헤더 바로 아래(검색 바 위) 슬림 32px 한 줄로 이동 — 검색 바가 없는 `공유이동` 탭에서도 같은 자리, 넘치면 가로 스크롤.
- `공유자전거·전동킥보드` / `카셰어링·렌터카` / `★ 자주 쓰는 메뉴`의 `⇄ 순서` 버튼은 그대로.

### 7. 첫 방문 지도 앱 선택 · `⚙` 설정 · `지도 선택 초기화`
- 탭별 선호 앱이 `qn_auto_open_v1`에 아직 없으면(첫 방문) 도착지 확정(검색 제출·자동완성·후보 선택) 시 말없이 네이버로 튀지 않고 바텀시트 **`어느 지도 앱으로 바로 열까요?`** — 안내 `다음부터 자동으로 열려요 · + 자주 가는 장소 줄 오른쪽 끝 ⚙ 버튼에서 언제든 변경할 수 있어요`.
  - `대중교통` · `도보·자전거`: `네이버지도` · `카카오맵` · `직접 고르기(끔)`
  - `자동차`: `네이버지도` · `티맵` · `카카오내비` · `직접 고르기(끔)`
- 고르면 해당 탭 `qn_auto_open_v1[tab]`에 즉시 저장하고(끔이 아니면) 그 앱으로 바로 열립니다. 이미 저장된 탭은 다시 묻지 않고 선호 앱대로 즉시 동작. 정류장·도착지 정류장 검색 모드와 `공유이동` 탭은 기존처럼 팝업/자동 열기 제외.
- 메인 화면의 `바로 열기 | 끔 | 네이버 | 티맵 | 카카오` 칩 바는 제거. `+ 자주 가는 장소` 줄 맨 오른쪽 끝의 작은 `⚙` 버튼(`aria-label="기본 지도 앱 설정"` · 32px · `flex-shrink:0` — 칩이 가로 스크롤돼도 항상 보임)으로 같은 시트를 열어 탭 알약(`자동차`/`대중교통`/`도보·자전거`)으로 탭별 기본 앱을 바꿔 저장(저장된 칸에 `현재` 표시).
- 설정 모드 맨 아래 `지도 선택 초기화` → 한 번 확인 후 **오직 `qn_auto_open_v1`만 삭제**(자주 가는 장소 `qn_place_favs_v1` · 자주 쓰는 메뉴 `qn_qfavs_v1` · 순서 `qn_bike_order_v1`/`qn_rent_order_v1`/`qn_tab_order_v1` · 운행 중만 `qn_bus_active_only_v1` · 마지막 탭 `qn_last_tab_v1`은 유지). 토스트 `기본 지도 앱 선택을 초기화했어요. 다음 검색 시 다시 물어봐요.` — 다음 검색 때 다시 묻습니다.
- 저장 방식: 사용자가 고른 탭만 `qn_auto_open_v1`에 기록(`{"bus":"kakao"}` 등) — 탭별 ‘첫 방문’ 판별은 그 탭 키의 존재 여부.
- `sw.js` 캐시 `quick-navi-v47`.

## v46 변경 (따릉이 앱열기 수정 · 공유자전거·전동킥보드 15종 5열×3줄 · 티머니GO 추가)

### 1. 따릉이 `따릉이` 버튼이 앱을 열도록 수정 — 원인 분석 (공식 APK AndroidManifest.xml)
- **확인한 매니페스트**(APKPure 공식 APK · 2026-12-25): `com.dki.spb_android` 3.2.4(164, 최신) · 3.2.1(161) · 3.1.9(159)
  - `com.dki.spb_android.Startup` (`android:exported="true"`): `<intent-filter>` `android.intent.action.VIEW` + `DEFAULT` + `BROWSABLE`, `<data android:scheme="bikeseoul" android:host="action"/>` → 데이터 `bikeseoul://action`.
  - **3.2.0(160, 12월 8일 업데이트)만 `android:exported="false"`** — Play 리뷰("12월 업데이트 이후 홈화면에서 실행하면 '앱이 설치되지 않았습니다'", 서울시 답변 12/14)와 일치. 3.2.1(12/10)에서 exported=true로 복구됨.
  - 즉 3.2.0이 설치된 기기에서는 Chrome이 그 액티비티를 해석하지 못해 `browser_fallback_url`(Play 스토어)로 떨어지고, **3.2.1 이상에서는 정상 해석**됩니다. 앱 미설치 기기도 같은 플레이스토어 폴백(정상 동작).
- **수정**: `BIKE_APPS.ttareungi = { pkg: 'com.dki.spb_android', scheme: 'bikeseoul', open: 'action' }`(deep 제거 → `appIntent`)로 실기기에서 확인된 카카오 T와 같은 형식으로 통일.
  - Chrome은 `intent://` 파싱 시 action이 없어도 `Intent.parseUri`가 기본 `ACTION_VIEW`로 두고, `ExternalNavigationHandler.sanitizeQueryIntentActivitiesIntent`가 `CATEGORY_BROWSABLE`을 자동으로 더하므로 두 형식이 만드는 Intent는 동일합니다.
  - 수정 전: `intent://action#Intent;scheme=bikeseoul;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.dki.spb_android;S.browser_fallback_url=…;end`
  - 수정 후: `intent://action#Intent;scheme=bikeseoul;package=com.dki.spb_android;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.dki.spb_android;end`
  - 하단 `따릉이` 버튼과 지도 핀 시트 `따릉이에서 대여` 버튼 모두 같은 `bikeIntent(BIKE_APPS.ttareungi)` 사용.
  - 기기에 설치된 따릉이 앱이 3.2.0이면 플레이스토어에서 **업데이트(3.2.1·3.2.4)** 후 정상 열림.

### 2. `공유자전거 · 전동킥보드` 15종 5열×3줄 컴팩트 그리드 + 티머니GO·신규 8종
- 기본 순서(#37436): 1줄 `카카오 T`·`티머니GO`·`지쿠`·`빔`·`스윙` / 2줄 `씽씽`·`일레클`·`킥고잉`·`디어`·`따릉이` / 3줄 `알파카`·`에브리바이크`·`타슈`·`누비자`·`어울링`
- `⇄ 순서` 모달 `qn_bike_order_v1`: `cols: 5`, `def` 15종 동일 순서, `insertAfter: { tmoneygo: 'kakaot' }` — 예전에 저장한 6종 순서는 그대로 두고 `tmoneygo`는 카카오 T 바로 다음, 나머지 새 앱은 뒤에 자동으로 붙습니다(`loadOrder`). 순서 초기화는 def로.
- 신규 앱 근거(공식 APK AndroidManifest.xml `VIEW`+`DEFAULT`+`BROWSABLE`, `exported=true` 확인 · 2026-12-25):

| 타일 | 패키지 (확인 버전) | 매니페스트 확인 내용 | intent href |
| --- | --- | --- | --- |
| 티머니GO | `kr.co.tmoney.tia` (2.7.7) | `TGoDeepLinkActivity` — scheme-only `tmoneytia` (기존 `고속·시외` intent `tmoneytia://bus/schedule`와 같은 스킴) | `intent://#Intent;scheme=tmoneytia;package=kr.co.tmoney.tia;…` |
| 씽씽 | `com.xingxingapp` (5.22.0) | `RouterActivity` — `xingxing://route` (+ App Link `https://xingxingdeeplinks.com`) | `intent://route#Intent;scheme=xingxing;action=…;category=…;package=com.xingxingapp;…` |
| 킥고잉 | `com.olulo.kickgoing` (2.12.5) | `MainActivity` — scheme-only `kickgoing` (+ App Link `https://kickgoing.page.link`) | `intent://#Intent;scheme=kickgoing;package=com.olulo.kickgoing;…` |
| 디어 | `co.deering.deer` (4.6.10) | `MainActivity` — scheme-only `deer` (+ App Link `https://deerapp.onelink.me`·`deer.tswm.link`) | `intent://#Intent;scheme=deer;package=co.deering.deer;…` |
| 알파카 | `com.trianglewide.sbike` (5.7.3) | `MainActivity` — `alpaca://open`·`sbike://open` | `intent://open#Intent;scheme=alpaca;…;package=com.trianglewide.sbike;…` |
| 에브리바이크 | `io.everybike.bike` (2.5.13) | `MainActivity` — scheme-only `everybike` (+ App Link `https://everybike.io` · assetlinks 200) | `intent://#Intent;scheme=everybike;package=io.everybike.bike;…` |
| 타슈 | `kr.or.newtashu.app` (1.0.22 · XAPK) | `ControllerActivity` — `newtashu://bike`·`tashubike://*` | `intent://bike#Intent;scheme=newtashu;…;package=kr.or.newtashu.app;…` |
| 누비자 | `com.nubija.app` (1.0.18 · XAPK) | `ControllerActivity` — `nubija://bike` (host `*`·`bike`) | `intent://bike#Intent;scheme=nubija;…;package=com.nubija.app;…` |
| 어울링 | `kr.sejongbike.bike` (1.7.7) | `SplashActivity` — App Link `https://www.sejongbike.kr/app` (`pathPrefix /app`) | `intent://www.sejongbike.kr/app#Intent;scheme=https;…;package=kr.sejongbike.bike;…` |

- 기존 11종(카카오 T·따릉이 외 지쿠·빔·스윙·일레클 + 카셰어링 6종) href 중 **따릉이 1종만 바뀌고 나머지 10종은 v45와 동일**(변경 0).
- 5열 컴팩트 타일: 배지 32px(≤359px 29px) · 이름 11.5px(≤359px 10.5px, `에브리바이크`만 10px/9.3px) · 부제 9.5px(≤359px 9px) 한 줄 · 390/360/320px 가로 넘침 0.
- 부제(짧은 지역/종류): 카카오 T `바이크` · 티머니GO `공유이동` · 지쿠·빔·스윙·씽씽·킥고잉·디어·알파카 `킥보드` · 일레클·에브리바이크 `자전거` · 따릉이 `서울` · 타슈 `대전` · 누비자 `창원` · 어울링 `세종`.
- `★ 자주 쓰는 메뉴`(`QF_ITEMS`): 신규 9종 추가 — 티머니GO는 기존 `고속·시외(티머니GO)`와 이름이 겹치지 않게 `pick: '티머니GO(공유이동)'`·부제 `자전거·킥보드`로 구분(같은 `bikeAppEls.tmoneygo` href 사용).

## v45 변경 (그린카·공유이동 앱 열기 수정 · 1탭 ‘자주 가는 장소’)

### 1. 그린카 `그린카 열기` 가 앱을 열도록 수정 (공식 스킴 확인)
- **원인**: 기존 `storeIntent('com.greencar', '')`는 `intent://#Intent;…;package=com.greencar;…;end`로 `scheme=`이 비어 있었다. Chrome은 data URI가 없는 intent를 앱의 Activity에 매칭하지 못해, 앱이 설치돼 있어도 `browser_fallback_url`(Play 스토어)로 떨어졌다.
- **공식 근거(APK 13.65.35, 2026-12-24 업로드 · 서명 인증서 `A0:BE:FD:21:…:83:8A` = `https://greencar.airbridge.io/.well-known/assetlinks.json`의 com.greencar 지문과 일치)** — `AndroidManifest.xml`의 `com.greencar.ui.dynamic_link.AirBridgeActivity`(exported) intent-filter에 `VIEW + DEFAULT + BROWSABLE`로 **`scheme=greencar`(host 제한 없음)** 과 `greencar://green.car` · `greencar://braze_popup`, App Link `https://greencar.airbridge.io`(autoVerify, assetlinks 200)가 선언돼 있고, 앱 내부 딥링크 문자열도 `greencar://main` · `greencar://green.car/share` · `greencar://green.car/widget`이다.
- **적용**: `storeIntent(pkg, scheme, open)`에 선택 인자 `open`(intent URI 호스트)을 추가하고 `CAR_APPS.greencar = { pkg:'com.greencar', scheme:'greencar', open:'main' }`. 결과 href(하단 `그린카` 버튼과 지도 핀 시트 `그린카 열기` 버튼이 같은 값):
  `intent://main#Intent;scheme=greencar;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.greencar;S.browser_fallback_url=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.greencar;end`
- 미설치 기기에서는 기존처럼 Play 스토어로 폴백. 다른 카셰어링(`socar`·`turucar`·`lotterental`)은 스킴 미확인이라 그대로 둠(추측 수정 없음). 실기기 확인은 사용자 몫.

### 2. `공유자전거·전동킥보드` 6종 앱 링크 — 공식 APK 매니페스트 확인 (v45)
- 원인: `appIntent(pkg, scheme)`에 스킴이 비어 있거나(지쿠·빔·스윙·일레클) 스킴은 있어도 host가 빠져(따릉이 `bikeseoul`, 필터가 `bikeseoul://action`) Chrome이 앱을 찾지 못해 `browser_fallback_url`(Play 스토어)로 떨어짐. → **host가 있는 URI(앱 딥링크·App Link)는 `storeIntent`(action=VIEW;category=BROWSABLE), host 없는 scheme-only 앱만 `appIntent`(카카오 T 실기기 확인 형식)** 로 통일.
- 근거: 각 앱 **공식 APK의 AndroidManifest.xml** `android.intent.action.VIEW + CATEGORY_BROWSABLE` intent-filter(APKPure 미러 · Play 최신 버전 · 2026-12-25 확인).

| 버튼 | 패키지 | APK 확인 버전 | 매니페스트 확인 내용 | intent href |
| --- | --- | --- | --- | --- |
| 카카오 T | `com.kakao.taxi` | (기존 · 실기기 확인) | scheme `kakaot` | `intent://#Intent;scheme=kakaot;package=com.kakao.taxi;…` (변경 없음) |
| 따릉이 | `com.dki.spb_android` | 3.2.4 | `com.dki.spb_android.Startup` — scheme `bikeseoul` **host `action`** | `intent://action#Intent;scheme=bikeseoul;action=VIEW;category=BROWSABLE;package=com.dki.spb_android;…` |
| 지쿠 | `io.gbike.gcooter` | 3.4600.0 | `MainActivity` — App Link `https://open.gbike.io` (autoVerify · assetlinks 200 · 서명 `1C:1B:2B…` 일치) + scheme-only `gbike`·`gcooter`·`io.gbike.gcooter` | `intent://open.gbike.io#Intent;scheme=https;action=VIEW;category=BROWSABLE;package=io.gbike.gcooter;…` |
| 빔 | `com.escooterapp` | 2.68.4 | `MainActivity` — `ridebeam://www.ridebeam.com` (+ App Link `https://deeplink.ridebeam.com`, assetlinks 200 · 서명 `F2:C7:8F…` 일치) | `intent://www.ridebeam.com#Intent;scheme=ridebeam;action=VIEW;category=BROWSABLE;package=com.escooterapp;…` |
| 스윙 | `com.co.swing` | 4.8.4 | `SchemeActivity` — 앱 내부 딥링크 `theswing://maintab` (scheme-only `theswing`·`swing`) (+ App Link `https://theswing.onelink.me`·`qrcode.theswing.co.kr`, assetlinks 200) | `intent://maintab#Intent;scheme=theswing;action=VIEW;category=BROWSABLE;package=com.co.swing;…` |
| 일레클 | `org.nine2one.elecle` | 4.8.2 | `SplashActivity` — App Link `https://socarelecle.airbridge.io` (autoVerify · assetlinks 200) + scheme-only `elecle` | `intent://socarelecle.airbridge.io#Intent;scheme=https;action=VIEW;category=BROWSABLE;package=org.nine2one.elecle;…` |

- 지도 핀 시트 `따릉이에서 대여` 버튼도 같은 `bikeIntent(BIKE_APPS.ttareungi)` 값(`bikeseoul://action`) 사용. 미설치 시에만 Play 스토어로 폴백.
- 그린카 `com.greencar` 13.65.35: `AirBridgeActivity` — scheme-only `greencar` + `greencar://green.car`, 앱 내부 딥링크 `greencar://main` (위 1번).

### 3. `카셰어링 · 렌터카` 6종 앱 링크 — 공식 APK 매니페스트 확인 (v45)
- 공식 APK의 `AndroidManifest.xml` `VIEW + DEFAULT + BROWSABLE` intent-filter(2026-12-25 APKPure 미러의 Play 최신 버전)와 `assetlinks.json`으로 확인. 앱이 설치돼 있으면 **host가 있는** 앱 딥링크·App Link(`intent://HOST#Intent;scheme=…;action=VIEW;category=BROWSABLE;package=…;S.browser_fallback_url=<Play 스토어>;end`)로 열고, 없을 때만 Play 스토어로 폴백합니다.

| 버튼 | 패키지 | APK 확인 버전 | 매니페스트 확인 내용 | intent href |
| --- | --- | --- | --- | --- |
| 쏘카 | `socar.Socar` | 19.7.0 | `LaunchActivity` — scheme-only `socar`·`socar-v2`·`socar-mobile`·`socar-noti` + 앱 내부 딥링크 `socar-v2://main` (App Link `https://socar.airbridge.io`·`socar.abr.ge`, assetlinks 200) | `intent://main#Intent;scheme=socar-v2;action=VIEW;category=BROWSABLE;package=socar.Socar;…` |
| 그린카 | `com.greencar` | 13.65.35 | `AirBridgeActivity` — scheme-only `greencar` + 앱 내부 딥링크 `greencar://main` (실기기 확인 완료) | `intent://main#Intent;scheme=greencar;…package=com.greencar;…` |
| 투루카 | `kr.co.peaplecar` | 1.18.22 | `UserAppMainActivity` — App Link `https://turucar.ap2.dfn.link` (autoVerify · assetlinks 200 · 서명 `6F:D0:A3…` 일치) + scheme-only `peoplecarapp` | `intent://turucar.ap2.dfn.link#Intent;scheme=https;action=VIEW;category=BROWSABLE;package=kr.co.peaplecar;…` |
| 롯데렌터카 | `com.kt.main` | 4.8.3 | `MainActivity` — `lotterentacar://mainactivity` (scheme-only `lotterental`, `SchemeGateActivity` `lotterentacar://home`·`web`; App Link `https://lrac.onelink.me` assetlinks 200 · 서명 `E4:FF:35…` 일치) | `intent://mainactivity#Intent;scheme=lotterentacar;action=VIEW;category=BROWSABLE;package=com.kt.main;…` |
| SK렌터카 | `com.skn.skrent` | 10.2.6 | `MainActivity` — App Link `https://skrent.app.link` (autoVerify · Branches · assetlinks 200) + scheme-only `skrent` | `intent://skrent.app.link#Intent;scheme=https;action=VIEW;category=BROWSABLE;package=com.skn.skrent;…` |
| 카모아 | `com.gogocarhome.gogocar` | 4.1.70 | `MainActivity` — App Link `https://teamo2.airbridge.io` (autoVerify · assetlinks 200 · 서명 `0A:DC:6D…` 일치) + scheme-only `carmore` | `intent://teamo2.airbridge.io#Intent;scheme=https;action=VIEW;category=BROWSABLE;package=com.gogocarhome.gogocar;…` |

- 실기기에서 안 되던 기존 값: `SK렌터카 skrent`(scheme-only), `카모아 carmore`(scheme-only) → host가 있는 App Link로 교체. `쏘카`·`투루카`·`롯데렌터카`는 스킴이 비어 있어 Play 스토어로만 갔음 → 위 값으로 교체.
- **한계**: 실기기 재확인은 사용자 몫(에뮬레이터/PC Chrome에서는 `intent://` 동작 확인 불가). 위 값은 모두 앱 매니페스트에 선언된 필터와 일치한다는 것까지만 확인됨.

### 4. 1탭 `+ 즐겨찾기` → `+ 자주 가는 장소`
- 상단 1탭 바 버튼 라벨 `+ 즐겨찾기` → **`+ 자주 가는 장소`**, 버튼·칩 줄 `aria-label`, 모달 제목 `자주 가는 장소 추가`, 검색창 `aria-label="자주 가는 장소 검색"`, `저장된 자주 가는 장소`, `아직 저장된 자주 가는 장소가 없어요.`, 삭제 확인·토스트 문구까지 통일. 저장 키 `qn_place_favs_v1`은 변경 없음(기존 항목 유지). `★ 자주 쓰는 메뉴`(`qn_qfavs_v1`)는 그대로.
- 390/360/320px 모두 `+ 자주 가는 장소` 버튼과 `⇄ 순서` 버튼이 한 줄에 들어가고 줄바꿈·가로 넘침 0 (320px 실측은 검증 스크립트 참고).

## v44 변경 (그린카 차고지 핀 · 지도 확대·축소 · 전체화면)

### 1. Worker `quick-navi-bus` `GET /greencar?lat=&lng=&radius=` (v44)
- 업스트림: `https://apis.data.go.kr/1613000/CarSharingInfo/GetCarZoneListByCoord?serviceKey=$DATA_GO_KR_KEY&pageNo=1&numOfRows=100&_type=json&latitude=&longitude=&radius=` — 공공데이터포털 활용신청 승인 후 정상 응답(`resultCode 00`, ACAO `https://hiddenniro.github.io`).
- **`type === "2"`(그린카)만 필터** — 쏘카(`type 1`)는 기존 `/socar` 실시간 가격·차량이 더 정확해 중복 제거. 가까운 순 하버사인 거리(`dist`, m) 정렬 **최대 20곳**.
- 파라미터: `lat`(32~40) · `lng`(123~133) 필수, `radius` 500~5000m(기본 2000 · 업스트림 km = `ceil(m/1000)` 최대 5). 잘못된 값 → `400 invalid_params`, 업스트림 오류·미승인 → `502`.
- 응답: `{ ok:true, source:"greencar", center, radiusMeters, radiusKm, totalCount, matched, count, items:[{ id, name, addr, lat, lng, dist }] }`.
- 캐시: Cloudflare Cache API `greencar?lat=&lng=&r=` **600초(10분)** · `Cache-Control: public, max-age=600` · `X-Cache: HIT|MISS`. 하루 1회 갱신되는 차고지 데이터라 한도 절약. `DATA_GO_KR_KEY`는 응답에서 `[redacted]`, 실측 누출 0.
- 실측(2026-12-25 22:14 KST): 수원시청 `matched 15 / count 15`(첫 곳 `수원시청역 8번출구(신흥빌딩)` 244m) · 서울시청 `matched 28 / count 20`(첫 곳 `롯데백화점 본점` 360m) · `HIT/MISS` 확인 · 기존 라우트 10종(`/city-codes`·`/stops`·`/arrivals`·`/gg-stops`·`/gg-arrivals`·`/gg-search`·`/route`·`/subway`·`/socar`·`/bike`) 200 회귀 0건 · `/health` endpoints에 `/greencar` 추가.

### 2. `공유이동` 탭 그린카 실제 핀 연동 (`work/quick-navi/index.html`)
- 기존 미승인 경고 안내 제거 → `share.greencar`가 Worker `/greencar`(반경 2km)를 `/socar`·`/bike`와 함께 조회(탭 열 때 지연 초기화는 그대로 · 다른 탭에선 요청 0건).
- 핀: 청록·에메랄드 `#059669` 알약 **`G`**(`.share-pin.is-greencar`) — 쏘카 파란 가격 핀·따릉이 초록 원 대수 핀과 한눈에 구분. 업체별 가까운 **12곳**까지 표시.
- 상태 줄: 그린카 칩 = `{중심} 반경 2km · 그린카 차고지 N곳 중 가까운 12곳 표시 · 차고지 위치 안내`, 전체 = `… · 그린카 N곳 중 12곳`.
- 핀 탭 → 하단 미니 시트: 배지 `그린카`(`.share-badge.is-greencar #059669`) · 존 이름 · 주소 · 거리 · **`차고지 위치 안내 (실시간 차량·요금은 앱에서 확인)`**(`.share-gc-note`) · **`그린카 열기`**(`storeIntent('com.greencar','')` → `package=com.greencar`) · `길찾기`(네이버 도보 `walkLinks`). **가짜 가격·차량 수 0개**.

### 3. 지도 확대·축소(`＋` / `−`, 핀치·드래그) + `전체화면` 토글
- 카카오 지도 옵션: `draggable:true, scrollwheel:true, disableDoubleClickZoom:false, zoomable:true` (터치 핀치·드래그·더블클릭 확대 허용).
- 지도 우측 하단 `#share-map-ctrl` **`＋`(`#share-zoom-in`)/`−`(`#share-zoom-out`)** 44×44px 반투명 화이트 둥근 버튼 — `setLevel(Math.max(1, level-1)|Math.min(14, level+1), { animate:true })`. 지도 우측 상단 **`⛶ 전체화면`**(`#share-fs-btn`) 알약 버튼.
- 전체화면: `.share-map-wrap.is-fullscreen`(fixed inset 0 · z-index 900 · 흰 배경 flex column) — 상단 바 제목+**`✕ 닫기`**(`#share-map-close`) · 필터 칩 · 지도 `flex:1`(390×844 실측 지도 높이 684px). `map.relayout()` 후 **중심·레벨 보존**(relayout만 하면 높이 변화만큼 중심이 밀려서 `getCenter()`을 저장 → `setCenter()`로 복원) · `body` 스크롤 잠금(`overflow:hidden`, `body.share-fs-lock`) · 닫기(버튼·Esc·탭 변경) 시 260px 카드 복귀 + 원래 overflow 복구. 핀 상세 시트 `.share-sheet`는 `z-index: 950`으로 전체화면 위에 표시.
- 검증: `work/qn-test/test_v44_live.py` · 스크린샷 `v44_share_suwon_greencar_390.png` · `v44_share_seoul_all3_390.png` · `v44_share_fullscreen_390.png` · `sw.js` 캐시 `quick-navi-v44`.

## v43 변경 (실시간 미지원 지하철역 접기)

- `대중교통` 탭 `주변 지하철역`에서 **실시간 도착 정보가 없는 역**(에버라인 등 `/subway` 미지원 노선만 있는 역, `unsupported`)은 기본 화면에 **가장 가까운 1곳만** 표시하고 그 아래 `실시간 미지원 역 N곳 더 보기 ▾` 버튼으로 나머지를 펼치며, 펼치면 `접기 ▴`로 다시 1곳만 남깁니다. 실시간 지원 역(수원역 `1호선·수인분당`, 강남역 `2호선·신분당` 등)은 기존 그대로 모두 표시하고, 한 지역에 지원 역 + 미지원 역이 섞여 있으면 미지원 역만 1곳 초과분을 접습니다. 검증 `work/qn-test/test_v43_live.py` · 스크린샷 `v43_everline_collapsed_390.png` · `v43_everline_expanded_390.png` · `sw.js` 캐시 `quick-navi-v43`.

## v42 변경 (도보·자전거 탭 · 자전거 내비 이동 · 공유이동 실시간 지도)

### 1. `도보` → `도보·자전거` 탭 + `자전거 내비` 이동
- 상단 탭 라벨 `도보` → **`도보·자전거`**. 4탭 한 줄을 유지하려고 이 라벨만 `clamp(11px, 3.35vw, 13px)`·`letter-spacing:-.05em`(390 13px · 360 12.1px · 320 11px). 순서 모달 라벨도 `도보·자전거`.
- `공유이동` 탭 맨 위에 있던 `자전거 길찾기` 섹션(네이버지도·카카오맵·구글맵)을 **`도보·자전거` 탭 아래쪽**으로 옮기고 제목을 **`자전거 내비`**로 표시 — `도보 길찾기` 3버튼 + `바로 열기` 아래 `#panel-walk > .sec-label.lbike`(order 11) + `.route-grid.bike-dir`(order 12).
- 버튼은 `data-bike-dir="naver|kakao|google"` → 기존 `bikeLinks(q, place)` 그대로 사용: 검색어·커스텀 출발지(`slat/slng/sname`·`sp`·`origin`)·도착지 좌표가 도보 탭과 공유. 클릭 처리도 `mapClick('walk', bikeDirEls, …)`라 검색어가 없으면 도보 검색창(`#walk-q`)으로 포커스 + 안내.
- `공유이동` 탭에서는 자전거 길찾기 섹션·자전거 검색창(`#bike-form`/`#bike-q`/`#bike-cands`/`#bike-status`)을 완전히 제거(관련 JS·음성 자동완성 정의 정리). 음성 의도: `자전거` → `도보·자전거` 탭, `따릉이·킥보드·쏘카…` → `공유이동` 탭.

### 2. `공유이동` 탭 상단 실시간 공유이동 지도 (카카오 지도 JS SDK, 0원)
- **`공유이동` 탭 맨 위**(`+ 즐겨찾기 / ⇄ 순서` 아래, `공유자전거·전동킥보드` 위 · `#panel-bike > .share-map-card` order 10)에 둥근 카카오 지도 카드(**높이 260px** · `border-radius:18px`) + 헤더 `실시간 공유이동 · {중심} 기준` + `내 위치` 버튼.
- 지도 중심: `searchLoc()`(GPS 또는 커스텀 출발지) → 없으면 **수원시청**(37.2635, 127.0286). 위치·출발지가 바뀌면(같은 3자리 좌표 키를 벗어나면) 지도·데이터를 다시 불러옵니다. `내 위치` 버튼은 `getGeo(true)`로 GPS 재측정 후 이동.
- **탭을 열 때만 지연 초기화**: 앱을 열어 자동차 탭에 있는 동안에는 `window.qnShare.inited === false`이고 `/socar`·`/bike` 요청 0건. `showTab('bike')` 때 `kakaoSdkReady()` → `new kakao.maps.Map(...)` → 데이터 조회. 다른 탭으로 가면 상세 시트를 닫습니다.
- **필터 칩**: `전체 | 쏘카 | 따릉이 | 그린카` (`aria-pressed`, 선택 칩 파란 배경 `#2563EB`). 칩을 바꾸면 해당 업체 핀만 다시 그립니다.
- **핀**: 카카오 `CustomOverlay` — 쏘카 파란 알약 `쏘 {최저가 2시간}`(예: `쏘 3.6만`), 따릉이 초록 원 `{남은 대수}`(예: `16`), 내 위치 파란 점. 업체별 가까운 **12곳**까지만 표시(더 많으면 상태 줄에 `N곳 중 가까운 12곳 표시`). **가짜 핀 0개** — 응답 받은 좌표만 사용.
- **핀 탭 → 하단 미니 시트**: 업체 배지 · 존/대여소 이름 · 주소·거리 · 남은 차량/남은 자전거·거치대 · 대표 차종·요금(최대 3대) · `쏘카 예약`/`따릉이에서 대여` 버튼 · `길찾기` 버튼(기존 `walkLinks(...).naver` 재사용). `✕`·`Esc`·탭 변경으로 닫힘.
- 지도 아래 아주 작은 안내 1줄: `※ 빔·스윙·씽씽·투루카 등 미공개 업체는 아래 앱에서 바로 확인하세요.`

### 3. 데이터 (Worker `quick-navi-bus` — `work/quick-navi-worker/worker.js`)
| 라우트 | 업스트림 | 캐시 | 비고 |
| --- | --- | --- | --- |
| `GET /socar?lat=&lng=&radius=` | 쏘카 공개 무인증 MCP `https://carsharing-channeling-mcp.socar.kr/public/mcp` `tools/call search_socar_cars` | 120s | 지금+10~20분 뒤 10분 단위 시작 · **2시간** 창(KST) · `limit 20` · 응답을 `zones[{id,name,address,lat,lng,distanceMeters,carCount,minPrice,cars[{name,price,priceLabel,fuel,seats,reserveUrl}]}]`로 다듬음 · `reserveUrl`은 `https://(www.)socar.kr/`만 통과 |
| `GET /bike?lat=&lng=&radius=` | 서울 열린데이터광장 `http://openapi.seoul.go.kr:8088/{SEOUL_SUBWAY_KEY}/json/bikeList/{start}/{end}/` (1~1,000 × 최대 4페이지) | 60s (`bike-all` 목록 60s) | 서울 bbox(37.41~37.72, 126.72~127.20) 밖은 업스트림 호출 없이 `inSeoul:false` · 하버사인 반경 필터(기본 1,500m) 가까운 20곳 · `{id,name,lat,lng,bikes,racks,distanceMeters}` |

- **그린카(TAGO 15098557 `1613000/CarSharingInfo`)**: `DATA_GO_KR_KEY`로 호출 시 `SERVICE_KEY_IS_NOT_REGISTERED_ERROR(30)` — 아직 활용신청 전. UI `그린카` 칩은 `그린카 차고지는 공공데이터포털 활용신청 승인 후 표시됩니다. (현재 미승인 · 가짜 핀 없음)`만 표시하고 핀은 0개. 승인 후 `/greencar` 라우트를 추가하면 됩니다.
- 실측(2026-12-25 21:3x KST · 원격 브라우저 → Worker): `/socar` 수원시청 12존·총 17대(2시간 창) / 서울시청 16존·32대, `/bike` 서울시청 반경 1.5km 48곳(상위 20곳 반환 · 전체 대여소 페이지 병합), 수원은 `inSeoul:false`, 잘못된 파라미터 400. 응답 헤더 `Access-Control-Allow-Origin: https://hiddenniro.github.io`, `X-Cache: HIT|MISS|BYPASS`.
- 검증: `work/qn-test/test_v42_live.py` · 스크린샷 `v42_walk_bike_390.png` · `v42_share_map_suwon_390.png` · `v42_share_map_seoul_390.png` · `sw.js` 캐시 `quick-navi-v42`.

## v41 변경 (‘바로 열기’ 기본 앱 선택 — 탭별 독립 · 대중교통·도보 기본 네이버)

- **탭별 ‘바로 열기’ 기본 앱** — 사용자 지시([#36664] “바로 연결할 기본 앱 직접 고르기 (끔/네이버/티맵/카카오)” · [#36676] “대중교통하고 도보만 네이버로 바로 가게 해두고 / 공유이동수단도 자종넘기에서 빼”): 검색·엔터·자동완성으로 목적지를 확정하면 고른 앱의 실제 버튼 링크로 바로 엽니다(자동차 카카오 = 카카오내비 `kakaonavi-sdk://navigate` intent · 대중교통·도보 카카오 = 카카오맵 `kakaomap://route`).
  - **자동차(car)**: 기본 **끔(off)** — `끔 | 네이버 | 티맵 | 카카오`
  - **대중교통(bus)**: 기본 **네이버(naver)** — `끔 | 네이버 | 카카오` · **‘정류장·도착지 정류장 검색’ 모드에서는 항상 자동 열기 제외**(그 모드에서는 `바로 열기` 바도 숨김)
  - **도보(walk)**: 기본 **네이버(naver)** — `끔 | 네이버 | 카카오`
  - **공유이동(bike)**: 자동 넘김 없음 — `바로 열기` 바 자체가 없고 어떤 경우에도 자동 이동 0건
  - **출발지(origin)** 자동완성·수정은 목적지 확정이 아니므로 절대 자동 열지 않습니다.
  - 저장: `localStorage qn_auto_open_v1` (`{"car":"off","bus":"naver","walk":"naver"}` 형태 · 탭별 독립 · 새로고침 후 유지). 저장값이 없거나 알 수 없는 값이면 위 기본값.
- **UI**: 자동차·대중교통·도보 탭의 지도 앱 버튼 바로 아래 슬림 한 줄 `바로 열기` + 작은 둥근 칩(선택된 칩만 `#2563EB` 파란 배경·흰 글씨, 나머지는 연회색). `끔`이면 후보·거리만 보여 주고 사용자가 앱 버튼을 직접 탭합니다.
- 검증: `work/qn-test/test_v41_live.py` · 스크린샷 `v41_auto_open_car_390.png` · `v41_auto_open_bus_360.png` · v40 글자 크기·v39 최적화 0% 회귀 · `sw.js` 캐시 `quick-navi-v41`.

## v40 변경 (글자 크기 살짝 확대 + 자동차 탭 ‘카카오내비’)

- **글자 크기 약 +1px(5~8%) 확대** — 사용자 요청([#36539] “글자크기 좀 키워보자” · [#36551] “너무 크게 하지 말고 약간만”): 레이아웃·줄바꿈·기능 로직은 그대로 두고 CSS `font-size`만 1단계(+0.5~1px) 올렸습니다. `work/qn-test/v40_probe_before/after.json` 전/후 실측 · 390/360px 가로 넘침 0.
  - 상단: `.tab` 14.5→15.5(≤359 13.5→14.5, 4탭 모두 한 줄) · `.install-btn` 14→15 · `.myloc-input` 15→16(placeholder 14→15) · `.myloc-badge` 12→13 · `.field` 17→18(placeholder 15→16) · `.go` 16→17(≤359 15.5→16.5) · `.mic-btn` 13.5→14.5
  - 즐겨찾기·순서·검색: `.fav-add` 12.5→13.5 · `.fav-name` 12.5→13.5 · `.fav-appname` 10→11 · `.tab-order-btn`·`.sec-order-btn` 13→14 · `.sort-cap` 13.5→14.5 · `.sort-btn` 14→15 · `.chip-go` 15→16 · `.mini` 14→15 · `.status` 15→16 · `.cand-name` 16→17 · `.cand-sub`·`.cand-dist` 13→14 · `.cand-more` 15→16 · `.ac-name` 16→17 · `.ac-sub`·`.ac-dist` 14→15
  - 대중교통: `.nearby` 16→17 · `.sec-label` 15→16 · `.copy-hint` 13.5→14.5 · `.seg-btn` 15→16 (`#panel-bus > .seg` `clamp(12.5px, 3.3vw, 14.5px)`→`clamp(12.5px, 3.5vw, 15.5px)`: 390 13.65px·360 12.6px) · `.live-cap` 14→15 · `.live-sync` 11.5→12.5 · `.live-more` 13→14
  - 정류장 카드: `.stop-name` 16→17 · `.stop-sub` 12.5→13.5 · `.stop-dir` **13px 유지**(360px에서 `(수원역환승센터(1승강장) 외 방면)` 등 긴 방면이 2줄로 밀려서) · `.stop-arr-route` 11.5→12.5 · `.stop-arr-eta` 13→14(`is-wait` 12.5→13.5) · `.stop-dist` 13.5→14.5 · `.stop-walk-go` 11→12 · `.stop-live-cap` 13.5→14.5
  - 도착 패널·지하철: `.arr-route` 15.5→16.5 · `.arr-eta` 15→16(`is-wait` 14→15 · `is-soon` 16→17 · `is-run` 15.5→16.5) · `.arr-sub` 12→13 · `.stop-note` 13.5→14.5 · `.sub-line` 11.5→12.5 · `.sub-line.is-lg` 15.5→16.5 · `.sub-group-cap` 12.5→13.5 · `.sub-dir` 14.5→15.5 · `.sub-sub` 12→13 · `.sub-eta` 15.5→16.5(`is-count` 16→17 · `is-msg` 14→15) · `.sub-link` 13→14
  - 앱 타일: 2열 `.app-name` 17→18 · `.app-sub` 12.5→13.5(≤359 15.5→16.5 / 11.5→12.5) · 3열 `.app-name` 15.5→16.5 · `.app-sub` 12→13(≤359 14→15 / 11→12) · 대중교통 지도 3버튼 `#panel-bus > .route-grid` 15→16 / 11.5→12.5 · 예매 4×2 `.app-name` 12.5→13.5 · `.app-sub` 10.5→11.5(≤359 11.5→12.5 / 10→11; `스카이스캐너`도 360px 타일 안 한 줄) · `.qf-title` 15.5→16.5 · `.qf-add/.qf-order` 13.5→14.5 · `.qf-empty` 15.5→16.5 · `.qf-grid .app-name` 14→15 · `.app-sub` 11→12 · 시트(`.pf-*`·`.qf-chip*`·순서 시트·`.install-*`·`.toast`·`.note`)도 +1px.
- **자동차 탭 ‘카카오맵’ → ‘카카오내비’** — 사용자 지시([#36581] “자동차네비 메뉴에 카카오맵 아니고 카카오네비야”):
  - 자동차 탭 카카오 버튼 라벨 `카카오내비` · 부제 `자동차 내비`. `대중교통`·`도보`·`공유이동(자전거)` 탭의 `카카오맵`은 그대로.
  - **딥링크**: 카카오내비는 공식 URL 스킴이 없어(카카오모빌리티 공지) 카카오 JavaScript SDK `Kakao.Navi.start()`가 만드는 `kakaonavi-sdk://navigate` intent와 같은 형식을 자체 구성합니다 — `intent:kakaonavi-sdk://navigate?appkey={JavaScript 키}&apiver=1.0&extras={KA,origin/hiddenniro.github.io}&param={"destination":{name,x:경도,y:위도},"option":{coord_type:"wgs84",vehicle_type:1,rpoption:100,route_info:false}}#Intent;package=com.locnall.KimGiSa;S.browser_fallback_url=https://kakaonavi.kakao.com/launch/index.do?...;end;`. 앱이 있으면 바로 길안내, 없으면 카카오내비 launch(설치 안내)로 폴백합니다. 커스텀 출발지가 있으면 `option.s_x`·`s_y`(경도·위도)를 함께 넘기고, 목적지 좌표를 못 찾았을 때만 기존 카카오맵 검색 intent로 폴백합니다.
  - `★ 자주 쓰는 메뉴` 길찾기 항목(`QF_ITEMS.kakao`) 이름·부제를 `카카오내비`·`자동차 내비`로 통일(클릭 시 `carLinks` → 카카오내비 intent). 1탭 즐겨찾기 추가 시트·목록·칩도 자동차 모드일 때만 `카카오내비`로 표시(저장 값 `app:'kakao'` 는 그대로라 기존 즐겨찾기 호환) · 대중교통/도보/공유이동 모드는 `카카오맵`.
- v39 최적화(1초 카운트다운 최소 갱신·순차 미리조회·카드 부분 갱신·SW stale-while-revalidate)·v38 TAGO 자동폴백/60초 재동기화·v37 헤더 일러스트·v36 실시간 지하철·v35 라이트 고정·v34 로고·v33 ⇅ 중앙(12px 갭) 0% 회귀 — `work/qn-test/test_v40_live.py`(preview 66 PASS) · 스크린샷 `v40_bigfont_390.png` · `v40_bigfont_gangnam_sub.png` · `v40_bigfont_360.png`.

## v39 변경 (초고속 경량화 — 1초 카운트다운 최소 갱신 · 순차 미리 조회 · 카드 부분 갱신 · SW 캐시 즉시 오픈 · 로고 WebP)

- **1초 카운트다운 최소 갱신**: `tickArrivalCountdowns`·`tickSubCountdowns`가 매초 `querySelectorAll`로 DOM을 다시 찾지 않고, 렌더링 때 모아 둔 요소 목록(`cdBus`·`cdSubEta`)을 그대로 씁니다. `textContent = …`(매초 새 텍스트 노드 생성 → childList 변이) 대신 기존 Text 노드의 `nodeValue`만 바꾸고(`cdSetText`), 색 클래스(`is-soon`/`is-run`)는 실제로 바뀔 때만 토글합니다. 다음 차가 없는 `arr-sub`는 문구가 고정이라 매초 계산을 건너뜁니다. 5초 관찰 실측: DOM 변이 childList 130 → 0 (characterData만 118), RecalcStyle 7 → 0, Layout 시간 25.4ms → 11.9ms.
- **통합 1초 스케줄러**: 버스·지하철에 따로 있던 `setInterval(…, 1000)` 두 개를 `countdownTick` 하나로 합치고, 대중교통 탭이 보이고 `document.visibilityState === 'visible'`일 때만 다음 초 경계에 `setTimeout` 1회를 예약합니다. 다른 탭·백그라운드에서는 타이머가 0개이고, 돌아오면 즉시 한 번 맞춘 뒤 다시 매초 카운트합니다.
- **네트워크 워터폴 완화**: 대중교통 탭을 열면 앞 3곳(가까운 순)만 즉시 `/gg-arrivals`(또는 TAGO 폴백)를 호출하고, 나머지는 0.4초 뒤부터 2곳씩 150ms 간격으로 순차 조회합니다(`schedulePrefetch`/`pfStep`). 탭을 벗어나거나 화면이 꺼지면 멈추고 돌아오면 `resumeBusPrefetch`가 이어서 조회합니다. 60초 자동 재동기화도 3곳씩 140ms 간격으로 나눠 보냅니다.
- **카드 부분 갱신**: 미리 받은 도착 정보가 도착할 때마다 `renderBusLive()`로 카드 12장 전체를 다시 그리던 것을 `patchStopCard(stop)`로 그 카드의 방면(`.stop-dir`)·요약 줄(`.stop-arr`)만 교체하도록 바꿨습니다(열려 있는 패널·목록 로딩/새로고침만 전체 렌더). 실측 동시 요청 13 → 4, 첫 1초 요청 19 → 14, 대중교통 탭 첫 클릭 후 동시 요청 12 → 6.
- **서비스워커 stale-while-revalidate (`quick-navi-v39`)**: 같은 출처(GitHub Pages) 정적 자산과 내비게이션(`index.html`)을 캐시에서 바로 돌려주고 새 응답은 뒤에서 받아 캐시를 갱신합니다. 로고·일러스트 WebP를 `ASSETS`에 추가. 외부(카카오 SDK·Worker API)는 종전처럼 가로채지 않습니다.
- **타이틀 로고 WebP**: `logo-title-light.png`(271KB)는 그대로 두고 `<picture><source type="image/webp" srcset="logo-title-light-540.webp 540w, logo-title-light.webp 1081w" sizes="130px"><img src="logo-title-light.png" …></picture>`로 WebP(31KB/66KB · 알파·모양 동일)를 먼저 씁니다. `hero-illust.webp`·로고에 `fetchpriority="high"`, `dapi.kakao.com`·Worker에 `preconnect`를 추가했습니다.
- **렌더링·터치**: `html`·`body`·버튼·링크·입력에 `touch-action:manipulation`(300ms 탭 지연 제거), `filter:brightness()`·`box-shadow`를 쓰던 `:active`/transition을 배경색·transform·opacity로 한정. 스크롤·터치 이벤트 리스너는 원래 없어(주문서 드래그 `pointermove`만 존재) passive 적용 대상이 없습니다. `content-visibility:auto`는 동적 정류장 리스트에서 스크롤 점프·⇅ 좌표 영향을 줄 수 있어 적용하지 않았습니다(스크롤 프레임 실측 151프레임 중 25ms 초과 1 → 동일).
- 전후 실측(390×844 · CPU 4x · 4Mbps/80ms): `work/qn-test/v39_perf_compare.json` · v38 기능(TAGO 자동폴백·60초 재동기화·지하철 카운트다운·⇅ 스왑·라이트 고정·v37 일러스트) 0% 회귀. `sw.js` 캐시 `quick-navi-v39`.

## v38 변경 (경기버스 TAGO 자동폴백 · 60초 자동 재동기화)

- **배경**: 경기도 버스도착정보 `/gg-arrivals`(공공데이터포털 일 1,000건)가 한도를 넘어 업스트림 `429` → Worker가 `502 {"error":"upstream_error","status":429}`를 반환해 경기도에서 실시간 버스가 보이지 않았습니다. 반면 TAGO `/stops`·`/arrivals`(일 10,000건)는 수원역 등 경기도 정류장도 `200 OK`(예: `cityCode=31010`, `nodeId=GGB201000588`, `arrtime` 초 단위)로 정상입니다.
- **TAGO 정보 보존**: 주변 정류장 병합(`mergeStops`)에서 같은 정류소(`stationId` 숫자 = `nodeid` 숫자, 60m 이내)의 경기 항목에 TAGO `citycode`·`nodeid`를 함께 보존합니다 — 폴백 시 추가 호출 0회.
- **자동 폴백 (`loadArrivals`)**: `gg-arrivals`가 `429`/`502`/`ok:false`(응답 `resultCode ≠ 0`)이면 즉시 그 정류장의 `citycode`+`nodeid`로 TAGO `/arrivals`를 호출합니다. 검색(`gg-search`) 등 TAGO 정보가 없는 경기 정류장은 `nodeId = 'GGB' + stationId` + 지역명으로 경기도 도시코드 추론(`/city-codes` 1회 캐시, `수원` → `수원시` 31010), 그래도 안 되면 좌표로 TAGO `/stops`를 1회 조회해 맞는 `nodeid`를 찾습니다(메모리 캐시). TAGO `arrtime`(초)은 기존 1초 카운트다운(`arrRemainSec`)에 그대로 들어갑니다.
- **회로 차단 (`ggCircuitUntil`)**: 한 번 `429`를 맞으면 5분 동안 `gg-arrivals`를 건너뛰고 TAGO `/arrivals`로 직행합니다(그 밖의 일시 오류는 60초만). 회로 상태는 `localStorage`(`qn_gg_circuit_v1`)에 남겨 새로고침해도 유지 → 실패 요청·콘솔 `502` 반복이 없습니다.
- **재동기화 30초 → 60초**: 버스(`BUS_SYNC_MS`)·지하철(`SUB_SYNC_MS`) 자동 서버 재동기화를 60초로 늘려 무료 일일 한도를 2배 보호합니다. 화면의 1초 카운트다운은 그대로이며, ‘방금 받은 값’ 유효 시간(`BUS_FRESH_MS`/`SUB_FRESH_MS` = 55초)도 함께 맞췄습니다. Worker 응답 캐시(25초)는 그대로.
- **Worker (`quick-navi-bus`)**: 업스트림이 `429`를 돌려주면 그 실패를 2분 캐시(`X-Fail-Status: 429`, `X-Cache: FAIL-HIT`)해 같은 요청이 경기도 서버를 계속 두드리지 않게 했습니다.
- 기존 v37 상단 일러스트·v36 실시간 지하철·v35 라이트 고정·v34 로고·v33 ⇅ 0% 회귀. `sw.js` 캐시 `quick-navi-v38`.

## v37 변경 (상단 헤더 일러스트 — 버스·KTX·남산타워·비행기)
- **일러스트 에셋 (`hero-illust.webp`)**: `downloads/hero-art/modu-hero-illust-1.png`(1493×640)에서 왼쪽 빈 여백을 크롭(왼쪽 470px부터)하고 위 하늘 30px·아래 흰 여백을 정리(y 30~560 → 1023×530), 왼쪽 110px·위 70px·아래 14px을 알파 페이드해 흰 헤더에 자연스럽게 녹아들게 가공 → 폭 800px WebP(q88, RGBA) 26.8KB. 가공 스크립트는 `work/qn-test/make_hero_illust.py`. `sw.js` `ASSETS`에 `./hero-illust.webp` 추가.
- **`.hero` 헤더 배치**: `.hero-in` 안에 `<img class="hero-illust" src="hero-illust.webp" alt="" aria-hidden="true" width="800" height="414">` — `position:absolute; right:0; top:0; bottom:0; height:100%; width:auto; z-index:0; pointer-events:none`(장식용, 터치 통과). `.hero`는 기존대로 `overflow:hidden`이라 가로 넘침 0. `.hero-in` `min-height` 56→86px · `padding` 12/8→14/10(총 +24px, 359px 이하 80px·36px 로고).
- **가독성**: `.hero-txt` `z-index:1` 그대로, `.install-btn`은 `position:relative; z-index:2`로 일러스트 위에 선명하게. 앱 설치 버튼이 떠 있을 때(`:not([hidden])`) 일러스트는 `opacity:.45`로 한층 더 은은하게, 390px 이상에서는 `right:96px`로 버튼 왼쪽으로 옮겨져 버스·KTX·비행기가 버튼에 가리지 않게 표시. 설치 후(버튼 숨김)에는 일러스트가 오른쪽 끝에 온전히 붙습니다.
- **정리**: 쓰지 않던 숨김 `<svg class="hero-art">`(v28 이전 스카이라인 실루엣) 삭제. 그 외 CSS·JS 기능 로직은 0줄 변경 — v36 실시간 지하철·v35 라이트 고정·v34 로고·v33 ⇅·v30 1초 카운트다운 100% 유지. `sw.js` 캐시 `quick-navi-v37`.

## v36 변경 (주변 지하철역 · 서울 실시간 열차 도착 1초 카운트다운)
- **`주변 지하철역` 섹션 (`#sub-live`, `대중교통` 탭)**: `실시간 버스 · 주변 정류장` 바로 아래, `[대중교통 길찾기 | 정류장·도착지 정류장 검색]` 세그먼트·지도 앱 3버튼 위에 추가했습니다. 대중교통 탭을 열면(또는 출발지·내 위치가 바뀌면) 위치 좌표 기준으로 자동으로 한 번 조회합니다.
  - **가까운 역 찾기**: 카카오 로컬 `category_group_code=SW8`(지하철역) 카테고리 검색 — `location`+`radius=3000`·거리순, 결과가 없으면 `5000`으로 한 번 더 → 가까운 **최대 3곳**. 카카오가 `수원역 1호선` · `수원역 수인분당선`처럼 호선별로 따로 주는 항목은 **역명 기준 1개 카드로 병합**해 호선 배지(`1호선`, `수인분당`)를 나란히 표시합니다(예: `강남역` = 2호선·신분당, `보평역` = 에버라인).
  - **역 카드**: 버스 정류장 카드와 같은 슬림 카드 — 왼쪽 기차 아이콘 · 역명 · 호선 배지, 오른쪽 위 거리 배지(`250m` / `1.2km`) + 아래 초소형 `도보이동`(네이버 도보) · 거리 150m 이상이면 `버스이동`(네이버 대중교통) 버튼. 호선 배지는 공식 한국 지하철 색상 — 1호선 `#0052A4` · 2호선 `#00A84D` · 3호선 `#EF7C1C` · 4호선 `#00A5DE` · 5호선 `#996CAC` · 6호선 `#CD7C2F` · 7호선 `#747F00` · 8호선 `#E6186C` · 9호선 `#BDB092` · 수인분당 `#FABE00`(어두운 글자 `#111827`) · 신분당 `#D4003B` · 경의중앙 `#77C4A3` · 공항철도 `#0090D2` · 경춘 `#178C72` · 우이신설 `#B7C452` · GTX-A `#9A6292` · 경강 `#003DA5` · 서해 `#81A914` · 신림 `#6789CA` · 에버라인 `#509F22`.
  - **실시간 열차 도착 (역 카드 탭 시 펼침)**: Worker `https://quick-navi-bus.quick-navi.workers.dev/subway?station={역명}`(끝의 `역` 자동 정규화 · 25초 캐시)의 `realtimeArrivalList`를 **`상행 · 내선`** / **`하행 · 외선`** 두 묶음으로 정리해 그룹당 3편·**최대 6편**을 가까운 순으로 보여 줍니다. 각 열차 = 호선 색 배지 + `광운대행`(`bstatnNm행`) + `화서 방면`(· `급행`) + 도착 예정.
  - **1초 카운트다운**: `barvlDt`(초)가 0보다 크면 `3분 12초 → 3분 11초 → … → 45초 → 곧 도착`으로 매초 줄어드는 프론트 카운트다운(추가 API 호출 0회, 응답 시각 기준 · `aria-live="off"`), `barvlDt`가 0이면 `arvlMsg2`(`전역 도착`·`진입`·`수원 도착` 등)를 그대로 표시합니다. 운행 중 시간은 모두 빨강 `#D92D20`, 1분 이하·`도착`·`진입`은 연한 빨강 배경 `#FEE2E2`로 강조합니다.
  - **30초 자동 재동기화**: 열려 있는 역의 도착 정보만 30초마다 조용히 Worker에서 다시 받아 맞추고, 헤더 `● 실시간` 배지를 누르면 일시정지↔재개, 도착 패널의 `↻` 버튼으로 수동 새로고침합니다(버스 실시간과 동일한 방식).
  - **미지원 노선 정직 처리**: 응답이 비거나 에버라인 전용 역이면 가짜 시간 없이 `실시간 도착 미지원 노선이에요` + `에버라인 실시간 보기 ↗`(`https://ever-line.co.kr/`, 에버라인일 때만) + `카카오맵에서 보기` 미니 버튼을 보여 줍니다.
- v35 라이트 고정·v34 커스텀 로고·v33 ⇅ 중앙 스왑·v32 출발지 검색·v31 포커스 링·v30 버스 1초 카운트다운은 0% 변경입니다. `sw.js` 캐시 `quick-navi-v36`.

## v35 변경 (라이트 모드 고정 — 다크 모드 제거)
- **항상 순백 라이트 모드**: 사용자 휴대폰이 다크 모드여도 다크 스타일이 뜨지 않도록 다크 모드를 통째로 제거했습니다 — `<meta name="color-scheme" content="light">`(브라우저 자동 다크 변환 차단), `theme-color`는 `#FFFFFF` 하나만, CSS `:root`의 `color-scheme: light`, `@media (prefers-color-scheme: dark){…}` 블록 10개(다크 변수·스왑 버튼·자동완성·세그먼트·정렬·퀵필터 등)를 전부 삭제했습니다.
- **타이틀 로고는 항상 라이트**: `<picture><source media="(prefers-color-scheme: dark)" …>`를 빼고 `<h1 class="hero-title"><img class="hero-logo" src="logo-title-light.png" …></h1>` 고정. `logo-title-dark.png`는 저장소에만 남아 있고 `sw.js` `ASSETS`에서는 뺐습니다.
- v34 로고·v33 스왑·나머지 디자인·기능 로직은 0줄 변경입니다. `sw.js` 캐시 `quick-navi-v35`.

## v34 변경 (커스텀 타이틀 로고 — 상단 헤더 `모두의 이동`)
- **타이틀 로고 이미지 2종 (`logo-title-light.png` · `logo-title-dark.png`)**: `downloads/title-drafts/modu-custom-1-playful.png`에서 흰 배경을 알파로 제거하고(로컬 최대 농도 대비 비율로 안티앨리어싱, 흰 테두리·프린지 없음) 타이트하게 크롭해 1081×360 투명 PNG로 저장했습니다. 라이트는 원본 그대로 짙은 남색 `모두의 이동` + 스카이→로열블루 곡선 + 파란 위치 핀 + 민트 링, 다크는 **짙은 남색 글자 픽셀만 아이스화이트 `#F1F5F9`로 치환**하고 파랑 곡선·핀·민트는 그대로입니다.
- **헤더 적용 (`<h1 class="hero-title"><picture>…`)**: `<source srcset="logo-title-dark.png" media="(prefers-color-scheme: dark)">` + `<img class="hero-logo" src="logo-title-light.png" alt="모두의 이동" width="1081" height="360">`로 다크 모드 자동 전환. `.hero-logo{ height:42px; width:auto; max-width:100%; object-fit:contain; object-position:left center }` (359px 이하 36px), 오른쪽 `앱 설치` 버튼은 세로 중앙 정렬 그대로이며 360px에서도 로고와 겹치지 않습니다.
- v33 기능(⇅ 중앙 플로팅 스왑, 빈 칸 스왑, 출발지 검색, 실시간 버스 1초 카운트다운, 라운드 포커스 링 등)은 0줄 변경입니다.
- `sw.js` 캐시 `quick-navi-v34`, `ASSETS`에 두 로고 PNG 추가.

## v33 변경 (⇅ 중앙 플로팅 스왑 버튼 + 도착지가 비어도 ⇅ 스왑)
- **⇅ 스왑 버튼을 두 알약 사이 가로 정중앙으로 (`#btn-swap` · `.myloc-swap`)**: `#myloc-bar` 오른쪽 안쪽에서 빼내 `<section class="myloc">` 바로 아래로 옮기고, `.myloc` 기준 `position:absolute; left:50%; top:58px; transform:translate(-50%,-50%)` (알약 바닥 52px + 틈 12px의 절반 6px)로 **출발지·도착지 두 알약 사이 틈 가로 정중앙에 살짝 걸치는(각 11px씩) 34×34px 원형 버튼**으로 바꿨습니다. 라이트 `#FFFFFF` 배경 · `1px solid #E5E7EB` 테두리 · `0 2px 6px rgba(17,24,39,.08)` 은은한 그림자 · 아이콘 `#374151`(호버/탭 시 `#2563EB`), 다크 `#191D24` · `1px solid #2F3746` · `#D1D5DB` 아이콘. 탭할 때마다 `#i-swap` 아이콘이 180° 회전(`.is-flipped`)하는 피드백을 줍니다.
- **알약 사이 간격 12px**: `.panel > .search-form{ margin-top:2px }` (기본 `gap:10px` + 2px) — 4개 탭 모두 `.search-form`이 같은 자리라 모든 탭에서 동일하게 정중앙에 떠 있습니다. `z-index:10`으로 두 알약 위에 뜨되 자동완성 드롭다운(`.ac-drop`, `z-index:30`) 아래에 깔려 열리면 가려집니다.
- **`#myloc-bar` 오른쪽은 `✕`(커스텀일 때만) + `↻`만 남음**: 스왑 버튼이 빠지면서 출발지 주소가 그만큼 더 길게 보입니다.
- **도착지가 비어 있어도 ⇅ 스왑**: (기존: 도착지가 비면 `도착지를 먼저 입력해 주세요` 토스트 후 종료) 이제 도착지가 비어 있어도 `⇅`를 누르면 현재 출발지(내 위치 GPS 주소+좌표 또는 커스텀 출발지)가 **새 도착지**(`state.q` + `state.place` 확정 + 4개 입력창 동기화 + 지도 앱 딥링크)로 내려가고, 출발지 입력란은 **빈 커스텀 상태**(`state.origin = { name:'', lat:null, lng:null, isCustom:true }` · placeholder `출발지 입력` · 핀 아이콘 그대로, `출발` 배지 숨김)로 비워져 바로 새 출발지를 입력·검색할 수 있습니다(모바일 키보드 자동 팝업 없이 깔끔하게 비워 둠).
- **빈 출발지에서 다시 ⇅**: 도착지를 출발지로 올리고 도착지를 비웁니다 — 도착지가 내 위치(GPS)면 `state.origin = null`로 복귀하고, 다른 곳이면 그곳을 커스텀 출발지(`출발` 배지)로 되살립니다. `↻`는 언제나 실시간 GPS `내 위치`로 복귀합니다.
- 기존 v32 기능(⇅으로 둘 다 있을 때 스왑, 출발지 자동완성·`✕`·`↻`, 지도 앱 딥링크 `slat/slng/sname`·`sp`·`startx/starty`·`origin`, v31 라운드 포커스 링)은 100% 그대로입니다.
- `sw.js` 캐시 `quick-navi-v33`.

## v32 변경 (⇅ 출발·도착 바꾸기 + 편집 가능한 출발지 검색 바)
- **출발지 입력 바 (`#myloc-bar` · `#origin-q`)**: v31의 둥근 연회색 알약(높이 52px 그대로 · 세로 높이 +0px) 안을 편집 가능한 입력창으로 바꿨습니다. 평소에는 현재 GPS 도로명 주소(`경기 용인시 처인구 고림동 488-50`)가 자동으로 채워지고, 지우면 `placeholder="출발지 (비우면 내 위치)"`가 보입니다. 미니 `✕` 지우기 버튼(`#btn-origin-clear`)은 입력 중이거나 커스텀 출발지일 때만 작게 노출됩니다.
- **출발지 자동완성 (`#origin-ac`)**: 도착지 자동완성과 같은 로직(카카오 키워드 · 2글자 이상 · 280ms 디바운스 · 최대 6건 · 한글 IME `isComposing` 허용)을 재사용해 `#myloc-bar` 바로 아래에 드롭다운을 띄웁니다. 장소를 고르면 `state.origin = { name, lat, lng, isCustom: true }`로 확정되고 `#myloc-bar`에 파란 작은 **`출발`** 배지 + 이름이 표시됩니다.
- **비우고 블러 / ↻ → 내 위치 복귀**: 입력창을 완전히 비우고 포커스를 잃거나 `↻`를 누르면 `state.origin = null`(현재 GPS `내 위치`)로 돌아가 주소를 다시 채우고, `내 위치로 돌아왔어요` 토스트를 잠깐 보여 줍니다.
- **⇅ 출발↔도착 바꾸기 (`#btn-swap`, 34×34px · `↻` 바로 왼쪽)**: 도착지가 비어 있으면 `도착지를 먼저 입력해 주세요` 토스트. 도착지를 고른 상태면 기존 출발지(내 위치 GPS 또는 커스텀 출발지)를 새 도착지로(4개 입력창 동기화 + 좌표 확정), 기존 도착지를 새 출발지로 1탭 스왑합니다. 다시 ⇅를 누르면 `내 위치 ↔ 도착지`로 원상 복귀, 스왑 직후 자동 네이버지도 직행은 하지 않습니다.
- **지도 앱 딥링크 출발지 전달**: `state.origin`이 커스텀 좌표일 때만 네이버지도 `nmap://route/car|public|walk|bicycle?slat&slng&sname&dlat&dlng&dname`(자동차도 `route/car`), 카카오맵 `route?sp={slat},{slng}&ep=…&by=CAR|PUBLICTRANSIT|FOOT|BICYCLE`, 티맵 `route?startname&startx&starty&goalname&goalx&goaly`, 구글맵 `dir/?api=1&origin={slat},{slng}&destination=…`로 출발지를 함께 넘깁니다. `origin=null`(기본 내 위치)이면 기존 URL 로직 100% 그대로입니다.
- **주변 정류장·거리 기준**: `searchLoc()`이 커스텀 출발지 좌표를 우선 반환해, 대중교통 탭 주변 정류장이 새 출발지 기준으로 자동 갱신되고 후보 거리 배지도 출발지 기준으로 다시 계산됩니다.
- **예매·호출 복사**: 커스텀 출발지일 때 `카카오 T`·`우버 택시` 등 클릭 시 `출발: {출발지}\n도착: {도착지}`를 함께 복사합니다(기본 내 위치는 기존처럼 도착지만 복사).
- **포커스 링**: `#origin-q`는 v31 규칙대로 안쪽 사각 아웃라인 0, 바깥 둥근 알약 `.myloc-bar:focus-within`에만 `0 0 0 2px rgba(37,99,235,.28)`(다크 `rgba(96,165,250,.35)`) 링.
- `sw.js` 캐시 `quick-navi-v32`. v31 검색창 라운드 포커스·디자인 무손상.

## v31 변경 (검색창 사각 포커스 제거 — CSS만, 기능 로직 0줄)
- 검색창(`#nav-q`·`#walk-q`·`#bus-q`·`#bike-q`)에 글을 쓰려고 누르면 안쪽 `<input>`에 브라우저 기본 사각 아웃라인(`2px solid rgba(37,99,235,.55)`, `outline-offset:2px`)이 뜨던 문제를 고쳤습니다. 원인은 전역 `input:focus-visible` 규칙(`input:focus-visible` = 0,1,1)이 `.field{outline:none}`(0,1,0)보다 우선순위가 높았던 것.
- 전역 포커스 아웃라인은 `button`·`a`에만 남기고 `input:focus, input:focus-visible{ outline:none }`으로 제거, 대신 바깥 둥근 알약 `.search-form:focus-within`에 라운드 포커스 링 `box-shadow:0 0 0 2px rgba(37,99,235,.28)`(다크 모드 `rgba(96,165,250,.35)`)만 적용했습니다.
- 즐겨찾기 추가 시트의 둥근 입력란도 함께 점검 — `.pf-input`(`#pf-q`·`#pf-label-in`)은 기존 라운드 1.5px 링 유지 + `:focus-visible` 명시, 새로 만드는 `.pf-rename`도 사각 아웃라인 제거.
- `sw.js` 캐시 `quick-navi-v31`. 디자인·다른 기능은 v30 그대로.

## v30 변경 (실시간 버스 1초 카운트다운 + 30초 자동 싱크)
- **1초 카운트다운(추가 API 호출 0회)**: 서버가 준 도착 예정(경기 `predictTime1` N분 → `N×60`초, TAGO `arrtime` 원본 초)을 받아온 시각(`a.at`) 기준으로 매초 남은 시간을 다시 계산해 글자만 바꿉니다 — 60초 이상 **`3분 21초`**, 1~59초 **`45초`**, 0초 이하 **`곧 도착`**. 도착 패널(`.arr-eta`·`다음 N분 M초 뒤`)과 정류장 카드 요약 줄(`.stop-arr-eta`) 모두 `tabular-nums`로 흔들림 없이 같이 줄어듭니다. 5분(300초) 이하 빨강 강조.
- **30초 서버 싱크**: 대중교통 탭 · 화면 보임(`visibilityState === 'visible'`) · `#bus-live` 표시 중일 때만, 30초마다 현재 보이는 정류장 카드(접힌 `N곳 더` 제외 · 최대 12곳)의 도착 정보를 조용히 다시 받아 실제 남은 시간으로 재보정합니다(`loadArrivals(..., silent)` — 받아 둔 값 유지, ‘불러오는 중’ 깜빡임 없음, 실패 시 기존 값 유지). 다른 탭/백그라운드에서는 멈추고 돌아오면 30초 이상 지났을 때 즉시 1회 맞춥니다.
- **헤더 `● 실시간` 배지**(`#bus-live .live-sync`): `↻` 왼쪽의 작은 회색 배지 — 탭하면 **일시정지 ↔ 재개**(일시정지 중에는 카운트다운도 멈춤). 수동 `↻`를 누르면 30초 동기화 시계가 리셋됩니다.
- `sw.js` 캐시 `quick-navi-v30`. 디자인·다른 기능은 v29 그대로.

## v29 변경 (버그 2건만 수정 — 디자인·다른 로직 0줄)
- `★ 자주 쓰는 메뉴`의 `⇄ 순서` 모달 이름 빈칸·`aria-label="undefined N번째"` 수정: `buildOrderItem`·`setOrderSel`이 `label` 없으면 `name`으로 fallback(`QF_ITEMS`는 `name`만 보유). `sitemap.xml` 신규 추가(URL 1건, `lastmod 2026-12-25`) · `sw.js` 캐시 `quick-navi-v29`.

## v28 변경 (1안 토스스타일 화이트 미니멀 — CSS 변수·스타일만, 기능 로직 무변경)
- **상단 헤더(`.hero`)**: 유색 그라데이션 배너·도시 실루엣·곡선 도로 SVG·부제(`.hero-sub`) 제거 → 순백(`#FFFFFF`) 바탕, 왼쪽 **`모두의 이동`** 다크 굵은 글씨(`#111827`, 22px/800), 오른쪽 작은 토스 블루 알약 **`앱 설치`**(`#2563EB` + 흰 글씨). 본문 시트의 겹침(`margin-top:-18px`·라운드 28px·그림자)도 제거해 헤더와 한 장의 흰 캔버스로 이어짐.
- **캔버스·면**: 본문 배경 순백 `#FFFFFF`, 구획은 **연회색 평면 면**(`--field #F3F5F8`, `--card #F5F7FA`)만 사용 — 그림자(`--shadow`/`--shadow-card: none`), 두꺼운 테두리(1.5px), 블루 틴트 전부 제거.
- **강조색 절제**: `--teal #2563EB` 하나로 통일 — `검색` 버튼(단색), `🎤 음성` 버튼(연한 블루 `#EFF6FF` + 파란 마이크 `#2563EB`), 활성 탭 아이콘·글자·밑줄. `내 위치` 바는 연회색 알약 + 오른쪽 은은한 회색 `↻`.
- **4개 탭**: 카드·원형 배지·그림자 제거 → **평평한 4열 밑줄 탭**. 비활성 회색 아이콘·글씨(`#6B7280`), 활성 파란 아이콘·굵은 파란 글씨(`#2563EB`) + 하단 **2.5px 파란 밑줄**, 1px `#E5E7EB` 구분선.
- **1탭 즐겨찾기(`#fav-row`)·`⇄ 순서`·검색 칩**: 얇은 회색 테두리(`1px solid #E5E7EB`) 흰 평면 알약 — 그림자 0.
- **지도 3·4버튼 · `4×2` 바로 예매·호출 · 주변 정류장 카드**: `#F5F7FA` 평면 타일(테두리·그림자 0) + 브랜드 배지 색 그대로. 정류장 카드는 `border-radius:16px` 연회색 평면 카드, 오른쪽 거리 배지·`도보이동`/`버스이동`은 흰 평면 미니 알약. **버스 노선색 배지(`.rt-*`)와 빨간 도착시간(`#D92D20`)은 그대로** 유지.
- **다크 모드**: 순수 차콜 `#0F1115` 배경 · `#191D24` 카드 면 · `#3B82F6` 절제 포인트(다크 글자 대비용 `--teal-deep #60A5FA`) · 그림자·그라데이션 0. 세그먼트·정렬 토글·자동완성 드롭다운·모달도 플랫 다크로 정리.
- `<meta name="theme-color">` 라이트 `#FFFFFF` · 다크 `#0F1115`, `manifest.json` `theme_color #FFFFFF` · `background_color #FFFFFF`, `sw.js` 캐시 `quick-navi-v28`.
- **기능 로직 100% 무변경** — 1탭 즐겨찾기(`#fav-row`), `⇄ 순서`, `정류장·도착지 정류장 검색` 문구, 200m+최대 12곳, 150m `버스이동`, `네이버지도` 1번째+직행, IME 한글 자동완성, 4×2 예매·호출, `★ 자주 쓰는 메뉴`, 통합 `#myloc-bar`, 마지막 이용 탭 기억, 파란 핀 아이콘 회귀 없음. HTML 본문·스크립트 0줄 변경(`<style>` 블록과 `theme-color` 메타 2줄만).

## v27 변경 (2안 오션블루 테마 — CSS 변수·스타일만, 기능 로직 무변경)
- **상단 히어로(`.hero`)**: 청록 그라데이션 → 스카이→코발트 블루 그라데이션(`#2B8CFF` → `#1259E0` → `#0D47C5`). 도시 실루엣·곡선 도로 SVG와 `앱 설치` 버튼은 그대로.
- **메인 액센트**: `--teal` 계열을 코발트/오션 블루로 교체 — 주 액센트 `#1565F5`, 진한 글자 대비용 `--teal-deep #0E4AB8`, 연한 틴트 `--teal-soft #EAF2FF` / `--teal-soft-2 #F1F6FF`, `--scroll #B9CDF2`, 포커스 링·그림자는 블루 틴트 `rgba(21,101,245,·)` / `rgba(18,89,224,·)`.
- **캔버스·카드**: 본문 시트 배경 `#F4F7FC` 쿨 화이트 캔버스, 카드(`.card`·`.app`·`.stop-card`·`.stop-panel`·`.cand`·`.cand-bar`·탭)는 순백 + 라운드 18px + 은은한 블루 틴트 그림자 `0 6px 20px rgba(18,89,224,.08)`.
- **4개 탭**: 비활성 탭은 흰색 카드 + 연한 회색 원(`#EEF3FB`) 위 슬레이트 아이콘(`#465A7A`), 활성 탭은 블루 테두리 카드 + **코발트 그라데이션 원형 배지(`#2B8CFF → #1565F5`) + 그림자** + 파란 라벨.
- **강조 버튼**: `검색`(`.go`)·`🎤 음성`(`.mic-btn`)은 `#2B8CFF → #1565F5` 그라데이션 + 흰 글씨. `도보이동`/`버스이동` 슬림 버튼(`.stop-walk-go`, 네이버지도 초록 테두리 유지)과 거리 배지(`97m`, `.stop-dist`·`.cand-dist`)도 오션블루/네이버그린 조화.
- **버스 노선색 배지·도착시간 색은 무변경**: `.rt-red/blue/green/maeul/yellow/air/m/night` 및 기본값 `#0A7C77`, 도착시간 빨강 `#D92D20`, 5분 이하 연한 빨강 상자(`--arr-soon-bg #FEF1EF`) 그대로.
- **다크 모드**: 딥 네이비 `#0B1424`(캔버스) / `#132038`(카드) / `#16294A`(틴트) / `#60A5FA`·`#93C5FD`(액센트) / 히어로 `#1E4FCB → #163FA3 → #0D2E7C`. 자동완성 드롭다운·세그먼트·정렬 토글의 다크 하드코드 색도 네이비 톤으로 조정.
- `<meta name="theme-color">` 라이트 `#1259E0` · 다크 `#0B1424`, `manifest.json` `theme_color #1259E0` · `background_color #F4F7FC`, `sw.js` 캐시 `quick-navi-v27`.
- **기능 로직 100% 무변경** — 1탭 즐겨찾기(`#fav-row`), `⇄ 순서`, `정류장·도착지 정류장 검색` 문구, 200m+최대 12곳, 150m `버스이동`, `네이버지도` 1번째+직행, IME 한글 자동완성, 4×2 예매·호출, `★ 자주 쓰는 메뉴`, 통합 `#myloc-bar`, 마지막 이용 탭 기억, 파란 핀 아이콘 회귀 없음.

## v26 변경 (SEO · 카톡/SNS 공유 미리보기 카드)
- `og-image.png` (1200×630): 청록→파랑 그라데이션 + 앱 아이콘 + `모두의 이동` + `길찾기 · 실시간 버스 · 예매, 앱 하나로 끝!`
- `index.html` `<head>`: `description`·`keywords` 새 문구, `canonical`, Open Graph(`og:title`·`og:description`·`og:url`·`og:image`·`og:image:width/height/alt`·`og:locale=ko_KR`·`og:site_name`), Twitter Card(`summary_large_image`), JSON-LD `WebApplication`(무료 `price 0 KRW`) 추가. 화면·기능 코드 변경 0.
- `robots.txt` (`Allow: /`, `Sitemap: https://hiddenniro.github.io/quick-navi/sitemap.xml`), `sitemap.xml` (URL 1건, `lastmod 2026-12-25`).
- `sw.js` 캐시 `quick-navi-v26`, `ASSETS`에 `./og-image.png` 추가. v25 기능 회귀 없음.

## v25 변경 (1탭 즐겨찾기 — 장소 + 이동수단 + 앱)
- **`⇄ 순서` 왼쪽 빈 줄에 즐겨찾기 칩 줄** — `#tab-order-btn`을 `#fav-row`(flex 한 줄)로 묶어 왼쪽에 가로 스크롤 칩(`#fav-bar`), 그 옆에 작은 `+`(`#fav-add`), 오른쪽에 기존 `⇄ 순서` 그대로. 세로 높이는 v24와 동일(같은 34px 줄, 화면 높이 증가 0).
  - 칩: 알약형(높이 32px, 이름 12.5px/800 + 앱명 10px) — 이동수단 이모지(🚗 자동차 · 🚌 대중교통 · 🚶 도보 · 🛴 공유이동) + **짧은 이름** + **앱명**(네이버·티맵·카카오·구글). 390px에서 `수원역·티맵` `강남역·네이버` `화성행궁·카카오` 3개가 한 화면에 들어가고, 넘치면 옆으로 넘깁니다. 라이트/다크 모두 대비 확보.
  - 즐겨찾기가 없으면 `+ 즐겨찾기` 칩 하나만 조용히 표시.
- **저장 데이터 `localStorage qn_place_favs_v1`** (최대 12개): `[{ id, label, placeName, lat, lng, mode: 'car'|'bus'|'walk'|'bike', app: 'naver'|'tmap'|'kakao'|'google' }]`. `label`은 표시 이름(기본값 = 고른 장소명, 12자까지)이며 목록에서 `이름` 버튼으로 언제든 바꿀 수 있습니다.
- **칩 1탭 실행** — 저장해 둔 이동수단·앱의 기존 공식 딥링크 빌더(`carLinks`/`transitLinks`/`walkLinks`/`bikeLinks`)로 즉시 직행(예: `자동차·티맵` → `tmap` intent, `대중교통·네이버지도` → `nmap://route/public` intent, `자동차·카카오맵` → `kakaomap` intent `by=car`). 검증용 전역 `window.favAutoOpen = { enabled, count, last, log, hook }`.
- **`+` 추가·편집 시트(`#fav-modal`)** — 큰 글씨·큰 버튼의 바텀 시트, 오른쪽 위 `×` 닫기:
  1. **장소**: 검색창(카카오 키워드 자동완성 2글자 이상·280ms·`acReady` 재사용, SDK 실패 시 `lookupPlace` 폴백) 또는 **`📍 현재 도착지 가져오기`** 원탭. 이어서 선택 사항 **표시 이름 (짧게)** 입력칸(비우면 장소 이름 그대로).
  2. **이동수단**: `자동차` · `대중교통` · `도보` · `공유이동` 4버튼(모달을 연 탭이 기본 선택).
  3. **앱**: `자동차` → `네이버지도` · `티맵` · `카카오맵` · `구글맵` 4버튼, 그 외 → `네이버지도` · `카카오맵` · `구글맵` 3버튼(티맵은 공식 비자동차 스킴이 없어 숨김).
  4. **`저장`** → 즉시 `⇄ 순서` 옆 칩으로 추가(최대 12개, 넘으면 토스트 안내). 시트 아래 **저장된 즐겨찾기** 목록에서 `이름`(이름 바꾸기) · `✕`(삭제) 관리.
- `sw.js` 캐시 `quick-navi-v25`. v24 기능(정류장 검색 문구 · 추천 경로 제거 · 토글 하단 · IME 자동완성 · 200m+최대 12곳 · 150m `버스이동` · 네이버지도 1번째 직행 · 4×2 예매·호출 · `★ 자주 쓰는 메뉴` · 통합 `#myloc-bar` · 마지막 탭 기억 · 파란 핀 아이콘) 회귀 없음.

## v24 변경 (정류장 검색 문구 변경)
- `[대중교통 길찾기 | 정류장·도착 검색]` 세그먼트의 오른쪽 버튼 라벨을 **`정류장·도착지 정류장 검색`**으로 바꿨습니다(`#bus-mode-stop`).
- 정류장 모드에서 `네이버지도` · `카카오맵` 버튼 부제(`.app-sub`)도 `정류장·도착지 정류장 검색`으로 통일했습니다(구글맵은 `해외 길찾기` 그대로).
- 위치를 못 잡았을 때 안내(`위치를 확인할 수 없어 ‘정류장·도착지 정류장 검색’으로 검색합니다. …`)도 같은 문구로 맞췄습니다.
- 라벨이 길어져도 **390px·360px에서 한 줄**로 들어오도록 `#panel-bus > .seg .seg-btn` 크기를 `clamp(12.5px, 3.3vw, 14.5px)` · 자간 `-.03em` · 좌우 패딩 2px로 조정. 지도 버튼 부제는 카드 안에서 `정류장·도착지` / `정류장 검색` 두 줄로 자연스럽게 줄바꿈됩니다(넘침·잘림 없음).
- `sw.js` 캐시 `quick-navi-v24`. v23 기능(추천 경로 제거 · 토글 하단 위치 · IME 자동완성 · 200m+최대 12곳 · 150m `버스이동` · 네이버지도 직행 등) 회귀 없음.

## v23 변경 (추천 대중교통 경로 제거 · 길찾기/정류장 토글 아래로 이동 · 한글 IME 자동완성 수정)
- **한글 키보드 자동완성 수정** — 안드로이드 한글 키보드(삼성·Gboard)는 완성된 글자를 쳐도 마지막 음절이 조합 중(`isComposing === true`)으로 남아 스페이스·포커스 이탈 전에는 `compositionend`가 오지 않아, v21의 `isComposing` 차단 탓에 실기기에서 스페이스바를 눌러야만 자동완성이 떴습니다. 조합 여부 차단을 없애고 입력값 기준으로 판단합니다 — 공백을 뺀 값에 완성형 글자(가-힣·영숫자)가 2글자 이상이면 280ms 디바운스로 바로 자동완성 호출, 마지막 글자가 낱자 자모(`ㄱ-ㅎ`·`ㅏ-ㅣ`)뿐인 미완성 입력만 잠시 기다립니다. `compositionend`는 기존 캐시·동일 검색어 가드로 중복 호출되지 않습니다.
- **`추천 대중교통 경로` 섹션 제거** — 대중교통 탭의 `#bus-routes`(제목 · 경로 카드 · `경로를 찾지 못했어요` 카드와 그 안의 중복 지도 앱 3버튼)와 관련 코드·CSS를 모두 걷어냈습니다. Worker `/route` 자동 호출도 없어져 대중교통 탭이 열릴 때의 대기·쿼터 소모가 줄었습니다. Worker(`quick-navi-bus`)는 수정하지 않았습니다.
- **`[대중교통 길찾기 | 정류장·도착 검색]` 토글을 아래로** — `내 주변 정류장` 버튼과 `실시간 버스 · 주변 정류장` 카드들 아래, 기본 지도 앱 3버튼(`네이버지도 · 카카오맵 · 구글맵`) 바로 위로 옮겼습니다.
- 대중교통 탭 최종 순서: 검색창 · `도착지` 자동완성 · 후보 요약 바 → `내 주변 정류장` · `실시간 버스 · 주변 정류장` → `[대중교통 길찾기 | 정류장·도착 검색]` → 지도 앱 3버튼 → `바로 예매 · 호출` → `★ 자주 쓰는 메뉴`.
- 기존 기능(도착지 자동완성 · 확정 시 네이버지도 직행 · 200m 주변 정류장 + `N곳 더` 최대 12곳 · 종점 방면 30분 캐시 · 도착 버스 요약 · `도보이동`/`버스이동` · 4×2 예매·호출 · `★ 자주 쓰는 메뉴` · `⇄ 순서` · 통합 `#myloc-bar` · 마지막 탭 기억 · 파란 핀 아이콘) 회귀 없음.

## v18 변경 (예매·호출 링크 5종 수정 · 티맵 택시 정리 · 공유이동 아이콘 · 구글맵 `해외 길찾기`)
- **실기기에서 Play 스토어로 빠지거나 엉뚱한 화면이 열리던 `바로 예매 · 호출` 버튼 수정** — 원인은 host 없이 스킴만 넣은 intent(`intent://#Intent;scheme=…;package=…;end`)라 앱의 `scheme+host` 필터와 맞지 않았거나(코레일+·SRT·티머니GO), 이미 통합·종료된 앱을 가리켰기 때문(TMAP 택시). 모든 intent의 `S.browser_fallback_url`은 Play 스토어 대신 공식 모바일 웹 예매 화면으로 바꿨습니다.
  - **KTX(코레일+)** → `intent://navigation?view=booking#Intent;scheme=korailtalk;package=com.korail.talk;S.browser_fallback_url=https://www.korail.com/ticket/search/general;end` — 코레일+ `DeepLinkActivity`가 `korailtalk://navigation?view=…`를 받아 `view=booking`을 예매 입력 화면으로 엶.
  - **SRT** → `intent://main#Intent;scheme=srapp;package=kr.co.srail.newapp;S.browser_fallback_url=https://etk.srail.kr/hpg/hra/01/selectScheduleList.do?pageId=TK0101010000;end` — SRT `SRMainActivity`는 소문자 `srapp://main`을 받음(대문자 `SRApp`이라 매칭 실패했었음).
  - **고속·시외(티머니GO)** → `intent://bus/schedule#Intent;scheme=tmoneytia;package=kr.co.tmoney.tia;S.browser_fallback_url=https://txbus.t-money.co.kr/;end` — 티머니GO `TGoDeepLinkActivity`의 `bus/schedule`(버스 조회 화면)로 들어가고, 앱 메인 화면만 열리던 문제를 고침.
  - **스카이스캐너** → `https://www.skyscanner.co.kr/` · **대한항공** → `https://www.koreanair.com/` — 네이버 항공권(`https://flight.naver.com/`)처럼 공식 모바일 웹을 새 탭에서 바로 엶(Play 스토어 폴백 제거).
  - **티맵 택시 버튼 삭제** — TMAP 택시는 2021년 종료 후 우티→2024년 **우버 택시**로 통합됐고 TMAP 앱(`com.skt.tmap.ku`)은 내비 전용입니다. 기존 `티맵 택시` 버튼이 `scheme=tmap`만 써서 내비로 열렸으므로 버튼을 빼고 `우버 택시`의 부제를 `구 티맵택시`로 바꿨습니다(★ 자주 쓰는 메뉴에서도 제거).
- **구글맵 부제 `해외 길찾기`** — 자동차·대중교통·도보·자전거 탭의 구글맵 버튼과 ★ 자주 쓰는 메뉴의 구글맵 모두 작은 글씨를 `해외 길찾기`로 통일(예전 `자동차 길찾기` 등).
- **공유이동 탭 아이콘 새로 그림(`#i-share`)** — 27px에서 뭉개지던 킥보드 단독 아이콘을 위 자동차 · 아래 왼쪽 자전거 · 아래 오른쪽 전동킥보드가 한눈에 구분되는 단색 벡터로 교체하고, 이 탭만 아이콘을 34px로 키웠습니다. `⇄ 순서` 시트의 공유이동 미리보기도 같은 아이콘을 씁니다.
- 기존 v17 기능(★ 자주 쓰는 메뉴, 정류장 종점 방면, 노선 색상, 도착시간 빨강, `⇄ 순서`, 큰 음성 버튼) 회귀 없음.

## v17 변경 (★ 자주 쓰는 메뉴 · 새 앱 아이콘)
- **★ 자주 쓰는 메뉴 (`모든 탭 공통 하단`, 메인 화면 빈 아래 공간에 배치)**: 사용자가 고른 앱을 **3열 둥근 버튼 그리드(최대 6개 = 3×2)** 로 고정합니다.
  - 제목 `★ 자주 쓰는 메뉴` + 오른쪽 작은 `+ 추가`(비어 있을 때) / `편집`(고른 뒤) 버튼. 빈 상태는 점선 둥근 박스 한 줄 `+ 자주 쓰는 메뉴 추가하기`.
  - 고르기 시트: `길찾기`(티맵(내비)·네이버지도·카카오맵·구글맵) / `택시·예매·항공`(카카오 T(택시)·우버 택시·티맵 택시·고속·시외(티머니GO)·KTX(코레일+)·SRT·네이버 항공권·스카이스캐너·대한항공) / `공유이동·렌터카`(따릉이·지쿠·빔·스윙·일레클(쏘카일레클)·쏘카·그린카·투루카·롯데렌터카·SK렌터카·카모아) / `기타`(내 주변 정류장) — 총 25개 칩 토글로 추가·해제, `N / 6` 표시. 6개를 넘겨 고르면 `자주 쓰는 메뉴는 최대 6개까지 고를 수 있어요` 토스트.
  - 버튼은 기존 앱 버튼의 핸들러·딥링크를 **그대로 재사용**: 길찾기 4종은 현재 목적지(좌표)로 바로 열리고(`mapClick('car', …)`), 예매·호출 앱은 목적지 검색어 자동 복사 + 토스트, 공유이동·렌터카는 기존 `intent://` 링크 그대로, `내 주변 정류장`은 `대중교통` 탭으로 이동해 주변 정류장을 보여 줍니다.
  - `⇄ 순서` 버튼(2개 이상부터 표시)으로 v16 공통 순서 시트(드래그 + `◀ 왼쪽으로` / `오른쪽으로 ▶`)를 그대로 재사용합니다(자주 쓰는 메뉴에서는 `기본 순서` 버튼을 숨김).
  - 저장: `localStorage` **`qn_qfavs_v1`** (고른 id 배열 = 표시 순서). 기존 `qn_favs_v1` 은 ‘자주 가는 곳’ 검색어(수원역·강남역·서울역) 저장 키라 같은 키를 쓰면 검색어 저장분을 덮어써서 별도 키를 씁니다.
- **주변 정류장 이름 옆 종점 방면 표시**: 반대편 정류장 둘이 같은 이름(예: `영화2차 · 정류소 47268` / `47275`)으로 보여 클릭 전에는 어느 쪽인지 알 수 없던 문제 — 정류장 카드가 보일 때(기본 2곳, `4곳 더`로 펼치면 나머지 4곳) 해당 정류장의 도착정보(`/gg-arrivals` · `/arrivals`)를 백그라운드로 미리 조회해 `영화2차 (용인터미널 외 방면)`처럼 **이름 옆에 대표 방면**을 표시합니다.
  - 방면은 `routeDestName`이 가장 많은 1개, 여러 방면이 섞여 있으면 `용인터미널 외 방면`으로 간결하게 표시하고 정보가 없으면 이름만 보여 줍니다. TAGO 응답처럼 방면 필드가 없으면 표시하지 않습니다.
  - 이미 받은 도착정보(25초 캐시)·조회 중·방금 실패한 정류장은 다시 부르지 않아 호출이 중복되지 않고, 카드를 눌러 도착 목록을 펼치면 미리 받아 둔 정보를 그대로 씁니다.
- **새 앱 아이콘**: 사용자가 고른 `modu-blue-3-big.png`(파란 바탕 · 흰 핀 안 자동차·버스·도보·킥보드 4종)로 `icon-192.png`(192×192) · `icon-512.png`(512×512) · `icon-maskable-512.png`(512×512, 핀 최대 반지름 36.4% < maskable 안전 원 40%)를 교체했습니다. `manifest.json` 의 아이콘 경로는 그대로입니다.
- 기존 v16 기능(노선 색상 배지, 운행 중 도착시간 모두 빨강, 5분 이하 상자 강조, 3곳 `⇄ 순서`, 큰 `🎤 음성` 버튼, 도보+탑승 총 시간·빠른 순 정렬) 회귀 없음.

## v16 변경 (노선 색상 배지 · 도착시간 빨강 · 메뉴 순서 바꾸기)
- **버스·지하철 노선 유형별 색상 배지** — 추천 대중교통 경로 카드의 노선 배지(`.leg-route`)와 실시간 도착 목록의 버스 번호(`.arr-route`, 색상 pill 배지)에 적용. 배지 글자 대비는 모두 WCAG 4.5:1 이상.
  - 버스: 직행좌석·광역·급행 **빨강** `#D92D20` / 간선·좌석 **파랑** `#1D4ED8` / 지선·일반·농어촌 **초록** `#15803D` / 마을 **연두** `#4D7C0F` / 순환 **노랑** `#EAB308`(검정 글자) / 공항 **하늘** `#0369A1` / 광역급행 M버스 **남보라** `#3730A3` / 심야 **짙은 회색** `#1E293B`(다크 `#475569`). 유형을 모를 때만 기본 청록.
  - 지하철: 1~9호선·신분당·수인분당·경의중앙·경춘·공항철도·우이신설·신림·서해·에버라인·의정부경전철·김포골드·인천1·2·경강·GTX-A 각 공식 노선색(밝은 색은 검정 글자).
  - 유형 판별: 경기 `/gg-arrivals`의 `routeTypeCd`(11 직행좌석 / 12 좌석 / 13 일반 / 14 광역급행 / 15 따복 / 16 경기순환 / 17 준공영제직행좌석 / 21~23 농어촌 / 30 마을 / 41~43 시외 / 51~53 공항) · TAGO `/arrivals`의 `routetp`(간선·지선·광역·일반·마을·순환·급행·공항·심야 등)를 그대로 사용. 서울시 `/route`는 유형 필드가 없어 노선번호·`routeId` 규칙으로 추정(서울 routeId는 1로 시작, 경기·기타 2로 시작 — 서울 3자리 간선·4자리 지선·9xxx 광역·2자리 순환, 경기 4자리 광역·직행좌석·1~3자리 일반, `M`+숫자 M버스, `N`·`새벽`·`심야` 심야).
  - Worker 응답 필드는 원래 있던 값을 그대로 읽어 Worker 변경·재배포 없음.
- **운행 중 도착시간 모두 빨강**: 6분 이상(`is-run`) 차량의 도착 예정 시간 글자도 빨강(`#D92D20`, 다크 `#F87171`)으로 통일. 5분 이하(`is-soon`)는 연한 빨강 배경 상자(`#FEF1EF` / 다크 `#2E1718` + 테두리)로 그대로 구분되며, `운행 대기 · 정보 없음`은 기존 회색.
- **메뉴 순서 바꾸기** — 상단 4탭 아래 오른쪽 `⇄ 순서` 버튼, `공유이동` 탭의 두 섹션 제목 오른쪽 `⇄ 순서` 버튼 → 공통 시트(가로 미리보기 + `◀ 왼쪽으로` / `오른쪽으로 ▶` + `기본 순서` + `완료`).
  - **드래그 앤 드롭**(Pointer Events · 모바일 터치·PC 마우스 모두, `touch-action: none`, 끌 때 확대·그림자·반투명 피드백)과 `◀ ▶` 버튼을 둘 다 지원.
  - 대상·저장 키: 상단 4탭 `qn_tab_order_v1`(기본 `car,bus,walk,bike`) · 공유자전거·킥보드 6종 `qn_bike_order_v1`(기본 `kakaot,ttareungi,gcoo,beam,swing,elecle`) · 카셰어링·렌터카 6종 `qn_rent_order_v1`(기본 `socar,greencar,turucar,lotterental,skrental,carmoa`). 바꿀 때마다 저장하고 화면 DOM 순서에 바로 반영, 새로고침 후에도 유지. 첫 화면 활성 탭은 기존처럼 `자동차`.
- **검색창 음성 버튼 크게**: 작은 윤곽 아이콘 대신 청록 그라데이션 둥근 버튼(46px 높이 · 마이크 아이콘 24px + `음성` 라벨, 359px 이하에서는 라벨 숨김)으로 키웠습니다. 듣는 중에는 빨강 배경 + 펄스. 입력란이 좁아지지 않게 안내 문구를 `도착지 (예: 수원역)` · `도착지·역`으로 줄였습니다(390px에서 입력란 152px, `검색` 버튼과 한 줄 유지).

## v15 변경 (도보 이동 스텝 · 총 소요시간 정렬 · 실시간 도착 강조)
- **경로 카드 맨 앞 도보 이동 스텝**: 반경 재시도 경로(`_routeHint.shifted`)이거나 첫 탑승 정류장이 현재 위치에서 250m 이상 떨어져 있으면 카드 첫 단계로 `현재 위치 → {첫 탑승 정류장}` · `약 740m · 도보 약 11분`(직선거리 기준 67m/분, 최소 1분)을 넣고 그 아래 `탑승` 구분선으로 첫 노선을 잇습니다. 없는 버스 번호는 지어내지 않고 도보 스텝으로만 표시합니다.
- **총 소요시간**: 도보 스텝이 있는 카드는 대표 시간을 `총 41분`처럼 도보+이동 합계로 표시하고 작은 보조 글씨 `도보 11분 + 이동 30분`을 붙입니다. 도보 스텝이 없는 경로는 기존처럼 `41분`.
- **정렬**: 추천 경로를 총 소요시간(도보+이동) 오름차순 → 환승 적은 순(직통 우선) → API 순서로 정렬합니다. 낮(06~22시)에는 심야·새벽 노선을 맨 뒤 그룹으로 두고 각 그룹 안에서 같은 기준으로 정렬합니다.
- **실시간 도착 강조**: 정류장 도착 목록을 운행 중(도착 예정 시간 짧은 순) 맨 위, `운행 대기 · 정보 없음`은 아래로 정렬합니다. 5분 이하는 빨강/코랄(`#D92D20`, 다크 `#F87171`) 글씨 900 + 연한 빨강 배경, 0분은 `곧 도착`, 6분 이상은 진한 청록(`#006D77`, 다크 `#5EEAD4`) 글씨 900, 운행 대기는 기존 회색 그대로입니다.
- 제목 아래 안내는 카드 안 도보 스텝과 겹치지 않게 `가까운 탑승 정류장까지 이동 후 탑승해요` 한 줄로 줄였습니다.

## v14 변경 (근처 정류장 기준 경로 · 경로 못 찾음 수정)
- **원인**: 용인시 처인구 금평마을영화아파트(`127.2256, 37.2660`) → 강남역 2호선(`127.0276, 37.4979`)처럼 출발지 바로 근처에 광역·서울 정류장이 없으면 서울시 대중교통환승경로 API가 `XML Parsing Error`(`headerCd=1`)를 돌려줘 `경로를 찾지 못했어요`가 떴습니다.
- **수정**: Worker `/route`가 1차 호출 실패 시에만 출발지를 반경 400m → 800m 링으로 옮겨 재시도(성공 즉시 중단, 10분 캐시)하고 응답에 `_routeHint: { shifted: true, startX, startY }`를 붙입니다.
- **화면**: `추천 대중교통 경로` 제목 아래 `약 740m 떨어진 정류장 기준 경로예요`(13.5px) 한 줄만 보여 주고 경로 카드는 v13과 똑같이 표시합니다. 1차 좌표에서 바로 찾은 경로에는 이 줄이 나오지 않습니다.

## v13 변경 (추천 환승경로 · 슬림 요약 바 · 내 위치 결과 정리)
- **추천 대중교통 환승 경로 (`대중교통` 탭)**: 내 위치(`geo`)와 선택된 목적지(`place.status==='ok'`)가 둘 다 있고 `대중교통 길찾기` 모드이면 Worker `/route`를 자동 호출해 슬림 요약 바 바로 아래·`내 주변 정류장` 위에 **「추천 대중교통 경로」** 카드를 보여 줍니다. 상위 **3개**만 먼저 표시하고 `[다른 경로 N개 더]` 버튼(48px)으로 전체(최대 20개)를 펼칩니다.
  - 각 카드: 총 소요시간(`41분`) · `직통`/`환승 N회` 배지 · `이동 8.2km`(API의 버스/지하철 이동 거리) · 구간별 노선 배지(버스 청록 / 지하철 남색 / 심야 보라)와 `탑승 정류장 → 하차 정류장`(16px).
  - `새벽`·`심야` 노선은 `심야` 배지를 달고, 낮 시간대(06~22시)에는 목록 뒤로 살짝 내립니다.
  - 경로가 없거나 오류·한도 초과 시 `경로를 찾지 못했어요. 아래 지도 앱에서 확인해 주세요.` 안내 후 기존 지도 3버튼이 그대로 보입니다. 목적지가 없으면 v12처럼 실시간 버스·주변 정류장이 맨 위에 옵니다.
- **슬림 요약 바**: 접힌 요약 바에서 검색창과 중복되는 목적지 이름을 빼고 `✓ 31.9km [다른 후보 14]` 거리만 표시(15km 이상은 `✓ 31.9km · 멀어요 [다른 후보 14]`).
- **내 위치 결과 상자**: `±15m · 정확` 배지, `다시 잡기`, `네이버 · 카카오 · 구글` 미니 버튼을 모두 제거하고 현재 위치 주소만 표시(오차 150m 초과 시에만 작은 경고 문장). 재측정은 위 `내 위치 확인` 바를 누르면 그대로 동작합니다. 탭별 길찾기 앱 버튼은 유지.
- 사용 API: 서울특별시 대중교통환승경로 조회 서비스(`15000414`, `getPathInfoByBusNSub`, HTTP) → Worker `/route?startX=&startY=&endX=&endY=` (좌표 소수점 3자리 반올림 캐시 5분).

## v12 변경 (대중교통 탭 · 후보 접힘)
- **후보 1줄 요약 바(접힘)**: 검색 후 후보가 자동/수동 선택(✓)되면 240px 후보 목록 대신 `✓ 수원역 · 20.0km [다른 후보 14]` 한 줄 요약만 표시. `다른 후보 N`을 누르면 기존 전체 후보(15개 + `더 보기`로 최대 45개)를 펼치고, 후보를 다시 고르면 다시 접힙니다. 15km 경고 상태(자동 선택 안 함)에서는 목록을 그대로 보여 줍니다.
- **대중교통 탭 첫 화면**: 탭을 열면 내 위치 좌표로 `/gg-stops`·`/stops` 주변 정류장을 **버튼 없이 자동으로 한 번** 불러옵니다(같은 위치·같은 목록이면 중복 호출 없음, 위치가 새로 잡히면 자동으로 다시). 배치 순서는 `요약 바` → `[대중교통 길찾기 | 정류장·도착 검색]` → `📍 내 주변 정류장` → `실시간 버스 · 주변 정류장` 목록 → 길찾기 3버튼 → `바로 예매 · 호출` 3×3.
- **주변 정류장 목록**: 가까운 2곳을 먼저 보여 주고 헤더의 `4곳 더`로 6곳 전체를 펼침/접기. 헤더 오른쪽 새로고침 버튼으로 목록을, 정류장을 펼친 도착 패널의 새로고침 버튼으로 도착 정보를 다시 불러옵니다. `내 주변 정류장`을 직접 누르면 강제 재조회합니다.
- **목적지 검색과 공존**: 요약 바 아래에 바로 실시간 정류장이 보이고, 검색어가 바뀌어도 자동 주변 목록은 유지됩니다(`정류장·도착 검색` 모드의 키워드 목록만 비움). 길찾기/정류장 모드 전환은 그대로이며 정류장 모드에서도 좌표 기준 정류장 지도 링크가 동작합니다.

## v11 추가 기능
- **실시간 정류장 · 도착 (`대중교통` 탭 → `내 주변 정류장` / `정류장·도착 검색`)**: 공공데이터포털 버스 API 중계 Worker(`https://quick-navi-bus.quick-navi.workers.dev`, API 키는 Worker Secret에만 있음 · 무료)를 통해
  - `내 주변 정류장`: `/gg-stops?x=lng&y=lat`(경기) + `/stops?lat=lat&lng=lng`(TAGO)를 함께 호출해 정류소를 병합(같은 stationId·좌표는 경기 `stationId`를 남기고 TAGO `citycode`·`nodeid` 보강) → 직선거리(Haversine) 오름차순으로 **가까운 6곳**을 `정류장명 · 거리` 청록 카드로 표시.
  - 정류장 카드 탭: 경기 `stationId`가 있으면 `/gg-arrivals?stationId=`, 없으면 TAGO `/arrivals?cityCode=&nodeId=` 호출 → 아래에 실시간 도착 목록(`81번 · 4분 뒤 (2정거장 전)` / `운행 대기 · 정보 없음`)을 펼침. 오른쪽 `새로고침` 버튼으로 재요청(Worker 캐시 25초).
  - `정류장·도착 검색` 모드에서 키워드를 검색하면 `/gg-search?keyword=`로 경기 정류소를 찾아 카드로 보여 주고, 탭하면 실시간 도착을 표시.
  - 실패 시 `실시간 정보를 불러오지 못했습니다 · 아래 지도 앱으로 확인`, 심야 등 운행 버스가 없으면 `현재 운행 중인 버스 없음`.
- **항공권 예매 3종 (`대중교통` 탭 → `바로 예매 · 호출` 3번째 줄)**: `네이버 항공권`(flight.naver.com) · `스카이스캐너`(Google Play `net.skyscanner.android.main`) · `대한항공`(Google Play `com.koreanair.passenger`) — 비행기 SVG + 브랜드 컬러 배지, 누르면 검색어 자동 복사 토스트.
- **똑똑한 규칙 음성 인식(0원 · 브라우저 내장 SpeechRecognition)**: `"수원역 버스 타러 가자"` → `대중교통` 탭·`수원역` 검색, `"강남역 차로"` → `자동차`·`강남역`, `"가까운 병원"` → `거리순`·`병원`, `"따릉이"` → `공유이동` 탭 전환만. 조사·불필요어를 걷어내고 `‘수원역’ · 대중교통 탭으로 검색했어요` 토스트를 띄웁니다.

## v10 디자인
- 상단 청록 그라데이션(`#0AA8A1 → #007E79`) 히어로 배너: `모두의 이동` 타이틀 + `한 번에 여는 길찾기 · 예매`, 오른쪽에 도시 스카이라인·구불구불한 도로 SVG 실루엣.
- 배너 아래로 살짝 겹쳐 올라오는(`margin-top: -18px`) 둥근 흰색 시트: `내 위치 확인` 줄 → 도착지 검색창(핀 아이콘 + pill 입력 + 청록 `검색`) → 둥근 원형 아이콘 탭 4개(`자동차 · 대중교통 · 도보 · 공유이동`).
- 모든 버튼은 연민트/화이트 라운드 카드 + 브랜드 컬러 아이콘 배지(티맵·네이버지도·카카오맵·구글맵·택시·KTX·SRT·공유자전거·렌터카 등) + 전용 SVG 아이콘. 쨍한 원색 블록은 없앴습니다.
- `prefers-color-scheme: dark` 다크 모드 지원. 글씨 15~17px·터치 영역 48~56px 이상(어르신 접근성), 장황한 안내 박스·푸터 설명은 제거.
- 앱 아이콘(`icon-192.png`·`icon-512.png`·`icon-maskable-512.png`)도 청록 그라데이션 + 흰색 내비 화살표로 통일.

## 기능
- `자동차` 탭: `내 근처 가볼 만한 곳` 카드(무료 카카오 로컬 카테고리 `AT4`·`CT1`·`CE7`) + 자동차 길찾기 — v48에서 탭 안 지도 버튼 그리드는 제거, 카드·검색·후보·자동완성으로 도착지를 확정하면 선호 앱(`qn_auto_open_v1`) 또는 첫 방문 시트로 바로 엽니다
  - 티맵 `tmap://route?goalname=…&goalx=…&goaly=…`
  - 네이버지도 `nmap://navigation?dlat=…&dlng=…&dname=…&appname=https%3A%2F%2Fhiddenniro.github.io%2Fquick-navi%2F` (실시간 자동차 내비 직행, 웹 폴백 `map.naver.com/p/directions/…/car`)
  - 카카오내비 `intent:kakaonavi-sdk://navigate?appkey=…&apiver=1.0&extras=…&param={"destination":{name,x,y},"option":{coord_type:'wgs84',…}}#Intent;package=com.locnall.KimGiSa;S.browser_fallback_url=https://kakaonavi.kakao.com/launch/index.do?…;end;` (v40 · Kakao.Navi.start과 같은 형식), 구글맵 `google.com/maps/dir/?api=1&destination=…&travelmode=driving`
- `대중교통` 탭: `대중교통 길찾기` / `정류장·도착지 정류장 검색` 세그먼트, `내 주변 정류장`, 주변 정류장(`운행 중만`)·주변 지하철역, `바로 예매 · 호출` 5×2(택시 카카오 T · 우버 / 고속·시외 티머니GO · KTX 코레일+ · SRT / 네이버 항공 · 스카이스캐너 · 대한항공 · 국내 여객선 KSA · 해외 배편 다이렉트페리) — v49에서 5×2로 늘리고 여객선 2종 추가, v48에서 지도 3종 길찾기 버튼은 제거. 예매·호출 버튼을 누르면 검색어를 클립보드로 자동 복사하고 토스트를 띄운 뒤 앱을 엽니다(`누르면 검색어 복사 · 앱에 붙여넣기`).
- `도보·자전거` 탭: `내 근처 공원 · 산책로` 카드 + `도보 | 자전거` 칩 — 도보 네이버지도 `nmap://route/walk` · 카카오맵 `by=foot` · 구글맵 `travelmode=walking`, 자전거 네이버지도 `nmap://route/bicycle` · 카카오맵 `by=bicycle` · 구글맵 `travelmode=bicycling`.
- `공유이동` 탭: 자전거 길찾기(네이버·카카오·구글 `by=bicycle`), 공유자전거·전동킥보드 6종(카카오 T·따릉이·지쿠·빔·스윙·일레클), 카셰어링·렌터카 6종(쏘카·그린카·투루카·롯데렌터카·SK렌터카·카모아).
- 앱 버튼은 안드로이드 인텐트 URL(`intent://…#Intent;scheme=…;package=…;S.browser_fallback_url=…;end`) — 앱이 없으면 웹 지도/플레이스토어로 이동합니다.

## 검색 (카카오맵 JS SDK)
- `kakao.maps.services.Places().keywordSearch` 1페이지 15개 → `더 보기 (15개 더)`로 최대 45개(3페이지). 0건이면 카카오 `Geocoder().addressSearch` → OpenStreetMap Nominatim → Photon 순 폴백(한국어 결과만).
- **정렬 토글 `정확도순 | 거리순`** (후보 목록 바로 위, 기본 **정확도순**):
  - 정확도순: `SortBy.ACCURACY` + 검색어와 공백을 무시한 정확일치 후보를 맨 앞으로(`용인 시청` → `용인시청`).
  - 거리순: `SortBy.DISTANCE` (내 위치 필요 — 위치 없이 누르면 안내 토스트).
  - 내 위치(`geo`)가 있으면 정렬 모드와 관계없이 모든 후보에 직선거리(Haversine)를 계산해 `350m` · `13.0km` 배지로 표시합니다.
- **공백 무시**: 검색어는 앞뒤·연속 공백을 정리하고, 카카오 장소 검색이 0건이면 공백을 모두 지운 검색어로 자동 재시도합니다.
- **15km 경고**: 내 위치가 있을 때 1순위 후보가 15km 이상 멀면 자동 체크(✓)하지 않고 상태 줄에 `⚠️ 가까운 곳에 없음 · 앱에서 직접 검색` 경고를 띄웁니다. 후보는 그대로 보이고 직접 누르면 선택됩니다.
- **캐시**: `localStorage` 키 `qn_place_v6`, 캐시 키 = `검색어|정렬모드|위치태그` (정확도순·거리순·동네가 섞이지 않음).
- **음성 검색**: 검색창 오른쪽 안쪽 마이크 버튼(`Web Speech API`, `ko-KR`, 무료·키 불필요). 지원 브라우저(Chrome·Android Chrome 등)에서만 표시되고, 누르면 빨간 펄스 + `🎙️ 말씀하세요…` → 인식 결과가 입력창에 들어가자마자 검색을 실행합니다. 권한 거부 시 `마이크 권한을 허용해 주세요`, 실패 시 `다시 말씀해 주세요`. 미지원 브라우저에서는 버튼을 숨깁니다.
- **자동 위치 확인**: 앱을 열 때 `navigator.permissions.query({name:'geolocation'})`가 `granted`인 사용자만 자동으로 정밀 위치(`watchPosition`, 최대 5초, 50m 이내면 종료)를 잡아 주소(카카오 `coord2Address` → Nominatim 폴백)와 `±12m · 정확` 배지를 채웁니다. 권한이 없으면 기존처럼 `내 위치 확인` 버튼을 누를 때 실행합니다.
- 자주 가는 곳(최대 20개)과 좌표 캐시는 이 기기의 `localStorage`에만 저장됩니다.

## v9에서 이어지는 동작
- 후보를 누르면 그 이름이 검색 입력창·상태·복사 문자열·지도 앱 링크 목적지로 올라가고 ✓ 표시됩니다.
- (v9~v12) 내 위치 결과 줄의 `네이버 · 카카오 · 구글` 미니 버튼으로 현재 위치 핀을 지도 앱에서 엽니다. → **v13에서 제거**.
- 390×844에서 위치 없는 기본 상태의 자동차·대중교통·도보 탭은 스크롤 없이 한 화면에 들어옵니다(공유이동 탭은 12개 앱 + 자전거 길찾기라 스크롤).
