# 언커먼아이웨어 그랑서울점 홈페이지 — 설치·운영 가이드

영어(기본) + 한국어 홈페이지와 블로그입니다. 비용은 **도메인 비용(연 1~2만 원대)만** 들고, 호스팅은 GitHub Pages로 무료입니다.

- 영어 홈: `/` · 영어 블로그: `/blog/`
- 한국어 홈: `/ko/` · 한국어 블로그: `/ko/blog/`
- 영어 페이지 예약 버튼 = **WhatsApp**, 한국어 페이지 예약 버튼 = **네이버 예약 링크**(없으면 전화)

---

## 1단계. 사이트 올리기 (처음 한 번, 약 30분)

1. **GitHub 가입** — https://github.com 에서 무료 계정 만들기
2. **새 저장소(Repository) 만들기** — 이름 예: `uncommon-grandseoul`, Public 선택
3. 저장소 화면에서 **"uploading an existing file"** 클릭 → 이 zip을 푼 폴더 안의 **모든 파일과 폴더**를 끌어다 놓고 **Commit changes**
   - `.github`, `.pages.yml`처럼 점(.)으로 시작하는 파일도 꼭 포함하세요. (Mac은 Finder에서 `Cmd + Shift + .` 을 누르면 보입니다)
4. 저장소 **Settings → Pages → Source** 를 **"GitHub Actions"** 로 변경
5. **Actions** 탭에서 초록색 체크가 뜨면 완료. 주소는 `https://아이디.github.io/uncommon-grandseoul/` 형태입니다.
   - ⚠️ 이 주소는 하위 폴더라서 디자인이 깨져 보일 수 있습니다. **2단계 도메인 연결 후** 정상 표시됩니다.

## 2단계. 도메인 연결 (권장)

1. 가비아·Cloudflare·Namecheap 등에서 도메인 구매 (예: `uncommongranseoul.com`)
2. GitHub 저장소 **Settings → Pages → Custom domain** 에 `www.도메인.com` 입력 → 저장 → **Enforce HTTPS** 체크
3. 도메인 구매처 DNS 설정에 추가:
   - `CNAME` 레코드: `www` → `아이디.github.io`
   - `A` 레코드: `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. 반영까지 몇 분~몇 시간 걸립니다.

## 3단계. 매장 정보 입력 (꼭 하세요!)

현재 **전화번호·WhatsApp 번호·영업시간은 임시값**입니다. 4단계의 관리 화면 → **"매장 정보 (Shop info)"** 에서 고치면 됩니다.

| 항목 | 해야 할 일 |
|---|---|
| Website address | 2단계에서 산 주소 (예: `https://www.uncommongranseoul.com`) — **구글 검색에 꼭 필요** |
| 전화번호 | `+82-2-xxxx-xxxx` 형식 |
| WhatsApp 번호 | 국가번호 포함 숫자만. 010-1234-5678 → `821012345678` |
| 영업시간 | 실제 시간으로 수정 (구글용 영업시간도 함께) |
| 네이버 예약 링크 | 한국어 페이지 '예약하기' 버튼에 연결 |
| 지도 링크·위도/경도 | 구글/네이버 지도에서 매장 검색 → 공유 링크 붙여넣기 |
| YouTube 링크 | 종로안경도사 채널 주소 (넣으면 하단에 표시됨) |
| 주소·우편번호·지하철 안내 | 제가 그랑서울 기준으로 넣었으니 **한 번 확인**해 주세요 |

## 4단계. 블로그 글 쓰기 (매번)

관리 화면: **https://app.pagescms.org** → GitHub 계정으로 로그인 → 저장소 선택

1. 왼쪽에서 **Blog (English)** 또는 **블로그 (한국어)** 선택 → **New entry**
2. 입력 항목
   - **Title** 제목 / **Summary** 구글 검색결과에 보이는 요약(150자 내외)
   - **Date** 날짜 / **Category** 분류 / **Cover image** 대표 사진
   - **Draft** 체크하면 사이트에 안 보임(임시저장)
   - **Body** 본문 — 워드처럼 굵게, 제목, 목록, 사진 삽입 가능
