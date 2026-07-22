# 담모 실행 방법

정적 화면만 확인하려면 `index.html`을 그대로 열면 됩니다.

Riot API까지 연결하려면 Riot 개발자 키를 환경 변수나 `.env` 파일에 넣고 로컬 프록시를 실행하세요.

```powershell
$env:RIOT_API_KEY="RGAPI-..."
node .\server.js
```

또는 `outputs/figma-dammo/.env`에 `RIOT_API_KEY=RGAPI-...`를 저장한 뒤 `node .\server.js`를 실행해도 됩니다. 실제 Riot API 추천은 `http://127.0.0.1:8787`로 열고 `Hide on bush#KR1`처럼 `게임이름#태그라인` 형식으로 검색하면 됩니다.

브라우저는 Data Dragon을 먼저 호출해서 챔피언/아이템/스펠 이미지를 불러옵니다. Data Dragon 연결이 타임아웃되면 CommunityDragon 미러로 자동 전환하고, 둘 다 막힌 환경에서는 로컬 SVG 폴백으로 표시됩니다. Riot 계정, 랭크, 최근 매치 정보는 `server.js`가 Riot API 키를 붙여 대신 호출합니다.

챔피언 상세 화면은 추천 카드 클릭 시 현재 연결 가능한 데이터 소스의 개별 챔피언 JSON을 추가로 조회해서 스킬 이름과 스킬 아이콘을 채웁니다. 룬과 라인 아이콘은 Figma 상세 프레임의 exported asset을 사용합니다.
