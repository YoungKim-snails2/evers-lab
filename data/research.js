/* 연구 분야 3개 (순서 고정). image: 분야별 대표 그림 (본인 논문 그림으로 교체 예정) */
window.RESEARCH = [
  {
    image: "assets/img/research-1.jpg",
    title: { ko: "공정 모니터링 및 실시간 결함 검출·결과 예측", en: "Process Monitoring, Real-time Defect Detection and Outcome Prediction" },
    desc: {
      ko: "적층 공정 중 수집되는 레이어 이미지, 음향 신호, 온도·진동 등 시계열 데이터를 통합 분석합니다. 결함을 층 단위로 실시간 검출하고, 공정 이력으로부터 최종 품질과 열 거동을 예측하여 공정 중 개입이 가능한 모니터링 체계를 구축합니다.",
      en: "We integrate in-situ data collected during printing, including layer images, acoustic signals, and time-series data such as temperature and vibration. Defects are detected layer by layer in real time, and final quality and thermal behavior are predicted from the process history, enabling intervention while the build is still running."
    },
    keywords: ["In-situ monitoring", "Acoustic emission", "Layer imaging", "Time-series AI", "Outcome prediction"]
  },
  {
    image: "assets/img/research-2.jpg",
    title: { ko: "공정 지식 형식화 및 데이터 플랫폼", en: "Process Knowledge Formalization and Data Platforms" },
    desc: {
      ko: "작업자의 판단과 경험에 머물러 있는 제조 암묵지를 측정 가능한 데이터와 규칙으로 바꿉니다. 시선·행동 데이터 기반 암묵지 수집, 공정 이력의 구조화, 원가·품질 정보를 연결하는 데이터 플랫폼을 통해 적층제조 현장을 지식 기반으로 운영합니다.",
      en: "We turn tacit manufacturing knowledge that lives in operators' judgment and experience into measurable data and rules. Gaze- and behavior-based knowledge capture, structured process histories, and a data platform linking cost and quality information let additive manufacturing sites run on formalized knowledge."
    },
    keywords: ["Tacit knowledge", "Knowledge formalization", "Data platform", "Activity-based costing"]
  },
  {
    image: "assets/img/research-3.jpg",
    title: { ko: "물리 기반 AI 및 Physical AI", en: "Physics-informed AI and Physical AI" },
    desc: {
      ko: "공정 물리를 반영한 예측 모델과 디지털 트윈으로 적층 공정의 열 거동과 품질을 사전에 예측하고 제어합니다. 나아가 로봇·휴머노이드가 제조 현장에서 검사·운영을 수행하는 Physical AI 환경을 구축하여, 데이터에서 자율 제조로 이어지는 연결고리를 연구합니다.",
      en: "Physics-informed prediction models and digital twins anticipate and control thermal behavior and quality in additive processes. Extending this, we build Physical AI environments in which robots and humanoids inspect and operate manufacturing cells, linking process data to autonomous manufacturing."
    },
    keywords: ["Physics-informed AI", "Digital twin", "Thermal prediction", "Physical AI", "Robotic inspection"]
  }
];

/* 연구 장비 목록: 사용 안 함 (비우면 섹션 숨김) */
window.FACILITIES = [];
