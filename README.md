# OPicle — OPIc 학습트래커 (v4 · v5)

2026-12-05 ~ 12-26 OPIc 대비 학습 트래커입니다. 설치 없이 브라우저에서 바로 쓰고, 학습 기록은 이 브라우저(localStorage)에 저장되며 GitHub 비공개(Secret) Gist로 자동 백업할 수 있습니다.

## 접속 주소

| 화면 | 주소 |
| --- | --- |
| 버전 선택 (기본 주소) | https://geunroot.github.io/OPicle/ |
| **v5 (IL→AL, 최신)** | https://geunroot.github.io/OPicle/v5/ |
| **v4 (IL→IH, 기존)** | https://geunroot.github.io/OPicle/v4/ |
| 저장소 | https://github.com/geunRoot/OPicle |

기본 주소 `/OPicle/` 는 v4 / v5 중 하나를 고르는 선택 페이지입니다. v4는 `/OPicle/v4/` 로 옮겨졌고 기존 기록(`opic_...`)은 그대로 이어집니다.

## 폴더·파일 구조

| 경로 | 역할 |
| --- | --- |
| `index.html` | v4 / v5 버전 선택 랜딩 페이지 |
| `v5/index.html` | IL→AL 커리큘럼 v5 화면 구조 (14개 탭) |
| `v5/style.css` | v5 스타일 (라이트/다크 자동) |
| `v5/data.js` | v5 일정·주제·유형·표현 데이터 |
| `v5/bank.js` | v5 질문 — 기본 132문항 + AL 심화 28문항 = 활성 160문항, 모의고사 M01~M04 60문항 (총 220문항) |
| `v5/app.js` | v5 렌더링·저장·타이머·GitHub Gist 자동 동기화 |
| `v4/index.html` | IL→IH 커리큘럼 v4 화면 구조 (14개 탭) |
| `v4/style.css` | v4 스타일 (라이트/다크 자동) |
| `v4/data.js` | v4 일정·주제·유형·표현 데이터 |
| `v4/bank.js` | v4 질문 132문항 + 모의고사 M01~M04 60문항 (총 192문항) |
| `v4/app.js` | v4 렌더링·저장·타이머·GitHub Gist 자동 동기화 |

## 버전별 차이

| 항목 | v5 (IL→AL, 최신) | v4 (IL→IH, 기존) |
| --- | --- | --- |
| 목표 | IL → AL (AL 심화 포함) | IL → IH |
| 문항 | 활성 160문항(기본 132 + AL 심화 28) + 모의고사 60문항 = 220문항 | 질문 132문항 + 모의고사 60문항 = 192문항 |
| 탭 | 14개 | 14개 |
| localStorage 키 | `opic_v5_` 접두사 (자유 메모 `opic_v5_free_memo` 포함) | `opic_` 접두사 (자유 메모 `opic_free_memo` 포함) |
| Gist 파일 | `opic-al-v5-sync.json` | `opic-ih-tracker-sync.json` |
| Gist 토큰 키 | `opic_v5_gist_token` | `opic_gist_token` |
| v4 백업 호환 | `☁️ 연동·백업` 탭에서 v4 백업 JSON 가져오기 (`archivedV4` 분리 보존) | — |

AL 심화 28문항은 14주제 × `ALnn-F`(미래 묘사·조건 변화) / `ALnn-P`(예상 밖 사건·대처·결과) 구성이며, 기본 132문항과 다른 ID의 선택 풀입니다. 모의고사 M01~M04 60문항은 평가용이라 일반 랜덤 풀에 섞지 않습니다.

## 기록 저장 및 버전 분리 규칙