3. **파일 이름은 영어 소문자-하이픈으로** 입력 (예: `blue-light-glasses`)
   - 💡 **영어 글과 한국어 글의 파일 이름을 똑같이** 하면, 두 글이 자동으로 "한국어로 읽기 / Read in English" 버튼으로 연결되고 구글에도 번역본으로 등록됩니다.
4. **Save** → 1~2분 뒤 사이트에 자동 반영

### 사례 노트 추가하기

**사례 노트 (Case notes, English)** 항목에서 **New entry**를 누르면 됩니다. 한 편은 '한눈에 보기(문제·측정·선택·결과 4줄)'와 본문으로 이루어집니다.

- 이름·직업·국적 등 **개인을 알 수 있는 정보는 쓰지 않습니다.** (나이대, 방문 시기 정도만)
- **Order**는 목록 순서(1이 맨 앞), **Show on the home page**는 홈 화면에 보일 3편만 체크합니다.
- 네이버 블로그 원문 주소와 한국어 제목·요약을 넣으면 **한국어 사례 목록**(`/ko/cases/`)에 자동으로 나타나고, 눌렀을 때 네이버 원문으로 연결됩니다.
- 처방 표(Prescription table)는 선택 사항입니다. 비워 두면 표가 보이지 않습니다.
- 수치나 효과를 쓸 때는 측정 기록 그대로 쓰고, 결과를 약속하는 표현은 피합니다.

## 5단계. 구글에 등록 (도메인 연결 후 한 번)

1. **Google Search Console** (https://search.google.com/search-console) → 도메인 추가 → 소유권 확인
2. **Sitemaps** 메뉴에 `sitemap.xml` 제출 (자동 생성되어 있음)
3. **Google 비즈니스 프로필**의 웹사이트 칸에 이 홈페이지 주소 입력 — 외국인은 구글 지도로 안경원을 찾기 때문에 가장 효과가 큽니다.
4. 네이버 서치어드바이저(https://searchadvisor.naver.com)에도 사이트맵 제출하면 한국어 글이 네이버에도 노출됩니다.

---

## 이미 들어있는 것

- 영/한 홈페이지: 전문 분야, ZEISS 장비, 방문 과정, FAQ, 오시는 길, 지도
- 검사·피팅 기준 페이지(`/how-we-work/`, `/ko/how-we-work/`), 장비 설명 페이지(`/technology/`), 사례 노트(`/cases/`, 14편)
- 서비스 페이지: 누진다초점, 고도근시·난시, 프리즘·양안시, 어린이 안경·근시 진행 억제, 안경 피팅, 내 프레임에 렌즈 넣기
- 블로그 샘플 글 3편 × 2개 언어 (외국인 안경 가이드 / 누진다초점 피팅 / 시력교정술 후 안경)
- 구글 SEO: 페이지별 제목·설명, 안경원 구조화 데이터(Optician), FAQ·블로그 구조화 데이터, 영/한 hreflang, 사이트맵, RSS
- 영어 페이지 우측 하단 WhatsApp 버튼, 모바일 최적화

## 블로그 글감 추천 (외국인 장기체류자 검색어 기준)

- Blue light glasses — do they actually help? (블루라이트 안경, 정말 효과 있을까?)
- How often should you change your glasses? (안경은 얼마나 자주 바꿔야 할까?)
- Contact lenses vs glasses for long screen days
- High prescription? How to get thinner lenses
- Why do my new glasses give me a headache?
- Kids' first glasses in Korea — what parents should know
- Sunglasses with prescription for Korean summers

꾸준함이 핵심입니다. **한 달에 2편**, 영어 글 위주로 시작하세요. 유튜브(종로안경도사) 영상 내용을 글로 옮기는 것도 좋은 방법입니다.

## 디자인·문구 수정

- 홈페이지 문구: `src/_data/i18n.js` (영어·한국어 모두)
- 색상·글꼴: `src/assets/css/style.css` 맨 위
- 홈 대표 이미지: 매장 사진을 `src/images/`에 올린 뒤 `src/en/index.njk`, `src/ko/index.njk` 에 `heroImage: /images/사진이름.jpg` 한 줄 추가

## 내 컴퓨터에서 미리보기 (선택, 개발자용)

```bash
npm install
npm start   # http://localhost:8080
```
