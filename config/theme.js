/* ─────────────────────────────────────────────────────────────
   WONDER Lab 테마 설정
   메인 색 1개만 정하면 중간 톤(mid)·호버(hover)·연한 배경(tint)은 자동 계산됩니다.

   사용법
   1) preset 값을 아래 presets 중 하나로 바꾸거나
   2) custom 에 HEX 값을 직접 넣습니다 (custom 이 있으면 preset 보다 우선)
      예) custom: "#7B1E2B"
   ───────────────────────────────────────────────────────────── */
window.THEME = {
  preset: "navy",
  custom: null,

  presets: {
    navy:     "#002060",   // 딥 네이비
    blue:     "#1F4E9C",   // 로열 블루
    green:    "#1C5E3A",   // 딥 그린
    burgundy: "#7B1E2B",   // 버건디
    charcoal: "#2F3640",   // 차콜
    teal:     "#0F6C74"    // 틸
  },

  // 자동 계산 강도 (0~1). 필요 시만 조정
  midMix: 0.55,    // mid  = main 을 흰색과 섞는 비율 (클수록 연함)
  tintMix: 0.92,   // tint = 아주 연한 배경
  hoverDarken: 0.12 // hover = main 을 어둡게 하는 비율
};
