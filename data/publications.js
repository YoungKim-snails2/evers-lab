/* 성과 목록 (2026-12 CV 기준). 
   - 저자 표기: 제1저자 뒤 *, 교신저자 뒤 # → 자동 범례 표시
   - if: Impact Factor (CV 기재 연도 기준), jcr: JCR 상위 % (선택)
   - pdf: papers/ 폴더 파일 경로, url: DOI 등 원문 링크 (없으면 null)
   - 연도별 최신순 자동 정렬 */
window.PUBLICATIONS = {

  international: [   // 1. 국제 저널 논문 (SCI급)
    { authors: "Young Won Kim*#, H. B. Lee, Y.-D. Kim, J. Yoon, S.-H. Park#", title: "An additive manufacturing approach for structural packaging of electrospun nanofiber membranes: FDM-printed polycaprolactone lattices with nozzle-mediated binder-free bonding", journal: "The International Journal of Advanced Manufacturing Technology (in press)", year: 2026, if: 3.1, pdf: null, url: "https://doi.org/10.1007/s00170-026-19573-6" },
    { authors: "Young Won Kim*, H. B. Lee, J. Yoon, S.-H. Park#", title: "3D-printed heel-conformal wearable piezo–triboelectric hybrid sensor for self-powered discrimination of human locomotion", journal: "Smart Materials and Structures, 35, 115023", year: 2026, if: 3.8, pdf: null, url: "https://doi.org/10.1088/1361-665X/aebce1" },
    { authors: "M. S. Jang, et al., Young Won Kim#", title: "High-resolution CTWD classification in wire arc additive manufacturing using time–frequency acoustic representation and deep convolutional neural networks", journal: "Journal of Manufacturing Processes, 176, 179–192", year: 2026, if: 7.8, pdf: null, url: "https://doi.org/10.1016/j.jmapro.2026.09.024" },
    { authors: "Young Won Kim*#, J. Park", title: "Self-powered triboelectric vibration sensor for non-destructive density evaluation of metal 3D-printed parts", journal: "Journal of Intelligent Material Systems and Structures", year: 2026, if: 2.7, pdf: null, url: "https://doi.org/10.1177/1045389X261464712" },
    { authors: "M. S. Jang, et al., Young Won Kim#", title: "Self-powered triboelectric vibration sensor with gap-and-substrate-tuned design for real-time monitoring of automotive engine operating states", journal: "Sensors, 26(9), 2726", year: 2026, if: 3.5, pdf: null, url: "https://doi.org/10.3390/s26092726" },
    { authors: "H. B. Lee, et al., Young Won Kim", title: "Textile-based triboelectric sensors with tactile comfort and high precision for human-interactive monitoring systems", journal: "Smart Materials and Structures, 35(4)", year: 2026, if: 3.8, pdf: null, url: "https://doi.org/10.1088/1361-665X/ae56a3" },
    { authors: "D. Y. Jeoung, et al., Young Won Kim#", title: "Development of a synergistic framework combining preprocessing and CAD-guided segmentation with lightweight CNNs for L-PBF anomaly detection", journal: "The International Journal of Advanced Manufacturing Technology, 144, 337–354", year: 2026, if: 3.1, pdf: null, url: "https://doi.org/10.1007/s00170-026-17884-2" },
    { authors: "W. Jeong, et al., Young Won Kim", title: "Al-based functionally graded super-intermetallic compounds for the turbine blade of a high-performance jet engine", journal: "Advanced Composites and Hybrid Materials, 8, 420", year: 2025, if: 21.8, pdf: null, url: "https://doi.org/10.1007/s42114-025-01499-4" },
    { authors: "E. Kim, et al., Young Won Kim", title: "Control-resilient roller wear prediction for thin wire flattening process via an internal sound-guided dynamic conditional network", journal: "International Journal of Precision Engineering and Manufacturing-Green Technology, 12(3), 919–934", year: 2025, if: 5.6, pdf: null, url: "https://doi.org/10.1007/s40684-025-00712-5" },
    { authors: "S. J. Park, et al., Young Won Kim", title: "Meta-structure of amorphous-inspired 65.1Co28.2Cr5.3Mo lattices augmented by artificial intelligence", journal: "Advanced Composites and Hybrid Materials, 7, 224", year: 2024, if: 21.8, pdf: null, url: "https://doi.org/10.1007/s42114-024-01039-6" },
    { authors: "J. Yang, et al., Young Won Kim", title: "Functionally graded structure of a nitride-strengthened Mg2Si-based hybrid composite", journal: "Journal of Magnesium and Alloys, 12(3), 1239–1256", year: 2024, if: 13.8, pdf: null, url: "https://doi.org/10.1016/j.jma.2024.03.008" },
    { authors: "S. Akin, T. Chang, S. S. H. Abir, Young Won Kim, et al., C. H. Lee, M. B.-G. Jun#", title: "One-step fabrication of functionalized electrodes on 3D-printed polymers for triboelectric nanogenerators", journal: "Nano Energy, 129, 110082", year: 2024, if: 19.1, pdf: null, url: "https://doi.org/10.1016/j.nanoen.2024.110082" },
    { authors: "S. Akin, et al., Young Won Kim", title: "Cold spray direct writing of flexible electrodes for enhanced performance triboelectric nanogenerators", journal: "Journal of Manufacturing Processes", year: 2023, if: 5.7, pdf: null, url: "https://doi.org/10.1016/j.jmapro.2023.05.015" },
    { authors: "Young Won Kim*#, S. Akin, H. Yun, S. Xu, W. Wu, M. B.-G. Jun", title: "Enhanced performance of triboelectric nanogenerators and sensors via cold spray particle deposition", journal: "ACS Applied Materials & Interfaces, 14(41), 46410–46420", year: 2022, if: 10.4, pdf: null, url: "https://doi.org/10.1021/acsami.2c09367" },
    { authors: "T.-S. Jang, et al., Young Won Kim", title: "Topography-supported nanoarchitectonics of hybrid scaffold for systematically modulated bone regeneration and remodeling", journal: "Advanced Functional Materials, 2206863", year: 2022, if: 19.9, pdf: null, url: "https://doi.org/10.1002/adfm.202206863" },
    { authors: "S. Kang, et al., Young Won Kim", title: "High-power energy harvesting and imperceptible pulse sensing through peapod-inspired hierarchically designed piezoelectric nanofibers", journal: "Nano Energy, 99, 107386", year: 2022, if: 19.1, pdf: null, url: "https://doi.org/10.1016/j.nanoen.2022.107386" },
    { authors: "J. Han, et al., Young Won Kim", title: "Three-dimensionally printed recombinant human parathyroid hormone-soaked nanofiber sheet accelerates tendon-to-bone healing in a rabbit model of a chronic rotator cuff tear", journal: "Journal of Shoulder and Elbow Surgery, 31(8), 1628–1639", year: 2022, if: 3.5, pdf: null, url: "https://doi.org/10.1016/j.jse.2022.02.013" },
    { authors: "Young Won Kim*, et al.", title: "3D customized triboelectric nanogenerator with high performance achieved via charge-trapping effect and strain-mismatching friction", journal: "Nano Energy, 95, 107051", year: 2022, if: 19.1, pdf: null, url: "https://doi.org/10.1016/j.nanoen.2022.107051" },
    { authors: "J. W. Choi, et al., Young Won Kim", title: "A three-dimensional liquid-based exchangeable gradient osmosis chip for permeability controllable microfluidic device", journal: "ACS Applied Polymer Materials, 3, 5836–5844", year: 2021, if: 4.1, pdf: null, url: "https://doi.org/10.1021/acsapm.1c01072" },
    { authors: "E. M. Buisson, et al., Young Won Kim", title: "Transplantation of patient-specific bile duct bioengineered with chemically reprogrammed and microtopographically differentiated cells", journal: "Bioengineering & Translational Medicine, e10252", year: 2021, if: 10.7, pdf: null, url: "https://doi.org/10.1002/btm2.10252" },
    { authors: "Y. Kim*, Young Won Kim*, et al.", title: "Hepatic patch by stacking patient-specific liver progenitor cell sheets formed on multiscale electrospun fibers promotes regenerative therapy for liver injury", journal: "Biomaterials, 274, 120899", year: 2021, if: 12.5, pdf: null, url: "https://doi.org/10.1016/j.biomaterials.2021.120899" },
    { authors: "S. H. Kim, et al., Young Won Kim", title: "Additive manufacturing of a shift block via laser powder bed fusion: the simultaneous utilisation of optimised topology and a lattice structure", journal: "Virtual and Physical Prototyping, 15(4), 460–480", year: 2020, if: 7.3, pdf: null, url: "https://doi.org/10.1080/17452759.2020.1818917" },
    { authors: "H. B. Lee*, Young Won Kim*, S. H. Kim#, et al.", title: "Modular solder system with hierarchical morphology and backward compatibility", journal: "Small, 14(33), 1801349", year: 2018, if: 10.9, pdf: null, url: "https://doi.org/10.1002/smll.201801349" },
    { authors: "Young Won Kim*, et al.", title: "Enhanced piezoelectricity in a robust and harmonious multilayer assembly of electrospun nanofiber mats and microbead-based electrodes", journal: "ACS Applied Materials & Interfaces, 10(6), 5723–5730", year: 2018, if: 8.5, pdf: null, url: "https://doi.org/10.1021/acsami.7b18259" },
    { authors: "Young Won Kim*, J. Park*, N.-K. Lee, J. Yoon#", title: "Profile design of loop-type blade for small wind turbine", journal: "International Journal of Precision Engineering and Manufacturing-Green Technology, 4(4), 387–392", year: 2017, if: 3.8, pdf: null, url: "https://doi.org/10.1007/s40684-017-0043-9" },
    { authors: "H. B. Lee, et al., Young Won Kim", title: "3D customized and flexible tactile sensor using a piezoelectric nanofiber mat and sandwich-molded elastomer sheets", journal: "Smart Materials and Structures, 26(4), 045032", year: 2017, if: 3.0, pdf: null, url: "https://doi.org/10.1088/1361-665X/aa64ca" }
  ],

  underReview: [],

  domestic: [],

  patents: [         // 3. 특허 (국내). 등록 2건, 출원·심사 중 8건. 등록년도/출원년도 기준 정렬
    { inventors: "연시모, 김영원 외", title: "분말 베드 용융식 금속 3차원 프린팅 구조체의 실시간 검사 방법 및 이를 이용한 분말 베드 용융식 금속 3차원 프린팅 시스템", number: "등록 10-3041028 (출원 10-2023-0164289)", status: { ko: "등록", en: "Registered" }, year: 2026, url: null },
    { inventors: "이협, 김영원 외", title: "기계학습법을 이용한 분말 베드 용융식 금속 3차원 프린팅 구조체의 검사 방법", number: "등록 10-3055084 (출원 10-2023-0168421)", status: { ko: "등록", en: "Registered" }, year: 2026, url: null },
    { inventors: "손용, 김영원 외", title: "초음속 발사체용 소모성 방열 구조체, 그 제조방법, 및 그 작동방법", number: "출원 10-2024-0167696", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2024, url: null },
    { inventors: "연시모, 김영원 외", title: "등각 냉각 채널을 구비하는 금속 방열 구조체 및 그 제조방법", number: "출원 10-2024-0167697", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2024, url: null },
    { inventors: "어두민, 김영원 외", title: "분말 베드 용해 공정 기공 결함 제거를 위한 선택적 영역 재용융 방법", number: "출원 10-2024-0170084", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2024, url: null },
    { inventors: "김영원 외", title: "음향 데이터 기반 적층 제조 공정 제어 시스템 및 음향 데이터 기반 적층 제조 공정 제어 방법", number: "출원 10-2025-0152045", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2025, url: null },
    { inventors: "김영원 외", title: "열 이력 데이터 기반 적층 제조 공정 최적화 시스템 및 열 이력 데이터 기반 적층 제조 공정 최적화 방법", number: "출원 10-2025-0149716", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2025, url: null },
    { inventors: "김영원 외", title: "적층제조 공정의 계획원가와 실제원가 산출 및 비교 시스템 및 방법", number: "출원 10-2026-0182651", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2026, url: null },
    { inventors: "김영원 외", title: "분말베드융합 공정의 분말층 결함 검출 시스템 및 방법", number: "출원 10-2026-0182650", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2026, url: null },
    { inventors: "김영원 외", title: "적층제조 작업자의 암묵지 형식지화 시스템 및 방법", number: "출원 10-2026-0182652", status: { ko: "출원·심사 중", en: "Filed, under examination" }, year: 2026, url: null }
  ],

  books: [           // (선택) 저서·북챕터. 비우면 섹션 숨김
  ],

  conferences: [     // 4. 국제 학회 발표 (선택). 비우면 섹션 숨김
  ]
};
