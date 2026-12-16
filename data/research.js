/* 연구 분야 3개 (순서 고정).
   video: 분야별 소개 영상 (assets/video, 무음 자동 반복). poster: 영상 로딩 전 표시 이미지.
   summary: 홈 화면 카드용 한 줄 요약. desc: 연구 페이지용 상세 설명. */
window.RESEARCH = [
  {
    video: "assets/video/research-1-sensing.mp4",
    poster: "assets/video/research-1-sensing.jpg",
    image: "assets/img/research-1.jpg",
    title: { ko: "공정·인간 신호 센싱과 인지", en: "Process and Human Signal Sensing and Perception" },
    summary: {
      ko: "공정 신호와 작업자 신호를 함께 측정해 결함을 실시간 검출하고 결과를 예측합니다.",
      en: "Sensing process and operator signals together to detect defects in real time and predict outcomes."
    },
    desc: {
      ko: "카메라, 음향, AE, 열방사 센서로 금속 적층 공정 신호를 수집하고, 작업자 시선과 음성 같은 인간 신호까지 함께 측정해 결함을 실시간 검출하고 공정 결과를 예측합니다.",
      en: "We capture process signals from metal additive manufacturing with optical, acoustic, acoustic-emission and thermal-emission sensors, together with human signals such as operator gaze and speech, to detect defects in real time and predict build outcomes."
    },
    keywords: ["In-situ monitoring", "Acoustic emission", "Thermal emission", "Gaze tracking", "Outcome prediction"]
  },
  {
    video: "assets/video/research-2-knowledge.mp4",
    poster: "assets/video/research-2-knowledge.jpg",
    image: "assets/img/research-2.jpg",
    title: { ko: "제조 지식 형식화와 추론", en: "Manufacturing Knowledge Formalization and Reasoning" },
    summary: {
      ko: "흩어진 제조 지식과 숙련자 암묵지를 구조화하고 AI 추론으로 활용합니다.",
      en: "Structuring scattered manufacturing knowledge and expert know-how, and putting it to work through AI reasoning."
    },
    desc: {
      ko: "문서, 보고서, 이미지, 대화에 흩어진 제조 지식과 숙련자 암묵지를 구조화된 지식 체계로 형식화하고, 지식 그래프, RAG, 다중 에이전트 추론으로 현장 의사결정에 활용합니다.",
      en: "We formalize manufacturing knowledge scattered across documents, reports, images and conversations, including the tacit knowledge of skilled operators, into structured knowledge systems, and apply it to shop-floor decisions through knowledge graphs, retrieval-augmented generation and multi-agent reasoning."
    },
    keywords: ["Tacit knowledge", "Knowledge graph", "RAG", "Multi-agent reasoning", "Data platform"]
  },
  {
    video: "assets/video/research-3-autonomous.mp4",
    poster: "assets/video/research-3-autonomous.jpg",
    image: "assets/img/research-3.jpg",
    title: { ko: "가상-물리 자율 제조", en: "Virtual-Physical Autonomous Manufacturing" },
    summary: {
      ko: "디지털트윈 예측과 로봇 기반 Physical AI로 스스로 판단하는 제조를 구현합니다.",
      en: "Combining digital-twin prediction with robot-based Physical AI toward manufacturing that decides for itself."
    },
    desc: {
      ko: "디지털트윈으로 공정 결과와 변형을 미리 예측하고, 로봇과 휴머노이드 기반 Physical AI가 출력물을 직접 다루고 검사하는 자율 제조 시스템을 구현합니다.",
      en: "We build autonomous manufacturing systems in which digital twins predict process outcomes and distortion in advance, while Physical AI on robots and humanoids handles and inspects printed parts directly."
    },
    keywords: ["Digital twin", "Distortion prediction", "Physical AI", "Humanoid", "Robotic inspection"]
  }
];

/* 연구 장비 목록: 사용 안 함 (비우면 섹션 숨김) */
window.FACILITIES = [];
