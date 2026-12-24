# 모두의 이동

목적지를 입력하고 **자동차 · 대중교통 · 도보 · 공유이동수단** 탭에서 버튼을 누르면 설치된 지도·교통 앱이 바로 열리는 모바일용 페이지입니다.
상단의 **📍 내 위치 확인** 버튼은 `maximumAge: 0`·`enableHighAccuracy: true`로 신선한 GPS 좌표를 요청하고, 최대 5초간 `watchPosition`으로 받은 좌표 중 오차(`accuracy`)가 가장 작은 값을 채택합니다(50m 이내면 바로 종료). 결과에는 `±12m · 정확`처럼 오차 범위를 함께 표시하고, 오차가 150m를 넘으면 `±480m · 오차 큼(실내)`처럼 주황색으로 경고하며 같은 줄의 **다시 잡기** 버튼으로 재측정할 수 있습니다. 주소는 **카카오맵 `Geocoder().coord2Address`(도로명주소 + 건물명 + 지번주소)** 로 먼저 확인하고, SDK를 못 불러오면 기존 OpenStreetMap Nominatim 역지오코딩으로 폴백해 `📍 현재 위치: …`처럼 한국어 주소를 보여 줍니다. 결과 줄의 **네이버 · 카카오 · 구글** 미니 버튼으로 지금 위치 핀을 지도 앱(없으면 웹 지도)에서 엽니다 (`nmap://place?lat=…&lng=…&name=내+위치`, `kakaomap://look?p=lat,lng`, Google Maps `query=lat,lng`).

- `자동차` 탭: **티맵 · 네이버지도 · 카카오맵 · 구글맵** 자동차 길찾기
- 상단 탭은 `0.9fr 1.05fr 0.78fr 1.27fr` 비율로 글자 길이에 맞춰 너비를 나누고 폰트 15~16px·굵기 800으로 키워 `공유이동수단`도 한 줄에 들어갑니다.
  - 티맵 `tmap://route?goalname=…&goalx=…&goaly=…`
  - 네이버지도 `nmap://navigation?dlat=…&dlng=…&dname=…&appname=https%3A%2F%2Fhiddenniro.github.io%2Fquick-navi%2F` (공식 실시간 자동차 내비게이션 직행 스킴 — 웹 폴백은 `https://map.naver.com/p/directions/-/{lng},{lat},{검색어},,-/car`)
  - 카카오맵 `kakaomap://route?ep=…&by=car`
  - 구글맵 `https://www.google.com/maps/dir/?api=1&destination=…&travelmode=driving`
- `대중교통` 탭
  - `대중교통 길찾기`: 네이버지도 `nmap://route/public?…`, 카카오맵 `kakaomap://route?ep=…&by=publictransit`, 구글맵 `…&travelmode=transit`
  - `정류장·도착 검색`: 동네·역 이름 검색 또는 `📍 내 주변 정류장`(현 위치 근처 정류장)
  - `바로 예매 · 호출` (6개, 3×2 그리드 — 1행 택시·호출 3종, 2행 버스·기차 3종): 택시 카카오 T(`com.kakao.taxi`), 우버 택시 Uber(`com.ubercab`), 티맵 택시 TMAP(`com.skt.tmap.ku` — `intent://#Intent;scheme=tmap;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.skt.tmap.ku;S.browser_fallback_url=…;end`), 고속·시외 티머니GO(`kr.co.tmoney.tia`), KTX 코레일+(`com.korail.talk`), SRT 수서고속철도(`kr.co.srail.newapp`). 목적지 검색어가 입력돼 있으면 누를 때 검색어를 클립보드로 자동 복사(`navigator.clipboard.writeText`, 폴백 `execCommand('copy')`)하고 `‘{q}’ 복사됨 — 앱에 붙여넣기 하세요` 토스트를 2.5초 띄운 뒤 앱을 엽니다(앵커 기본 동작을 막지 않아 안드로이드 크롬의 `intent://` 이동이 차단되지 않음).
- `도보` 탭: **네이버지도 · 카카오맵 · 구글맵** 도보 길찾기
  - 네이버지도 `nmap://route/walk?…`, 카카오맵 `kakaomap://route?ep=…&by=foot`, 구글맵 `…&travelmode=walking`
- `공유이동수단` 탭
  - 앱 바로 열기(3열 그리드): 카카오 T(`com.kakao.taxi`), 따릉이(`com.dki.spb_android`), 지쿠(`io.gbike.gcooter`), 빔(`com.escooterapp`), 스윙(`com.co.swing`), 쏘카일레클(`org.nine2one.elecle`)
  - `🚗 카셰어링 · 렌터카` (3열 2행 그리드, Google Play 스토어 패키지 직접 확인): 쏘카(`socar.Socar`) · 그린카 G car(`com.greencar`) · 투루카(`kr.co.peaplecar`) / 롯데렌터카(`com.kt.main`) · SK렌터카(`com.skn.skrent`) · 카모아(`com.gogocarhome.gogocar`). 링크는 `intent://#Intent;[scheme=…;]action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=…;S.browser_fallback_url=<플레이스토어>;end` 형식이며, 앱 스킴은 공식 웹에서 확인된 것만 넣습니다 — SK렌터카 `skrent`(skcarrental.com), 카모아 `carmore`(carmore.kr). 나머지 4개는 스킴을 추측하지 않고 패키지와 플레이스토어 폴백만 넣습니다.
  - 자전거 길찾기(3열 그리드): 네이버지도 `nmap://route/bicycle?…`, 카카오맵 `kakaomap://route?ep=…&by=bicycle`, 구글맵 `…&travelmode=bicycling`

