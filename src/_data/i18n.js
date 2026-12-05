// All interface text and home-page copy, in English and Korean.
// Edit the text here; the layout picks the right language automatically.
export default {
  en: {
    langName: "English",
    home: "/",
    blogUrl: "/blog/",
    nav: { services: "Services", tech: "Technology", reviews: "Reviews", visit: "Visit", blog: "Journal", book: "Book a visit" },
    metaTitle: "English-Speaking Optician in Jongno, Seoul | Uncommon Eyewear Gran Seoul",
    metaDescription: "English-speaking optician at Jonggak Station, Seoul. Precise fitting with ZEISS i.Profiler Plus and VisuFit 1000 for progressive, high-myopia and astigmatism lenses, plus glare filter lenses. Book by WhatsApp.",
    hero: {
      eyebrow: "Optician in Jongno, Seoul · English spoken",
      title: "Glasses made properly, explained in English.",
      lead: "A licensed optician with 15 years of experience, precise ZEISS measurement, and one full hour for you. Ideal for people who live and work in Seoul and want glasses that just work.",
      cta: "Message us on WhatsApp",
      cta2: "See how a visit works"
    },
    trust: [
      { k: "15 yrs", v: "licensed optician experience" },
      { k: "4,000+", v: "progressive lens fittings" },
      { k: "5.0", v: "Google rating" },
      { k: "English", v: "consultation, start to finish" }
    ],
    why: {
      title: "Why people choose us",
      groups: [
        { h: "The optician", items: [
          { t: "15 years as an optician", d: "Making glasses since 2011." },
          { t: "4,000+ progressive lens fittings", d: "Each one followed up two weeks later to make sure you've adapted." },
          { t: "Two years at an optical shop in Shanghai", d: "I know what it's like to sort out glasses in a foreign language." }
        ]},
        { h: "The eye exam", items: [
          { t: "ZEISS i.Profiler Plus", d: "Measures higher-order aberrations — one of the causes of glare and halos at night." },
          { t: "ZEISS VISUFIT 1000", d: "A 3D scan of your face to place each lens precisely." },
          { t: "Prism & binocular vision tests", d: "To find the cause of double vision and eye strain." }
        ]},
        { h: "The fitting", items: [
          { t: "Google rating 5.0", d: "The thing customers praise most is the fit." },
          { t: "Chrome Hearts, rimless and other high-end frames", d: "20–60 minutes of careful adjustment." },
          { t: "Progressive lens trial wear", d: "Try progressives before you decide." }
        ]}
      ]
    },
    services: {
      title: "What we do best",
      lead: "Most people simply need to see clearly and comfortably. When your eyes need more than that, this is where experience counts.",
      items: [
        { t: "Progressive lenses", d: "Precise fitting for multifocal lenses, with trial wear so you can try progressives before you commit." },
        { t: "High myopia", d: "Thinner, lighter lenses and frame choices that keep strong prescriptions comfortable and good-looking." },
        { t: "Prism & binocular vision", d: "Prism lenses for eye-alignment and binocular vision problems such as double vision, eye strain or headaches." },
        { t: "After LASIK / LASEK / SMILE", d: "Glasses for residual blur, night-driving glare or new near-vision needs after refractive surgery." },
        { t: "Eye exams for glasses", d: "Detailed refraction and binocular vision checks for an accurate glasses prescription." },
        { t: "Glare filter lenses", d: "Special filter lenses that can ease glare and light sensitivity — helpful after LASIK and for people with cataract, glaucoma or retinal conditions." }
      ]
    },
    fit: {
      title: "Sharp at every angle",
      lead: "Our customers say it most often in their reviews: no blur when they look to the side, down to read, or through the edge of the lens. That comes from three things done in the right order.",
      items: [
        { n: "1", t: "A level, stable fit", d: "We adjust the temples, frame tilt and nose pads to your face first, so the glasses sit level and don't slide down during the day." },
        { n: "2", t: "Lens centre designed for that position", d: "Only then do we measure where each pupil sits behind the fitted frame, and design the optical centre of the lens to match — to the millimetre." },
        { n: "3", t: "A prescription refined to 0.01 D", d: "Your prescription is fine-tuned in 0.01-dioptre steps, not just the usual 0.25 D steps, so the result is crisp rather than “close enough”." }
      ],
      note: "This matters most for progressive lenses, high myopia and astigmatism, where a small error is easy to see."
    },
    tech: {
      title: "Measured to 0.01 D and 1 mm",
      lead: "Good lenses can still look blurry if they are measured badly. We use two ZEISS systems that are rarely found together in optical shops in Korea.",
      stats: [
        { k: "0.01 D", v: "prescription precision" },
        { k: "1 mm", v: "lens centring precision" }
      ],
      items: [
        { t: "ZEISS i.Profiler Plus", d: "Measures how your eye actually focuses light across the whole pupil — including in low light — so your prescription can be refined in 0.01 D steps beyond a standard test." },
        { t: "ZEISS VisuFit 1000", d: "A 3D camera system that measures exactly where your eyes sit behind your chosen frame, so the optical centre of each lens lines up with your pupil to within a millimetre." }
      ]
    },
    filter: {
      title: "Less glare, more comfort",
      lead: "Some eyes struggle with bright light: headlights at night, sunlight, office lighting or screens. We carry special filter lenses that cut the part of the light that causes most glare, which can make everyday vision more comfortable.",
      whoTitle: "Often helpful for people with",
      who: [
        "Glare, halos or night-driving trouble after LASIK, LASEK or SMILE",
        "Cataract (before or after surgery)",
        "Glaucoma",
        "Retinal conditions such as macular degeneration",
        "General light sensitivity or eye strain"
      ],
      disclaimer: "Filter lenses do not treat eye disease. They are a comfort aid that works alongside your eye doctor's care. We'll let you try them in the shop before you decide.",
      cta: "Ask about filter lenses"
    },
    reviews: {
      title: "What our customers say",
      lead: "Real reviews from customers who had their glasses made with us.",
      more: "Read more reviews",
      google: "Google reviews",
      naver: "Naver reviews",
      translated: "Translated from Korean"
    },
    process: {
      title: "How a visit works",
      steps: [
        { t: "Book", d: "Send us a WhatsApp message or book via Google Maps. Tell us briefly what you need." },
        { t: "Consult & test", d: "We talk through your daily life and vision, then run a full eye exam for glasses — about an hour." },
        { t: "Choose", d: "Pick a frame and lenses with clear explanations and prices, no pressure." },
        { t: "Pick up & fit", d: "Most glasses are ready in a few days. We adjust them on your face and check your vision again — and for progressives, we check in again two weeks later." }
      ]
    },
    faq: {
      title: "Questions foreigners often ask",
      items: [
        { q: "Do I need a doctor's prescription for glasses in Korea?", a: "No. In Korea, licensed opticians can test your eyes and make glasses for adults without a prescription from an eye doctor. Children aged six and under need an ophthalmologist's prescription. If we notice anything that needs a doctor, we will tell you and help you find a clinic." },
        { q: "Is the consultation really in English?", a: "Yes. The optician consults in English directly, from the eye exam through to lens selection and pick-up." },
        { q: "How long does it take to get my glasses?", a: "It depends on the lenses. Many single-vision lenses can be ready quickly; progressive and special-order lenses usually take several days. We will give you a date at your visit." },
        { q: "Can I bring my prescription from home?", a: "Yes. Bring your current glasses and any prescription you have. We compare it with our own measurements and explain any difference." },
        { q: "Can tourists get a tax refund?", a: "Short-term visitors may be eligible for a tax-free purchase. Bring your passport and ask us at checkout. Long-term residents are generally not eligible." },
        { q: "Do you take walk-ins?", a: "We are appointment-based so we can give each person enough time. Please message us first — we will do our best to fit you in." }
      ]
    },
    visit: {
      title: "Visit us",
      address: "Address",
      subway: "Subway",
      hours: "Hours",
      contact: "Contact",
      maps: "Open in Google Maps",
      naver: "Open in Naver Map",
      note: "Appointment recommended"
    },
    blog: {
      title: "Journal",
      lead: "Practical notes on eyes, lenses and getting glasses in Korea — written by your optician.",
      latest: "From the journal",
      all: "Read all articles",
      read: "Read article",
      by: "By",
      back: "All articles",
      ctaTitle: "Questions about your eyes?",
      ctaText: "Message us on WhatsApp and book an hour with the optician.",
      other: "이 글을 한국어로 읽기"
    },
    footer: {
      tag: "We know glasses.",
      rights: "All rights reserved."
    },
    waText: "Hello! I'd like to book an eye exam / glasses consultation."
  },

  ko: {
    langName: "한국어",
    home: "/ko/",
    blogUrl: "/ko/blog/",
    nav: { services: "전문 분야", tech: "검사 장비", reviews: "리뷰", visit: "오시는 길", blog: "블로그", book: "예약하기" },
    metaTitle: "종각역 안경원 | 누진다초점·고도근시·프리즘 전문 언커먼아이웨어 그랑서울점",
    metaDescription: "종각역 그랑서울 지하 1층 안경원. ZEISS i.Profiler Plus·VisuFit 1000으로 0.01D, 1mm 단위까지 맞춥니다. 누진다초점·고도근시·난시 정밀 피팅, 라식 후·백내장·녹내장 눈부심 필터렌즈. 예약제 운영.",
    hero: {
      eyebrow: "종각역 그랑서울 B1 · 예약제 안경원",
      title: "안경은 의료기기입니다. 제대로 이해하고 맞추세요.",
      lead: "15년 경력 안경사가 ZEISS 정밀 장비로 측정하고, 한 분께 1시간을 온전히 집중합니다. 누진다초점·고도근시·프리즘처럼 경험이 필요한 안경에 강합니다.",
      cta: "예약 문의하기",
      cta2: "방문 과정 보기"
    },
    trust: [
      { k: "15년", v: "안경사 경력" },
      { k: "4,000건+", v: "누진다초점 피팅" },
      { k: "5.0", v: "구글 리뷰 평점" },
      { k: "1시간", v: "예약당 전담 상담" }
    ],
    why: {
      title: "언커먼아이웨어 그랑서울점이 다른 이유",
      groups: [
        { h: "사람", items: [
          { t: "안경사 15년", d: "2011년부터 한 길" },
          { t: "누진다초점 4,000건 이상", d: "착용 2주 뒤 적응까지 확인" },
          { t: "상하이 안경원 2년", d: "외국어로 안경 맞추는 불편을 직접 겪어봄. 외국인 손님도 영어로 상담합니다." }
        ]},
        { h: "검사", items: [
          { t: "ZEISS i.Profiler Plus", d: "야간 빛번짐의 원인 중 하나인 고위수차 분석" },
          { t: "ZEISS VISUFIT 1000", d: "얼굴 3D 측정으로 렌즈 위치를 정밀하게 설계" },
          { t: "프리즘·양안시 검사", d: "복시와 눈 피로의 원인 확인" }
        ]},
        { h: "피팅", items: [
          { t: "구글 리뷰 5.0", d: "가장 많이 나온 칭찬이 \"피팅\"" },
          { t: "크롬하츠, 림리스 등 고가 프레임", d: "20~60분 정밀 조정" },
          { t: "누진다초점 체험착용", d: "써 보고 결정" }
        ]}
      ]
    },
    services: {
      title: "전문 분야",
      lead: "대부분은 '잘 보이고 편하면' 됩니다. 그 이상이 필요한 눈이라면 경험의 차이가 결과를 바꿉니다.",
      items: [
        { t: "누진다초점 렌즈", d: "정밀 피팅과 체험 착용으로, 누진을 처음 쓰시는 분도 미리 경험해 보고 결정하실 수 있습니다." },
        { t: "고도근시", d: "얇고 가벼운 렌즈와 알맞은 테 선택으로 높은 도수도 편하고 보기 좋게 맞춥니다." },
        { t: "프리즘 · 양안시 이상", d: "사시·사위, 복시, 눈의 피로와 두통 등 양안시 문제를 프리즘 렌즈로 개선합니다." },
        { t: "시력교정술 후 안경", d: "라식·라섹·스마일 후 남은 흐림, 야간 빛번짐, 근거리 불편을 안경으로 보완합니다." },
        { t: "정밀 시력검사", d: "굴절검사와 양안시 기능 검사로 정확한 안경 도수를 찾습니다." },
        { t: "눈부심 필터렌즈", d: "빛번짐과 눈부심을 줄여 주는 특수 필터렌즈. 라식·라섹 후, 백내장·녹내장·망막 질환이 있는 분께 도움이 됩니다." }
      ]
    },
    fit: {
      title: "어느 방향으로 봐도 선명하게",
      lead: "리뷰에서 가장 많이 듣는 말입니다. 옆을 볼 때도, 아래로 내려 읽을 때도, 렌즈 가장자리로 봐도 흐리지 않다는 것. 비결은 세 가지를 올바른 순서로 하는 데 있습니다.",
      items: [
        { n: "1", t: "수평이 맞고 흘러내리지 않는 피팅", d: "다리 각도, 경사각, 코받침을 얼굴에 먼저 맞춰 안경이 수평을 이루고 하루 종일 흘러내리지 않게 합니다." },
        { n: "2", t: "그 위치에 맞춘 렌즈 초점 설계", d: "피팅이 끝난 상태에서 테 안의 동공 위치를 측정하고, 렌즈의 광학 중심을 1mm 단위로 그 위치에 맞춰 설계합니다." },
        { n: "3", t: "0.01D 단위로 다듬은 도수", d: "일반적인 0.25D 단위가 아니라 0.01D 단위로 도수를 다듬어 '대충 맞는' 안경이 아니라 선명한 안경을 만듭니다." }
      ],
      note: "작은 오차도 바로 느껴지는 누진다초점, 고도근시, 난시 안경에서 특히 차이가 큽니다."
    },
    tech: {
      title: "0.01D, 1mm까지 맞추는 장비",
      lead: "좋은 렌즈도 측정이 틀리면 흐리게 보입니다. 전국에서도 함께 갖춘 곳이 드문 ZEISS 장비 두 가지를 사용합니다.",
      stats: [
        { k: "0.01D", v: "도수 정밀도" },
        { k: "1mm", v: "렌즈 중심 정밀도" }
      ],
      items: [
        { t: "ZEISS i.Profiler Plus", d: "어두운 환경을 포함해 동공 전체에서 눈이 빛을 어떻게 모으는지 분석해, 일반 검사보다 정밀하게 0.01D 단위로 도수를 다듬습니다." },
        { t: "ZEISS VisuFit 1000", d: "3D 카메라로 고르신 테 안에서 눈의 위치를 측정해, 렌즈의 광학 중심을 동공에 1mm 이내로 맞춥니다." }
      ]
    },
    filter: {
      title: "눈부심은 줄이고, 편안함은 높이고",
      lead: "야간 운전 중 헤드라이트, 햇빛, 사무실 조명이나 모니터 빛이 유독 힘든 눈이 있습니다. 눈부심을 많이 일으키는 빛을 걸러 주는 특수 필터렌즈로 일상의 시야를 더 편안하게 만들어 드립니다.",
      whoTitle: "이런 분들께 도움이 됩니다",
      who: [
        "라식·라섹·스마일 후 빛번짐, 달무리, 야간 운전 불편",
        "백내장 (수술 전·후)",
        "녹내장",
        "황반변성 등 망막 질환",
        "평소 빛에 예민하거나 눈이 쉽게 피로한 분"
      ],
      disclaimer: "필터렌즈는 눈 질환을 치료하는 것이 아니라, 안과 치료와 함께 일상의 불편을 덜어 주는 보조 도구입니다. 매장에서 직접 체험해 보신 뒤 결정하실 수 있습니다.",
      cta: "필터렌즈 상담 예약"
    },
    reviews: {
      title: "고객 리뷰",
      lead: "실제로 안경을 맞추신 분들이 남겨 주신 리뷰입니다.",
      more: "리뷰 더 보기",
      google: "구글 리뷰",
      naver: "네이버 리뷰",
      translated: "Translated from Korean"
    },
    process: {
      title: "방문 과정",
      steps: [
        { t: "예약", d: "네이버·카카오맵 예약 또는 전화로 예약해 주세요." },
        { t: "상담 · 검사", d: "생활 환경과 불편한 점을 듣고 정밀 검사를 진행합니다. 약 1시간 소요됩니다." },
        { t: "선택", d: "테와 렌즈를 충분한 설명과 함께, 부담 없이 고르실 수 있습니다." },
        { t: "수령 · 피팅", d: "완성된 안경을 얼굴에 맞게 조정하고 시력을 다시 확인합니다. 누진다초점은 2주 뒤 적응까지 확인합니다." }
      ]
    },
    faq: {
      title: "자주 묻는 질문",
      items: [
        { q: "예약 없이 방문해도 되나요?", a: "예약제로 운영하고 있어 미리 연락 주시면 기다림 없이 충분한 시간을 드릴 수 있습니다. 방문 전 연락 주시면 최대한 시간을 맞춰 드립니다." },
        { q: "누진다초점, 처음인데 적응할 수 있을까요?", a: "정밀 측정과 피팅이 적응을 크게 좌우합니다. 체험 착용으로 먼저 경험해 보시고 결정하실 수 있습니다." },
        { q: "안과 처방전이 있어야 하나요?", a: "만 6세 이하 아동을 제외하면 안경사가 직접 검사해 안경을 맞출 수 있습니다. 검사 중 안과 진료가 필요해 보이면 말씀드립니다." },
        { q: "안경 완성까지 얼마나 걸리나요?", a: "렌즈에 따라 다릅니다. 누진다초점이나 주문 렌즈는 보통 며칠이 걸리며, 방문 시 날짜를 안내해 드립니다." }
      ]
    },
    visit: {
      title: "오시는 길",
      address: "주소",
      subway: "지하철",
      hours: "영업시간",
      contact: "연락처",
      maps: "구글 지도에서 보기",
      naver: "네이버 지도에서 보기",
      note: "예약 후 방문을 권장합니다"
    },
    blog: {
      title: "블로그",
      lead: "눈과 렌즈, 안경에 대해 안경사가 직접 쓰는 이야기.",
      latest: "최근 글",
      all: "전체 글 보기",
      read: "글 읽기",
      by: "글",
      back: "전체 글",
      ctaTitle: "눈 때문에 고민이신가요?",
      ctaText: "예약하시면 안경사와 1시간 동안 충분히 상담하실 수 있습니다.",
      other: "Read this article in English"
    },
    footer: {
      tag: "We know glasses.",
      rights: "All rights reserved."
    },
    waText: "안녕하세요, 안경 상담 예약 문의드립니다."
  }
};
