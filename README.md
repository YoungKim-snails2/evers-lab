# EVERS Lab 홈페이지

제조 지능화 시스템 공학 연구실 (Engineering Virtual-Physical, Ever-learning Reasoning Systems) 공개 사이트.
GitHub Pages 용 정적 사이트. 서버·데이터베이스·빌드 도구 없음.

## 폴더 구조

```
index.html          홈 (히어로, 학생 모집, 진행 중 프로젝트)
research.html       연구 분야 3개
publications.html   성과 (국제 논문 / 국내 논문 / 특허 / 국제 학회)
members.html        구성원 (PI / 재학생 / 졸업생)
news.html           소식
config/theme.js     메인 색상 설정 (프리셋 6개 + 직접 입력)
data/               콘텐츠 파일 (한국어·영어 쌍)
  site.js           연구실 이름, 메뉴, 학생 모집 문구·링크, 푸터
  projects.js       홈 프로젝트 카드
  research.js       연구 분야
  publications.js   논문·특허·학회
  members.js        구성원
  news.js           소식 + 앨범(ALBUM)
  research.js       연구 분야 + 장비(FACILITIES)
assets/style.css    스타일
assets/site.js      공통 스크립트 (테마 계산, 언어 전환, 렌더링)
assets/img/         이미지 (현재 자리표시용 SVG)
papers/             논문 PDF 업로드 위치
```

## GitHub Pages 배포

1. GitHub 저장소 생성 (예: `evers-lab`), 이 폴더 내용 전체 업로드
2. 저장소 Settings → Pages → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save
3. 몇 분 후 `https://<계정명>.github.io/evers-lab/` 접속

## 콘텐츠 수정 방법

GitHub 웹에서 `data/` 안 파일 열기 → 연필 아이콘 → 편집 → Commit. 몇 분 후 자동 반영.

- 모든 문구: `{ ko: "한국어", en: "English" }` 형식. `en` 비워두면 한국어 표시.
- 논문 추가: `data/publications.js` 해당 배열에 한 항목 복사·수정. 연도 최신순 자동 정렬.
  저자명 뒤 `*`(제1저자), `#`(교신저자) 표기 가능. `if`, `jcr` 필드로 IF·JCR 표시. `underReview`, `books` 배열은 비우면 섹션이 숨겨짐.
- 구성원: PI `links`(Scholar·ORCID), `activities`(학회), `lectures`(강의), `interns` 배열 추가. 비우면 숨겨짐.
- 홈 하단 "최근 소식 3건"은 `news.js`에서 자동, 연구 페이지 하단 협력 네트워크는 `site.js`의 `partners`(로고는 `assets/img/partners/`).
- 푸터 주소·전화·이메일은 `site.js`의 `contact`.
- 본인 이름 굵게: `data/site.js` 의 `myNames` 에 있는 표기와 일치하면 자동 굵게 처리.
- 논문 PDF: `papers/` 폴더에 업로드 후 항목의 `pdf: "papers/파일명.pdf"` 지정.
- 이미지 교체: `assets/img/` 에 파일 업로드 후 데이터 파일의 `image`/`photo` 경로 변경.
  권장 크기: 히어로 1600×600, 프로젝트·연구·소식 800×500, 인물 400×400.

## 테마 색 변경

`config/theme.js` 만 수정.

```js
preset: "navy",   // navy / blue / green / burgundy / charcoal / teal
custom: null      // 직접 지정 시: custom: "#7B1E2B" (preset 보다 우선)
```

중간 톤, 호버 색, 연한 배경은 메인 색에서 자동 계산.

## 채워야 할 항목 (현재 예시 데이터)

- [ ] `assets/img/hero.svg` → 실제 대표 이미지
- [ ] `data/projects.js` → 진행 중 프로젝트 3~4개 확정
- [ ] `data/research.js` → 분야별 대표 그림 3장
- [ ] `data/publications.js` → 실제 논문·특허·학회 목록 (현재 항목은 형식 예시)
- [ ] `data/members.js` → PI 사진·기관 이메일, 재학생·졸업생
- [ ] `data/site.js` → `recruit.url` 학생연구원 모집 공고 주소

## 보류 항목 (요구사항 문서 기준)

관리자 페이지, Google Scholar 자동 연동, 독자 도메인, 정부과제 실적 공개.

## 보안 조치 (적용 완료)

정적 사이트라 서버·DB·로그인이 없어 공격면 자체가 작습니다. 그 위에 아래를 적용했습니다.

| 항목 | 내용 |
|---|---|
| CSP (Content-Security-Policy) | 각 HTML `<meta>`에 선언. 스크립트는 사이트 내부 파일만, 스타일·폰트는 Google Fonts만 허용. 외부 접속(`connect-src`), 플러그인, iframe 삽입(`frame-ancestors`) 차단 |
| XSS 방지 | 데이터 파일의 모든 문자열은 HTML 이스케이프 후 출력. 링크·이미지 주소는 `http(s)`, `mailto`, 내부 상대경로만 허용 (`javascript:` 등 차단) |
| 이메일 노출 완화 | 주소를 아이디·도메인으로 나눠 저장하고 화면에서만 조합. 단순 스크래퍼 수집 완화 |
| 외부 링크 | `rel="noopener"` 적용 |
| 외부 의존성 | 라이브러리 없음. 외부 요청은 Google Fonts 1건 (원하면 `assets/`에 폰트 파일 넣고 self-host 가능) |
| 저장소 위생 | `.nojekyll`로 빌드 비활성화. 논문 PDF 외 개인정보 파일 커밋 금지 |

### 운영 시 지켜야 할 것

- GitHub 계정 2단계 인증(2FA) 활성화
- 공개 저장소이므로 `data/` 에 개인 연락처(휴대전화, 집 주소, 주민번호 등) 기재 금지. 이메일은 기관 계정 사용 권장
- 학생 사진·이름 게시 전 본인 동의 확보
- 논문 PDF는 출판사 저작권 정책(저자 최종본 허용 여부) 확인 후 업로드
- 저장소 Settings → Branches 에서 `main` 브랜치 보호(직접 push 제한) 설정 시 실수 커밋 방지
- 히어로·프로젝트 이미지 업로드 전 EXIF(촬영 위치 등) 제거
