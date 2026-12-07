/* 사이트 공통 정보. 모든 문구는 { ko: "...", en: "..." } 쌍으로 적습니다. */
window.SITE = {
  lab: {
    short: "EVERS Lab",
    full:  { ko: "제조 지능화 시스템 공학 연구실", en: "Engineering Virtual-Physical, Ever-learning Reasoning Systems" },
    acronym: "Engineering Virtual-Physical, Ever-learning Reasoning Systems"
  },
  affiliation: { ko: "한국생산기술연구원", en: "Korea Institute of Industrial Technology (KITECH)" },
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

  // 학생 모집 블록 (홈). 국문·영문 공고를 각각 적습니다.
  recruit: {
    title: { ko: "석·박사 과정 및 인턴 모집", en: "Graduate Students & Interns Wanted" },
    body:  {
      ko: "석사·박사 과정 학생연구원과 학부 인턴(현장실습)을 상시 모집합니다. 전공과 무관하게, 아래 주제 중 하나에 관심이 있다면 환영합니다.",
      en: "We are always looking for M.S./Ph.D. students and undergraduate interns. Any background is welcome if you are interested in one of the topics below."
    },
    keywords: ["제조 데이터", "제조 AI", "센서·모니터링", "디지털 트윈", "제조 지능화", "자율제조"],
    keywordsEn: ["Manufacturing data", "Manufacturing AI", "Sensing & monitoring", "Digital twin", "Manufacturing intelligence", "Autonomous manufacturing"],
    contact: { user: "snails2", domain: "kitech.re.kr" },
    linkLabel: { ko: "모집 공고 보기", en: "View openings" },
    url: "https://www.kitech.re.kr/communication/recruit"
  },

  // 협력 기관 (홈 하단 한 줄). 로고 없이 텍스트로만 표시
  partners: {
    title: { ko: "협력 네트워크", en: "Collaboration Network" },
    items: ["KITECH", "Harvard Medical School", "Purdue University", "America Makes", "시흥산업진흥원"]
  },

  // 연락처·주소 (푸터 및 구성원 페이지)
  contact: {
    address: { ko: "(15014) 경기도 시흥시 서해안로 113-58 한국생산기술연구원 ICT동 306호", en: "Rm 306, ICT Bldg., KITECH, 113-58 Seohaean-ro, Siheung-si, Gyeonggi-do 15014, Republic of Korea" },
    phone: "",
    email: { user: "snails2", domain: "kitech.re.kr" }
  },

  footer: { ko: "© 2026 EVERS Lab · 한국생산기술연구원", en: "© 2026 EVERS Lab · KITECH" }
};
