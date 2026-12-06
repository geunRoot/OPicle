# OPIc IL→IH 학습트래커 v4

2026-12-05 ~ 12-26 OPIc 대비 학습 트래커입니다. 설치 없이 브라우저에서 바로 쓰고, 학습 기록은 이 브라우저(localStorage)에 저장됩니다.

- **앱 주소**: https://geunroot.github.io/forpickle/
- **저장소**: https://github.com/geunRoot/forpickle

## 무엇이 들어 있나

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 구조 (12개 탭) |
| `style.css` | 스타일 (라이트/다크 자동) |
| `data.js` | 일정·주제·유형·표현 데이터 |
| `bank.js` | 질문 132문항 + 모의고사 M01~M04 |
| `app.js` | 렌더링·저장·타이머·GitHub Gist 동기화 |

## 기록 저장

- 모든 기록은 `opic_` 로 시작하는 키로 `localStorage` 에 저장됩니다.
- `📚 자료실 → 학습 기록 백업 및 초기화` 에서 JSON으로 내보내기/가져오기/초기화할 수 있습니다.
- GitHub 토큰(`opic_gist_token`)은 **JSON 백업과 Gist 업로드 내용에 절대 포함되지 않습니다.**

## ☁️ GitHub 비공개 Gist 자동 동기화

`📚 자료실` 의 **GitHub 비공개 Gist 자동 동기화** 카드, 또는 상단의 **☁️ Gist** 배지에서 설정합니다.

1. https://github.com/settings/tokens → **Generate new token (classic)**
2. Scope는 **`gist` 하나만** 체크 (다른 권한 불필요), Expiration은 원하는 기간
3. 생성된 `ghp_...` 값을 앱의 **Personal Access Token** 칸에 붙여넣고 **연결 및 동기화**
4. Gist ID를 비워두면 내 Gist 중 `opic-ih-tracker-sync.json` 파일이 있는 비공개 Gist를 찾고, 없으면 새로 만듭니다.
5. 이후 학습 기록이 바뀔 때마다 약 1.5초 뒤 자동 저장(`PATCH /gists/{id}`)되고, 페이지를 열면 Gist가 더 최신일 때 자동으로 불러옵니다.

휴대폰과 PC에서 각각 같은 토큰으로 연결하면 기록이 이어집니다. Gist는 Secret이지만 **링크를 아는 사람은 볼 수 있으니** 주소를 공개하지 마세요.

### API 요약

| 동작 | 요청 |
| --- | --- |
| 기존 동기화 Gist 찾기 | `GET https://api.github.com/gists?per_page=100` |
| 새 비공개 Gist 생성 | `POST https://api.github.com/gists` (`public: false`) |
| 불러오기 | `GET https://api.github.com/gists/{id}` |
| 저장 | `PATCH https://api.github.com/gists/{id}` |
| 연결 해제 | 브라우저에서 토큰·Gist ID 삭제 (Gist 기록은 유지) |

## 참고

- OpenAI/OPIc 공식 채점 기준이 아닌 개인 학습용 분류·권장치가 포함되어 있습니다.
- 마이크 녹음은 저장하지 않습니다. 기기 녹음 앱과 함께 사용하세요.
