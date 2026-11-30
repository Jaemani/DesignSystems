# 한·영 혼용 타이포그래피

이 시스템은 라틴 글자 기준으로 만들어졌습니다. Geist, Geist Mono, Newsreader 모두 한글이 없습니다. 그래서 한국어 페이지는 그동안 OS 대체 글꼴(Apple SD Gothic Neo, AppleMyungjo, Malgun Gothic)로 그려졌고, 크기·자간·행간도 라틴 소문자에 맞춘 값이 그대로 쓰였습니다. `tokens/hangul.css`가 이 간극을 메웁니다.

**한국어 페이지에서 할 일은 하나입니다: `<html lang="ko">`.** 나머지는 토큰이 처리합니다.

## 글꼴: Geist(라틴) + Pretendard(한글)

| 측정값 (em 기준) | Geist | Pretendard |
| --- | --- | --- |
| x-height | 0.530 | 0.530 |
| 대문자 높이 | 0.710 | 0.707 |
| 한글 글자 높이 (`한`) | — | −0.06 … 0.79 |
| 한글 글자 폭 | — | 0.864 |

Pretendard의 라틴 x-height·대문자 높이가 Geist와 거의 같습니다. 그래서 두 글꼴을 한 줄에 섞어도 크기 보정(`size-adjust`) 없이 기준선과 높이가 맞습니다. 한글 블록의 중심(0.36em)도 라틴 대문자의 중심(0.355em)과 겹칩니다.

- Pretendard는 **한글 범위만** `unicode-range`로 선언합니다. 그래서 영어는 지금과 똑같이 Geist로 그려집니다.
- 모든 글꼴 스택(`--font-sans`, `--font-mono`) 두 번째 자리에 Pretendard가 들어갑니다. 브라우저는 글자마다 스택을 훑으므로 라틴은 Geist, 한글은 Pretendard로 자동 분리됩니다.
- 에디토리얼 세리프 제목의 한글은 **Noto Serif KR**(Google Fonts, 글자 단위 분할 로딩)이 맡습니다. OS 명조로 대체되면 플랫폼마다 글자 높이가 달라져서, 제목의 한글이 라틴 글자보다 몇 px 떠 보일 수 있습니다.
- 파일: `assets/fonts/PretendardVariable.woff2` (2 MB, OFL). 블로그처럼 첫 로딩이 중요한 곳은 jsDelivr의 dynamic-subset CSS를 대신 써도 됩니다. 그 CSS는 필요한 조각만 받습니다.
  `https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css`

## 한국어에서 달라지는 값

| 토큰 | 라틴 | 한국어 | 이유 |
| --- | --- | --- | --- |
| `--tracking-display` | −0.035em | −0.015em | 한글 블록은 이미 네모라서 −3.5%면 글자가 닿습니다 |
| `--tracking-label` | +0.16em | +0.02em | 벌어진 라벨은 음절을 낱자로 쪼갭니다 |
| `--leading-tight` / `normal` / `loose` | 1.1 / 1.5 / 1.75 | 1.25 / 1.6 / 1.85 | 한글은 em 상자의 87%를 채웁니다 (라틴 소문자는 53%) |
| `--text-2xs` / `--text-xs` | 10 / 11.5px | 11.5 / 12.5px | 10px 한글은 뭉개지고, 11.5px은 읽기 힘듭니다 |
| `--font-label` | mono | sans | mono 스택에서는 공백이 Geist Mono의 0.6em 공백이 됩니다. "예약 확인 중"이 세 조각으로 보입니다 |
| `--measure-prose` | 68ch | 36em | 한 줄에 한글 약 40자. 편한 범위는 35–45자입니다 |
| `text-transform` | uppercase | none | `p95 지연`이 `P95 지연`이 되면 안 됩니다 |
| `word-break` | normal | keep-all | 단어 중간에서 줄이 바뀌지 않게 합니다 |

## 규칙 세 줄

1. **한글은 mono에 넣지 않습니다.** mono는 기계 출력(ID, 시각, 수치, 코드)에만 씁니다. `"주기 초과 0"`은 sans로, `"03:17"`과 `"147 / 0"`은 mono로 씁니다. `scripts/measure-page.mjs`가 이 위반을 찾아냅니다.
2. **한글 텍스트는 12px 미만으로 내려가지 않습니다.** 배지, 표 머리, 사이드바 그룹 라벨도 포함입니다.
3. **강조는 굵기와 색으로 합니다.** 한글에는 이탤릭이 없습니다. 기울인 한글은 브라우저가 만든 가짜 기울임입니다.

## 혼용 문장 쓰기

- 숫자와 단위 사이: `84ms`, `4.2M 요청` (단위는 붙이고, 한글 명사 앞은 띄웁니다)
- 구분점은 `·`를 씁니다. 앞뒤를 한 칸씩 띄웁니다
- 영어 고유명사는 번역하지 않습니다: `Hacker News`, `TARGETED_REVIEW_REQUIRED`
- 한 화면 안에서 같은 개념은 한 언어로만 부릅니다 (`late_additions`와 `추가 수집`을 섞지 않습니다)

## 검증

`guidelines/ko-en-candidates.html`에서 같은 화면을 언어·밀도·테마별로 바꿔 볼 수 있습니다. 아래쪽의 기준선 띠로 한·영 정렬을 확인합니다. 프로젝트 화면은 `node scripts/measure-page.mjs <url>`로 측정합니다. 이 스크립트는 한글을 실제로 그린 글꼴 이름까지 출력합니다.
