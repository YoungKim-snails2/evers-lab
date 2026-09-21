/* 구성원. 재학생·졸업생 항목은 예시입니다. 실제 인원으로 교체하세요. */
window.MEMBERS = {

  pi: {
    photo: "assets/img/person.svg",
    name:  { ko: "김영원", en: "Youngwon Kim" },
    title: { ko: "선임연구원, 한국생산기술연구원", en: "Senior Researcher, KITECH" },
    email: { user: "0won0429", domain: "gmail.com" },   // TODO: 기관 이메일로 교체. 두 부분으로 나눠 저장(스크래핑 완화)
    bio: [
      { ko: "기계공학 박사", en: "Ph.D. in Mechanical Engineering" },
      { ko: "Purdue University 박사후연구원", en: "Postdoctoral Researcher, Purdue University" },
      { ko: "한국생산기술연구원 박사후연구원", en: "Postdoctoral Researcher, KITECH" },
      { ko: "한국생산기술연구원 선임연구원 (현)", en: "Senior Researcher, KITECH (present)" },
      { ko: "시흥산업진흥원 위촉전문가 (2026–)", en: "Appointed Expert, Siheung Industry Promotion Agency (2026–)" },
      { ko: "MDPI Micromachines 특집호 객원 편집위원", en: "Guest Editor, MDPI Micromachines Special Issue" }
    ],
    interests: [
      { ko: "적층제조 공정 지식 형식화 및 데이터 플랫폼", en: "Formalizing AM process knowledge and data platforms" },
      { ko: "인시추 모니터링 및 AI 기반 결함 분석", en: "In-situ monitoring and AI-based defect analysis" },
      { ko: "CT 기공 분석 및 데이터 표준화", en: "CT porosity analysis and data standardization" },
      { ko: "공정 모니터링용 센서 개발", en: "Sensor development for process monitoring" }
    ]
  },

  students: [
    {
      photo: "assets/img/person.svg",
      name:   { ko: "홍길동 (예시)", en: "Gildong Hong (example)" },
      school: { ko: "OO대학교", en: "OO University" },
      degree: { ko: "석사과정", en: "M.S. student" },
      topic:  { ko: "음향 기반 적층제조 공정 모니터링", en: "Acoustic-based AM process monitoring" }
    }
  ],

  alumni: [
    {
      name:   { ko: "김철수 (예시)", en: "Cheolsu Kim (example)" },
      degree: { ko: "석사 (2025)", en: "M.S. (2025)" },
      now:    { ko: "OO기업 연구원", en: "Researcher, OO Corp." }
    }
  ]
};
