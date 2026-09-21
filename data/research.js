/* 연구 분야 3개 (순서 고정). image: 분야별 대표 그림 1장 */
window.RESEARCH = [
  {
    image: "assets/img/research-1.svg",
    title: { ko: "적층제조 스마트 팩토리화", en: "Smart Factory for Additive Manufacturing" },
    desc: {
      ko: "제조 현장의 암묵지를 형식화하고, 데이터 플랫폼을 구축하며, 공정을 자동화합니다. 작업자 판단과 공정 이력을 구조화된 데이터로 축적하고, 이를 기반으로 장비 진단·비용 산정·자율 검사까지 연결하는 것을 목표로 합니다.",
      en: "We formalize tacit shop-floor knowledge, build data platforms, and automate processes. Operator judgments and process histories are accumulated as structured data, then linked to equipment diagnostics, cost estimation, and autonomous inspection."
    },
    keywords: ["Knowledge formalization", "Data platform", "Process automation", "Physical AI"]
  },
  {
    image: "assets/img/research-2.svg",
    title: { ko: "공정 모니터링 및 결함 분석", en: "Process Monitoring and Defect Analysis" },
    desc: {
      ko: "인시추 신호 기반 실시간 결함 검출부터 CT 기공 분석, AI 판별까지 하나의 흐름으로 다룹니다. 어쿠스틱 에미션·광학·열 신호와 CT 결과를 정합하여, 공정 중 이상을 조기에 포착하고 품질을 정량적으로 판정합니다.",
      en: "From in-situ signal-based real-time defect detection to CT porosity analysis and AI classification, treated as one pipeline. Acoustic, optical, and thermal signals are registered against CT results to catch anomalies early and judge quality quantitatively."
    },
    keywords: ["In-situ monitoring", "Acoustic emission", "CT porosity", "Defect classification"]
  },
  {
    image: "assets/img/research-3.svg",
    title: { ko: "모니터링 센서 개발", en: "Monitoring Sensor Development" },
    desc: {
      ko: "공정 모니터링에 필요한 센서 하드웨어를 직접 개발합니다. 압전·마찰전기 하이브리드 센서, 전도성 고분자 기반 압저항 센서 등 적층 공정으로 제작 가능한 센서를 설계하고 검증합니다.",
      en: "We develop the sensor hardware that monitoring requires: piezo-triboelectric hybrid sensors, conductive-polymer piezoresistive sensors, and other devices that can themselves be fabricated by additive processes."
    },
    keywords: ["Piezoelectric", "Triboelectric", "Piezoresistive", "Printed sensors"]
  }
];
