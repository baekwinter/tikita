# NOX 장면 이미지 렌더러

솔로 편 SCENES 4장면을 Canvas 2D로 그려 1024×1536 PNG로 뽑는 코드입니다.

- `kit.js`: 공통 도구(그라데이션, 빛, 스카이라인, 필름 그레인, 하단 캡션 등)
- `s_cha.js` 차선우 C1–C4, `s_han.js` 한서하 H1–H4, `s_seo.js` 서이준 S1–S4, `s_baek.js` 백유한 B1–B4, `s_ryu.js` 류시온 R1–R4

다시 만들기:

```bash
npm i
node render.js C1 C2 C3 C4
```

결과는 `out/<ID>.png`에 생깁니다. 폰트는 npm의 @fontsource 패키지(OFL)를 씁니다.