모바일에서는 헤더·탭·검색창(44px)·칩·지도 앱 버튼을 슬림하게 줄여, 390×844 화면에서도 자동차 탭의 지도 앱 4개와 대중교통 탭의 길찾기 3개·예매/호출 6개가 스크롤 없이 한 화면에 들어옵니다. 공유이동수단 탭에는 공유자전거·전동킥보드 6개, 카셰어링·렌터카 6개, 자전거 길찾기가 있습니다.

## 좌표가 필요한 앱

네이버지도 길찾기(`nmap://navigation`·`nmap://route/*`)는 공식 문서상 도착지 좌표(`dlat`, `dlng`)가 필수이고, 카카오맵 `kakaomap://route` 는 도착지 좌표(`ep`)가 필수입니다(이름 파라미터 없음). 그래서 목적지를 검색하면 이름을 좌표로 바꿔 각 앱 길찾기 링크에 넣습니다.

- **1차 검색(카카오)**: `https://dapi.kakao.com/v2/maps/sdk.js?appkey=…&libraries=services&autoload=false` (JavaScript 키 — 도메인 제한 `https://hiddenniro.github.io` 전용 공개 클라이언트 키, REST/Admin 키는 넣지 않음)의 `kakao.maps.services.Places().keywordSearch` — 장소명 + 도로명·지번 주소를 **1페이지 15개(카카오 최대)** 후보로 보여 주고, `pagination.hasNextPage`면 목록 맨 아래 **`더 보기 (15개 더)`** 버튼으로 다음 페이지를 이어 붙여 **최대 45개(3페이지)**까지 불러옵니다. 후보 목록(`.cands`)은 `max-height: 240px; overflow-y: auto`로 스크롤되어 후보가 많아도 지도 앱 버튼이 화면 밖으로 밀리지 않습니다. 후보를 탭하면 그 후보 이름이 검색 입력창과 `state.q`에 즉시 올라가고(선택된 후보에 ✓·파란 테두리), 지도 앱 링크의 목적지 이름(구글맵 `destination`, 네이버 `dname`, 티맵 `goalname`)과 예매·호출 앱 자동 복사 문자열도 그 후보 이름으로 바뀌며 좌표와 지도 앱 링크가 즉시 갱신됩니다(`디케이병원`, `스타벅스 수원역`, `강남역` 등). **내 위치(`내 위치 확인`·`내 주변 정류장`)를 잡아 둔 상태**면 `location`과 `SortBy.DISTANCE`를 넘겨 **가까운 순**으로 정렬하고, 카카오가 준 `distance`(미터 문자열)를 `350m`·`1.2km`로 바꿔 후보 이름 오른쪽에 파란 작은 글씨로 표시합니다(더 본 페이지들도 같음). 위치가 아직 없으면 기존처럼 정확도순으로 검색하고 거리는 표시하지 않습니다. 검색 캐시는 `qn_place_v5`로 올리고 키에 위치 구분(좌표 2자리 반경 / 위치 없음)을 붙여, 위치 유무나 동네가 다른 캐시가 섞이지 않게 했습니다.
- **2차 검색(카카오)**: 장소 검색이 0건이면 `kakao.maps.services.Geocoder().addressSearch`로 순수 도로명·지번 주소를 검색합니다.
- **폴백**: 카카오 SDK 로드 실패·호출 오류·0건이면 기존 OpenStreetMap Nominatim `countrycodes=kr&accept-language=ko&addressdetails=1&namedetails=1` — 한국 한정·한국어 결과만 사용하고, `name` + `시/군/구·읍/면/동/리` 로 깔끔하게 조합해 보여 줍니다. 영문으로만 된 결과는 숨기고, 결과가 여러 곳이면(예: 같은 이름의 다른 동네) 최대 4개 한국어 후보 중에서 고를 수 있습니다.
- **2차 폴백**: Nominatim 결과가 0건일 때만 Photon(`bbox=124,33,132,39`)을 쓰며, Photon의 영문 이름은 노출하지 않고 사용자가 입력한 한국어 검색어 그대로 표시합니다. 검색어와 관련 있는 한국어 결과만 통과시킵니다.
- **찾지 못하면**: 좌표 없이 네이버·카카오·티맵의 목적지 **검색 스킴**으로 안전하게 넘어가고, 구글맵은 이름 그대로 길찾기가 열립니다. 지도 앱 버튼을 누르면 네이버·카카오·구글 앱에서 검색어 그대로 정확히 찾습니다.
- **내 위치 확인**: 카카오 `Geocoder().coord2Address`로 `도로명주소 (건물명) · 지번 ○○동 번지`를 한국어로 보여 주고, 실패 시 Nominatim 역지오코딩(`zoom=18&addressdetails=1&accept-language=ko`)으로 폴백합니다.

지도·공유이동수단·예매 앱 버튼은 안드로이드 인텐트 URL `intent://…#Intent;scheme=…;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=…;S.browser_fallback_url=…;end` 를 열며, 앱이 없으면 폴백 주소(지도는 웹 지도, 그 외는 플레이스토어)로 이동합니다.

- 주소: https://hiddenniro.github.io/quick-navi/
- 설치형 웹앱(manifest + 서비스워커)이라 안드로이드 크롬에서 **⋮ → 홈 화면에 추가**(또는 앱 설치)로 홈화면 아이콘처럼 쓸 수 있습니다.
- 자주 가는 곳과 찾아 둔 목적지 좌표는 브라우저 `localStorage`에만 저장되며 서버로 보내지 않습니다.
