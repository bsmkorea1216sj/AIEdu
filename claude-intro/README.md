# 한국스마트미디어협회- 클로드 입문교육

초보자 대상 8시간 실무 집중 과정 「클로드(Claude)로 완성하는 CSV 기반 실무 웹앱 제작·배포」의 실습 가이드 사이트.
[cloud_architecture](https://github.com/bsmkorea1216sj/cloud_architecture) 실습 가이드와 같은 구성(React + Vite + Cloudscape)이다.

- 배포 주소: https://bsmkorea1216sj.github.io/AIEdu/
- 교시별 주소: `https://bsmkorea1216sj.github.io/AIEdu/week/{PART}/session/{순서}` (예: 2교시 = `/week/1/session/2`)
- 강의 슬라이드: https://docs.google.com/presentation/d/1MREnJb7XAv1yxVP9LSbUQWF4khwpEy_A/edit
- **GitHub에서 따라하기: [📘 클로드 입문 가이드북](./guidebook/README.md)**

## 구성

| PART | 순서 | 교시 | 주제 | 가이드 |
|---|---|---|---|---|
| 1. Claude Web | 1-1 | 1교시 | 프롬프트 & 스킬 | `public/content/week1/1-1-prompt-style.md` |
| | 1-2 | 2교시 | CSV 분석 & Projects | `public/content/week1/1-2-csv-projects.md` |
| | 1-3 | 3교시 | Artifacts 대시보드 | `public/content/week1/1-3-artifacts-dashboard.md` |
| | 1-4 | 4교시 | 환각 검증·PII·PRD | `public/content/week1/1-4-verify-prd.md` |
| 2. 바이브코딩 | 2-1 | 5교시 | CSV로 나만의 홈페이지 (Apps Script) | `public/content/week2/2-1-csv-homepage.md` |
| | 2-2 | 6교시 | BI 웹앱 풀코스 | `public/content/week2/2-2-bi-webapp.md` |
| | 2-3 | 7교시 | GitHub Pages 배포 | `public/content/week2/2-3-github-pages.md` |
| | 2-4 | 8교시 | 우리 회사 적용 사례 공유 | `public/content/week2/2-4-case-sharing.md` |

```
claude-intro/
├─ guidebook/           # GitHub에서 읽는 교시별 따라하기 (public/content에서 자동 생성)
├─ public/content/        # 교시별 실습 가이드 (마크다운) + setup.md(사전 준비)
├─ lab-kit/               # 실습 키트 원본
│  ├─ data/               # 트랙 A·B·C 샘플 CSV, 스톱워치 CSV, 4교시 함정 CSV (모두 가상 데이터)
│  ├─ materials/          # 회의메모, 스킬용 글 샘플, PRD 템플릿·예시
│  ├─ project-knowledge/  # 2교시 Projects 지식 파일 (보고서 양식, 임계치 기준표)
│  ├─ instructor/         # 강사용 정답·채점 기준 (사이트에는 올라가지 않음)
│  └─ tools/              # 데이터 생성 · 가이드에 샘플 넣기 · 가이드북 생성 스크립트
└─ src/                   # 사이트 코드 (siteConfig.ts, curriculum.ts 에서 과정 정보 수정)
```

## 수정하는 법

- 과정명·강사·개요: `src/data/siteConfig.ts`
- 교시 목록·학습목표: `src/data/curriculum.ts`
- 실습 내용: `public/content/week*/*.md` (callout: `[!TIP]` `[!NOTE]` `[!IMPORTANT]` `[!WARNING]` `[!CONCEPT]` `[!DOWNLOAD]` `[!OUTPUT]`)
- 샘플 데이터 다시 만들기 → 가이드 속 샘플 갱신 → 가이드북 다시 만들기:

```bash
cd claude-intro
python3 lab-kit/tools/make_sample_data.py lab-kit
python3 lab-kit/tools/inline_samples.py   # 가이드 속 <!-- sample: ... --> 자리에 파일 내용 넣기
python3 lab-kit/tools/build_guidebook.py   # 가이드북 다시 만들기
```

## 로컬 실행 / 배포

```bash
cd claude-intro
npm install
npm run dev          # http://localhost:3000
```

`main` 브랜치에 `claude-intro/` 변경이 푸시되면 `.github/workflows/claude-intro-pages.yml` 이 빌드해 GitHub Pages로 배포한다.
처음 한 번은 저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 바꿔야 한다.
