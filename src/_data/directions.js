// Step-by-step photo directions. Edit text here; photos live in /images/directions/.
import world from "./dirWorld.js";
const routes = [
  {
    id: "subway",
    en: { title: "From Jonggak Station (Line 1)", intro: "Jonggak is a big station. Gran Seoul is at the far end of the Exit 1 side, connected by an underground passage — you don't need to go outside." },
    ko: { title: "1호선 종각역에서 오시는 길", intro: "종각역은 생각보다 규모가 큰 역입니다. 그랑서울 빌딩은 종각역 1번 출구 방향 가장 안쪽에 있고, 지하 통로로 바로 연결됩니다." },
    steps: [
      { img: "subway-1", en: "Get off the train and follow the signs for <b>Exit 1</b>.", ko: "지하철에서 내려서 <b>1번 출구</b> 표지판을 따라가 주세요." },
      { img: "subway-2", en: "<b>Don't take the Exit 1 escalator.</b> Keep it on your right and walk straight past it.", ko: "<b>1번 출구 에스컬레이터는 타지 마세요.</b> 에스컬레이터를 오른편에 두고 앞으로 쭉 걸어갑니다." },
      { img: "subway-3", en: "Follow the underground passage until you reach the revolving doors marked <b>STARFIELD AVENUE</b>. Go through them.", ko: "지하 연결통로를 따라 <b>'스타필드 애비뉴'</b>가 보이는 회전문이 나올 때까지 직진하세요." },
      { img: "subway-4", en: "You'll pass <b>The Coffee</b> on your right. Keep walking straight until <b>SUSU Flower</b> appears ahead.", ko: "회전문을 지나면 오른쪽에 <b>더커피(The Coffee)</b>가 보입니다. 쭉 직진하면 정면에 <b>수수플라워(SUSU)</b>가 나타납니다." },
      { img: "subway-5", en: "At SUSU Flower (opposite Olive Young), <b>turn right</b>.", ko: "수수플라워 매장 앞(올리브영 건너편)에서 <b>우회전</b>하세요." },
      { img: "subway-6", en: "Uncommon Eyewear is <b>right there on your left</b>. Welcome!", ko: "우회전하자마자 <b>왼편에 언커먼아이웨어</b>가 보입니다. 도착을 환영합니다!" }
    ]
  },
  {
    id: "street",
    en: { title: "From the street (Jongno 1-ga bus stop)", intro: "Look for the Shake Shack building on Jong-ro. The Starfield Avenue entrance takes you straight down to us." },
    ko: { title: "지상에서 도보로 오시는 길 (종로1가 버스정류장)", intro: "쉐이크쉑(쉑쉑버거)이 보이는 건물을 찾으시면 됩니다." },
    steps: [
      { img: "street-1", en: "Find the building with the large <b>Shake Shack</b>.", ko: "<b>쉑쉑버거</b>가 크게 보이는 건물을 찾으세요." },
      { img: "street-2", en: "Between Shake Shack and Bricksand Seoul, enter where it says <b>STARFIELD AVENUE</b>.", ko: "쉑쉑버거와 브릭샌드 서울 사이, <b>'스타필드 애비뉴'</b>라고 적힌 입구로 들어오세요." },
      { img: "street-3", en: "Just inside the doors is an <b>escalator going down</b>.", ko: "문을 열고 들어오면 바로 <b>지하로 가는 에스컬레이터</b>가 보입니다." },
      { img: "street-4", en: "Take the escalator down to <b>B1</b>. You'll see <b>The Coffee</b>.", ko: "에스컬레이터를 타고 <b>지하 1층</b>으로 내려오면 <b>더커피</b>가 보입니다." },
      { img: "street-5", en: "Turn your back to The Coffee and walk straight across to the far end — <b>that's us</b>.", ko: "더커피를 등지고 정면 건너편 <b>맨 끝까지 걸어오시면 언커먼아이웨어</b>입니다." }
    ]
  },
  {
    id: "parking",
    en: { title: "From the Gran Seoul car park", intro: "Gran Seoul has two towers. Tower 2 is the GS E&C office side; Tower 1 is the side with restaurants and shops — please use the Tower 1 elevators.", note: "The first hour of parking is free for every visitor; after that it is paid. Let us know in the shop and we will register your car." },
    ko: { title: "자차 이용 시 주차장에서 오시는 길", intro: "그랑서울에는 타워 1과 타워 2가 있습니다. 타워 2는 GS건설 본사 방향, 타워 1은 식당과 상가가 있는 방향입니다. 꼭 타워 1 엘리베이터를 이용해 주세요.", note: "방문하신 모든 손님께 주차 1시간 무료이며, 이후는 유료입니다. 매장에서 차량을 등록해 드립니다." },
    steps: [
      { img: "parking-1", en: "After parking, follow the signs for the <b>Tower 1 elevators</b> (Tower 1 is to the right on this sign; Tower 2 is the other way).", ko: "주차 후 <b>'타워1 엘리베이터'</b> 표지판(오른쪽 화살표)을 따라 이동해 주세요. 타워2는 반대 방향입니다." },
      { img: "parking-2", en: "Get off at <b>B1</b> and go into the <b>arched passage on your right</b>.", ko: "<b>지하 1층</b>에서 내린 뒤, 오른쪽에 보이는 <b>아치형 통로</b>로 들어갑니다." },
      { img: "parking-3", en: "Walk to the end of the passage and <b>look to your left</b>.", ko: "통로 끝까지 걸어간 뒤 <b>왼쪽</b>을 바라봅니다." },
      { img: "parking-4", en: "Go through the <b>second, shorter arched passage</b> on your left.", ko: "왼쪽에 있는 또 다른 <b>짧은 아치형 통로</b>를 통과합니다." },
      { img: "parking-5", en: "As you come out, <b>look right</b> — Uncommon Eyewear is at the far end.", ko: "통로를 나오자마자 <b>오른편</b>을 보시면 맨 끝에 언커먼아이웨어가 있습니다." }
    ]
  }
];

// Add the other languages (dirWorld.js) to each route and step.
for (const [lang, byRoute] of Object.entries(world)) {
  for (const r of routes) {
    const w = byRoute[r.id];
    if (w.steps.length !== r.steps.length) throw new Error(`dirWorld.js: ${lang}/${r.id} needs ${r.steps.length} steps`);
    r[lang] = w;
    r.steps.forEach((s, i) => { s[lang] = w.steps[i]; });
  }
}
export default routes;
