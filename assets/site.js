/* EVERS Lab 공통 스크립트: 테마 주입, 언어 전환, 헤더/푸터, 페이지별 렌더링 */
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
  // 화면 모드: 기본은 화이트. 방문자가 고른 값은 해당 브라우저에 저장
  var MODE = "light";
  function applyTheme() {
    var T = window.THEME || {};
    var main = T.custom || (T.presets && T.presets[T.preset]) || "#002060";
    var dark = MODE === "dark", el = document.documentElement, root = el.style;
    var bg = "#10151F", accent = mix(main, "#A9C4FF", 0.92);
    el.setAttribute("data-theme", MODE);
    root.setProperty("--main", dark ? accent : main);
    root.setProperty("--mid", dark ? mix(accent, bg, 0.5) : mix(main, "#FFFFFF", T.midMix == null ? 0.55 : T.midMix));
    root.setProperty("--tint", dark ? mix(bg, accent, 0.12) : mix(main, "#FFFFFF", T.tintMix == null ? 0.92 : T.tintMix));
    root.setProperty("--hover", dark ? mix(accent, "#FFFFFF", 0.35) : mix(main, "#000000", T.hoverDarken == null ? 0.12 : T.hoverDarken));
    var m = document.querySelector('meta[name="color-scheme"]');
    if (m) m.setAttribute("content", dark ? "dark" : "only light");
  }
  function loadMode() {
    try { MODE = localStorage.getItem("evers-theme") === "dark" ? "dark" : "light"; } catch (e) { MODE = "light"; }
  }
  function modeLabel() { return LANG === "en" ? (MODE === "dark" ? "Switch to light theme" : "Switch to dark theme") : (MODE === "dark" ? "화이트 모드로 전환" : "다크 모드로 전환"); }
  function labelModeButton() {
    var b = document.getElementById("theme-toggle");
    if (b) { b.setAttribute("aria-label", modeLabel()); b.setAttribute("title", modeLabel()); }
  }
  function toggleMode() {
    MODE = MODE === "dark" ? "light" : "dark";
    try { localStorage.setItem("evers-theme", MODE); } catch (e) {}
    applyTheme(); labelModeButton();
  }

  /* ── 언어 ───────────────────────────── */
  var LANG = "ko";
  function loadLang() {
    try { LANG = localStorage.getItem("evers-lang") || "ko"; } catch (e) { LANG = "ko"; }
    if (LANG !== "ko" && LANG !== "en") LANG = "ko";
    document.documentElement.setAttribute("data-lang", LANG);
    document.documentElement.setAttribute("lang", LANG);
  }
  function toggleLang() {
    LANG = LANG === "ko" ? "en" : "ko";
    try { localStorage.setItem("evers-lang", LANG); } catch (e) {}
    document.documentElement.setAttribute("data-lang", LANG);
    document.documentElement.setAttribute("lang", LANG);
    var b = document.getElementById("lang-toggle");
    if (b) b.textContent = LANG === "ko" ? "EN" : "KO";
    labelModeButton();
    document.title = pageTitle();
  }
  // 이중언어 텍스트를 <span class="ko"> / <span class="en"> 쌍으로 출력 (CSS 가 표시 언어를 고름)
  function bi(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return dots(esc(obj));
    return '<span class="ko">' + dots(esc(obj.ko || "")) + '</span><span class="en">' + dots(esc(obj.en || obj.ko || "")) + "</span>";
  }
  // 가운뎃점(·)이 줄 첫머리로 떨어지지 않게 앞 글자에 붙임
  function dots(s) { return s.replace(/ · /g, "\u00a0· ").replace(/([^\s\u00a0])·/g, "$1\u2060·").replace(/L-PBF/g, "L-\u2060PBF"); }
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
    var lab = (S.lab && S.lab.short) || "EVERS Lab";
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
        '<button type="button" class="theme-toggle" id="theme-toggle">' +
          '<svg class="ic-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' +
          '<svg class="ic-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        '<button type="button" class="lang-toggle" id="lang-toggle" aria-label="Switch language">' + (LANG === "ko" ? "EN" : "KO") + "</button>" +
        (S.affiliationLogo ? '<a class="aff-logo" href="' + esc(safeUrl(S.affiliationUrl || "")) + '" target="_blank" rel="noopener" title="' + esc((S.affiliation && S.affiliation.ko) || "") + '"><img src="' + esc(safeUrl(S.affiliationLogo)) + '" alt="KITECH"></a>' : "") +
        (S.center && S.center.logo ? '<a class="aff-logo aff-logo-2" href="' + esc(safeUrl(S.center.url || "")) + '" target="_blank" rel="noopener" title="' + esc((S.center.name && S.center.name.ko) || "") + '"><img src="' + esc(safeUrl(S.center.logo)) + '" alt="KAMIC"></a>' : "") + "</div>" +
      "</div>";
    document.getElementById("lang-toggle").addEventListener("click", toggleLang);
    document.getElementById("theme-toggle").addEventListener("click", toggleMode);
    labelModeButton();
  }
  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    var c = S.contact || {};
    var em = c.email ? (typeof c.email === "string" ? c.email : c.email.user + "@" + c.email.domain) : "";
    el.innerHTML = '<div class="wrap footer-grid">' +
      '<div><div class="footer-logos">' + (S.affiliationLogo ? '<a class="footer-logo" href="' + esc(safeUrl(S.affiliationUrl || "")) + '" target="_blank" rel="noopener"><img src="' + esc(safeUrl(S.affiliationLogo)) + '" alt="KITECH"></a>' : "") +
      (S.center && S.center.logo ? '<a class="footer-logo" href="' + esc(safeUrl(S.center.url || "")) + '" target="_blank" rel="noopener"><img src="' + esc(safeUrl(S.center.logo)) + '" alt="KAMIC"></a>' : "") + "</div>" +
      '<div class="footer-name">' + esc(S.lab.short) + ' · ' + bi(S.lab.full) + '</div>' +
      '<div class="footer-sub"><span class="ko">' + esc(S.lab.acronym || "") + '</span><span class="en">' + esc((S.lab.full && S.lab.full.ko) || "") + '</span></div></div>' +
      '<div class="footer-contact">' + (S.center && S.center.url ? '<div><a href="' + esc(safeUrl(S.center.url)) + '" target="_blank" rel="noopener">' + bi(S.center.name) + '</a></div>' : '') +
      (c.address ? '<div>' + bi(c.address) + '</div>' : '') +
      (c.phone ? '<div>Tel. ' + esc(c.phone) + '</div>' : '') +
      (em ? '<div><a href="' + safeUrl("mailto:" + em) + '">' + esc(em) + '</a></div>' : '') +
      '<div>' + bi(S.footer) + '</div></div></div>';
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
      var rcEm = S.recruit.contact ? S.recruit.contact.user + "@" + S.recruit.contact.domain : "";
      var kw = (S.recruit.keywords || []).map(function (k, i) { return '<span><span class="ko">' + esc(k) + '</span><span class="en">' + esc((S.recruit.keywordsEn || [])[i] || k) + "</span></span>"; }).join("");
      rc.innerHTML = "<div><h2>" + bi(S.recruit.title) + "</h2><p>" + bi(S.recruit.body) + "</p>" +
        (kw ? '<div class="recruit-kw">' + kw + "</div>" : "") +
        (rcEm ? '<p class="recruit-contact">' + bi({ ko: "문의: ", en: "Contact: " }) + '<a href="' + safeUrl("mailto:" + rcEm) + '">' + esc(rcEm) + "</a></p>" : "") + "</div>" +
        '<a class="btn" href="' + esc(safeUrl(S.recruit.url)) + '" target="_blank" rel="noopener">' + bi(S.recruit.linkLabel) + "</a>";
    }
    var intro = document.getElementById("intro");
    if (intro) { if (S.intro && (S.intro.ko || S.intro.en)) intro.innerHTML = "<p>" + bi(S.intro) + "</p>"; else intro.hidden = true; }
    var h = document.getElementById("hero-title");
    if (h) h.innerHTML = "<h1>" + esc(S.lab.short) + "</h1><p>" + bi(S.lab.full) + '</p><p class="hero-aff">' + bi(S.affiliation) + (S.center && S.center.name ? " · " + bi(S.center.name) : "") + "</p>";
    // 최근 소식 3건
    var ln = document.getElementById("latest-news");
    if (ln) {
      var items = (window.NEWS || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); }).slice(0, 3);
      ln.innerHTML = items.length ? '<ul class="latest-list">' + items.map(function (n) {
        return '<li><time datetime="' + esc(n.date) + '">' + esc(n.date) + '</time><a href="news.html">' + bi(n.title) + "</a></li>";
      }).join("") + "</ul>" : '<p class="empty">' + bi({ ko: "등록된 소식이 없습니다.", en: "No news yet." }) + "</p>";
    }
  }

  /* ── 협력 네트워크 ─────────────────────── */
  function renderPartners() {
    var pt = document.getElementById("partners"), P = S.partners;
    if (!pt || !P || !P.groups) return;
    pt.innerHTML = '<div class="section-title"><h2>' + bi(P.title) + "</h2></div>" + P.groups.map(function (g) {
      return '<h3 class="partner-group">' + bi(g.title) + '</h3><ul class="partner-grid">' + g.items.map(function (x) {
        var n = typeof x.name === "string" ? x.name : x.name.ko + " (" + x.name.en + ")";
        return '<li><a href="' + esc(safeUrl(x.url)) + '" target="_blank" rel="noopener noreferrer" title="' + esc(n) + '">' +
          (x.logo ? '<img src="' + esc(safeUrl(x.logo)) + '" alt="' + esc(n) + '" width="' + (parseInt(x.width, 10) || 140) + '" loading="lazy">' : "<span>" + bi(x.name) + "</span>") + "</a></li>";
      }).join("") + "</ul>";
    }).join("");
  }

  /* ── 연구 분야 영상 ─────────────────────── */
  // 무음 자동 반복 영상. 움직임 줄이기 설정 사용자는 자동재생 대신 재생 버튼 표시
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function researchMedia(r) {
    if (r.video) {
      return '<video src="' + esc(safeUrl(r.video)) + '"' + (r.poster ? ' poster="' + esc(safeUrl(r.poster)) + '"' : "") +
        (REDUCED ? " controls" : " autoplay") + ' muted loop playsinline preload="metadata" aria-label="' + esc(t(r.title)) + '"></video>' +
        '<span class="ai-label">' + bi({ ko: "AI 생성 영상", en: "AI-generated video" }) + "</span>";
    }
    return r.image ? '<img src="' + esc(safeUrl(r.image)) + '" alt="">' : "";
  }
  function renderHomeResearch() {
    var el = document.getElementById("home-research");
    if (!el) return;
    var R = window.RESEARCH || [];
    if (!R.length) { el.hidden = true; return; }
    el.innerHTML = '<div class="section-title"><h2>' + bi({ ko: "연구 분야", en: "Research Areas" }) + '</h2><a class="more" href="research.html">' + bi({ ko: "자세히 보기", en: "Details" }) + " ›</a></div>" +
      '<div class="research-cards">' + R.map(function (r, i) {
        return '<article class="research-card"><div class="research-media">' + researchMedia(r) + "</div>" +
          '<div class="research-card-body"><div class="idx">0' + (i + 1) + "</div><h3>" + bi(r.title) + "</h3><p>" + bi(r.summary || r.desc) + "</p></div></article>";
      }).join("") + "</div>";
  }

  /* ── 페이지: 연구 ───────────────────────── */
  function renderResearch() {
    var el = document.getElementById("research");
    if (!el) return;
    el.innerHTML = (window.RESEARCH || []).map(function (r, i) {
      var kw = (r.keywords || []).map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("");
      return '<section class="research-item"><div class="research-img research-media">' + researchMedia(r) + "</div>" +
        '<div class="research-text"><div class="idx">0' + (i + 1) + "</div><h2>" + bi(r.title) + "</h2><p>" + bi(r.desc) + "</p>" +
        (kw ? '<div class="keywords">' + kw + "</div>" : "") + "</div></section>";
    }).join("");
  }

  function renderFacilities() {
    var el = document.getElementById("facilities");
    if (!el) return;
    var F = window.FACILITIES || [];
    if (!F.length) { el.hidden = true; return; }
    el.innerHTML = '<div class="section-title"><h2>' + bi({ ko: "연구 장비 · 인프라", en: "Facilities" }) + '</h2></div>' +
      '<div class="table-scroll"><table class="plain-table"><thead><tr><th>' + bi({ ko: "장비", en: "Equipment" }) + "</th><th>" + bi({ ko: "용도·사양", en: "Purpose / spec" }) + "</th></tr></thead><tbody>" +
      F.map(function (f) { return "<tr><td>" + bi(f.name) + "</td><td>" + bi(f.spec) + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }

  /* ── 페이지: 성과 ───────────────────────── */
  function boldMe(authors) {
    var s = esc(authors).replace(/\*/g, '<sup class="mk">*</sup>').replace(/#/g, '<sup class="mk">#</sup>');
    (S.myNames || []).forEach(function (n) {
      var e = esc(n).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      s = s.replace(new RegExp(e, "g"), "<b>" + esc(n) + "</b>");
    });
    return s;
  }
  function metrics(it) {
    var m = [];
    if (it.if) m.push("IF " + esc(it.if));
    if (it.jcr) m.push(esc(it.jcr));
    return m.length ? ' <span class="metric">' + m.join(" · ") + "</span>" : "";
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
    var sorted = items.slice().sort(byYearDesc), html = "", cur = null;
    sorted.forEach(function (it) {
      if (it.year !== cur) { if (cur !== null) html += "</ul></div>"; cur = it.year; html += '<div class="pub-year"><h3>' + esc(it.year) + '</h3><ul class="pub-list">'; }
      html += '<li><span class="entry">' + fmt(it) + "</span></li>";
    });
    el.innerHTML = html + (cur !== null ? "</ul></div>" : "");
  }
  function renderPublications() {
    var P = window.PUBLICATIONS;
    if (!P || !document.getElementById("pub-international")) return;
    var sb = document.getElementById("scholar-badge");
    if (sb) { if (S.scholar) sb.innerHTML = '<a class="scholar" href="' + esc(safeUrl(S.scholar)) + '" target="_blank" rel="noopener">Google Scholar ↗</a>'; else sb.hidden = true; }
    var jf = function (it) { return boldMe(it.authors) + ", " + esc(it.title) + ", <em>" + esc(it.journal) + "</em>." + metrics(it) + links(it); };
    renderList("pub-international", P.international, jf);
    var ur = document.getElementById("sec-underreview");
    if (ur) { if (P.underReview && P.underReview.length) renderList("pub-underreview", P.underReview, jf); else ur.hidden = true; }
    var bk = document.getElementById("sec-books");
    if (bk) { if (P.books && P.books.length) renderList("pub-books", P.books, function (it) {
      return boldMe(it.authors) + ", " + esc(it.title) + ", <em>" + esc(it.publisher || it.journal || "") + "</em>." + links(it); }); else bk.hidden = true; }
    renderList("pub-domestic", P.domestic, jf);
    renderList("pub-patents", P.patents, function (it) {
      return boldMe(it.inventors) + ", " + esc(it.title) + ", " + esc(it.number).replace(/\d{2}-[\d-]+/g, '<span class="nb">$&</span>') + ' <span class="nb">(' + bi(it.status) + ")</span>." + links(it);
    });
    var cs = document.getElementById("conferences");
    if (cs && !(P.conferences && P.conferences.length)) { cs.hidden = true; var cl = document.querySelector('.pub-nav a[href="#conferences"]'); if (cl) cl.hidden = true; }
    else renderList("pub-conferences", P.conferences, function (it) {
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
      "<div><h3>" + bi(pi.name) + '</h3><p class="pi-title">' + bi(pi.title) + (S.center && S.center.url ? ' · <a href="' + esc(safeUrl(S.center.url)) + '" target="_blank" rel="noopener">' + bi({ ko: "센터 홈페이지", en: "Center website" }) + " ↗</a>" : "") + "</p>" +
      "<h4>" + bi({ ko: "약력", en: "Biography" }) + "</h4><ul>" + (pi.bio || []).map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" +
      "<h4>" + bi({ ko: "연구 관심사", en: "Research Interests" }) + "</h4><ul>" + (pi.interests || []).map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" +
      (pi.awards && pi.awards.length ? "<h4>" + bi({ ko: "수상", en: "Awards" }) + "</h4><ul>" + pi.awards.map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" : "") +
      (pi.activities && pi.activities.length ? "<h4>" + bi({ ko: "학회 · 편집 활동", en: "Professional Activities" }) + "</h4><ul>" + pi.activities.map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" : "") +
      (pi.lectures && pi.lectures.length ? "<h4>" + bi({ ko: "강의", en: "Teaching" }) + "</h4><ul>" + pi.lectures.map(function (b) { return "<li>" + bi(b) + "</li>"; }).join("") + "</ul>" : "") +
      "<h4>" + bi({ ko: "연락처", en: "Contact" }) + '</h4><p id="pi-email"></p>' +
      (pi.links && pi.links.length ? '<p class="pi-links">' + pi.links.map(function (l) { return '<a href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a>"; }).join("") + "</p>" : "") + "</div>";
    // 이메일은 데이터에 분리 저장하고 여기서만 조합 (단순 스크래핑 완화)
    var em = pi.email, emEl = document.getElementById("pi-email");
    if (em && emEl) {
      var addr = typeof em === "string" ? em : (em.user + "@" + em.domain);
      var a = document.createElement("a"); a.href = safeUrl("mailto:" + addr); a.textContent = addr; emEl.appendChild(a);
    }

    var nt = document.getElementById("members-note");
    if (nt) { if (M.note && (M.note.ko || M.note.en)) nt.innerHTML = bi(M.note); else nt.hidden = true; }
    function person(s) {
      var meta = [];
      if (s.school && (s.school.ko || s.school.en)) meta.push(bi(s.school));
      if (s.degree) meta.push(bi(s.degree));
      return '<article class="person"><img src="' + esc(safeUrl(s.photo)) + '" alt=""><div class="person-body"><h3>' + bi(s.name) + '</h3><p class="meta">' + meta.map(function (m, i) { return '<span class="unit">' + m + (i < meta.length - 1 ? "\u00a0·" : "") + "</span>"; }).join(" ") + "</p>" +
        (s.coadvisor ? '<p class="meta">' + bi(s.coadvisor) + "</p>" : "") +
        (s.topic && (s.topic.ko || s.topic.en) ? '<p class="topic">' + bi(s.topic) + "</p>" : "") + "</div></article>";
    }
    var st = document.getElementById("students");
    if (st) {
      st.innerHTML = (M.students && M.students.length) ? M.students.map(person).join("") : '<p class="empty">' + bi({ ko: "재학생 정보가 아직 없습니다.", en: "No current students listed yet." }) + "</p>";
    }
    var inSec = document.getElementById("sec-interns"), inEl = document.getElementById("interns");
    if (inSec && inEl) {
      if (M.interns && M.interns.length) inEl.innerHTML = M.interns.map(person).join("");
      else inSec.hidden = true;
    }
    var al = document.getElementById("alumni");
    if (al) {
      al.innerHTML = (M.alumni && M.alumni.length) ?
        '<div class="table-scroll"><table class="alumni-table"><thead><tr><th>' + bi({ ko: "이름", en: "Name" }) + "</th><th>" + bi({ ko: "재학 시 과정", en: "Degree" }) + "</th><th>" + bi({ ko: "현재 소속", en: "Current affiliation" }) + "</th></tr></thead><tbody>" +
        M.alumni.map(function (a) { return "<tr><td>" + bi(a.name) + "</td><td>" + bi(a.degree) + (a.coadvisor ? ' <span class="co">' + bi(a.coadvisor) + "</span>" : "") + "</td><td>" + bi(a.now) + "</td></tr>"; }).join("") +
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

  function renderAlbum() {
    var el = document.getElementById("album");
    if (!el) return;
    var A = (window.ALBUM || []).slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });
    if (!A.length) { el.hidden = true; return; }
    el.innerHTML = '<div class="section-title"><h2>' + bi({ ko: "앨범", en: "Album" }) + '</h2></div><div class="album-grid">' +
      A.map(function (a) { return '<figure><img src="' + esc(safeUrl(a.image)) + '" alt=""><figcaption><time>' + esc(a.date) + "</time>" + bi(a.caption) + "</figcaption></figure>"; }).join("") + "</div>";
  }

  /* ── 실행 ───────────────────────────── */
  loadMode();
  applyTheme();
  loadLang();
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader(); renderFooter();
    renderHome(); renderHomeResearch(); renderResearch(); renderPartners(); renderFacilities(); renderPublications(); renderMembers(); renderNews(); renderAlbum();
    document.title = pageTitle();
  });
})();
