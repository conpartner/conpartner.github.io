# 상상 스튜디오 (Sangsang Studio) — 공식 웹사이트

AI 비서 피클 활용 전문 스튜디오, 상상 스튜디오의 1인 기업·소상공인 AI 조직 컨설팅 랜딩페이지입니다. 정적 HTML(`index.html` + 상세 해설 `ep1.html`·`ep2.html`, 공용 스타일 `guide.css`)로 동작하며, 별도 빌드 없이 GitHub Pages로 서비스합니다.

## 페이지

| 경로 | 내용 |
| --- | --- |
| `/` | 메인 랜딩 (4개국어: 한국어 / English / 日本語 / 中文) |
| `/ep1.html` | EP.01 상세 해설 — 「비서가 있나요? 나만의 비서실 만들기!!」 (배경·활용 예시·5본부 29팀·첫 주 5단계·FAQ 9) |
| `/ep2.html` | EP.02 상세 해설 — 「보고용 대시보드(미니앱) 만들기」 (여섯 칸·만드는 6단계·가게 버전·FAQ 7) |
| `/tools.html` | 소상공인 전용 도구함 — iOS 앱 폴더 스타일 홈(6개 아이콘)에서 들어가는 배너·메뉴판·현수막 3분 시안 메이커(PNG 저장·인쇄), 소상공인 미니 ERP(일일 매출·지출·월 손익·재고·단골 메모), 마진·손익분기 계산기, 지원금·정부혜택 22건(대상·분야·지역 필터), 쇼츠 제작 스튜디오(기획안·해시태그 4세트·복사·파일 저장). 미니앱 `🧰 소상공인 전용 도구함`과 같은 화면을 웹에서 로그인 없이 |
| `/qr.png` | 상담용 QR 카드 — 새 공식 표준 `P` 로고 QR (웹사이트 → conpartner.github.io) |

메인 페이지의 각 쇼츠 카드에는 4개국어 모두 `상세 해설 읽기 →` 링크가 붙어 있습니다.

