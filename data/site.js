/* 사이트 공통 정보. 모든 문구는 { ko: "...", en: "..." } 쌍으로 적습니다. */
window.SITE = {
  lab: {
    short: "EVERS Lab",
    full:  { ko: "제조 지능화 시스템 공학 연구실", en: "Engineering Virtual-Physical, Ever-learning Reasoning Systems" },
    acronym: "Engineering Virtual-Physical, Ever-learning Reasoning Systems"
  },
  affiliation: { ko: "한국생산기술연구원", en: "Korea Institute of Industrial Technology (KITECH)" },
  affiliationLogo: "assets/img/kitech-logo.png",
  affiliationUrl: "https://www.kitech.re.kr/",
  pi: { ko: "김영원", en: "Young Won Kim" },

  // 성과 목록에서 굵게 표시할 본인 이름 표기들
  myNames: ["김영원", "Young Won Kim", "Youngwon Kim", "Y. W. Kim", "Kim, Y. W.", "Kim, Y.W."],

  nav: [
    { href: "index.html",        label: { ko: "홈",     en: "Home" } },
    { href: "research.html",     label: { ko: "연구",   en: "Research" } },
    { href: "publications.html", label: { ko: "성과",   en: "Publications" } },
    { href: "members.html",      label: { ko: "구성원", en: "Members" } },
    { href: "news.html",         label: { ko: "소식",   en: "News" } }
  ],

  // 홈 소개 문단 (히어로 아래). 비우면 표시 안 됨
  intro: {
    ko: "EVERS Lab은 제조 현장의 데이터와 사람의 경험을 지능화된 시스템으로 바꾸는 연구실입니다. 공정과 사람의 신호를 함께 센싱해 결함을 실시간 검출하고, 흩어진 제조 지식과 숙련자의 암묵지를 형식화해 AI 추론으로 활용하며, 디지털 트윈과 Physical AI로 가상과 물리를 잇는 자율 제조에 다가갑니다.",
    en: "EVERS Lab turns shop-floor data and human expertise into intelligent manufacturing systems. We sense process and human signals together to detect defects in real time, formalize scattered manufacturing knowledge and operators' tacit expertise for AI reasoning, and move toward virtual-physical autonomous manufacturing with digital twins and Physical AI."
  },

  // 소속 센터 (푸터·PI 소개에 링크)
  center: {
    name: { ko: "3D프린팅제조혁신센터 (KAMIC)", en: "Korea Additive Manufacturing Technology Innovation Center (KAMIC)" },
    url: "https://kamic.or.kr/",
    logo: "assets/img/kamic-logo.png"
  },

  // 외부 프로필 (성과 페이지 상단 배지)
  scholar: "https://scholar.google.com/citations?user=26wlQTMAAAAJ&hl=ko",

  // 학생 모집 블록 (홈). 국문·영문 공고를 각각 적습니다.
  recruit: {
    title: { ko: "석·박사 과정 및 인턴 모집", en: "Graduate Students & Interns Wanted" },
    body:  {
      ko: "석사·박사 과정 학생연구원과 학부 인턴(현장실습)을 상시 모집합니다.\n아래 주제에 관심이 있다면 언제든 연락주세요.",
      en: "We are always looking for M.S./Ph.D. students and undergraduate interns.\nIf any of the topics below interests you, feel free to get in touch anytime."
    },
    keywords: ["적층제조", "제조 데이터", "제조 AI", "센서·모니터링", "디지털 트윈", "제조 지능화", "자율제조"],
    keywordsEn: ["Additive manufacturing", "Manufacturing data", "Manufacturing AI", "Sensing & monitoring", "Digital twin", "Manufacturing intelligence", "Autonomous manufacturing"],
    contact: { user: "snails2", domain: "kitech.re.kr" },
    linkLabel: { ko: "모집 공고 보기", en: "View openings" },
    url: "https://www.kitech.re.kr/communication/recruit"
  },

  // 협력 네트워크 (연구 페이지 하단). 인지도 순서로 배치. width는 로고별 표시 폭(px), logo가 비어 있으면 이름을 글자로 표시
  partners: {
    title: { ko: "협력 네트워크", en: "Collaboration Network" },
    groups: [
      { title: { ko: "국내", en: "Korea" }, items: [
        { name: { ko: "서울대학교치과병원", en: "Seoul National University Dental Hospital" }, logo: "assets/img/partners/snudh.png", width: 148, url: "https://www.snudh.org/" },
        { name: { ko: "한양대학교", en: "Hanyang University" }, logo: "assets/img/partners/hanyang.png", width: 128, url: "https://www.hanyang.ac.kr/" },
        { name: { ko: "이화여자대학교", en: "Ewha Womans University" }, logo: "assets/img/partners/ewha.png", width: 150, url: "https://www.ewha.ac.kr/" },
        { name: { ko: "부산대학교", en: "Pusan National University" }, logo: "assets/img/partners/pusan.png", width: 142, url: "https://www.pusan.ac.kr/" },
        { name: { ko: "한양대학교 ERICA", en: "Hanyang University ERICA" }, logo: "assets/img/partners/hanyang-erica.png", width: 144, url: "https://www.hanyang.ac.kr/erica" },
        { name: { ko: "한국생산기술연구원", en: "KITECH" }, logo: "assets/img/kitech-logo.png", width: 133, url: "https://www.kitech.re.kr/" },
        { name: { ko: "한국기계연구원", en: "Korea Institute of Machinery & Materials" }, logo: "assets/img/partners/kimm.png", width: 150, url: "https://www.kimm.re.kr/" },
        { name: { ko: "한국재료연구원", en: "Korea Institute of Materials Science" }, logo: "assets/img/partners/kims.png", width: 150, url: "https://www.kims.re.kr/" },
        { name: { ko: "경상국립대학교", en: "Gyeongsang National University" }, logo: "assets/img/partners/gnu.png", width: 145, url: "https://www.gnu.ac.kr/" },
        { name: { ko: "동명대학교", en: "Tongmyong University" }, logo: "assets/img/partners/tongmyong.png", width: 128, url: "https://www.tu.ac.kr/" },
        { name: { ko: "시흥산업진흥원", en: "Siheung Industrial Promotion Agency" }, logo: "assets/img/partners/sida.png", width: 129, url: "https://www.sida.kr/" },
        { name: { ko: "링크솔루션", en: "Lincsolution" }, logo: "assets/img/partners/lincsolution.png", width: 150, url: "https://lincsolution.com/" },
        { name: { ko: "헵시바", en: "Hebsiba" }, logo: "", url: "https://www.hebsiba.co.kr/" },
        { name: { ko: "벨츠3D", en: "Veltz 3D" }, logo: "assets/img/partners/veltz.png", width: 120, url: "https://www.veltz3d.com/" },
        { name: { ko: "파트너스랩", en: "Partners Lab" }, logo: "assets/img/partners/partnerslab.png", width: 80, url: "https://www.partnerslab.co.kr/" },
        { name: { ko: "메타몰프", en: "Metamorp" }, logo: "assets/img/partners/metamorp.png", width: 150, url: "https://www.metamorp.cc/" }
      ] },
      { title: { ko: "해외", en: "International" }, items: [
        { name: "Harvard Medical School", logo: "assets/img/partners/hms.png", width: 140, url: "https://hms.harvard.edu/" },
        { name: "Purdue University", logo: "assets/img/partners/purdue.png", width: 150, url: "https://www.purdue.edu/" },
        { name: "Rensselaer Polytechnic Institute", logo: "assets/img/partners/rpi.png?v=2", width: 77, url: "https://www.rpi.edu/" },
        { name: "Wayne State University", logo: "assets/img/partners/wayne.png?v=2", width: 146, url: "https://wayne.edu/" },
        { name: "University of North Texas", logo: "assets/img/partners/unt.png", width: 104, url: "https://www.unt.edu/" },
        { name: "America Makes", logo: "assets/img/partners/americamakes.png", width: 150, url: "https://www.americamakes.us/" }
      ] }
    ]
  },

  // 연락처·주소 (푸터 및 구성원 페이지)
  contact: {
    address: { ko: "(15014) 경기도 시흥시 서해안로 113-58 한국생산기술연구원 ICT동 306호", en: "Rm 306, ICT Bldg., KITECH, 113-58 Seohaean-ro, Siheung-si, Gyeonggi-do 15014, Republic of Korea" },
    phone: "",
    email: { user: "snails2", domain: "kitech.re.kr" }
  },

  footer: { ko: "© 2026 EVERS Lab · 한국생산기술연구원", en: "© 2026 EVERS Lab · KITECH" }
};
