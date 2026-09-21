/* 성과 목록. 아래 항목은 형식을 보여주기 위한 예시입니다. 실제 실적으로 교체하세요.
   - authors: 저자 문자열. data/site.js 의 myNames 에 있는 표기는 자동으로 굵게 표시됩니다.
   - pdf: papers/ 폴더에 올린 PDF 경로 (없으면 null)
   - url: 원문(DOI 등) 링크 (없으면 null)
   - 연도별 최신순으로 자동 정렬됩니다. */
window.PUBLICATIONS = {

  international: [   // 1. 국제 저널 논문 (SCI급)
    {
      authors: "Youngwon Kim, A. Author, B. Author",
      title: "Example: Acoustic emission-based detection of lack-of-fusion defects in laser powder bed fusion",
      journal: "Journal Name",
      year: 2026,
      pdf: null,
      url: null
    },
    {
      authors: "A. Author, Youngwon Kim",
      title: "Example: A piezo-triboelectric hybrid sensor for process monitoring",
      journal: "Journal Name",
      year: 2025,
      pdf: "papers/example.pdf",
      url: "https://doi.org/"
    }
  ],

  domestic: [        // 2. 국내 저널 논문
    {
      authors: "김영원, 홍길동",
      title: "예시: 금속 적층제조 CT 기공 데이터의 표준화 방안",
      journal: "대한기계학회논문집",
      year: 2025,
      pdf: null,
      url: null
    }
  ],

  patents: [         // 3. 특허
    {
      inventors: "김영원 외",
      title: "예시: PBF 공정 이상 검출 방법 및 장치",
      number: "10-2025-0149716",
      status: { ko: "출원", en: "Filed" },
      year: 2025,
      url: null
    }
  ],

  conferences: [     // 4. 국제 학회 발표 (국내 학회 제외)
    {
      authors: "Youngwon Kim, A. Author",
      title: "Example: Gaze-based formalization of recoating inspection knowledge in PBF",
      venue: "International Conference Name, City, Country",
      year: 2026,
      pdf: null,
      url: null
    }
  ]
};
