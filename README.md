# QUOC Korea

quoc.rubiworkshop.com 원페이지 정적 사이트 (GitHub Pages). parleecycles.co.kr, crustbikes.co.kr, bastioncycles.co.kr, tsubasabicycles.co.kr과 같은 구조입니다.

- `index.html` 한국어 원페이지 (QUOC · RANGE · M3 · GRAN TOURER III · MOTION · QUOC RIDE SEOUL · INTERVIEW · SIZE · STORY · CARE · WARRANTY · SHOWROOM)
- 디자인은 rubi.kr과 같은 체계(2026-10 리디자인): 영문 Pretendard · 한글 에스코어 드림, 웨이트 400, 흑백과 얇은 라인, 각진 버튼, 라이트/다크 자동. 일본어 페이지는 빌드 시 Noto Sans JP로 바뀝니다.
- `en/index.html`, `ja/index.html` 영어 · 일본어 페이지 (빌드로 생성, 직접 수정하지 않음)
- `index.src.html` 편집용 한국어 원본. 사이즈 표는 `{{SIZE_TABLE}}` 자리에 빌드 시 채워집니다 (`tools/build.py` 안의 수치).
- `i18n/` 번역 사전 (`ko.json` 원문 목록, `en.json` · `ja.json` 원문→번역)
- `tools/build.py` 한국어 페이지, 번역 페이지, sitemap.xml을 한 번에 생성
- `404.html` 하위 주소(/m3, /gran-tourer, /motion, /ride-seoul, /interview, /size, /dealers 등)를 섹션으로 연결. 예전 /m-pro-lace 주소는 라인업(#range)으로 보냅니다
- `images/` 섹션별 이미지 (`hero`, `brand`, `m3pro`, `m3air`, `gt3`, `motion`, `ride`). `ride`는 루비워크샵 저널의 QUOC 라이드 서울 사진입니다
- `images/care`, `images/warranty`는 QUOC 공식 사이트 Our Process 페이지 사진(케어: 슈즈 점검·솔과 힐 패드, 워런티: 라스트·아웃솔 샘플), `images/showroom/01.jpg`는 루비워크샵 쇼룸 페이지 사진, `02.jpg`는 Our Process의 슈즈 사진입니다 (2026-12-10)
- `.github/image-manifest.txt` + `fetch-images.yml` QUOC 공식 사이트(quoc.cc) CDN 이미지 이전용 워크플로

## 처음 올릴 때
1. 저장소 `sereno-kwon/quoc`를 만들고 이 폴더를 main에 푸시합니다.
2. Settings → Pages → Source: Deploy from a branch, Branch: main / (root).
3. 도메인 DNS에 `quoc` CNAME 레코드를 `sereno-kwon.github.io`로 추가하고, Pages 설정에서 Custom domain에 `quoc.rubiworkshop.com`을 넣습니다 (CNAME 파일은 이미 들어 있음).
4. 푸시하면 `fetch-images.yml`이 매니페스트의 이미지를 받아 `images/`에 커밋합니다. Actions → Fetch images from QUOC CDN에서 FAIL이 있으면 해당 줄의 URL을 바꿔 다시 푸시합니다.
5. 파비콘은 별도로 넣어야 합니다: `images/favicon-48.png`, `images/favicon-96.png`, `images/apple-touch-icon.png`(180px), `images/logo-512.png`. 로고(`images/logo-white.png`)는 CSS에서 헤더는 검정, 히어로와 다크모드는 흰색으로 칠해지므로 어떤 색 로고여도 됩니다.

## 이미지
매니페스트를 수정해 main에 푸시하면 Actions가 이미지를 받아 `images/`에 커밋합니다.
이미 받은 파일은 건너뛰므로, 이미지를 교체할 때는 해당 파일을 지우거나 새 파일명으로 추가합니다.
루비에서 직접 촬영한 사진으로 바꿀 때는 같은 경로에 덮어쓰면 됩니다.

## 문구 수정과 번역
1. `index.src.html`의 한국어 문구를 고칩니다.
2. `python3 tools/build.py` 로 한국어 페이지를 만들고, `python3 i18n/extract.py` 로 `ko.json`을 갱신합니다.
3. 새로 생기거나 바뀐 한국어 문장을 `en.json` · `ja.json`에 같은 키로 추가합니다. HTML 태그는 원문과 똑같이 유지합니다.
4. 다시 `python3 tools/build.py` 를 실행하면 번역되지 않은 문장이 있을 때 목록으로 알려줍니다.

빌드에는 `beautifulsoup4`가 필요합니다 (`pip install beautifulsoup4`).

## QUOC Rider 모집 페이지
- `ambassador/index.html` 2027 QUOC Rider(후원 라이더) 모집 (quoc.rubiworkshop.com/ambassador/). 한국어 단독 페이지라 빌드 대상이 아니며 직접 편집합니다. 활동, 혜택, 약속, FAQ는 「2027 QUOC 스폰서십 계약서」 기준이며(2026-12-21, 이전엔 앰버서더 계약서 기준), 계약서를 고치면 이 페이지와 /document/를 함께 고칩니다.
- 본문 사진은 QUOC 라이드 서울 사진(`images/ride/`)을 씁니다: About 02 · 03, 활동 카드 06 · 04 · 05. 히어로는 `images/hero/01.jpg` 그대로입니다.
- 지원서는 `data-endpoint`가 비어 있으면 help@rubi.kr 메일로 열리고, `tools/ambassador-apply.gs`를 Apps Script 웹앱으로 배포해 주소를 넣으면 구글 시트에 쌓이고 알림 메일이 옵니다.
- 사이트맵 항목은 `tools/build.py`가 함께 씁니다. /ambassadors, /influencer, /quoc-rider, /rider 같은 주소는 `404.html`이 이 페이지로 보냅니다.

## 2027 QUOC 스폰서십 계약서 온라인 체결 (/document/)
- `document/index.html` QUOC Rider 후원 계약서 전문과 온라인 체결 양식 (quoc.rubiworkshop.com/document/). 한국어 단독, 빌드 대상이 아니며 직접 편집합니다. 구성은 요헤미티 온라인 세일즈 가이던스(yohemite.rubisupply.com)의 계약 조건 아코디언 + 참여 확정 양식을 따릅니다.
- 계약서는 「2027 QUOC 스폰서십 계약서」 PDF(제1조~제14조, 별지 1~3)에 온라인 체결용 제15조를 더한 것입니다. 판 표기는 "2026년 12월 22일 온라인 판"이며, 계약서를 고치면 `document/index.html`의 판 날짜(머리, 요약, 02 Contract, 동의 항목)와 `document/contract.js`의 `EDITION`, `EDITION_KO`, 두 화면의 `contract.js?v=`를 함께 바꿉니다. 판이 바뀌면 이전에 보낸 최종 조건 링크는 쓸 수 없습니다.
- 2026-12-22 변경: 라이더 정보 제출과 루비 조건 작성 분리(제14조, 제15조), 후원 표시는 필요한 콘텐츠에만(제4조, 별지 3), 라이드 행사 연간 2회 이상 참여 필수(제3조 제6항).
- 체결 순서: 라이더가 /document/에서 본인 정보만 제출(청약 아님) → 루비 멤버가 /document/manage/에서 지급 제품과 개별 합의 조건을 더해 최종 조건 링크 전송 → 라이더가 링크에서 확인하고 동의 문구 전송(청약) → 루비 멤버가 같은 화면에서 문구를 대조한 뒤 승낙 메일과 계약서 PDF 발송(승낙, 발송일이 계약 체결일). 문구는 루비워크샵 카카오톡 채널(https://pf.kakao.com/_qxgqDxd/chat)이나 help@rubi.kr로 받습니다.
- `document/manage/index.html` 루비 멤버용 내부 화면. 로그인은 없지만 자료를 담거나 저장하지 않으며, 붙여 넣은 내용은 그 브라우저 안에서만 처리됩니다. `noindex,nofollow`이고 다른 페이지에서 링크하지 않으며 통계 태그도 넣지 않습니다. 계약서 PDF 본문은 /document/에서 불러와 채우므로 따로 고칠 필요가 없습니다.
- `document/contract.js` 두 화면이 함께 쓰는 문구 틀과 대조 규칙.
- 최종 조건 링크는 `/document/#c=...` 형식이며 조건만 담고 개인정보는 넣지 않습니다. 예전 `?model=...` 링크는 더 이상 조건을 채우지 않습니다.
- 만 19세 미만은 생년월일로 걸러 온라인 체결을 막고, 별지 2 법정대리인 동의서를 포함한 계약서로 따로 체결합니다.
- 선정된 라이더에게만 링크로 보내는 페이지라 `noindex,follow`이며 사이트맵에 넣지 않습니다. /contract, /agreement, /ambassador-contract 주소는 `404.html`이 이 페이지로 보냅니다. 모집 페이지 05 Process의 "미팅과 계약" 칸에서 링크합니다.
- GA4: `contract_copy`, `contract_kakao_click`, `contract_mail_click`, `contract_print`.

## My QUOC 2026 (라이더 참여 이벤트)
- 목적: 실제 QUOC 라이더의 사진과 그 순간의 기억을 소개해 다른 라이더의 공감과 참여를 이끄는 것. 제품 평가나 고객 조사가 아니므로 사이즈 · 주행거리 · 추천 점수 · 장단점 항목은 받지 않습니다.
- `survey/index.html` 소개 페이지 (quoc.rubiworkshop.com/survey/): 취지 → 게시물 예시 → 참여 혜택 → 대상 · 마감 → 참여 버튼. 공개 이벤트라 `index,follow`이고 사이트맵에 들어 있습니다 (`tools/build.py` 하위 페이지 목록).
- 참여는 @quoc_korea 인스타그램 DM(https://ig.me/m/quoc_korea)으로 받습니다 (2026-12-01 변경). 소개 페이지 05 Send에 DM 양식(이야기, 루비워크샵 회원 아이디, 게시 · 개인정보 동의)과 복사 버튼, 게시 · 개인정보 안내가 있습니다. 사진 선별 · 자르기, 모델 확인, 문장 정리, 추가 자료 요청은 브랜드가 맡습니다.
- `survey/form/`은 예전 제출 폼 주소로, 지금은 소개 페이지 05 Send(`/survey/#send`)로 넘깁니다. `tools/survey-submit.gs`는 쓰지 않습니다.
- 사진: `images/survey/` (`hero-02~04` 히어로 슬라이드, `about-01~03`, `example-01~02` 게시물 예시, `join-01`, `og.jpg`). 히어로는 5초마다 바뀌고, 자바스크립트가 없거나 움직임 줄이기 설정이면 첫 장만 보입니다.
- 게시물 예시의 문장과 `@your_account`는 자리 표시용입니다. 사전 검증 참여자의 실제 사진과 이야기가 나오면 `example-01~02`와 예시 문장을 바꿉니다.
- 혜택 조건(루비워크샵 적립금 10,000원 · 5만 원 이상 구매 시, 2026-12-04 할인쿠폰 선택지 폐지, 2027. 6. 30까지, 접수 확인 후 7일 안에 지급, 인스타그램 계정당 1회)은 소개 페이지 히어로 · 03 Benefit · 04 Join, 메타 설명에 들어 있습니다. 바꿀 때는 `10,000`, `1만 원`, `2027. 6. 30`, `7일`을 함께 찾아 고칩니다. 마감(`12. 31`, `12월 31일`)도 같은 방식입니다.
- 혜택은 게시 여부나 내용과 관계없이 참여 조건(QUOC 슈즈가 보이는 사진 1장 이상, 이야기, 동의)만 보고 지급합니다.
- 운영: 받은 DM마다 접수 확인 답장을 보내고, 시트에 계정 · 회원 아이디 · 혜택 지급 · 게시 상태를 적어 둡니다 (혜택은 인스타그램 계정당 1회). 사전 검증은 3~5명에게 먼저 DM을 받아 막히는 부분과 운영 작업량을 확인하고, 공개 후에는 GA4 이벤트(`survey_join_click`, `survey_template_copy`)와 받은 DM 수, 쓸 수 있는 이야기 수, 반응, 보상 사용률을 봅니다.
- /my-quoc, /review, /rider-survey 같은 주소는 `404.html`이 소개 페이지로 보냅니다.

## My QUOC 2026 라이더 스토리 (/myquoc-2026/)
- `myquoc-2026/index.html` My QUOC 2026으로 받은 라이더 사진과 이야기를 한 사람씩 정리하는 페이지 (quoc.rubiworkshop.com/myquoc-2026/). 한국어 단독, 빌드 대상이 아니며 직접 편집합니다.
- 디자인은 대림미술관 The Collectors Part 3 온라인 리플렛 구성과 색을 따릅니다: 라벤더 표지(#848dc4, 부제 #5a4298) → 스토리마다 섹션 하나(바탕 흰색 #ffffff · 연보라 #e7eaf3 · 회색 #eeeeee 순서) → 어두운 마무리 띠(#292929). 서체는 사이트 체계(Pretendard · 에스코어 드림, 웨이트 400) 그대로입니다. 1024px 이상에서는 리플렛을 펼친 지면처럼 표지는 왼쪽 제목 · 오른쪽 목차 루트, 스토리는 왼쪽 장소 이름(스크롤을 따라 내려옴) · 오른쪽 사진과 글로 배치됩니다.
- 스토리 추가: 파일 안 주석대로 `<section class="room ...">`를 복사해 번호(s01…)와 바탕(t1→t2→t3)을 이어 가고, 배치는 e-side(사진 왼쪽 · 글 오른쪽), e-center(큰 사진 한 장), e-pair(사진 두 장) 중 고릅니다. 사진은 `images/myquoc-2026/`에 둡니다. 표지 목차(`.route`)에 같은 번호로 한 줄 추가하고 `--n`을 스토리 수로 바꿉니다.
- 공개 페이지(`index,follow`)이고 `tools/build.py`가 사이트맵에 넣습니다 (robots가 index일 때만). 스토리를 추가한 뒤 `python3 tools/build.py`를 실행하면 lastmod가 갱신됩니다.
- 스토리 목록: 01 @_bastiwoong (Jaewoong, M3 Pro, 실내 촬영, 2026-12-19 추가), 02 @5ri_psy2997 (Seoyeon, Motion, 집에 가는 밤길, 2026-12-19 추가, 좌우를 바꾼 `e-side flip`), 03 @miiiinnsun (Minsun, M3 Air, 프로필 촬영, 2026-12-19 추가), 04 @j.dahyeda (정다혜, M3 Pro, 비행과 비행 사이, 2026-12-19 추가, flip), 05 @hellollmloun (이강산, M3 Pro, 남산 소월길, 2026-12-19 추가, 본문은 받은 요지를 라이더 1인칭으로 정리). 섹션마다 사진 좌우를 번갈아 두면 리플렛처럼 리듬이 생깁니다. 사진에 글자가 얹힌 인스타그램 카드 이미지는 4:5 그대로 보이는 배치 A(e-side)를 씁니다.
- /my-quoc-2026, /rider-stories, /stories 주소는 `404.html`이 이 페이지로 보냅니다 (/my-quoc, /myquoc는 계속 참여 안내 /survey/로).
- GA4: 스토리 도달 `story_view`(story_id), 참여 안내 클릭 `myquoc_join_click`.

## 라인업 순서 (The Range, 2026-12-10)
- Motion, Escape Road, M3 Pro, M3 Air, Escape Off-Road, Gran Tourer II 순서입니다. 상세 섹션이 있는 Motion · M3는 페이지 안 섹션으로, Escape Road · Escape Off-Road · Gran Tourer II는 루비워크샵 상품 페이지(idx 300, 297, 313)로 연결됩니다.
- 모델 상세 섹션, 헤더 메뉴, 드로어, 푸터, 히어로 슬라이드도 Motion → M3 → Gran Tourer III 순서입니다. Gran Tourer III 상세 섹션은 남아 있지만 라인업 목록에는 없습니다.

## 인터뷰 영상 (06 Interview)
- 유튜브 루비 RUBI 채널(@rubiworkshop)의 QUOC 내한 인터뷰 1편(`OPAKgIw8D5c`, 9:51), 2편(`IClx9DxY5QY`, 12:49)을 넣었습니다 (2026-12-10).
- 처음에는 유튜브 썸네일(`i.ytimg.com/vi/<ID>/maxresdefault.jpg`)만 불러오고, 누르면 그 자리에서 youtube-nocookie 플레이어가 재생됩니다. 다른 영상을 누르면 앞의 영상은 썸네일로 돌아갑니다. 자바스크립트가 없으면 유튜브 영상 페이지로 이동합니다.
- 검색용 구조화 데이터(`VideoObject`)가 머리 부분 JSON-LD에 영상마다 들어 있습니다. 영상을 바꾸거나 추가할 때는 섹션의 카드(ID 3곳, 길이 2곳), JSON-LD(제목, 설명, 업로드 일시, 길이 `PT9M51S` 형식)를 함께 고칩니다.
- GA4: 재생 시 `video_play`(video_id, video_title) 이벤트가 갑니다.
- 메뉴가 하나 늘어 헤더가 햄버거 메뉴로 바뀌는 기준을 1200px에서 1280px로 올렸습니다. 섹션 번호는 Size 07부터 Showroom 11까지 하나씩 밀렸습니다.

## 링크
- 헤더 SHOP, 각 모델의 "루비워크샵에서 보기" 버튼: `https://rubiworkshop.com/quoc`
- 거래처 문의: 루비서플라이 02-516-8465, 카카오톡 채널 `https://pf.kakao.com/_NFnBj/chat`
- 푸터 INSTAGRAM: `https://www.instagram.com/quoc_korea`