- **v5**는 `opic_v5_` 로 시작하는 키만 읽고 씁니다(자유 메모 `opic_v5_free_memo` 포함). v4의 `opic_...` 키와 `opic_free_memo` 는 읽지도 덮어쓰지도 않으며, Gist도 `opic-al-v5-sync.json` 파일만 사용합니다.
- **v4**는 `opic_` 접두사 키와 `opic-ih-tracker-sync.json` 파일을 사용하되, v5가 쓰는 `opic_v5_` 키는 수집·업로드·불러오기·내보내기·초기화 어디에서도 읽거나 쓰거나 지우지 않습니다. 같은 주소(`geunroot.github.io`) 아래에서 두 버전을 함께 써도 서로의 기록이 섞이지 않습니다.
- 각 버전의 GitHub 토큰(`opic_v5_gist_token`, `opic_gist_token`)은 브라우저 localStorage에만 저장되고, **JSON 백업과 Gist 업로드 내용에는 절대 포함되지 않습니다.**
- v5에서 v4 백업 JSON을 가져오면 같은 의미의 항목만 이어받고, 주제·문항·과제가 바뀌어 의미가 달라진 항목은 새 기록으로 승계하지 않고 `archivedV4`(`opic_v5_archived_v4`)에 보존합니다. 실제 학습시간(`opic_task_min_*`)은 지우지 않고 이어받습니다.
- v5의 `☁️ 연동·백업` 탭에서 v5 기록을 JSON으로 내보내기/가져오기/초기화할 수 있고, `archivedV4` 는 따로 내려받을 수 있습니다.

## ☁️ GitHub 비공개 Gist 자동 동기화

각 버전의 `☁️ 연동·백업` 탭에 있는 **GitHub 비공개 Gist 자동 동기화** 카드에서 설정합니다. 두 버전의 설정 순서는 같고, 쓰는 Gist 파일만 다릅니다.

1. https://github.com/settings/tokens → **Generate new token (classic)**
2. Note에는 `opic-al-v5` / `opic-ih` 처럼 버전을 구분할 수 있는 이름을 적고, Expiration은 원하는 기간
3. Scope는 **`gist` 하나만** 체크 (repo·workflow 등 다른 권한 불필요)
4. 생성된 `ghp_...` 값을 앱의 **Personal Access Token** 칸에 붙여넣고 **연결 및 동기화**
5. Gist ID를 비워두면 내 Gist 중 해당 파일(v5 `opic-al-v5-sync.json`, v4 `opic-ih-tracker-sync.json`)이 있는 비공개 Gist를 찾고, 없으면 새로 만듭니다.
6. 이후 학습 기록이 바뀔 때마다 약 1.5초 뒤 자동 저장(`PATCH /gists/{id}`)되고, 페이지를 열면 Gist가 더 최신일 때 자동으로 불러옵니다.

휴대폰과 PC에서 각각 같은 토큰으로 연결하면 기록이 이어집니다. Gist는 Secret이지만 **링크를 아는 사람은 볼 수 있으니** 주소를 공개하지 마세요.

### API 요약

| 동작 | 요청 |
| --- | --- |
| 기존 동기화 Gist 찾기 | `GET https://api.github.com/gists?per_page=100` |
| 새 비공개 Gist 생성 | `POST https://api.github.com/gists` (`public: false`) |
| 불러오기 | `GET https://api.github.com/gists/{id}` |
| 저장 | `PATCH https://api.github.com/gists/{id}` |
| 연결 해제 | 앱에서 **연결 해제** → 브라우저에서 토큰·Gist ID 삭제 (Gist 기록은 유지) |

## 참고

- OpenAI/OPIc 공식 채점 기준이 아닌 개인 학습용 분류·권장치가 포함되어 있습니다.
- 마이크 녹음은 저장하지 않습니다. 기기 녹음 앱과 함께 사용하세요.
- v5 기록은 v5 Gist(`opic-al-v5-sync.json`)에, v4 기록은 v4 Gist(`opic-ih-tracker-sync.json`)에 각각 따로 저장되므로 두 Gist는 서로의 기록을 읽거나 쓰지 않습니다. v4의 백업·Gist에도 v5 키는 담기지 않습니다.
