// 용어 사전 데이터
export interface Term {
    term: string
    definition: string
    category: string
    awsCategory?: string // 하위 분류 배지 (사용 안 함)
    weeks?: string[] // 다루는 PART-순서 (예: ['1-2'])
}

// 클로드 입문교육 용어
export const labTerms: Term[] = [
    { term: "Artifacts", definition: "대화 옆 창에 코드·문서·대시보드를 바로 실행해 보여 주는 클로드 웹 기능. 3교시에 CSV 대시보드 시안을 만든다.", category: "클로드 기능", weeks: ["1-3"] },
    { term: "Claude Code", definition: "터미널(VS Code 등)에서 자연어로 지시하면 파일을 만들고 고치고 실행까지 하는 코딩 에이전트. 5~7교시의 주 도구.", category: "클로드 기능", weeks: ["2-1", "2-2", "2-3"] },
    { term: "Haiku", definition: "클로드 모델 중 가장 빠르고 가벼운 모델. 단순하고 양이 많은 분류·요약에 쓴다.", category: "클로드 기능", weeks: ["1-1"] },
    { term: "Opus", definition: "클로드 모델 중 추론 능력이 가장 높은 모델. 긴 분석·어려운 판단에 쓴다.", category: "클로드 기능", weeks: ["1-1"] },
    { term: "Projects", definition: "지식 파일과 지침을 한 번 등록해 두면 그 안의 모든 대화가 기억하는 작업 공간. 2교시에 사내 양식·기준표를 넣어 전용 비서를 만든다.", category: "클로드 기능", weeks: ["1-2", "1-4"] },
    { term: "Sonnet", definition: "일상 실무의 기본 모델. 속도와 품질의 균형이 좋다.", category: "클로드 기능", weeks: ["1-1"] },
    { term: "Styles", definition: "글 샘플로 말투를 저장해 두고 응답마다 적용하는 기능. 1교시에 나만의 업무 스타일을 만든다.", category: "클로드 기능", weeks: ["1-1"] },
    { term: "프롬프트 4요소", definition: "역할·맥락·제약조건·출력형식. 요청을 이 네 칸으로 나눠 쓰면 결과가 안정된다.", category: "클로드 기능", weeks: ["1-1", "1-2"] },
    { term: "바이브코딩 (Vibe Coding)", definition: "코드를 직접 쓰지 않고 만들고 싶은 기능·의도를 자연어로 지시해 AI가 구현하게 하는 방식.", category: "개발 도구", weeks: ["2-1", "2-2"] },
    { term: "PRD (Product Requirements Document)", definition: "만들 앱의 입력·처리·출력과 기능을 적은 기획서. 4교시에 PRD.md로 쓰고 5교시 Claude Code의 첫 명령서가 된다.", category: "개발 도구", weeks: ["1-4", "2-1"] },
    { term: "VS Code", definition: "무료 코드 편집기. 내장 터미널에서 Claude Code를 실행한다.", category: "개발 도구", weeks: ["2-1"] },
    { term: "Node.js", definition: "자바스크립트 실행 환경. Claude Code를 npm으로 설치할 때 필요하다.", category: "개발 도구", weeks: ["2-1"] },
    { term: "PapaParse", definition: "브라우저에서 CSV를 읽어 표 데이터로 바꾸는 자바스크립트 라이브러리.", category: "개발 도구", weeks: ["2-1", "2-2"] },
    { term: "Chart.js", definition: "웹 페이지에 막대·선·도넛 차트를 그리는 자바스크립트 라이브러리.", category: "개발 도구", weeks: ["2-2"] },
    { term: "GitHub / 커밋·푸시", definition: "GitHub는 코드 저장소 서비스. 커밋은 변경 기록 저장, 푸시는 그 기록을 GitHub에 올리는 것.", category: "개발 도구", weeks: ["2-3"] },
    { term: "GitHub Pages", definition: "GitHub 저장소의 HTML 파일을 무료로 웹사이트(URL)로 공개해 주는 기능. 7교시 배포처.", category: "개발 도구", weeks: ["2-3"] },
    { term: "CSV", definition: "쉼표로 칸을 나눈 표 데이터 파일. 엑셀로 열고 저장할 수 있다.", category: "데이터·보안", weeks: ["1-2", "2-1"] },
    { term: "인코딩 (UTF-8 / EUC-KR)", definition: "글자를 파일에 저장하는 방식. 엑셀 CSV가 EUC-KR이면 웹에서 한글이 깨질 수 있다.", category: "데이터·보안", weeks: ["2-2"] },
    { term: "환각 (Hallucination)", definition: "AI가 데이터에 없는 내용을 그럴듯하게 지어내는 현상. 4교시 함정 CSV로 직접 확인한다.", category: "데이터·보안", weeks: ["1-4"] },
    { term: "PII (개인 식별 정보)", definition: "이름·전화번호·사번·주민번호처럼 개인을 알아볼 수 있는 정보. AI에 올리기 전에 가린다(마스킹).", category: "데이터·보안", weeks: ["1-4"] },
    { term: "이상치 / 임계치", definition: "이상치는 정상 범위를 벗어난 값, 임계치는 그 경계로 정한 기준 숫자(예: 온도 100℃).", category: "데이터·보안", weeks: ["1-2", "2-2"] },
    { term: "RAG", definition: "사내 문서·DB에서 관련 내용을 찾아 AI 답변의 근거로 넣는 방식. 7교시 확장 로드맵 3단계.", category: "데이터·보안", weeks: ["2-3"] },
]
