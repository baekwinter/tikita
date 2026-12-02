# 티키타 MCP로 작품 초안 만들기 — 작업 지시서

티키타 MCP 커넥터가 연결된 세션에서 이 문서를 읽고 그대로 진행한다. MCP는 **비공개 초안**까지만 만든다. 공개와 공모전 제출은 작가가 직접 한다.

## 0. 시작 전 확인

1. 티키타 MCP 도구가 보이는지, 연결된 계정이 작가 본인 계정인지 확인한다 (예: "티키타 연결됐는지 확인해줘"에 해당하는 계정 조회 도구).
2. `python3 gumiho-boyfriend/tikita/build.py`를 실행해 규격 점검을 통과시킨다. 실패하면 멈추고 보고한다.
3. 모든 칸의 원본은 `gumiho-boyfriend/tikita/src/`에 있다. 문장을 새로 쓰거나 고치지 않는다. 파일 내용을 그대로 넣는다.

## 1. 작품 기본

| 항목 | 값 |
|---|---|
| 형식 | 스토리 (시네마 아님) |
| 제목 | `src/profile/title.txt` |
| 태그라인 | `src/profile/tagline.txt` |
| 스토리 설정 | `src/profile/story_setting.txt` |
| 연령 등급 | 전체 이용가 |
| 2차 창작 | 아님 |
| 카테고리 | `src/publish/categories.txt` (한 줄에 하나, 3개) |
| 태그 | `src/publish/tags.txt` (한 줄에 하나, 15개. MCP 새 작품은 6개 이상 필요) |
| 공개 범위 | 비공개 초안 그대로 둔다 |

## 2. 캐릭터 (순서 고정: {{char1}} 백도겸 → {{char2}} 윤서 → {{char3}} 면객)

각 `src/characters/char1~3/`의 `name.txt`, `public.txt`(공개 정보), `private.txt`(비공개 정보)를 넣는다. 프로필 이미지는 아직 없으면 비워 두고 보고한다.

## 3. 대화

| 항목 | 원본 |
|---|---|
| 첫 메시지 | `src/dialogue/first_message.txt` (MCP 최소 500자, 현재 약 730자) |
| 대화 시작 문구 | `src/dialogue/starters.txt` (한 줄에 하나, 3개) |
| 추천 페르소나 | `src/dialogue/personas.txt` (한 줄에 하나, 3개) |
| 예시 대화 | `src/dialogue/examples/1.txt`~`5.txt` |

## 4. 에피소드

- 진행 모드: **순차 진행**
- `src/episodes/ep1~ep5/`마다 `title.txt`, `body.txt`(본문), `private.txt`(비공개 설정), `condition.txt`(전환 조건, 1화는 비어 있음)

## 5. 변수와 상태창

- `src/variables.json`의 7개를 순서대로 만든다. `여우불`만 숫자(최소 0, 최대 3), 나머지는 텍스트. `range`가 빈 문자열이면 범위 설명을 비운다.
- 변수 디자인은 HTML 모드로 `src/status_window.html`을 그대로 넣는다.

## 6. 로어북

`src/lorebook.json`의 12개 항목을 계정 로어북 라이브러리에 만들고(제목, 발동 키워드, 내용), 이 작품에 적용한 뒤 작품을 저장한다.

## 7. 갤러리

- 채팅 이미지 모드: 배경
- 이미지 그룹: `src/gallery.json`의 `groups`
- 이미지 파일이 실제로 있을 때만 올린다. 파일명과 그룹, 설명은 `src/gallery.json`의 `images`를 따른다. `thumbnail: true`는 썸네일로, `secret: true`는 비밀 이미지(해금 비용 50틱, 최소 해금 조건 100회)로 설정한다.
- 이미지가 없으면 올리지 않고, 없는 목록을 보고한다. 이미지를 만들어 내거나 다른 그림으로 대신하지 않는다.

## 8. 공개여부 단계의 글

- 스토리 소개: HTML 모드로 `dist/story_intro.html`을 그대로 넣는다 (build.py가 만든 파일).
- 제작자 코멘트: `src/publish/creator_comment.txt`
- 번역 메모: 영어 `src/translation/en.txt`, 일본어 `src/translation/ja.txt`

## 9. 끝나면 보고할 것

- 만든 초안의 제목과, 만들기 목록에서 찾는 방법
- 넣은 칸과 넣지 못한 칸(이유 포함)
- 작가가 직접 할 일: 캐릭터 프로필 이미지 3장, 썸네일과 갤러리 이미지, 테스트 대화 10회, 공개, 공모전 페이지에서 '공모전 참여하기'로 제출
