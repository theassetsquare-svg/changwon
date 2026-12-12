/* 가게 장부(naver-watch data/shops/*.json)의 verified 값만 옮긴 표 — 2026-09-25 전부10(g).
   쪽에 싣는 사실(주소·영업시간·주차·광고주 전화·닉네임)은 이 표에 있을 때만 쓴다. 없으면 쪽에서 뺀다(지어내지 않는다). */
export type 장부 = { id: string; adv: boolean; address?: string; openingHours?: string; parking?: string; telephone?: string; nickname?: string; ageLimit?: string };
export const LEDGER: Record<string, 장부> = {
 "안산히트나이트": {
  "id": "ansan-hit",
  "adv": false,
  "address": "경기 안산시 상록구 상록수로 34 (본오동 874) 지층"
 },
 "부천고래나이트": {
  "id": "bucheon-gorae",
  "adv": false,
  "address": "경기 부천시 원미구 중동로248번길 105 (중동 1138-1)"
 },
 "불광동호박나이트": {
  "id": "bulgwang-hobak",
  "adv": true,
  "address": "서울 은평구 통일로 730 (불광동 281-92) 지하",
  "telephone": "010-2221-1937",
  "nickname": "손흥민"
 },
 "부평키스나이트": {
  "id": "bupyeong-kiss",
  "adv": false,
  "address": "인천광역시 부평구 시장로 47, 3층(부평동)"
 },
 "부산아시아드나이트": {
  "id": "busan-asiad",
  "adv": true,
  "address": "부산 동래구 온천장로107번길 32 (온천동 137)",
  "openingHours": "월~토 오후 7시~새벽 5시 · 일요일 정기휴무",
  "parking": "주차 가능",
  "telephone": "010-3614-1056",
  "nickname": "새우깡"
 },
 "창원룰루랄라나이트": {
  "id": "changwon-lululala",
  "adv": true,
  "address": "창원시 성산구 상남동 22-4 (마디미로43번길 10)",
  "openingHours": "매일 오후 7시~새벽 5시",
  "parking": "주차 가능",
  "telephone": "010-7528-4936",
  "nickname": "로또"
 },
 "천안코리아나이트": {
  "id": "cheonan-korea",
  "adv": false,
  "address": "충남 천안시 서북구 차돌들길 7 (쌍용동 210-8)"
 },
 "천안스타돔나이트": {
  "id": "cheonan-stardome",
  "adv": false,
  "address": "충남 천안시 서북구 성정공원1길 21"
 },
 "청담나이트": {
  "id": "cheongdam",
  "adv": true,
  "address": "서울 강남구 영동대로 737 호텔 지하 1층",
  "openingHours": "월~토 오후 6시~새벽 5시 · 일요일 정기휴무",
  "parking": "주차 가능 · 발렛파킹",
  "telephone": "010-5655-4866",
  "nickname": "펩시맨"
 },
 "청주호박나이트": {
  "id": "cheongju-hobak",
  "adv": false,
  "address": "충북 청주시 청원구 향군로15번길 9 (우암동 326-20)"
 },
 "대구호박나이트": {
  "id": "daegu-hobak",
  "adv": false,
  "address": "대구 북구 칠곡중앙대로 435 지하 1층"
 },
 "대전원나이트": {
  "id": "daejeon-one",
  "adv": false,
  "address": "대전 동구 동서대로1683번길 76-8 (용전동 63-1)"
 },
 "대전세븐나이트": {
  "id": "daejeon-seven",
  "adv": true,
  "address": "대전 중구 당디로 112 (유천동 332-28)",
  "telephone": "010-7770-0869",
  "nickname": "영탁"
 },
 "답십리미라클나이트": {
  "id": "dapsimni-miracle",
  "adv": false,
  "address": "서울 동대문구 고미술로 99",
  "openingHours": "매일 오후 7시~새벽 5시",
  "parking": "주차 가능 · 발렛파킹"
 },
 "독산동국빈관나이트": {
  "id": "doksan-gukbingwan",
  "adv": false,
  "address": "서울 금천구 범안로 1209 (독산동 293-5) 일대"
 },
 "강서호박나이트": {
  "id": "gangseo-hobak",
  "adv": false,
  "address": "서울 강서구 화곡로 354-10 (화곡동 1110-3) 지하 1층"
 },
 "길동찬스나이트": {
  "id": "gildong-chance",
  "adv": false,
  "address": "서울 강동구 천호대로 1135 지하 1층"
 },
 "구미호박나이트": {
  "id": "gumi-hobak",
  "adv": false,
  "address": "경북 구미시 산업로 242 (원평동 1051-4)"
 },
 "구리호박나이트": {
  "id": "guri-hobak",
  "adv": false,
  "address": "경기 구리시 안골로 105 (수택동 424-21) 은산빌딩 지하 1층"
 },
 "광주첨단나이트": {
  "id": "gwangju-cheomdan",
  "adv": false
 },
 "광주상무나이트": {
  "id": "gwangju-sangmu",
  "adv": false,
  "address": "광주 서구 상무번영로 30 (치평동 1240-8)"
 },
 "일산샴푸나이트": {
  "id": "ilsan-shampoo",
  "adv": false,
  "address": "경기 고양시 일산동구 중앙로 1160 (마두동 805-1)"
 },
 "인천아라비안나이트": {
  "id": "incheon-arabian",
  "adv": false,
  "address": "인천 계양구 도두리로 14 (작전동 907-2) 맘모스빌딩 4~7층"
 },
 "인덕원국빈관나이트": {
  "id": "indeogwon-gukbingwan",
  "adv": false,
  "address": "경기 안양시 동안구 흥안대로 524 삼우프라자 지하1층 (동안구 관양동 1505-25)"
 },
 "제주도나이트": {
  "id": "jeju",
  "adv": false,
  "address": "제주 제주시 제원1길 14 (연동 251-75)"
 },
 "노원호박나이트": {
  "id": "nowon-hobak",
  "adv": false,
  "address": "서울 노원구 노해로 456 (상계동 734-5)"
 },
 "오산호박나이트": {
  "id": "osan-hobak",
  "adv": false,
  "address": "경기 오산시 성호대로 130 (원동 811-8) 중앙상가"
 },
 "파주야당스카이돔나이트": {
  "id": "paju-skydome",
  "adv": true,
  "address": "경기 파주시 소리천로 25 (야당동 1083)",
  "openingHours": "화~목·일 오후 7시~새벽 3시 30분 · 금토 오후 7시~새벽 4시 30분 · 월요일 정기휴무",
  "parking": "주차 가능",
  "telephone": "010-3447-0963",
  "nickname": "딸기",
  "ageLimit": "만 19세 이상"
 },
 "평택호박나이트": {
  "id": "pyeongtaek-hobak",
  "adv": false,
  "address": "경기 평택시 중앙로 16 (평택동 69-8 외) 2~3층"
 },
 "상봉동한국관나이트": {
  "id": "sangbong-hangukgwan",
  "adv": false,
  "address": "서울 중랑구 망우로 326 (상봉동 91-1) 2층"
 },
 "성남샴푸나이트": {
  "id": "seongnam-shampoo",
  "adv": true,
  "address": "경기 성남시 중원구 광명로 21 (성남동 3182)",
  "telephone": "010-3432-4758",
  "nickname": "이쁜이"
 },
 "서산호박나이트": {
  "id": "seosan-hobak",
  "adv": false,
  "address": "충남 서산시 읍내1로 35 (읍내동 144-1) 서부상가 지하 1층 101호"
 },
 "신림그랑프리나이트": {
  "id": "sillim-grandprix",
  "adv": false,
  "address": "서울 관악구 신림로 340"
 },
 "수원찬스돔나이트": {
  "id": "suwon-chancedome",
  "adv": true,
  "address": "경기 수원시 권선구 권선로 673 (권선동 1019-9)",
  "telephone": "010-7117-5077",
  "nickname": "박찬호"
 },
 "수원코리아나이트": {
  "id": "suwon-korea",
  "adv": false,
  "address": "경기 수원시 팔달구 경수대로 430 (인계동 1016-7)"
 },
 "수유샴푸나이트": {
  "id": "suyu-shampoo",
  "adv": false,
  "address": "서울 강북구 도봉로 308 (번동 449-1) 지하 1~2층"
 },
 "의정부백악관나이트": {
  "id": "uijeongbu-baekakgwan",
  "adv": false,
  "address": "경기 의정부시 태평로 104 (의정부동 26-4) 경복빌딩"
 },
 "의정부한국관나이트": {
  "id": "uijeongbu-hangukgwan",
  "adv": false,
  "address": "경기 의정부시 의정부동 157-7 (엘마트 2층)"
 },
 "울산챔피언나이트": {
  "id": "ulsan-champion",
  "adv": false,
  "address": "울산 남구 정동로 75 (삼산동 1559-17) 1층"
 },
 "울산뉴월드나이트": {
  "id": "ulsan-newworld",
  "adv": false,
  "address": "울산 남구 삼산로 375 (삼산동 220-6) 1층"
 },
 "영등포터미널나이트": {
  "id": "yeongdeungpo-terminal",
  "adv": false,
  "address": "서울 영등포구 영중로8길 6 (영등포동3가 8-1) 성남빌딩"
 }
};
/* [유재석홍길동 2026-12-13] 쪽 하나에만 싣는 예약담당 번호(가게 장부의 adv 는 그대로 — 다른 쪽에는 0) · 「광고」 라벨 0 · 고지 = rel */
export type 쪽광고 = { telephone: string; nickname: string; rel: string };
export const PAGE_ADV: Record<string, 쪽광고> = {
  "/hall/dapsimni-miracle-night/": {"telephone":"010-8156-6558","nickname":"유재석","rel":"이 페이지의 예약 연락처는 답십리미라클나이트 예약담당 유재석이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다."},
  "/hall/daejeon-one/": {"telephone":"010-3242-1504","nickname":"홍길동","rel":"이 페이지의 예약 연락처는 대전원나이트 예약담당 홍길동이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다."},
  "/club/daejeon-one-night-4/": {"telephone":"010-3242-1504","nickname":"홍길동","rel":"이 페이지의 예약 연락처는 대전원나이트 예약담당 홍길동이 직접 낸 번호로, 업소 제공 정보를 그대로 실었습니다(확인일 2026-12-13). 현장 상황과 다를 수 있으니 방문 전에 확인이 필요합니다."},
};
export const pageAdvOf = (p: string): 쪽광고 | undefined => PAGE_ADV[String(p).replace(/\/?$/, "/")];
export const ledgerOf = (name: string): 장부 | undefined => LEDGER[String(name).replace(/\s+/g, "")];
