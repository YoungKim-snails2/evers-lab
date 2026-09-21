/* 사이트 공통 정보. 모든 문구는 { ko: "...", en: "..." } 쌍으로 적습니다. */
window.SITE = {
  lab: {
    short: "WONDER Lab",
    full:  { ko: "공정지식 데이터 공학 연구실", en: "Workflow-Oriented kNowledge and Data Engineering Research" },
    acronym: "Workflow-Oriented kNowledge and Data Engineering Research"
  },
  affiliation: { ko: "한국생산기술연구원", en: "Korea Institute of Industrial Technology (KITECH)" },
  pi: { ko: "김영원", en: "Youngwon Kim" },

  // 성과 목록에서 굵게 표시할 본인 이름 표기들
  myNames: ["김영원", "Youngwon Kim", "Y. Kim", "Kim, Y.", "Y. W. Kim", "Kim, Y. W."],

  nav: [
    { href: "index.html",        label: { ko: "홈",     en: "Home" } },
    { href: "research.html",     label: { ko: "연구",   en: "Research" } },
    { href: "publications.html", label: { ko: "성과",   en: "Publications" } },
    { href: "members.html",      label: { ko: "구성원", en: "Members" } },
    { href: "news.html",         label: { ko: "소식",   en: "News" } }
  ],

  // 학생 모집 블록 (홈)
  recruit: {
    title: { ko: "학생 모집", en: "Join Us" },
    body:  {
      ko: "석·박사 과정 학생 및 인턴을 상시 모집합니다. 한국생산기술연구원 학생연구원 모집 공고를 확인하세요.",
      en: "We are always looking for graduate students and interns. See the KITECH student researcher openings."
    },
    linkLabel: { ko: "모집 공고 보기", en: "View openings" },
    url: "https://www.kitech.re.kr/"   // TODO: 실제 모집 공고 주소로 교체
  },

  footer: { ko: "© 2026 WONDER Lab · 한국생산기술연구원", en: "© 2026 WONDER Lab · KITECH" }
};
