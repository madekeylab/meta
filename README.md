# 모란세조각 · MORAN 3PC

독립 실험 프로젝트. 운영 MADEKEY.KR, 모란한조각 main/gh-pages, 고객 데이터 및 API는 변경하지 않습니다.
이 브랜치의 moran3pc/ 안에 모든 런타임 파일을 분리했습니다.

## 실행
```
cd moran3pc
python -m http.server 8123
```
http://localhost:8123 에서 열기. GPS는 localhost 또는 HTTPS에서 권한이 필요합니다.

- 기존 OpenStreetMap 기반 실제 도로 308개와 장식용 건물 모형 2,639개를 복사한 공간 데이터입니다. 실제 건물 스캔이나 Google 도로 추출이 아닙니다.
- Three.js r160 내장, 탐험가·고양이, 조감/거리 카메라, 흑백 탐험 안개, 별도 가상/GPS 기록.
- Google 지도는 API 키 없이 동일 좌표를 iframe으로 표시하며 GPS 탭에서 자동 갱신하지 않습니다(현재 위치 다시 보기 버튼).
- 가게 등록/발견/방문 기록은 모란세조각 전용 localStorage에만 저장. 운영 서버 호출 없음. GPS 기록은 위치 정확도/체류 시간에 따른 테스트 기록이지 부정 방문 방지 인증은 아닙니다.
- Blender 실측 모델, 소유권 인증, 고객 공유 서버, 피드, 실서비스 배포는 아직 미구현.
- 원본 도로 출처 © OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright). 벤더 Three.js MIT.
