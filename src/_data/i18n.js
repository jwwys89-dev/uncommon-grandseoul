// All interface text and home-page copy, in English and Korean.
// Other languages live in ./world/ (zh, zh-hant, ja, th, vi, ru, es).
import zh from "./world/zh.js";
import zhHant from "./world/zh-hant.js";
import ja from "./world/ja.js";
import th from "./world/th.js";
import vi from "./world/vi.js";
import ru from "./world/ru.js";
import es from "./world/es.js";
import worldBlog from "./world/blog.js";
// Journal texts for these languages are kept together in ./world/blog.js
const w = (code, t) => ({ ...t, ...worldBlog[code], blogUrl: `/${code}/blog/`, nav: { ...t.nav, blog: worldBlog[code].blog.title } });
// Edit the text here; the layout picks the right language automatically.
export default {
  en: {
    langName: "English",
    home: "/",
    blogUrl: "/blog/",
    nav: { help: "Services", how: "How we work", cases: "Case notes", reviews: "Reviews", videos: "Videos", blog: "Journal", visit: "Find us", book: "Book a visit" },
    dirUrl: "/directions/",
    howUrl: "/how-we-work/",
    techUrl: "/technology/",
    casesUrl: "/cases/",
    metaTitle: "English-Speaking Optician in Seoul",
    metaDescription: "Eye exams, glasses and progressive lens fitting in English at Jonggak Station.",

    hero: {
      eyebrow: "Jonggak Station · Gran Seoul B1",
      title: "English-speaking optician in central Seoul",
      name: "Uncommon Eyewear Gran Seoul",
      lead: "Eye exams, lens advice, fitting and follow-up — all explained in English. We listen to what bothers you, measure precisely, and finish your glasses to fit your face.",
      note: "Booking recommended · precise eye exams",
      cta: "Book an eye exam",
      links: { visit: "Location & hours", wa: "Message on WhatsApp", video: "Watch our videos — English subtitles" },
      facts: [
        { k: "Google reviews", v: "5.0" },
        { k: "Experience", v: "16th year as an optician · 5,000+ progressive lens fittings" },
        { k: "Equipment", v: "ZEISS i.Profiler plus · ZEISS VISUFIT 1000" }
      ],
      photoCaption: "Gran Seoul B1 · Jonggak Station, Line 1"
    },

    help: {
      eyebrow: "Services · Booking",
      title: "How can we help?",
      lead: "Choose what you need. Each one can be booked online or by WhatsApp.",
      more: "Read more",
      book: "Book",
      items: [
        { t: "Eye exam & lens advice", d: "We look at your blur, eye strain and daily routine, then recommend the prescription and lenses that suit you.", link: "/eye-exam-seoul/" },
        { t: "Glasses fitting", d: "Sliding glasses, pressure on the nose or behind the ears — we adjust width, nose pads and temples to your face.", link: "/glasses-adjustment-seoul/" },
        { t: "Glare filter lenses", d: "For glare and light sensitivity after LASIK, or with cataract, glaucoma or retinal conditions.", link: "#filter" }
      ],
      all: "All specialties"
    },

    specialties: {
      title: "Our specialties",
      items: [
        { t: "Progressive lenses", d: "Precise fitting, trial wear before you decide, and a check-in two to three weeks later." },
        { t: "High myopia", d: "Thinner, lighter lenses and frames that keep strong prescriptions comfortable." },
        { t: "Astigmatism", d: "Accurate axis and centring so vision stays sharp at every angle." },
        { t: "Prism & binocular vision", d: "For double vision, eye strain and headaches caused by eye alignment." },
        { t: "After LASIK / LASEK / SMILE", d: "Glasses for residual blur, night glare or new near-vision needs." },
        { t: "High-end frame fitting", d: "Chrome Hearts, rimless and other premium frames — 20 to 60 minutes of careful adjustment." }
      ]
    },

    faq: {
      eyebrow: "Before your visit",
      title: "Questions foreigners often ask",
      items: [
        { q: "Do I need a doctor's prescription for glasses in Korea?", a: "No. In Korea, licensed opticians can test your eyes and make glasses for adults without a prescription from an eye doctor. Children aged six and under need an ophthalmologist's prescription. If we notice anything that needs a doctor, we will tell you." },
        { q: "Where can I find an English-speaking optician in Seoul?", a: "Uncommon Eyewear Gran Seoul, connected underground to Jonggak Station (Line 1) in Jongno, central Seoul. The licensed optician runs the eye exam, lens consultation and fitting himself, in English." },
        { q: "Is the consultation really in English?", a: "Yes. The optician consults in English directly, from the eye exam through to lens selection and pick-up." },
        { q: "Can I walk in without a booking?", a: "Yes, walk-ins are welcome. Booking ahead is recommended so we can set aside enough time for you — book online or message us first. If you arrive without a booking, we will do our best to fit you in." },
        { q: "How long does it take to get my glasses?", a: "Single-vision glasses are ready the same day. Progressive lenses take as little as 48 hours; special tints or coatings, and very strong prescriptions, can take longer. We give you a date at your visit. You can pick them up at the shop or have them sent by courier within Korea." },
        { q: "Is parking available?", a: "Yes, in the Gran Seoul car park. The first hour is free for every visitor; after that it is paid. Let us know in the shop and we will register your car.", url: "/directions/#parking", link: "Directions from the car park" },
        { q: "What glasses frames do you sell?", a: "We carry frames from our own family of brands. You can browse the designs on each brand's website before you come. If you have a particular model in mind, ask us first and we'll check whether it is in the shop.", brands: true },
        { q: "I have a frame I didn't buy from you, such as Gentle Monster. Can you make the lenses and fit it?", a: "Of course. We check the frame's structure and condition first. You don't need a prescription: we test your eyes and work out an accurate one here (children aged six and under need an eye doctor's prescription). If you have a prescription, bring it, and if you would like your eyes tested once more anyway, we are happy to do it. We then adjust the frame to your face in fine steps, so it neither slides down nor grips too tightly. It is probably a fitting you haven't experienced at any other optician in the world. The eye exam and fitting are free when you buy lenses from us. To see exactly what a glasses fitting is:", url: "https://youtu.be/Es-uJSFeT3U", link: "watch this video (English subtitles)" },
        { q: "Do you adjust glasses bought somewhere else?", a: "Yes, including high-end and rimless frames such as Chrome Hearts and LINDBERG. Fitting is free with lenses bought from us; for frames bought elsewhere there is a fitting fee." },
        { q: "Can I bring my prescription from home?", a: "Yes. Bring your current glasses and any prescription you have. We use them as a reference, measure your eyes again and explain any difference — a prescription from abroad often doesn't match the glasses you actually wear." },
        { q: "Progressive lenses never worked for me. Can you help?", a: "Often the cause is measurement or fit rather than the lens itself — a distance prescription that was never fully corrected, a frame sitting in the wrong place, or a design that doesn't suit how you work. We start from scratch: your old pair is measured, you try several designs, and the frame is fitted before the lenses are made. We can't promise adaptation, and we'll tell you honestly if progressives aren't right for your day." },
        { q: "Can you put prescription lenses in smart glasses such as Ray-Ban Meta?", a: "We have done it, but every model is different and the electronics limit how the frame can be handled. Message us the model and your prescription first and we'll tell you what is possible before you pay for anything. It is also worth asking the maker how third-party lenses affect your warranty." },
        { q: "My child is short-sighted. Do you offer myopia control lenses?", a: "Yes. We fit myopia-control lenses such as ZEISS MyoCare and can explain how the other main designs compare. On average they slow progression; they do not stop it, and results vary. We test children from age 7; Korean law requires an eye doctor's prescription for ages 6 and under. See our children's glasses page for the evidence." },
        { q: "Do blue-light lenses reduce eye strain?", a: "The best evidence so far says probably not: a 2023 Cochrane review of 17 trials found that blue-light filtering lenses may not reduce eye strain from computer work. If you like the look or the filtered colour, we can make them. If your eyes are tired by the end of the day, a focusing and prescription check is a better first step." },
        { q: "When should I see an eye doctor instead?", a: "Please see an eye doctor first — the same day for sudden flashes, a shower of new floaters or a dark curtain across your vision — if your vision drops suddenly, if you have eye pain with redness or headache, if straight lines look bent, or if you have new double vision. We test eyes for glasses; we don't diagnose or treat eye disease." },
        { q: "Can tourists get a tax refund?", a: "Short-term visitors can buy tax-free; we give you the paperwork at checkout and you claim the refund at the airport. Long-term residents are generally not eligible." }
      ]
    },

    exam: {
      eyebrow: "Uncommon eye examination",
      title: "Good glasses start with listening",
      lead: "We hear how you live and work, examine your eyes, make sure you understand the results, and then finish your glasses to fit your face.",
      more: "How we work: our standards for every visit",
      stats: [ { k: "1:1", v: "one optician, start to finish" }, { k: "5 steps", v: "from consultation to follow-up" } ],
      steps: [
        { tag: "Listen", t: "We listen first", d: "Your work, hobbies, screens, driving — and what bothers you about your current glasses." },
        { tag: "Examine", t: "We examine carefully", d: "A wavefront scan as a starting point, then your prescription refined with you — plus binocular balance, focusing and eye alignment." },
        { tag: "Choose", t: "We choose together", d: "We explain the results and suggest lenses and frames for your daily life." },
        { tag: "Fit", t: "We fit it to your face", d: "Frame adjusted level and stable first, then each pupil measured in 3D inside the frame you chose." },
        { tag: "Care", t: "We keep checking", d: "Final vision check at pick-up. Progressive wearers get a check-in after two to three weeks." }
      ]
    },

    why: {
      eyebrow: "Why us",
      title: "Why people choose us",
      groups: [
        { h: "The optician", items: [
          { t: "16th year as an optician", d: "Making glasses since 2011." },
          { t: "5,000+ progressive lens fittings", d: "Each one followed up two to three weeks later to make sure you've adapted." },
          { t: "Worked at an optical shop in Shanghai", d: "While studying Chinese (2014–2016) — I know what it's like to sort out glasses in a foreign language." }
        ]},
        { h: "The eye exam", items: [
          { t: "Your old glasses, measured first", d: "We compare the new result with what you wear now and explain every difference." },
          { t: "ZEISS i.Profiler plus", d: "A wavefront scan of up to 1,500 points per eye — a detailed starting point that we then confirm with you." },
          { t: "Prism & binocular vision tests", d: "To see how your two eyes work together, which can explain eye strain, headaches and double vision." }
        ]},
        { h: "The fitting", items: [
          { t: "Google rating 5.0", d: "The thing customers praise most is the fit." },
          { t: "ZEISS VISUFIT 1000", d: "Nine cameras measure where each pupil sits in the frame you chose." },
          { t: "Chrome Hearts, rimless and other high-end frames", d: "20–60 minutes of careful adjustment." }
        ]}
      ],
      more: "How we work"
    },

    precision: {
      eyebrow: "Measured, not guessed",
      title: "Sharp at every angle",
      lead: "Customers say it most often in their reviews: no blur when they look to the side, down to read, or through the edge of the lens. It comes from doing three things in the right order.",
      stats: [ { k: "Up to 1,500", v: "wavefront points per eye · ZEISS i.Profiler plus" }, { k: "9 cameras", v: "3D frame measurement · ZEISS VISUFIT 1000" } ],
      items: [
        { t: "A level, stable fit", d: "Temples, frame tilt and nose pads are adjusted to your face first, so the glasses sit level and don't slide down." },
        { t: "Lens position measured on your face", d: "ZEISS VISUFIT 1000 captures where each pupil sits behind the fitted frame in one 3D shot, and the lenses are ordered from those measurements." },
        { t: "A prescription confirmed with you", d: "The wavefront scan is a detailed starting point; the final prescription is refined step by step with you. For ZEISS custom lenses it can be fine-tuned further with wavefront data (ZEISS i.Scription)." }
      ],
      note: "This matters most for progressive lenses, high myopia and astigmatism, where a small error is easy to see.",
      more: "What each instrument can and can't do"
    },

    filter: {
      eyebrow: "Glare filter lenses",
      title: "Less glare, more comfort",
      lead: "Headlights at night, sunlight, office lighting or screens can be hard on some eyes. Our special filter lenses cut the part of light that causes most glare, which can make everyday vision more comfortable.",
      whoTitle: "Often helpful for people with",
      who: [
        "Glare, halos or night-driving trouble after LASIK, LASEK or SMILE",
        "Cataract (before or after surgery)",
        "Glaucoma",
        "Retinal conditions such as macular degeneration",
        "General light sensitivity or eye strain"
      ],
      disclaimer: "Filter lenses do not treat eye disease. They are a comfort aid that works alongside your eye doctor's care. You can try them in the shop before you decide.",
      cta: "Ask about filter lenses"
    },

    cases: {
      eyebrow: "Case notes",
      title: "Real situations, explained",
      lead: "Why one pair of glasses worked when another didn't: what I measured, what we chose and what happened. Identifying details are removed.",
      all: "All case notes",
      back: "All case notes",
      from: "Case from",
      indexTitle: "Case notes",
      indexLead: "Short write-ups of real visits: the problem, what I measured, what we chose and why. They show how decisions are made; they are not a promise of the same result for you.",
      glance: { problem: "The problem", measured: "What I measured", chose: "What we chose", result: "What happened" },
      rx: "Prescription (anonymised)",
      foot: "Names and identifying details have been removed. Every pair of eyes is different, so this is an illustration of how we work, not a promise of the same result. Opticians do not diagnose eye disease; where an eye doctor was involved, they stayed in charge.",
      original: "Read the original Korean post on Naver",
      read: "Read the case",
      how: "How these are written",
      howText: "Each note is based on a real visit. I change or leave out anything that could identify the customer, keep the measurements as recorded, and say where a result is uncertain."
    },
    svc: {
      home: "Home",
      answer: "Short answer",
      visit: "Visit us",
      hours: "Hours",
      language: "Language",
      langValue: "English, Korean & basic Chinese",
      book: "Book an eye exam",
      faq: "Frequently asked questions",
      related: "Related",
      cases: "Case notes",
      casesLead: "Real situations that show how this works in practice.",
      scope: "We are opticians: we test your eyes for glasses and fit them. We don't diagnose or treat eye disease — if something needs a doctor, we'll tell you."
    },
    topics: {
      eyebrow: "What's bothering you?",
      title: "Start from your question",
      lead: "The same blur can have different causes. Pick the topic closest to what you're experiencing and read what your optician has written about it.",
      count: "articles",
      count1: "article",
      caseCount: "case notes",
      caseCount1: "case note",
      soon: "Coming soon",
      items: [
        { key: "story", t: "About your optician", d: "Who I am, and why I take this work so seriously" },
        { key: "guide", t: "Getting glasses in Korea", d: "Prescriptions, eye exams, timing and costs for foreigners" },
        { key: "exam", t: "Eye exams", d: "What we measure, and why vision and prescription are different" },
        { key: "fitting", t: "Fitting", d: "Sliding frames, nose-pad marks, pain behind the ears" },
        { key: "progressive", t: "Progressive lenses", d: "Adapting, office lenses and choosing a frame" },
        { key: "myopia", t: "High myopia & astigmatism", d: "Thinner lenses and blur at the edges" },
        { key: "binocular", t: "Prism & binocular vision", d: "Double vision, eye strain and headaches" },
        { key: "surgery", t: "After surgery & eye health", d: "Glasses after LASIK, cataract and glare" }
      ]
    },

    reviews: {
      eyebrow: "Reviews",
      title: "What our customers say",
      lead: "Real reviews from customers who had their glasses made with us.",
      google: "Google reviews",
      naver: "Naver reviews",
      translated: "Translated from Korean",
      original: "See the original review (Korean screenshot)",
      serviceLead: "Real Naver reviews from customers who came for this service, translated from Korean."
    },

    visit: {
      eyebrow: "Visit · Booking",
      title: "Booking ahead is recommended — walk-ins are welcome",
      lead: "Bring your current glasses and any questions — it helps us help you.",
      address: "Address",
      hours: "Hours",
      time: "Time needed",
      timeValue: "Precise exam and consultation, never rushed",
      parking: "Parking",
      parkingValue: "First hour free, paid after that",
      contact: "Contact",
      maps: "Google Maps",
      naver: "Naver Map",
      dirBtn: "Directions (photos)",
      bookExam: "Book an eye exam",
      wa: "WhatsApp",
      call: "Call"
    },

    blog: {
      eyebrow: "Journal",
      title: "Journal",
      lead: "Practical notes on eyes, lenses and getting glasses in Korea — written by your optician.",
      latest: "From the journal",
      all: "All articles",
      read: "Read",
      by: "By",
      back: "All articles",
      allTopics: "All",
      ctaTitle: "Questions about your eyes?",
      ctaText: "Book a visit with the optician — in English.",
      other: "이 글을 한국어로 읽기"
    },
    about: {
      eyebrow: "Your optician",
      title: "My father's eyes",
      quote: "An eye exam is not just a technique to me. It is care, trust and responsibility. When I look at your eyes, I always think of my father.",
      body: "My father lost the sight in one eye to diabetes, and with it, much of his will to live. That is when I understood that losing your sight shakes everything — your balance, your dignity, the way you see yourself. It's why I fit every pair of glasses as carefully as I can.",
      name: "Won Yong-sun",
      role: "Licensed optician · Uncommon Eyewear Gran Seoul",
      cta: "Read my story",
      photoAlt: "Optician Won Yong-sun standing next to his father in a sunflower field",
      photoCaption: "With my father, 2008"
    },
    videos: {
      eyebrow: "Watch",
      title: "See how we work, on YouTube",
      lead: "Videos from the shop on fitting, progressive lenses and eye exams. Spoken in Korean, with English subtitles.",
      read: "Read in English",
      channel: "Visit our YouTube channel"
    },
    photos: {
      examRoom: "Exam room — ZEISS VISUFIT 1000 and i.Profiler plus",
      iprofiler: "ZEISS i.Profiler plus",
      measure: "Measuring frame position on the face",
      lindberg: "Fine-tuning a rimless LINDBERG frame",
      galleryEyebrow: "Inside the shop",
      galleryTitle: "A quiet space for an unhurried visit",
      interior: "Frame gallery",
      consultation: "Consultation and fitting desk"
    },
    footer: { tag: "We know glasses.", rights: "All rights reserved.", services: "Services", about: "About" },
    waText: "Hello! I'd like to book an eye exam / glasses consultation."
  },

  ko: {
    langName: "한국어",
    home: "/ko/",
    blogUrl: "/ko/blog/",
    nav: { help: "서비스", how: "검사·피팅 기준", cases: "사례 노트", reviews: "리뷰", blog: "블로그", visit: "오시는 길", book: "방문 예약" },
    dirUrl: "/ko/directions/",
    howUrl: "/ko/how-we-work/",
    techUrl: "/ko/how-we-work/#equipment",
    casesUrl: "/ko/cases/",
    metaTitle: "서울 다초점·고도근시 안경 | 언커먼아이웨어 그랑서울점",
    metaDescription: "서울 종각역 그랑서울 지하 1층 안경원. 누진다초점·고도근시·난시·프리즘 안경을 꼼꼼히 측정하고 얼굴에 맞게 피팅합니다.",

    hero: {
      eyebrow: "종각역 그랑서울 지하 1층",
      title: "다초점·고도근시 안경 피팅 전문",
      name: "언커먼아이웨어 그랑서울점",
      sub: "서울 안경원 · 언커먼아이웨어 그랑서울점",
      lead: "시력검사·렌즈 상담부터 피팅과 사후관리까지. 생활 속 불편을 듣고, 정밀하게 측정해, 얼굴에 맞게 안경을 완성합니다.",
      note: "예약 권장 · 정밀 시력검사",
      cta: "시력검사·안경 상담 예약",
      links: { visit: "위치·영업시간", wa: "카카오톡으로 먼저 물어보기", call: "전화로 먼저 물어보기" },
      facts: [
        { k: "구글 리뷰", v: "5.0" },
        { k: "경력", v: "16년 차 안경사 · 누진다초점 5,000건 이상" },
        { k: "장비", v: "ZEISS i.Profiler plus · ZEISS VISUFIT 1000" }
      ],
      photoCaption: "그랑서울 지하 1층 · 1호선 종각역"
    },

    help: {
      eyebrow: "서비스 · 예약",
      title: "어떤 도움이 필요하세요?",
      lead: "방문 목적에 맞는 안내를 살펴보고 예약하실 수 있습니다.",
      more: "안내",
      book: "예약",
      items: [
        { t: "시력검사·렌즈 상담", d: "흐린 시야와 눈의 피로, 생활 환경을 살피고 검사 결과에 맞는 도수와 렌즈를 상담합니다.", link: "#exam" },
        { t: "안경 피팅", d: "흘러내림, 코·귀 뒤 눌림을 살피고 프레임 폭·코받침·다리를 얼굴에 맞게 조정합니다.", link: "#why" },
        { t: "눈부심 필터렌즈", d: "라식 후, 백내장·녹내장·망막 질환으로 인한 눈부심과 빛 예민함에 도움이 됩니다.", link: "#filter" }
      ],
      all: "전문 분야 전체"
    },

    specialties: {
      title: "전문 분야",
      items: [
        { t: "누진다초점 렌즈", d: "정밀 피팅과 체험 착용, 착용 2~3주 뒤 적응까지 확인합니다." },
        { t: "고도근시", d: "얇고 가벼운 렌즈와 알맞은 테로 높은 도수도 편하게." },
        { t: "난시", d: "정확한 축과 중심 맞춤으로 어느 방향으로 봐도 선명하게." },
        { t: "프리즘 · 양안시 이상", d: "복시, 눈 피로, 두통 등 양안시 문제를 프리즘 렌즈로 개선합니다." },
        { t: "시력교정술 후 안경", d: "라식·라섹·스마일 후 남은 흐림, 야간 빛번짐, 근거리 불편을 보완합니다." },
        { t: "고가 프레임 피팅", d: "크롬하츠, 림리스 등 고가 프레임 20~60분 정밀 조정." }
      ]
    },

    faq: {
      eyebrow: "방문 준비",
      title: "방문 전 궁금한 점",
      items: [
        { q: "예약 없이 방문해도 되나요?", a: "네, 예약 없이 방문하셔도 됩니다. 다만 미리 예약하시거나 연락 주시면 기다림 없이 충분한 시간을 드릴 수 있어 예약을 권장드립니다. 예약 없이 오신 경우에도 최대한 시간을 맞춰 드립니다." },
        { q: "안경은 언제 받을 수 있나요?", a: "단초점 렌즈는 당일 완성되고, 누진다초점은 가장 빠르면 48시간 이내에 받으실 수 있습니다. 특수 착색·코팅이나 도수가 아주 높은 경우는 더 걸릴 수 있습니다. 완성된 안경은 매장에서 받으시거나 택배로 받으실 수 있습니다." },
        { q: "주차할 수 있나요?", a: "네, 그랑서울 주차장을 이용하시면 됩니다. 방문하신 모든 손님께 1시간 무료이며, 이후는 유료입니다. 매장에서 차량을 등록해 드립니다.", url: "/ko/directions/#parking", link: "주차장에서 오시는 길" },
        { q: "누진다초점, 처음인데 적응할 수 있을까요?", a: "정밀 측정과 피팅이 적응을 크게 좌우합니다. 체험 착용으로 먼저 경험해 보시고 결정하실 수 있고, 착용 2~3주 뒤 적응까지 확인합니다. 적응에는 개인차가 있습니다." },
        { q: "예전에 누진다초점이 어지러워 포기했는데 다시 할 수 있을까요?", a: "원인이 렌즈보다 측정과 피팅인 경우가 많습니다. 처음부터 다시 측정하고, 체험 착용으로 여러 설계를 비교하고, 렌즈를 만들기 전에 피팅을 먼저 합니다. 적응을 장담할 수는 없고, 생활에 누진이 맞지 않으면 솔직히 말씀드립니다." },
        { q: "안과 처방전이 있어야 하나요?", a: "만 6세 이하 아동을 제외하면 안경사가 직접 검사해 안경을 맞출 수 있습니다. 검사 중 안과 진료가 필요해 보이면 말씀드립니다." },
        { q: "어떤 안경테를 판매하나요?", a: "언커먼아이웨어와 자매 브랜드의 안경테를 판매합니다. 아래 브랜드 홈페이지에서 디자인을 미리 살펴보실 수 있습니다. 찾으시는 모델이 있으면 방문 전에 문의해 주세요. 매장에 있는지 확인해 드립니다.", brands: true },
        { q: "다른 곳에서 산 안경테도 안경렌즈와 피팅이 가능한가요?", a: "당연히 가능합니다. 처방전이 없어도 저희 안경원에서 정확한 도수를 맞춰 드립니다(만 6세 이하는 안과 처방 필요). 처방전이 있으면 가져오세요. 처방전이 있더라도 시력검사를 한 번 더 원하시면 당연히 도와드립니다. 테의 구조와 상태를 먼저 확인한 뒤, 흘러내리거나 너무 조이지 않도록 얼굴에 맞게 세밀하게 피팅해 드립니다. 아마 전 세계 어느 안경원에서도 받아 보지 못한 피팅일 겁니다. 안경 피팅이 무엇인지 정확히 알고 싶으시면 영상을 참고해 주세요.", url: "https://youtu.be/Es-uJSFeT3U", link: "안경 피팅 영상 보기" },
        { q: "다른 곳에서 산 안경도 피팅만 받을 수 있나요?", a: "네. 크롬하츠·린드버그 같은 고가 프레임과 무테 프레임도 조정합니다. 저희에게서 렌즈를 맞추시면 피팅은 무료이고, 다른 곳에서 구입한 프레임만 피팅하실 때는 국산 프레임·선글라스 3만 원, 수입 프레임 5만 원입니다." },
        { q: "해외에서 받은 처방전이나 예전 안경도 상담이 되나요?", a: "네. 지금 쓰는 안경과 처방전을 가져오시면 참고 자료로 보고 다시 측정해, 달라진 점을 설명드립니다. 오래되었거나 해외에서 받은 처방은 실제로 쓰는 안경과 다른 경우가 많습니다." },
        { q: "아이 근시 진행 억제 렌즈도 가능한가요?", a: "ZEISS 마이오케어 등 근시 진행 억제 렌즈를 제작하고, 다른 설계와의 차이도 설명드립니다. 평균적으로 진행을 늦추는 것이지 멈추는 것은 아니며 개인차가 있습니다. 만 7세부터 검사하고, 만 6세 이하는 법에 따라 안과 처방이 필요합니다." },
        { q: "블루라이트 차단 렌즈가 눈 피로에 도움이 되나요?", a: "2023년 코크란 체계적 문헌고찰(임상시험 17편)은 컴퓨터 작업 중 눈 피로를 줄이지 못할 수 있다고 정리했습니다. 색감이나 취향에 따라 원하시면 제작해 드리지만, 눈이 쉽게 피곤하다면 조절력과 도수 검사가 먼저입니다." },
        { q: "안경 구입비, 연말정산은 어떻게 하나요?", a: "먼저 홈택스 연말정산 간소화 서비스에서 구매 내역을 확인해 주세요. 조회되지 않으면 카카오톡 상담으로 신청해 주시면 이메일로 보내드립니다.", url: "/ko/year-end-tax/", link: "연말정산 안내 보기" },
        { q: "안과에 먼저 가야 하는 경우는 언제인가요?", a: "번쩍임이나 날파리가 갑자기 많이 보이거나 시야 일부가 가려 보이면 당일 안과 진료를 권합니다. 시력이 갑자기 떨어졌을 때, 눈 통증과 심한 충혈·두통이 함께 있을 때, 직선이 휘어 보일 때, 새로 복시가 생겼을 때도 안과가 먼저입니다. 안경사는 진단이나 치료를 하지 않습니다." }
      ]
    },

    exam: {
      eyebrow: "Uncommon eye examination",
      title: "좋은 안경은 충분히 듣는 데서 시작됩니다",
      lead: "생활 환경을 듣고, 눈의 상태를 검사하고, 결과를 함께 이해한 뒤 얼굴에 맞춰 완성합니다.",
      more: "검사·피팅 기준 자세히 보기",
      stats: [ { k: "1:1", v: "안경사 한 명이 처음부터 끝까지" }, { k: "5단계", v: "상담부터 사후관리까지" } ],
      steps: [
        { tag: "Listen", t: "먼저 듣습니다", d: "직업과 취미, 화면 사용, 운전, 지금 안경의 불편한 점을 충분히 듣습니다." },
        { tag: "Examine", t: "꼼꼼히 검사합니다", d: "파면 측정으로 출발점을 잡고, 도수는 함께 확인하며 다듬습니다. 양안 균형, 조절력, 눈의 정렬까지 봅니다." },
        { tag: "Choose", t: "함께 고릅니다", d: "결과를 설명하고 생활에 맞는 렌즈와 프레임을 제안합니다." },
        { tag: "Fit", t: "얼굴에 맞춥니다", d: "먼저 수평과 착용감을 맞춘 뒤, 고르신 프레임을 쓴 상태에서 동공 위치를 3D로 측정합니다." },
        { tag: "Care", t: "계속 살핍니다", d: "수령 시 시력을 다시 확인하고, 누진다초점은 2~3주 뒤 적응까지 확인합니다." }
      ]
    },

    why: {
      eyebrow: "Why us",
      title: "언커먼아이웨어 그랑서울점이 다른 이유",
      groups: [
        { h: "사람", items: [
          { t: "16년 차 안경사", d: "2011년부터 한 길" },
          { t: "누진다초점 5,000건 이상", d: "착용 2~3주 뒤 적응까지 확인" },
          { t: "상하이 안경원 근무", d: "어학당을 다니며 일한 2014~2016년. 외국어로 안경 맞추는 불편을 직접 겪어봤고, 외국인 손님도 영어로 상담합니다." }
        ]},
        { h: "검사", items: [
          { t: "지금 쓰는 안경부터 측정", d: "새 결과와 비교해 달라진 점을 하나씩 설명드립니다" },
          { t: "ZEISS i.Profiler plus", d: "눈 한 쪽당 최대 1,500점의 파면 측정으로 출발점을 잡고, 결과는 함께 확인합니다" },
          { t: "프리즘·양안시 검사", d: "두 눈이 함께 일하는 방식을 확인합니다. 눈 피로, 두통, 복시와 관련될 수 있습니다" }
        ]},
        { h: "피팅", items: [
          { t: "구글 리뷰 5.0", d: "가장 많이 나온 칭찬이 \"피팅\"" },
          { t: "ZEISS VISUFIT 1000", d: "카메라 9대로 고른 프레임 안의 동공 위치를 측정" },
          { t: "크롬하츠, 림리스 등 고가 프레임", d: "20~60분 정밀 조정" }
        ]}
      ],
      more: "검사·피팅 기준 보기"
    },

    precision: {
      eyebrow: "Precision",
      title: "어느 방향으로 봐도 선명하게",
      lead: "리뷰에서 가장 많이 듣는 말입니다. 옆을 볼 때도, 아래로 내려 읽을 때도, 렌즈 가장자리로 봐도 흐리지 않다는 것. 비결은 세 가지를 올바른 순서로 하는 데 있습니다.",
      stats: [ { k: "최대 1,500점", v: "눈 한 쪽당 파면 측정 · ZEISS i.Profiler plus" }, { k: "카메라 9대", v: "3D 착용 측정 · ZEISS VISUFIT 1000" } ],
      items: [
        { t: "수평이 맞고 흘러내리지 않는 피팅", d: "다리 각도, 경사각, 코받침을 얼굴에 먼저 맞춰 안경이 수평을 이루고 흘러내리지 않게 합니다." },
        { t: "착용한 상태에서 측정한 렌즈 위치", d: "ZEISS VISUFIT 1000이 피팅된 테 안의 동공 위치를 3D로 한 번에 측정하고, 렌즈는 그 값으로 주문합니다." },
        { t: "함께 확인하는 도수", d: "파면 측정은 상세한 출발점일 뿐, 최종 도수는 함께 단계적으로 다듬습니다. ZEISS 맞춤 렌즈는 파면 데이터를 반영해 더 세밀하게 다듬을 수 있습니다(ZEISS i.Scription)." }
      ],
      note: "작은 오차도 바로 느껴지는 누진다초점, 고도근시, 난시 안경에서 특히 차이가 큽니다.",
      more: "장비가 무엇을 재고, 무엇은 못 하는지"
    },

    filter: {
      eyebrow: "눈부심 필터렌즈",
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

    cases: {
      eyebrow: "사례 노트",
      title: "실제로 이렇게 판단했습니다",
      lead: "같은 도수인데 어떤 안경은 되고 어떤 안경은 안 됐을까. 무엇을 재고, 무엇을 골랐고, 어떻게 됐는지 정리했습니다. 개인을 알 수 있는 정보는 뺐습니다.",
      all: "사례 전체 보기",
      back: "사례 전체",
      from: "사례 시기",
      indexTitle: "사례 노트",
      indexLead: "실제 방문 사례를 짧게 정리했습니다. 어떤 불편이 있었고, 무엇을 측정했고, 무엇을 왜 골랐는지 보여 드리기 위한 글이며, 같은 결과를 약속하는 글은 아닙니다. 아래 카드를 누르면 네이버 블로그 원문으로 이어집니다.",
      glance: { problem: "불편", measured: "측정한 것", chose: "선택한 것", result: "결과" },
      rx: "도수 (개인정보 제외)",
      foot: "개인을 알 수 있는 정보는 뺐습니다. 눈은 사람마다 달라 같은 결과를 약속하지 않습니다. 안경사는 눈 질환을 진단하지 않으며, 안과 진료가 있는 경우 안과가 주도합니다.",
      original: "네이버 블로그 원문 읽기",
      read: "원문 읽기",
      how: "사례를 쓰는 기준",
      howText: "실제 방문을 바탕으로 쓰되, 고객을 알아볼 수 있는 정보는 바꾸거나 뺍니다. 측정값은 기록 그대로 쓰고, 확실하지 않은 부분은 그렇다고 적습니다."
    },
    svc: {
      home: "홈",
      answer: "요약",
      visit: "방문 안내",
      hours: "영업시간",
      language: "언어",
      langValue: "한국어·영어",
      book: "시력검사·상담 예약",
      chat: "카카오톡으로 문의",
      faq: "자주 묻는 질문",
      related: "관련 글",
      cases: "사례 노트",
      casesLead: "실제 사례로 보는 판단 과정입니다.",
      scope: "안경사는 안경을 위한 시력검사와 피팅을 하며, 눈 질환을 진단하거나 치료하지 않습니다. 진료가 필요해 보이면 말씀드립니다."
    },
    topics: {
      eyebrow: "어떤 불편이세요",
      title: "고민에서 출발하는 갈래",
      lead: "같은 흐림도 원인이 다릅니다. 지금 겪는 불편에 가까운 갈래를 고르면 안경사가 정리한 글로 이어집니다.",
      count: "편",
      count1: "편",
      caseCount: "건",
      caseCount1: "건",
      soon: "준비 중",
      items: [
        { key: "story", t: "안경사 이야기", d: "제가 어떤 사람이고, 왜 이 일에 진심인지" },
        { key: "guide", t: "처음 안경 맞추기", d: "처방전, 검사 과정, 소요 시간" },
        { key: "exam", t: "시력검사", d: "무엇을 재는지, 시력과 도수는 어떻게 다른지" },
        { key: "fitting", t: "피팅", d: "흘러내림, 코받침 자국, 귀 뒤 통증" },
        { key: "progressive", t: "누진다초점", d: "적응, 중근용 렌즈, 테 고르기" },
        { key: "myopia", t: "고도근시 · 난시", d: "얇은 렌즈, 가장자리 흐림" },
        { key: "binocular", t: "프리즘 · 양안시", d: "복시, 눈 피로, 두통" },
        { key: "surgery", t: "수술 후 · 눈 건강", d: "라식·백내장 이후 안경, 눈부심" }
      ]
    },

    reviews: {
      eyebrow: "리뷰",
      title: "고객 리뷰",
      lead: "실제로 안경을 맞추신 분들이 남겨 주신 리뷰입니다.",
      google: "구글 리뷰",
      naver: "네이버 리뷰",
      translated: "Translated from Korean",
      original: "리뷰 원문 캡처 보기",
      serviceLead: "이 서비스를 받으신 분들이 네이버에 남겨 주신 실제 리뷰입니다."
    },

    visit: {
      eyebrow: "방문 · 예약",
      title: "예약을 권장드리며, 예약 없이 방문하셔도 됩니다",
      lead: "현재 사용 중인 안경과 궁금한 점을 준비해 주시면 상담에 도움이 됩니다.",
      address: "주소",
      hours: "시간",
      time: "소요",
      timeValue: "서두르지 않는 정밀 검사·상담",
      parking: "주차",
      parkingValue: "1시간 무료, 이후 유료 (매장에서 차량 등록)",
      contact: "연락처",
      maps: "구글 지도",
      naver: "네이버 지도",
      dirBtn: "찾아오시는 길 (사진)",
      bookExam: "검사·상담 예약",
      wa: "WhatsApp",
      kakao: "카카오톡 채널 문의",
      chat: "채팅",
      call: "전화 상담"
    },

    blog: {
      eyebrow: "블로그",
      title: "블로그",
      lead: "눈과 렌즈, 안경에 대해 안경사가 직접 쓰는 이야기.",
      latest: "최근 글",
      all: "전체 글 보기",
      read: "읽기",
      by: "글",
      back: "전체 글",
      allTopics: "전체",
      ctaTitle: "눈 때문에 고민이신가요?",
      ctaText: "예약하시면 안경사와 충분히 상담하실 수 있습니다.",
      other: "Read this article in English"
    },
    about: {
      eyebrow: "안경사 이야기",
      title: "아버지의 눈",
      quote: "검안은 내게 기술이 아니다. 검안은 사랑이고, 신뢰이고, 책임이다. 당신의 눈을 볼 때, 나는 언제나 내 아버지를 떠올린다.",
      body: "아버지는 당뇨로 한쪽 눈의 시력을 잃으셨고, 그 이후 삶의 의미를 놓아버리셨습니다. 그때 알았습니다. 눈을 잃는다는 건 삶의 균형과 자존감, 자신을 바라보는 시선까지 흔들리는 일이라는 것을. 그래서 한 분 한 분 진심을 다해 맞춥니다.",
      name: "원용선",
      role: "안경사 · 언커먼아이웨어 그랑서울점",
      cta: "이야기 읽기",
      photoAlt: "해바라기 밭에서 아버지와 나란히 선 안경사 원용선",
      photoCaption: "2008년, 아버지와"
    },
    videos: {
      eyebrow: "영상",
      title: "종로안경도사 유튜브",
      lead: "매장에서 찍은 짧은 영상들입니다.",
      read: "글로 읽기",
      channel: "YouTube · 종로안경도사"
    },
    photos: {
      examRoom: "검사실 — ZEISS VISUFIT 1000, i.Profiler plus",
      iprofiler: "ZEISS i.Profiler plus",
      measure: "얼굴 위 프레임 위치 측정",
      lindberg: "LINDBERG 무테 프레임 정밀 조정",
      galleryEyebrow: "매장 안",
      galleryTitle: "서두르지 않는 상담을 위한 공간",
      interior: "프레임 갤러리",
      consultation: "상담·피팅 테이블"
    },
    footer: { tag: "We know glasses.", rights: "All rights reserved.", services: "서비스", about: "안내" },
    waText: "안녕하세요, 안경 상담 예약 문의드립니다."
  },
  zh: w("zh", zh), "zh-hant": w("zh-hant", zhHant), ja: w("ja", ja), th: w("th", th), vi: w("vi", vi), ru: w("ru", ru), es: w("es", es)
};
