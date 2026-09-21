/* 홈 화면 "진행 중인 프로젝트" 카드 (3~4개 권장)
   image: assets/img/ 안의 파일 경로 */
window.PROJECTS = [
  {
    image: "assets/img/project.svg",
    title: { ko: "AE 신호 기반 PBF 미융합 결함 검출", en: "AE-based Lack-of-Fusion Detection in PBF" },
    desc:  { ko: "어쿠스틱 에미션 센서 신호와 CT 데이터를 정합하여 실시간 결함 검출 모델을 개발합니다.",
             en: "Registering acoustic-emission signals against CT data to build real-time defect detection models." }
  },
  {
    image: "assets/img/project.svg",
    title: { ko: "CT 기공 특성 데이터 표준화", en: "CT Porosity Data Standardization" },
    desc:  { ko: "CT 기공 분석 결과의 특성값 명칭과 구조를 ISO/ASTM/KS 표준에 맞추어 정리합니다.",
             en: "Aligning CT porosity property names and structures with ISO/ASTM/KS standards." }
  },
  {
    image: "assets/img/project.svg",
    title: { ko: "시선 기반 공정 암묵지 형식화", en: "Gaze-based Formalization of Tacit Process Knowledge" },
    desc:  { ko: "PBF 리코팅 이미지 판정 과정의 전문가 시선 데이터를 수집하여 판정 규칙을 데이터화합니다.",
             en: "Capturing expert gaze during PBF recoating inspection to turn judgment into structured data." }
  },
  {
    image: "assets/img/project.svg",
    title: { ko: "적층제조 지식 RAG 플랫폼", en: "RAG Knowledge Platform for AM" },
    desc:  { ko: "축적된 적층제조 자료를 검색 증강 생성 기반 지식봇으로 구축합니다.",
             en: "Building a retrieval-augmented knowledge bot from accumulated AM documentation." }
  }
];
