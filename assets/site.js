/* WONDER Lab 공통 스크립트: 테마 주입, 언어 전환, 헤더/푸터, 페이지별 렌더링 */
(function () {
  "use strict";

  /* ── 테마 ───────────────────────────── */
  function hexToRgb(hex) {
    var h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return ("0" + v.toString(16)).slice(-2); }).join("");
  }
  function mix(hex, target, t) {   // hex 를 target 색과 t 비율로 섞음
    var a = hexToRgb(hex), b = hexToRgb(target);
    return rgbToHex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
  }
  function applyTheme() {
    var T = window.THEME || {};
    var main = T.custom || (T.presets && T.presets[T.preset]) || "#002060";
    var root = document.documentElement.style;
    root.setProperty("--main", main);
    root.setProperty("--mid", mix(main, "#FFFFFF", T.midMix == null ? 0.55 : T.midMix));
    root.setProperty("--tint", mix(main, "#FFFFFF", T.tintMix == null ? 0.92 : T.tintMix));
    root.setProperty("--hover", mix(main, "#000000", T.hoverDarken == null ? 0.12 : T.hoverDarken));
  }

  /* ── 언어 ───────────────────────────── */
  var LANG = "ko";
  function loadLang() {
    try { LANG = localStorage.getItem("wonder-lang") || "ko"; } catch (e) { LANG = "ko"; }
    if (LANG !== "ko" && LANG !== "en") LANG = "ko";
    document.documentElement.setAttribute("data-lang", LANG);
    document.documentElement.setAttribute("lang", LANG);
  }
  function toggleLang() {
    LANG = LANG === "ko" ? "en" : "ko";
    try { localStorage.setItem("wonder-lang", LANG); } catch (e) {}
    document.documentElement.setAttribute("data-lang", LANG);
    document.documentElement.setAttribute("lang", LANG);
    var b = document.getElementById("lang-toggle");
    if (b) b.textContent = LANG === "ko" ? "EN" : "KO";
    document.title = pageTitle();
  }
  // 이중언어 텍스트를 <span class="ko"> / <span class="en"> 쌍으로 출력 (CSS 가 표시 언어를 고름)
  function bi(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return esc(obj);
    return '<span class="ko">' + esc(obj.ko || "") + '</span><span class="en">' + esc(obj.en || obj.ko || "") + "</span>";
  }
  function t(obj) { if (obj == null) return ""; if (typeof obj === "string") return obj; return LANG === "en" ? (obj.en || obj.ko || "") : (obj.ko || ""); }
  // 링크 주소는 http(s), mailto 또는 사이트 내부 상대경로만 허용 (javascript: 등 차단)
  function safeUrl(u) {
    if (!u) return "";
    u = String(u).trim();
    if (/^(https?:\/\/|mailto:)/i.test(u)) return u;
    if (/^[a-z0-9_\-./#?=&%]+$/i.test(u) && u.indexOf("//") !== 0) return u;
    return "";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ── 헤더 / 푸터 ───────────────────────── */
  var S = window.SITE || {};
  function currentFile() {
    var p = location.pathname.split("/").pop();
    return p === "" ? "index.html" : p;
  }
  function pageTitle() {
    var here = currentFile();
    var item = (S.nav || []).filter(function (n) { return n.href === here; })[0];
    var lab = (S.lab && S.lab.short) || "WONDER Lab";
    return item && here !== "index.html" ? t(item.label) + " · " + lab : lab;
  }
  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var here = currentFile();
    var nav = (S.nav || []).map(function (n) {
      var cur = n.href === here ? ' aria-current="page"' : "";
      return '<li><a href="' + n.href + '"' + cur + ">" + bi(n.label) + "</a></li>";
    }).join("");
    el.innerHTML =
      '<div class="wrap">' +
        '<a class="brand" href="index.html"><span class="brand-short">' + esc(S.lab.short) + '</span>' +
        '<span class="brand-full">' + bi(S.lab.full) + "</span></a>" +
        '<div class="nav-right"><nav class="site-nav" aria-label="Main"><ul>' + nav + "</ul></nav>" +
        '<button type="button" class="lang-toggle" id="lang-toggle" aria-label="Switch language">' + (LANG === "ko" ? "EN" : "KO") + "</button></div>" +
      "</div>";
    document.getElementById("lang-toggle").addEventListener("click", toggleLang);
  }
  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.innerHTML = '<div class="wrap"><span>' + bi(S.footer) + "</span><span>" + esc(S.lab.acronym || "") + "</span></div>";
  }

  /* ── 페이지: 홈 ───────────────────────── */
  function renderHome() {
    var proj = document.getElementById("projects");
    if (!proj) return;
    proj.innerHTML = (window.PROJECTS || []).map(function (p) {
      return '<article class="card"><img src="' + esc(safeUrl(p.image)) + '" alt=""><div class="card-body"><h3>' + bi(p.title) + "</h3><p>" + bi(p.desc) + "</p></div></article>";
    }).join("");
    var rc = document.getElementById("recruit");
    if (rc && S.recruit) {
      rc.innerHTML = "<div><h2>" + bi(S.recruit.title) + "</h2><p>" + bi(S.recruit.body) + "</p></div>" +
        '<a class="btn" href="' + esc(safeUrl(S.recruit.url)) + '" target="_blank" rel="noopener">' + bi(S.recruit.linkLabel) + "</a>";
    }
    var h = document.getElementById("hero-title");
    if (h) h.innerHTML = "<h1>" + esc(S.lab.short) + "</h1><p>" + bi(S.lab.full) + "</p>";
  }

  /* ── 페이지: 연구 ───────────────────────── */
  function renderResearch() {
    var el = document.getElementById("research");
    if (!el) return;
    el.innerHTML = (window.RESEARCH || []).map(function (r, i) {
      var kw = (r.keywords || []).map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("");
      return '<section class="research-item"><div class="research-img"><img src="' + esc(safeUrl(r.image)) + '" alt=""></div>' +
        '<div class="research-text"><div class="idx">0' + (i + 1) + "</div><h2>" + bi(r.title) + "</h2><p>" + bi(r.desc) + "</p>" +
        (kw ? '<div class="keywords">' + kw + "</div>" : "") + "</div></section>";
    }).join("");
  }

  /* ── 페이지: 성과 ───────────────────────── */
  function boldMe(authors) {
    var s = esc(authors);
    (S.myNames || []).forEach(function (n) {
      var e = esc(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      s = s.replace(new RegExp(e, "g"), "<b>" + esc(n) + "</b>");
    });
    return s;
  }
  function links(item) {
    var out = [];
    if (item.pdf) out.push('<a href="' + esc(safeUrl(item.pdf)) + '" target="_blank" rel="noopener">PDF</a>');
    if (item.url) out.push('<a href="' + esc(safeUrl(item.url)) + '" target="_blank" rel="noopener">Link</a>');
    return out.length ? '<span class="pub-links">' + out.join("") + "</span>" : "";
  }
  function byYearDesc(a, b) { return (b.year || 0) - (a.year || 0); }
  function renderList(id, items, fmt) {
    var el = document.getElementById(id);
    if (!el) return;
    if (!items || !items.length) { el.innerHTML = '<p class="empty">' + bi({ ko: "등록된 항목이 없습니다.", en: "No entries yet." }) + "</p>"; return; }
    el.innerHTML = '<ul class="pub-list">' + items.slice().sort(byYearDesc).map(function (it) {
      return '<li><span class="year">' + esc(it.year || "") + '</span><span class="entry">' + fmt(it) + "</span></li>";
    }).join("") + "</ul>";
  }
  function renderPublications() {
    var P = window.PUBLICATIONS;
    if (!P || !document.getElementById("pub-international")) return;
    renderList("pub-international", P.international, function (it) {
      return boldMe(it.authors) + ", " + esc(it.title) + ", <em>" + esc(it.journal) + "</em>, " + esc(it.year) + "." + links(it);
    });
    renderList("pub-domestic", P.domestic, function (it) {
      return boldMe(it.authors) + ", " + esc(it.title) + ", <em>" + esc(it.journal) + "</em>, " + esc(it.year) + "." + links(it);
    });
    renderList("pub-patents", P.patents, function (it) {
      return boldMe(it.inventors) + ", " + esc(it.title) + ", " + esc(it.number) + " (" + bi(it.status) + "), " + esc(it.year) + "." + links(it);
    });
    renderList("pub-conferences", P.conferences, function (it) {
      return boldMe(it.authors) + ", " + esc(it.title) + ", <em>" + esc(it.venue) + "</em>, " + esc(it.year) + "." + links(it);
    });
  }

  /* ── 페이지: 구성원 ───────────────────────── */
  function renderMembers() {
    var M = window.MEMBERS;
    var piEl = document.getElementById("pi");
    if (!M || !piEl) return;
    var pi = M.pi;
    piEl.innerHTML =
      '<img src="' + esc(safeUrl(pi.photo)) + '" alt="">' +
      "<div><h3>" + bi(pi.name) + '</h3><p class="pi-title">' + bi(pi.title) + "</p>" +
      "<h4>" + bi({ ko: "약력", en: "Biography" }) + "</h4><ul>" + (pi.bio || []).map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" +
      "<h4>" + bi({ ko: "연구 관심사", en: "Research Interests" }) + "</h4><ul>" + (pi.interests || []).map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" +
      "<h4>" + bi({ ko: "연락처", en: "Contact" }) + '</h4><p id="pi-email"></p></div>';
    // 이메일은 데이터에 분리 저장하고 여기서만 조합 (단순 스크래핑 완화)
    var em = pi.email, emEl = document.getElementById("pi-email");
    if (em && emEl) {
      var addr = typeof em === "string" ? em : (em.user + "@" + em.domain);
      var a = document.createElement("a"); a.href = safeUrl("mailto:" + addr); a.textContent = addr; emEl.appendChild(a);
    }

    var st = document.getElementById("students");
    if (st) {
      st.innerHTML = (M.students && M.students.length) ? M.students.map(function (s) {
        return '<article class="person"><img src="' + esc(safeUrl(s.photo)) + '" alt=""><h3>' + bi(s.name) + '</h3><p class="meta">' + bi(s.school) + " · " + bi(s.degree) + '</p><p class="topic">' + bi(s.topic) + "</p></article>";
      }).join("") : '<p class="empty">' + bi({ ko: "재학생 정보가 아직 없습니다.", en: "No current students listed yet." }) + "</p>";
    }
    var al = document.getElementById("alumni");
    if (al) {
      al.innerHTML = (M.alumni && M.alumni.length) ?
        '<div class="table-scroll"><table class="alumni-table"><thead><tr><th>' + bi({ ko: "이름", en: "Name" }) + "</th><th>" + bi({ ko: "재학 시 과정", en: "Degree" }) + "</th><th>" + bi({ ko: "현재 소속", en: "Current affiliation" }) + "</th></tr></thead><tbody>" +
        M.alumni.map(function (a) { return "<tr><td>" + bi(a.name) + "</td><td>" + bi(a.degree) + "</td><td>" + bi(a.now) + "</td></tr>"; }).join("") +
        "</tbody></table></div>" :
        '<p class="empty">' + bi({ ko: "졸업생 정보가 아직 없습니다.", en: "No alumni listed yet." }) + "</p>";
    }
  }

  /* ── 페이지: 소식 ───────────────────────── */
  function renderNews() {
    var el = document.getElementById("news");
    if (!el) return;
    var items = (window.NEWS || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
    if (!items.length) { el.innerHTML = '<p class="empty">' + bi({ ko: "등록된 소식이 없습니다.", en: "No news yet." }) + "</p>"; return; }
    el.innerHTML = '<ul class="news-list">' + items.map(function (n) {
      var img = n.image ? '<img src="' + esc(safeUrl(n.image)) + '" alt="">' : "";
      return '<li class="news-item' + (n.image ? "" : " no-image") + '">' + img + "<div><time datetime=\"" + esc(n.date) + '">' + esc(n.date) + "</time><h3>" + bi(n.title) + "</h3><p>" + bi(n.body) + "</p></div></li>";
    }).join("") + "</ul>";
  }

  /* ── 실행 ───────────────────────────── */
  applyTheme();
  loadLang();
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader(); renderFooter();
    renderHome(); renderResearch(); renderPublications(); renderMembers(); renderNews();
    document.title = pageTitle();
  });
})();