- 공개 주소: https://conpartner.github.io/
- 저장소: https://github.com/conpartner/conpartner.github.io (Public, `main` 브랜치가 Pages 소스)
- 언어: 한국어 / English / 日本語 / 中文 (우측 상단 전환 버튼, 선택 언어는 브라우저에 기억됨)
- 문의: 이메일 jinhonet@gmail.com (전화번호는 공개하지 않음)
- 공식 채널: 카카오톡 채널 `상상 스튜디오` (https://pf.kakao.com/_hXgDX) · 유튜브 `@AI-shortcontents` (https://www.youtube.com/@AI-shortcontents)
  - 상담 영역(문의처) 아래 `공식 채널 바로가기` 버튼 바로 2개로 연결됩니다.

## 수정 방법

1. `index.html`을 고칩니다. 다국어 문구는 파일 하단 스크립트의 `ko` / `en` / `ja` / `zh` 사전에 있습니다.
2. 이 폴더의 `index.html`을 저장소 `main` 브랜치 루트로 커밋·푸시하면 1~2분 안에 사이트에 반영됩니다.

## 배포 기록

- 2026-12-29: **스토어 카드 번호 배지(`N호`) 전체 제거** (`store.html`) — 대표님 지시 "그냥 번호를 다 빼자"로 카드 9장의 `N호` 번호 배지(1~9호)와 `.app-no` CSS를 모두 삭제. 표시 순서는 그대로 고정(🌤️ 출근길 1분 준비 맨 처음 · 🎡 니가 해라 맨 마지막). 기능 태그 `풀버전`·`채팅 연동형`은 유지하고 `.app-tag` 왼쪽 여백 제거, 데스크톱 `.app-head` 세로 가운데 정렬(아이콘과 제목 균형). 실제 출시 순번은 화면에 표시하지 않고 `outputs/store-links.md`에만 내부 기록으로 보관. 검수: `outputs/store-badges-1280.png` · `outputs/store-badges-390.png`
- 2026-12-29: **스토어 공개 앱 표시 순서 고정 — ① `🌤️ 출근길 1분 준비` 맨 처음 · ② `🎡 니가 해라` 맨 마지막** (`store.html`·`index.html`) — 대표님 지시로 표시 순서를 고정(신규 앱은 `🎡 니가 해라` 바로 앞에 삽입, 두 파일 HTML 주석에 규칙 명시). `store.html` 카드 9장을 🌤️ 출근길 1분 준비(6호)→📋 회사 사규·서식(2호)→🪪 명함 만들기(3호)→🎁 지원금 찾기(4호)→🏠 임대주택 조건 체크 라이트(5호)→🏠 임대주택 조건 체크 풀버전(7호)→🧾 영수증 지출일기(8호)→📣 오픈톡 홍보 치트키(9호)→🎡 니가 해라(1호)로 재배치, `<meta name="description">`·`<meta name="keywords">`·`og:description` 순서도 동기화. `index.html` `#store` 버튼 9개를 같은 순서로 재배치(각 버튼의 `data-i18n` 키는 앱별 고정 유지). 카드 블록·버튼 9개는 내용·링크·아이콘·문구 바이트 동일, 배지 `1호~9호`는 실제 출시 순번 그대로 보존. 검수: `outputs/store-reorder-390.png` · `outputs/store-reorder-1280.png`
- 2026-12-28: **피클 미니앱 스토어 공식 공유 링크 9종 — 9호 `📣 오픈톡 홍보 치트키` 추가** (`store.html`·`index.html`·`opentalk-promo.html`) — 쇼케이스 `store.html`에 9호 카드(3D 아이콘 A안 320px WebP data URI·스토어 `https://pickle.com/s/PPllM_GGTyhgMFe9DRX9xg`·웹 `opentalk-promo.html`)를 추가하고 9종 균형 그리드(데스크톱 3열 3행 · 태블릿 2열 4행 + 9호 전체 폭 · 모바일 1열), 메인 `#store` 카드 버튼 9개(데스크톱 3열 3행 · 모바일 2열 4행 + 9호 전체 폭, `store.app9` 4개국어 추가), `opentalk-promo.html` 상단 안내(hero 부제) 바로 아래 슬림 네이비→오렌지 스토어 배너(`<style id=storeCta>` 별도 삽입 · 웹 사본만 · 미니앱 본체 무변경). 전체 목록 `outputs/store-links.md`
- 2026-12-25: **피클 미니앱 스토어 공식 공유 링크 8종 — 8호 `🧾 영수증 지출일기`(채팅 연동형) 추가** (`store.html`·`index.html`·`receipt-diary.html`) — 쇼케이스 `store.html`에 8호 카드(영수증 지출일기 인라인 SVG 아이콘·`채팅 연동형` 태그·스토어 `https://pickle.com/s/6RpY_LwLTkpbALSFdPupcQ`·웹 `receipt-diary.html`)를 추가하고 8종 균형 그리드(데스크톱 4열 2행 · 태블릿 2열 4행 · 모바일 1열, 7호 풀버전 wide 해제)·문구 「8종」, 메인 `#store` 카드 버튼 8개(데스크톱 4열 2행 · 모바일 2열 4행, `store.app8`·`store.desc` 4개국어 「8종/여덟/Eight/8種/八款」, 카드 한 줄 정렬), `receipt-diary.html` 안내 배너 바로 아래 슬림 딥 네이비/버건디 스토어 배너(`<style id=storeCta>` 별도 삽입 · 미니앱 본체 무변경). 전체 목록 `outputs/store-links.md`
- 2026-12-25: **앱 푸터에 「🛍️ 개발자의 다른 앱 보기」 일괄 적용 (앱 개발 표준 2-25 · v2.6)** — 공개 웹 앱 22종 푸터의 「💬 개선 제안 · 문의」 바로 아래 1줄로 `🛍️ 개발자의 다른 앱 보기` → `https://conpartner.github.io/store.html`(`target=_blank rel=noopener`) 추가 (`grants`·`card-maker`·`company-rules`·`pay-wheel`·`rental-lite`·`rental-helper`·`receipt-diary`·`tools`(푸터 5곳)·`expense-diary`·`income-diary`·`market-radar`·`traffic-light`·`billiards-guide`·`idea-pump`·`story-studio`·`profile`·`site-maker`·`business-card`·`chatbot`·`consignment-card-generator`·`bulk-send`·`voice-memo`). `store.html` 카드 한 곳만 갱신하면 모든 앱에서 최신 앱이 보임 · `store.html`·`index.html` 자체와 콘텐츠 페이지는 제외 · `voice-memo.html`은 음성 메모장 수정(`1f5ee6c`) 뒤 별도 커밋으로 반영
- 2026-12-25: **피클 미니앱 스토어 공식 공유 링크 7종 — 6호 `🌤️ 출근길 1분 준비` · 7호 `🏠 임대주택 조건 체크`(풀버전) 추가** (`store.html`·`index.html`·`rental-helper.html`) — 쇼케이스 `store.html`에 6호 카드(3D 클레이 아이콘 256px WebP data URI·`📱 피클 앱에서 바로 쓰기 ›` → `https://pickle.com/s/yD6Pt4YfVyQMcDtokC_KTA`, 웹 버전 없음)와 7호 풀버전 카드(`풀버전` 태그·한 줄 전체 wide·스토어 `https://pickle.com/s/1DKstZbscjnlbm5kBjHAHA`·웹 `rental-helper.html`, 5호 라이트와 구분) 추가·문구 「7종」, 메인 `#store` 카드 버튼 7개(모바일 2열 3행 + 7번째 wide, 데스크톱 3열 2행 + 7번째 한 줄 전체, `store.app6`·`store.app7`·`store.desc` 4개국어 동기화), `rental-helper.html` 안내 배너 바로 아래 슬림 딥 틸/파란 스토어 배너(`<style id=storeCta>` 별도 삽입). 전체 목록 `outputs/store-links.md`
- 2026-12-24: **대외 홍보용 쇼케이스 `store.html` 신설·배포** (https://conpartner.github.io/store.html) — 피클 미니앱 스토어 출시 5종 카드(아이콘·`N호` 배지·스토어/웹 버튼 2개) + 카카오톡 오픈채팅방·채널·메인 홈페이지 카드 + OG 이미지 `og-sangsang-2026.png`(1200×630) 메타 + 우하단 36px 꺾쇠 점프 버튼. 기존 `index.html`·개별 앱 파일은 미수정
- 2026-12-24: **피클 미니앱 스토어 공식 공유 링크 5종 완성 — 5호 `🏠 임대주택 조건 체크 (라이트)` 추가** (`index.html`·`rental-lite.html`) — 메인 `#store` 카드 버튼 5개(모바일 2열 2행 + 5번째 `🏠 임대주택 조건 체크 (라이트)`→`https://pickle.com/s/ZWBDKr2suA880R2U1lnVog` 가로 꽉 채우기, 데스크톱 3열 정렬, 문구 「미니앱 5종」 4개국어), `rental-lite.html` 안내 배너 바로 아래 슬림 딥 틸/파란 배너 `📱 피클 앱에서 바로 쓰기` 추가(별도 `<style id=storeCta>` 삽입, 스토어판 미니앱·풀버전은 미수정). 전체 목록 `outputs/store-links.md`
- 2026-12-24: **피클 미니앱 스토어 공식 공유 링크 4종 완성** (`index.html`·`card-maker.html`·`grants.html`) — 메인 `#store` 카드 2×2 버튼 4개(🎡 니가 해라 · 📋 회사 사규·서식 · 🪪 명함 만들기→`https://pickle.com/s/cbbkJrxa1BTOfEQWLwNYYw` · 🎁 지원금 찾기→`https://pickle.com/s/UVkJPuHdEqj7hs1jgbJzcw`, 문구 「미니앱 4종」 4개국어), `#store` 카드 바로 아래 카카오톡 오픈채팅방 슬림 노란 버튼(`💬 피클 활용 오픈채팅방 참여하기`→`https://open.kakao.com/o/gPrsMO2i`, 4개국어), `card-maker.html`·`grants.html` 상단에 `📱 피클 앱에서 바로 쓰기` 슬림 배너 추가(스토어판 미니앱은 미수정). 전체 목록 `outputs/store-links.md`
- 2026-12-24: **피클 미니앱 스토어 공식 공유 링크 2종 연결** (`index.html`·`company-rules.html`·`pay-wheel.html`) — 메인 「소상공인 도구함」 아래 슬림 카드 `🛍️ 피클 미니앱 스토어 출시 앱`(🎡 니가 해라→`https://pickle.com/s/PO5Vdb8Tf85_epclmw4lkQ`, 📋 회사 사규·서식→`https://pickle.com/s/7JZD0vyuvrnMpFfyuQ24DA`, 4개국어), 두 웹 앱 상단에 `📱 피클 앱에서 바로 쓰기` 슬림 배너 추가(스토어판 미니앱은 미수정). 전체 목록 `outputs/store-links.md`
- 2026-12-23: **카카오톡 채널 주소 교체 — 새 `상상 스튜디오` 채널 `_hXgDX`** (24개 파일 62곳 · `index.html`·`ep1`~`ep10.html`·`checklist.html`·`diagnosis.html`·`mediakit.html`·`ebook.html`·`franchise.html`·`picks.html`·`tools.html`·`chatbot.html`·`traffic-light.html`·`expense-diary.html`·`income-diary.html`·`market-radar.html`·`README.md`) — 구 `피클 스튜디오` 채널 `pf.kakao.com/_ZyZxmX`(및 `/chat`) → **`https://pf.kakao.com/_hXgDX`**(`/chat` 유지, HTTP 200 확인 · 2026-12-23 개설)로 일괄 교체
- 2026-12-22: **브랜드명 1차 리브랜드 → `상상 스튜디오 (Sangsang Studio)`** (`rental-helper.html` 제외 HTML 34개·`README.md`·`guide.css`·`assets/analytics.js`·`qr.png`) — 스튜디오 브랜드 표기 일괄 치환(`상상 스튜디오` / `Sangsang Studio` / `SANGSANG STUDIO`, 슬로건 `Think and imagine.` 유지), 대표 로고 A(모던 네이비 전구)를 `assets/sangsang-logo.png`·`-192`·`-180`·`-64`·`-32`로 배치하고 파비콘·apple-touch-icon·og:image·헤더 마크에 적용, `qr.png` 캡션을 `상상 스튜디오`로 재생성(URL 동일). 콘텐츠 주제(피클 활용법·AI 비서 피클·피클 앱)와 외부 URL·`pickle.*` 키는 유지. 구글 폼 제목·설명·드라이브 파일명 갱신 + 문항①에 `임대주택 신청` 선택지 추가
- 2026-12-22: **조직 표기 `5본부 29팀` 동기화 — 사업·수익화본부 `미니앱 스토어팀` 신설** (`index.html` 4개국어·`ep1.html`·`ebook.html`·`README.md`) — 첫 화면 제목 `5개 본부 29개 팀`(영어 `5 divisions and 29 teams`·일본어 `5本部・29チーム`·중국어 `5 大本部与 29 个团队`), 조직도 설명 `5본부 29팀`(영어 `twenty-nine teams`). `ep1.html` 조직도 표 기준일 `2026년 12월 22일`·사업·수익화본부 9팀→10팀(`미니앱 스토어팀` 행 추가: 스토어 출품 기획, 심사·개인정보 사전 검수, 등록 초안·다운로드 추적), `ebook.html` 목차 갱신. 공개 제한 유지 — 휴대폰 번호 0건·개인정보 미노출

- 2026-12-20: **조직 표기 `5본부 28팀` 동기화 — 사업·수익화본부 `샵 오토메이션팀` 신설** (`index.html` 4개국어·`ep1.html`·`ebook.html`·`README.md`) — 첫 화면 제목 `5개 본부 28개 팀`(영어 `5 divisions and 28 teams`·일본어 `5本部・28チーム`·중국어 `5 大本部与 28 个团队`), 조직도 설명 `5본부 28팀`, 사업·수익화본부 목록에 `샵 오토메이션팀`(매장 출근 전 예열·조명·음악 ON, 퇴근 시 원터치 전체 OFF 세팅 대행) 추가. `ep1.html` 조직도 표 기준일 `2026년 12월 20일`·사업·수익화본부 8팀→9팀(샵 오토메이션팀 행 추가), `ebook.html` 목차 갱신. 공개 제한 유지 — 휴대폰 번호 0건·개인정보 미노출

- 2026-12-17: **전 사이트 QR을 새 공식 표준(가운데 민트 `P` 로고)으로 교체** (`qr.png`·`assets/checklist-qr.png`·`assets/diagnosis-qr.png`·`assets/diagnosis-survey-qr.png` + `assets/pickle-ai-checklist-{ko,en,ja,zh}.pdf`) — `qr.png`는 확정본 `qr-sangsang-logo.png` 그대로 적용(`https://conpartner.github.io/`, EP.01~07·picks), 나머지 3종은 **목적지 URL을 그대로 둔 채** 같은 P 로고 표준 QR로 재생성(`/#free`·`/checklist.html`·`/diagnosis.html`). 체크리스트 PDF 4종은 본문 텍스트 그대로 두고 86pt 인쇄 슬롯용 QR만 교체. 생성기는 `tools/make_pickle_qr.py`(생성 즉시 cv2 디코딩 검증·JSON 사이드카)

- 2026-12-16: **조직 표기 `5본부 27팀` 동기화** (`index.html` 4개국어·`ep1.html`·`ebook.html`·`README.md`) — 첫 화면 문구 `4개 본부 22개 팀`→`5개 본부 27개 팀`, 조직도 설명 `4본부 22팀`→`5본부 27팀`, 조직도에 **5. 웰빙사업부**(좋아하는 일을 수익으로 잇는 5팀) 열 추가. `ep1.html`의 낡은 `4본부 20팀`은 촬영 당시(2026-12-09) 기준임을 밝히고 현재 `5본부 27팀`으로 정리, 조직도 표에 무재고유통·광고·협찬사업팀과 웰빙사업부를 반영. 공개 제한 유지 — 사적 팀명·가족 건강 상세 미노출, 휴대폰 번호 0건

- 2026-12-13: **Bottom 버튼 흰 화면 수정 — 상하 이동 표준 v2** (`mediakit.html`·`expense-diary.html`·`market-radar.html`·`tools.html` + 미니앱 9종) — 아이폰에서 `Bottom`을 누르면 흰 화면만 보이던 문제. `window.scrollTo({top: scrollHeight, behavior:'smooth'})`가 실제 최대(`scrollHeight − clientHeight`)보다 화면 높이만큼 더 아래를 요청하던 것을, ① 실제 최대로 클램프 ② 엔진 smooth 대신 rAF로 직접 이동 ③ 도착 후 0~max 재클램프 ④ `ResizeObserver`로 토글 펼침 때 버튼 상태 갱신으로 바꿨습니다. 하단 여백도 고정 버튼 높이에 맞춰 정돈(tools 34→64px, pickle-consulting 96→168px — 하단 안내바 포함). 390px에서 13개 화면 실제 클릭 검증 통과
- 2026-12-12: **도구함 v3 통합 개편** (`tools.html`·미니앱 `🧰 소상공인 전용 도구함`) — 정부24 혜택알리미·소상공인 지원금 매칭·미니 ERP·쇼츠 제작 스튜디오를 한 폴더로 합침. 지원금은 중복을 합쳐 22건으로 정리하고 대상·분야·지역(시·도 가로 스크롤) 필터와 전체/개별 펼치기를 붙였으며, 개인 조건 항목은 전부 덜어 냄. 홈은 3×2 스퀘어클 6개(시안 메이커·지원금·정부혜택·미니 ERP·마진 계산기·쇼츠 스튜디오·무료 진단)와 아래 링크 줄(추천 장비·상상 스튜디오). 쇼츠는 앱에서 `prompt:` 제작 요청, 웹에서 기획안 복사·파일 저장·상담 연결로 동작
- 2026-12-12: **도구함을 iOS 앱 폴더 스타일로 개편** (`tools.html`·미니앱 `🧰 소상공인 전용 도구함`) — 블랙 바탕에 큰 제목과 둥근 폴더 박스, 3열 스퀘어클 아이콘 6개(시안 메이커·지원금 16선·마진 계산기·추천 장비·무료 진단·상상 스튜디오)로 홈을 바꾸고, 각 도구를 폴더 홈에서 바로 열리는 화면으로 분리. 아이콘을 눌러 들어간 도구 화면도 같은 다크 카드 톤으로 통일하고 `← 도구함` 복귀 버튼 추가
- 2026-12-12: **소상공인 전용 도구함 신설** (`tools.html`) — 배너·메뉴판·현수막 시안 메이커, 지원금 16선 필터, 마진 계산기. 메인 내비·섹션·푸터·`sitemap.xml` 연결, 미니앱 `🧰 소상공인 전용 도구함` 동시 배포
- 2026-12-09: **EP.01·EP.02 상세 해설 글 추가** (`ep1.html`·`ep2.html`·`guide.css`·`qr.png`) — 메인 쇼츠 카드에서 4개국어 링크로 연결
- 2026-12-08: 상담 문의처에서 개인 휴대폰 번호(`tel:`) 항목 제거 — 이메일·카카오톡 채널·유튜브만 유지 (4개국어)
- 2026-12-07: 지식재산권팀 역할에 **개인정보·사생활보호 상시 점검** 추가 (4개국어, 4본부 20팀 유지)
- 2026-12-06: 컨설팅 프로세스를 **무료 진단 → 정기 케어 5단계**로 확장 (4개국어, 단계별 배지 무료·기본 구축·확장 구축·마케팅·정기 케어, 3단계에 매장 전용 미니 ERP 명시, 히어로 CTA '1단계 무료 진단 신청하기')

- 2026-12-06: 콘텐츠 기획팀 신설 (4개국어, 4본부 20팀)
- 2026-12-06: `conpartner.github.io` 사용자 사이트로 이전 배포 (이전 주소: `https://conpartner.github.io/pickle-ai-consulting/`)
- 2026-12-06: 카카오채널 제작팀 신설 · 고객지원팀 카톡 채널 응대 반영 (4개국어, 4본부 19팀)
- 2026-12-06: 상담 영역에 공식 채널 바로가기 버튼(카카오톡 채널·유튜브) 추가, 조직도 1팀 표기를 공개용 `일정·연락팀`으로 변경 (4개국어)
- 2026-12-06: 브랜드명 `피클 AI 컨설팅` → **스튜디오 브랜드**(1차, 현 `상상 스튜디오 (Sangsang Studio)`) 일괄 리뉴얼 (4개국어 제목·내비·소개·푸터, 'AI 비서 피클 활용 전문 스튜디오' 소개 문구 추가, QR 카드 교체)
