/* 홈 화면 "진행 중인 프로젝트" 카드 4개. image: assets/img/ 안의 파일 경로 */
window.PROJECTS = [
  {
    image: "assets/img/project-1.jpg",
    title: { ko: "이미지 기반 실시간 PBF 결함 검출", en: "Image-based Real-time Defect Detection in PBF" },
    desc:  { ko: "리코팅 레이어 이미지를 비지도학습으로 분석해 결함을 층 단위로 실시간 검출합니다.",
             en: "Unsupervised, layer-wise real-time defect detection from recoating images in PBF." }
  },
  {
    image: "assets/img/project-2.jpg",
    title: { ko: "음향 신호 기반 PBF 미융합 결함 검출", en: "Acoustic-based Lack-of-Fusion Detection in PBF" },
    desc:  { ko: "공기 전파 음향방출 신호로 미융합 결함을 검출하고 내부 결함과 정합합니다.",
             en: "Detecting lack-of-fusion defects from air-borne acoustic emission and registering them to internal defects." }
  },
  {
    image: "assets/img/project-3.jpg",
    title: { ko: "시선 기반 공정 암묵지 형식화", en: "Gaze-based Formalization of Tacit Process Knowledge" },
    desc:  { ko: "PBF 리코팅 이미지 판정 과정의 전문가 시선 데이터를 수집하여 판정 규칙을 데이터화합니다.",
             en: "Capturing expert gaze during PBF recoating inspection to turn judgment into structured data." }
  },
  {
    image: "assets/img/project-4.jpg",
    title: { ko: "디지털 트윈 기반 제조 환경 구축", en: "Digital Twin-based Manufacturing Environment" },
    desc:  { ko: "공정 물리 모델과 실시간 데이터를 결합한 디지털 트윈으로 적층 공정을 예측·제어하는 환경을 구축합니다.",
             en: "Building a digital twin that couples process physics with live data to predict and control additive processes." }
  }
];
