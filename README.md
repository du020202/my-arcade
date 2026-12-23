# my-arcade

Claude Code로 만든 브라우저 게임과 3D 작품, 웹 페이지 모음입니다.
설치할 것 없이 HTML 파일을 브라우저로 열면 바로 실행됩니다.

## 시작하기

1. 이 저장소를 내려받습니다 (`git clone https://github.com/du020202/my-arcade.git` 또는 **Code → Download ZIP**).
2. 맨 위의 `index.html`을 브라우저로 엽니다. 포트폴리오 페이지에서 각 작품으로 이동할 수 있습니다.

일부 페이지는 글꼴이나 3D 라이브러리를 인터넷(CDN)에서 불러오므로, 인터넷에 연결된 상태에서 여는 것이 좋습니다.

## 작품 목록

| 작품 | 파일 | 소개 |
|---|---|---|
| 포트폴리오 | [`index.html`](index.html) | 작품 모음과 방명록이 있는 첫 페이지 |
| 벽돌깨기 | [`my-arcade/game.html`](my-arcade/game.html) | 포근한 섬 분위기의 벽돌깨기. 3스테이지, 난이도 선택, 아이템, 효과음, 최고 점수 저장 |
| 우리 집 3D 투어 | [`my-arcade/home-3d.html`](my-arcade/home-3d.html) | 복층 집 안을 3D로 둘러보는 투어 |
| Stack Drop | [`my-arcade2/game.html`](my-arcade2/game.html) | 블록을 떨어뜨려 쌓는 낙하 퍼즐 |
| 해적섬 워터파크 | [`3d실습/world.html`](3d실습/world.html) | 가상의 해적 테마 워터파크를 돌아다니며 NPC 퀘스트를 하는 3D 미니 RPG (1인칭/3인칭 전환: V 키) |
| 크리스마스 카드 만들기 | [`tree/index.html`](tree/index.html) | 크리스마스 카드를 꾸며 만드는 페이지 (컨셉 미리보기: [`tree/preview.html`](tree/preview.html)) |
| 첫 실습 | [`first-test/`](first-test/) | 처음 만든 인사 페이지와 자기소개 페이지 |

## 폴더 구조

```
.
├── index.html, style.css, script.js   포트폴리오 첫 페이지
├── my-arcade/      벽돌깨기, 우리 집 3D 투어 (NOTES.md: 벽돌깨기 조작법·규칙·수정 기록)
├── my-arcade2/     Stack Drop
├── 3d실습/         해적섬 워터파크 (plan.md: 기획 메모)
├── tree/           크리스마스 카드 만들기
└── first-test/     첫 실습 페이지
```

## 더 보기

- 벽돌깨기 조작법과 아이템 설명: [`my-arcade/NOTES.md`](my-arcade/NOTES.md)
- 해적섬 워터파크 기획 메모: [`3d실습/plan.md`](3d실습/plan.md)
