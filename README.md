# 빠른 길찾기

목적지를 입력하고 **자동차 · 대중교통 · 도보 · 공유이동수단** 탭에서 버튼을 누르면 설치된 지도·교통 앱이 바로 열리는 모바일용 페이지입니다.
상단의 **📍 내 위치 확인** 버튼은 현재 위치를 좌표로 확인한 뒤 OpenStreetMap 역지오코딩으로 `📍 현재 위치: ○○시 ○○구 ○○동` 처럼 한국어 동네 이름을 보여 줍니다. 자동차·도보·대중교통 탭은 목적지 입력과 자주 가는 곳을 함께 씁니다.

- `자동차` 탭: **티맵 · 네이버지도 · 카카오맵 · 구글맵** 자동차 길찾기
  - 티맵 `tmap://route?goalname=…&goalx=…&goaly=…`
  - 네이버지도 `nmap://route/car?dlat=…&dlng=…&dname=…&appname=hiddenniro.github.io`
  - 카카오맵 `kakaomap://route?ep=…&by=car`
  - 구글맵 `https://www.google.com/maps/dir/?api=1&destination=…&travelmode=driving`
- `대중교통` 탭
  - `대중교통 길찾기`: 네이버지도 `nmap://route/public?…`, 카카오맵 `kakaomap://route?ep=…&by=publictransit`, 구글맵 `…&travelmode=transit`
  - `정류장 찾기`: 동네·역 이름 검색 또는 `📍 내 주변 정류장`
  - `바로 예매 · 호출`: 고속버스 티머니(`com.kscc.scxb.mbl`), 티머니GO(`kr.co.tmoney.tia`), 코레일+(`com.korail.talk`), SRT(`kr.co.srail.newapp`), 카카오 T(`com.kakao.taxi`), Uber(`com.ubercab`)
- `도보` 탭: **네이버지도 · 카카오맵 · 구글맵** 도보 길찾기
  - 네이버지도 `nmap://route/walk?…`, 카카오맵 `kakaomap://route?ep=…&by=foot`, 구글맵 `…&travelmode=walking`
- `공유이동수단` 탭
  - 앱 바로 열기(3열 그리드): 카카오 T(`com.kakao.taxi`), 따릉이(`com.dki.spb_android`), 지쿠(`io.gbike.gcooter`), 빔(`com.escooterapp`), 스윙(`com.co.swing`), 쏘카일레클(`org.nine2one.elecle`)
  - 자전거 길찾기(3열 그리드): 네이버지도 `nmap://route/bicycle?…`, 카카오맵 `kakaomap://route?ep=…&by=bicycle`, 구글맵 `…&travelmode=bicycling`

모바일에서는 헤더·탭·검색창(44px)·칩·지도 앱 버튼을 슬림하게 줄여, 390×844 화면에서도 자동차 탭의 지도 앱 4개와 대중교통 탭의 길찾기 3개·예매/호출 6개, 공유이동수단 탭의 6개 업체·자전거 길찾기가 스크롤 없이 한 화면에 들어옵니다.

## 좌표가 필요한 앱

네이버지도 `nmap://route/*` 는 공식 문서상 도착지 좌표(`dlat`, `dlng`)가 필수이고, 카카오맵 `kakaomap://route` 는 도착지 좌표(`ep`)가 필수입니다(이름 파라미터 없음). 그래서 목적지를 검색하면 이름을 좌표로 바꿔 각 앱 길찾기 링크에 넣습니다.

- **1차 검색**: OpenStreetMap Nominatim `countrycodes=kr&accept-language=ko&addressdetails=1&namedetails=1` — 한국 한정·한국어 결과만 사용하고, `name` + `시/군/구·읍/면/동/리` 로 깔끔하게 조합해 보여 줍니다. 영문으로만 된 결과는 숨기고, 결과가 여러 곳이면(예: 같은 이름의 다른 동네) 최대 4개 한국어 후보 중에서 고를 수 있습니다.
- **2차 폴백**: Nominatim 결과가 0건일 때만 Photon(`bbox=124,33,132,39`)을 쓰며, Photon의 영문 이름은 노출하지 않고 사용자가 입력한 한국어 검색어 그대로 표시합니다. 검색어와 관련 있는 한국어 결과만 통과시킵니다.
- **찾지 못하면**: 좌표 없이 네이버·카카오·티맵의 목적지 **검색 스킴**으로 안전하게 넘어가고, 구글맵은 이름 그대로 길찾기가 열립니다. 무료 OpenStreetMap 데이터라 작은 상호·식당이 없을 수 있지만, 지도 앱 버튼을 누르면 네이버·카카오·구글 앱에서 검색어 그대로 정확히 찾습니다.
- **내 위치 확인**: Nominatim 역지오코딩(`zoom=18&addressdetails=1&accept-language=ko`)으로 `시/군/구 + 읍/면/동/리 + 도로명·번지(+건물명)` 상세 주소를 한국어로 보여 줍니다.

공유이동수단·예매 앱 버튼은 확인한 안드로이드 패키지명으로 `intent://#Intent;package=…;S.browser_fallback_url=…;end` 를 열며, 앱이 없으면 플레이스토어로 이동합니다.

- 주소: https://hiddenniro.github.io/quick-navi/
- 설치형 웹앱(manifest + 서비스워커)이라 안드로이드 크롬에서 **⋮ → 홈 화면에 추가**(또는 앱 설치)로 홈화면 아이콘처럼 쓸 수 있습니다.
- 자주 가는 곳과 찾아 둔 목적지 좌표는 브라우저 `localStorage`에만 저장되며 서버로 보내지 않습니다.
