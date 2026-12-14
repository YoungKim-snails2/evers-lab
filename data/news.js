/* 소식. date 는 YYYY-MM-DD. 날짜 최신순으로 자동 정렬됩니다.
   image 가 없으면 null 로 두면 됩니다. */
window.NEWS = [
  {
    date: "2026-11-24",
    image: null,
    title: { ko: "Smart Materials and Structures · IJAMT 논문 2편 게재 (제1저자)", en: "Two first-author papers in Smart Materials and Structures and IJAMT" },
    body:  { ko: "발뒤꿈치 형상 맞춤형 3D 프린팅 압전-마찰전기 하이브리드 센서 기반 보행 동작 판별 연구, FDM 격자를 이용한 전기방사 나노섬유 멤브레인 구조 패키징 연구가 게재되었습니다.",
             en: "Papers on a 3D-printed heel-conformal piezo–triboelectric hybrid sensor for locomotion discrimination and on FDM-printed lattice packaging of electrospun nanofiber membranes." }
  },
  {
    date: "2026-09-21",
    image: "assets/img/news.jpg",
    title: { ko: "EVERS Lab 홈페이지 개설", en: "EVERS Lab website launched" },
    body:  { ko: "제조 지능화 시스템 공학 연구실 홈페이지를 열었습니다. 연구 분야, 성과, 구성원 정보를 이곳에서 확인할 수 있습니다.",
             en: "The EVERS Lab website is now open, with research areas, publications, and members." }
  },
  {
    date: "2026-10-01",
    image: null,
    title: { ko: "Journal of Manufacturing Processes 논문 게재 (교신저자)", en: "Paper published in Journal of Manufacturing Processes (corresponding author)" },
    body:  { ko: "WAAM 공정의 음향 시간-주파수 표현과 CNN을 이용한 고해상도 CTWD 분류 연구가 게재되었습니다 (IF 7.8).",
             en: "High-resolution CTWD classification in WAAM using time–frequency acoustic representations and deep CNNs (IF 7.8)." }
  },
  {
    date: "2026-03-01",
    image: null,
    title: { ko: "시흥산업진흥원 위촉전문가 (AI·DX) 위촉", en: "Appointed Expert (AI & DX), Siheung Industrial Development Agency" },
    body:  { ko: "지역 AI 활용 제조기술 연구지원 및 과제 제안 역할을 맡게 되었습니다.",
             en: "Supporting regional AI-driven manufacturing research and project proposals." }
  },
  {
    date: "2024-11-21",
    image: null,
    title: { ko: "ASME IMECE 2024 Best Paper Award (1st runner-up) 수상", en: "Best Paper Award (1st runner-up), ASME IMECE 2024" },
    body:  { ko: "미국기계학회 국제기계공학회의(IMECE 2024)에서 Best Paper Award 1st runner-up을 수상했습니다.",
             en: "Received the Best Paper Award, 1st runner-up, at the ASME International Mechanical Engineering Congress & Exposition 2024." }
  }
];

/* 앨범 (소식 페이지 하단). 사진 1장 + 짧은 설명. 날짜 최신순 정렬 */
window.ALBUM = [
  { date: "2026-09-21", image: "assets/img/news.jpg", caption: { ko: "연구실 홈페이지 개설 (예시)", en: "Lab website launched (example)" } },
  { date: "2026-06-01", image: "assets/img/news.jpg", caption: { ko: "학회 발표 (예시)", en: "Conference presentation (example)" } }
];
