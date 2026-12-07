/* 구성원. 재학생·졸업생 항목은 예시입니다. 실제 인원으로 교체하세요. */
window.MEMBERS = {

  pi: {
    photo: "assets/img/person.svg",
    name:  { ko: "김영원", en: "Young Won Kim" },
    title: { ko: "선임연구원, 한국적층제조기술혁신센터(KAMIC) · 한국생산기술연구원", en: "Senior Researcher, Korea Additive Manufacturing Technology Innovation Center (KAMIC), KITECH" },
    email: { user: "snails2", domain: "kitech.re.kr" },
    bio: [
      { ko: "2023–현재  선임연구원, 한국생산기술연구원 KAMIC (시흥)", en: "2023–present  Senior Researcher, KAMIC, KITECH (Siheung, Korea)" },
      { ko: "2026–현재  위촉전문가 (AI·DX), 시흥산업진흥원", en: "2026–present  Appointed Expert (AI & DX), Siheung Industrial Development Agency" },
      { ko: "2021–2022  박사후연구원, Purdue University 기계공학과 (미국)", en: "2021–2022  Postdoctoral Researcher, School of Mechanical Engineering, Purdue University, USA" },
      { ko: "2019–2020  박사후연구원, 한국생산기술연구원 디지털제조공정그룹", en: "2019–2020  Postdoctoral Researcher, Digital Manufacturing Process Group, KITECH" },
      { ko: "2015–2019  학생연구원, 한국생산기술연구원", en: "2015–2019  Student Researcher, KITECH" },
      { ko: "2019  공학박사, 한양대학교 기계설계공학과 (지도교수: 윤종헌)", en: "2019  Ph.D., Department of Mechanical Design Engineering, Hanyang University (Advisor: Prof. Jonghun Yoon)" },
      { ko: "2015  공학사, 한양대학교 기계공학과", en: "2015  B.S., Department of Mechanical Engineering, Hanyang University" }
    ],
    awards: [
      { ko: "2024  ASME IMECE Best Paper Award (1st runner-up)", en: "2024  Best Paper Award, 1st runner-up, ASME IMECE 2024" },
      { ko: "2022  US-Korea Conference (UKC) 우수 초록·발표상, KSEA", en: "2022  Excellent Abstract and Presentation Award, UKC 2022, KSEA" },
      { ko: "2019  한양대학교 대학원 우수 박사학위논문상", en: "2019  Best Dissertation Award, Graduate School of Hanyang University" }
    ],
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=26wlQTMAAAAJ&hl=ko" },
      { label: "ORCID", url: "https://orcid.org/0000-0001-7345-9486" }
    ],
    activities: [
      { ko: "MDPI Micromachines 특집호 객원 편집위원 (금속 적층제조·3D 프린팅)", en: "Guest Editor, MDPI Micromachines Special Issue on metal AM and 3D printing" },
      { ko: "대한기계학회·한국정밀공학회 정회원", en: "Member, KSME and KSPE" }
    ],
    interests: [
      { ko: "제조 데이터·머신러닝·디지털 트윈", en: "Manufacturing data, machine learning, and digital twins" },
      { ko: "인시추 모니터링 및 AI 기반 결함 분석 (음향·진동·영상)", en: "In-situ monitoring and AI-based defect analysis (acoustic, vibration, vision)" },
      { ko: "금속·고분자 적층제조 공정 및 CT 기공 분석", en: "Metal and polymer additive manufacturing and CT porosity analysis" },
      { ko: "압전·마찰전기 자가발전 센서 및 에너지 하베스팅", en: "Piezoelectric and triboelectric self-powered sensors and energy harvesting" },
      { ko: "나노·마이크로 제조 및 바이오메디컬 응용", en: "Nano/micro fabrication and biomedical applications" }
    ]
  },

  // 안내문 (구성원 페이지 상단). 비우면 표시 안 됨
  note: {
    ko: "한국생산기술연구원 학연협동과정 특성상 석·박사 과정 학생은 소속 대학 지도교수와 공동으로 지도합니다. 아래의 공동지도 표기는 학위 수여 대학입니다.",
    en: "Under KITECH's university–institute joint program, graduate students are co-advised with a faculty advisor at their degree-granting university, listed below by university."
  },

  students: [   // 재학생 (사진은 본인 동의 후 교체)
    { photo: "assets/img/members/park-jinsu.jpg", name: { ko: "박진수", en: "Jinsu Park" }, school: { ko: "UST", en: "UST" }, degree: { ko: "석사과정 (2024~)", en: "M.S. student (2024–)" },
      coadvisor: { ko: "공동지도: UST", en: "Co-advised with UST" }, topic: { ko: "금속 적층제조 활동기준원가(ABC) 모델링", en: "Modeling-based activity-based costing (ABC) for metal AM" } },
    { photo: "assets/img/members/jang-minseok.jpg", name: { ko: "장민석", en: "Min Seok Jang" }, school: { ko: "한양대학교", en: "Hanyang University" }, degree: { ko: "석사과정 (2024~)", en: "M.S. student (2024–)" },
      coadvisor: { ko: "공동지도: 한양대학교", en: "Co-advised with Hanyang University" }, topic: { ko: "공기 전파 음향방출(ABAE) 기반 L-PBF 내부 결함 모니터링", en: "Air-borne acoustic emission (ABAE)-based internal defect monitoring in L-PBF" } },
    { photo: "assets/img/members/cho-hyunjun.jpg", name: { ko: "조현준", en: "Hyunjun Cho" }, school: { ko: "한양대학교 ERICA", en: "Hanyang University ERICA" }, degree: { ko: "석사과정 (2026~)", en: "M.S. student (2026–)" },
      coadvisor: { ko: "공동지도: 한양대 ERICA", en: "Co-advised with Hanyang University ERICA" }, topic: { ko: "이미지 기반 PBF 결함 분류", en: "Image-based PBF defect classification" } }
  ],

  interns: [    // 현재 인턴·현장실습생
    { photo: "assets/img/members/lee-yunju.jpg", name: { ko: "이윤주", en: "Yunju Lee" }, school: { ko: "", en: "" }, degree: { ko: "인턴 (2026~)", en: "Intern (2026–)" }, topic: { ko: "바인더젯 모니터링 기반 AI 지능화 기술 개발", en: "AI-based monitoring for binder jetting" } }
  ],

  alumni: [     // 졸업·수료생. 이름 가운데 글자 마스킹
    { name: { ko: "노*일", en: "J. Roh" }, degree: { ko: "석사 (한양대 ERICA, 2025–2026) · 공동지도 한양대 ERICA", en: "M.S., co-advised with Hanyang Univ. ERICA (2025–2026)" }, now: { ko: "두산에너빌리티", en: "Doosan Enerbility" } },
    { name: { ko: "정*영", en: "D. Jeoung" }, degree: { ko: "석사 (한양대 ERICA, 2023–2024) · 공동지도 한양대 ERICA", en: "M.S., co-advised with Hanyang Univ. ERICA (2023–2024)" }, now: { ko: "LG전자", en: "LG Electronics" } },
    { name: { ko: "소*섭", en: "M. So" }, degree: { ko: "인턴 (2026)", en: "Intern (2026)" }, now: { ko: "램리서치", en: "Lam Research" } },
    { name: { ko: "김*현", en: "S. Kim" }, degree: { ko: "인턴 (2025)", en: "Intern (2025)" }, now: { ko: "HD현대중공업", en: "HD Hyundai Heavy Industries" } },
    { name: { ko: "서*현", en: "J. Seo" }, degree: { ko: "인턴 (2025)", en: "Intern (2025)" }, now: { ko: "", en: "" } }
  ]
};
