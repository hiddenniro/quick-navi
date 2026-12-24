# 빠른 길찾기

목적지를 입력하고 **자동차 · 도보 · 버스** 탭에서 버튼을 누르면 설치된 지도 앱의 해당 이동수단 길찾기가 바로 열리는 모바일용 페이지입니다.
세 탭은 목적지 입력과 자주 가는 곳을 함께 씁니다.

- `자동차` 탭: **티맵 · 네이버지도 · 카카오맵 · 구글맵** 자동차 길찾기
  - 티맵 `tmap://route?goalname=…&goalx=…&goaly=…`
  - 네이버지도 `nmap://route/car?dlat=…&dlng=…&dname=…&appname=hiddenniro.github.io`
  - 카카오맵 `kakaomap://route?ep=…&by=car`
  - 구글맵 `https://www.google.com/maps/dir/?api=1&destination=…&travelmode=driving`
- `도보` 탭: **네이버지도 · 카카오맵 · 구글맵** 도보 길찾기
  - 네이버지도 `nmap://route/walk?…`, 카카오맵 `kakaomap://route?ep=…&by=foot`, 구글맵 `…&travelmode=walking`
- `버스` 탭: `버스 길찾기`(대중교통)와 `버스정류장 찾기` 전환
  - 버스 길찾기: 네이버지도 `nmap://route/public?…`, 카카오맵 `kakaomap://route?ep=…&by=publictransit`, 구글맵 `…&travelmode=transit`
  - 버스정류장: 동네·역 이름 검색 또는 `📍 내 주변 버스정류장`

## 좌표가 필요한 앱

네이버지도 `nmap://route/*` 는 공식 문서상 도착지 좌표(`dlat`, `dlng`)가 필수이고, 카카오맵 `kakaomap://route` 는 도착지 좌표(`ep`)가 필수입니다(이름 파라미터 없음). 그래서 목적지를 검색하면 이름을 좌표로 바꿔(OpenStreetMap 기반 공개 검색 Photon → Nominatim) 각 앱 길찾기 링크에 넣습니다. 좌표를 찾지 못하면 네이버·카카오·티맵은 목적지 검색 스킴으로 안전하게 폴백하고, 구글맵은 이름만으로 바로 길찾기가 열립니다.

- 주소: https://hiddenniro.github.io/quick-navi/
- 설치형 웹앱(manifest + 서비스워커)이라 안드로이드 크롬에서 **⋮ → 홈 화면에 추가**(또는 앱 설치)로 홈화면 아이콘처럼 쓸 수 있습니다.
- 자주 가는 곳과 찾아 둔 목적지 좌표는 브라우저 `localStorage`에만 저장되며 서버로 보내지 않습니다.
