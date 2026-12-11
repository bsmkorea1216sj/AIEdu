// 실습 계획서 기반 커리큘럼 데이터

export type SessionType = 'theory' | 'lab' | 'demo' | 'none';

export interface Session {
  session: number;
  type: SessionType;
  title: string;
  hasContent: boolean;
  markdownPath?: string;
  description?: string;
  awsServices?: string[];
  learningObjectives?: string[]; // 차시별 학습 목표
  standalonePath?: string; // 주차 메뉴 대신 별도 주소로 제공 (예: '/ICT')
}

export interface WeekCurriculum {
  week: number;
  title: string;
  description: string;
  sessions: Session[];
  prerequisites?: string[];
  estimatedTime?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
}

// 8시간 커리큘럼 데이터 — week = PART, session = PART 안의 순서 (교시는 제목에 표기)
export const curriculum: WeekCurriculum[] = [
  {
    week: 1,
    title: 'Claude Web 기초 & 데이터 분석',
    description:
      '전반부(1~4교시): 말투 복제, CSV 분석·Projects, Artifacts 대시보드, AI 거짓말 잡기',
    sessions: [
      {
        session: 1,
        type: 'lab',
        title: '[1교시] 팀장님 말투 그대로 — 프롬프트 & 스킬',
        hasContent: true,
        markdownPath: '/content/week1/1-1-prompt-style.md',
        description: '모델 선택 기준, 10초 톤 변신, 말투 스킬 만들기, 4요소 공식 주간보고',
        awsServices: ['Claude Web', 'Skills'],
        learningObjectives: [
          '무료 계정에서 쓸 수 있는 Sonnet·Haiku 모델을 상황에 맞게 고를 수 있습니다.',
          '내 글 샘플로 나만의 말투 스킬을 만들어 저장할 수 있습니다.',
          '역할·맥락·제약조건·출력형식 4요소로 주간보고 초안을 작성할 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: '[2교시] 엑셀 노가다 탈출 — CSV 분석 & Projects',
        hasContent: true,
        markdownPath: '/content/week1/1-2-csv-projects.md',
        description: '스톱워치 대결, Projects 전용 비서 구축, 트랙별 주간 요약 리포트 자동 생성',
        awsServices: ['Claude Web', 'Projects'],
        learningObjectives: [
          'CSV 이상치를 근거 행 번호와 함께 찾고 원본과 대조해 검증할 수 있습니다.',
          'Projects에 사내 양식과 판단 기준표를 등록해 전용 비서를 만들 수 있습니다.',
          '한 줄 요청으로 같은 양식의 주간 요약 리포트를 반복 생성할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: '[3교시] PPT 대신 살아있는 화면 — Artifacts',
        hasContent: true,
        markdownPath: '/content/week1/1-3-artifacts-dashboard.md',
        description: 'CSV 시각화, 자연어 UI 3단 업그레이드, 아티팩트 링크 공유',
        awsServices: ['Claude Web', 'Artifacts'],
        learningObjectives: [
          'CSV로 KPI 카드와 차트가 있는 인터랙티브 대시보드를 만들 수 있습니다.',
          '자연어 지시로 경고 카드·상세 보기 등 UI를 단계적으로 고칠 수 있습니다.',
          '아티팩트를 공유해 팀원과 시안을 리뷰할 수 있습니다.',
        ],
      },
      {
        session: 4,
        type: 'lab',
        title: '[4교시] AI 거짓말 잡기 — 검증·보안·앱 설계',
        hasContent: true,
        markdownPath: '/content/week1/1-4-verify-prd.md',
        description: '함정 CSV 챌린지, 환각 통제 프롬프트, PII 마스킹, PRD.md 설계',
        awsServices: ['Claude Web', 'Projects'],
        learningObjectives: [
          '누락 데이터에서 AI가 추정으로 채우는 환각을 직접 확인할 수 있습니다.',
          '추정 금지·누락 경고 프롬프트와 PII 마스킹 원칙을 적용할 수 있습니다.',
          '입력→처리→출력 구조의 PRD.md를 완성할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['Claude 무료 계정', 'Chrome 브라우저'],
    estimatedTime: '240분',
    difficulty: 'beginner',
  },
  {
    week: 2,
    title: '바이브코딩 웹앱 · 배포 & 사례 공유',
    description:
      '후반부(5~8교시): 클로드 웹 바이브코딩으로 나만의 홈페이지(Apps Script), CSV BI 웹앱(Artifacts), GitHub Pages 배포, 우리 회사 적용 사례 공유',
    sessions: [
      {
        session: 1,
        type: 'lab',
        title: '[5교시] CSV로 나만의 홈페이지 만들기 — 바이브코딩 × Apps Script',
        hasContent: true,
        markdownPath: '/content/week2/2-1-csv-homepage.md',
        description: 'UI 설계(바이브코딩) → CSV를 구글시트로 → Apps Script 연결 → 웹앱 배포',
        awsServices: ['Claude Web', 'Google Sheets', 'Google Apps Script'],
        learningObjectives: [
          '바이브코딩으로 원하는 화면을 말로 설명해 UI 설계서(ui-spec.md)를 만들 수 있습니다.',
          '트랙 CSV와 콘텐츠 CSV를 구글시트로 가져와 홈페이지의 데이터로 쓸 수 있습니다.',
          '클로드가 만든 Apps Script 코드로 웹앱을 배포해 나만의 홈페이지 URL을 만들 수 있습니다.',
        ],
      },
      {
        session: 2,
        type: 'lab',
        title: '[6교시] 실무용 BI 웹앱 풀코스',
        hasContent: true,
        markdownPath: '/content/week2/2-2-bi-webapp.md',
        description: 'CSV 드래그&드롭 웹앱 뼈대, KPI·차트·임계치 알람, 리포트 모드 전환, 디버깅',
        awsServices: ['Claude Web', 'Artifacts', 'Chart.js'],
        learningObjectives: [
          'KPI 카드·차트·임계치 알람 배지를 자연어로 구현할 수 있습니다.',
          '실무자용·임원용 리포트 전환과 내보내기 기능을 추가할 수 있습니다.',
          '에러 화면을 붙여 넣는 디버깅 사이클로 문제를 해결할 수 있습니다.',
        ],
      },
      {
        session: 3,
        type: 'lab',
        title: '[7교시] 내 폰으로 여는 배포 쇼케이스',
        hasContent: true,
        markdownPath: '/content/week2/2-3-github-pages.md',
        description: 'GitHub 저장소·커밋·푸시, GitHub Pages 배포, 라이브 시연, 확장 로드맵',
        awsServices: ['Claude Web', 'GitHub', 'GitHub Pages'],
        learningObjectives: [
          'GitHub 웹 화면에서 파일을 올리고 GitHub Pages로 배포할 수 있습니다.',
          '배포 URL을 스마트폰에서 열어 실제 CSV로 동작을 확인할 수 있습니다.',
          '사내 DB·RAG로 넓히는 3단계 확장 로드맵을 설명할 수 있습니다.',
        ],
      },
      {
        session: 4,
        type: 'lab',
        title: '[8교시] 우리 회사 적용 사례 공유',
        hasContent: true,
        markdownPath: '/content/week2/2-4-case-sharing.md',
        description: '내 업무 1건에 오늘 만든 도구 적용, 사례 카드 발표·피드백, 현업 적용 계획서, 설문·수료',
        awsServices: ['Claude Web', 'Skills', 'Projects'],
        learningObjectives: [
          '오늘 만든 도구 중 하나를 내 업무 1건에 적용한 사례를 정리할 수 있습니다.',
          '3분 발표로 사례를 공유하고 피드백을 반영할 수 있습니다.',
          '다음 주부터 실행할 현업 적용 계획서를 작성할 수 있습니다.',
        ],
      },
    ],
    prerequisites: ['PART 1 완료 (PRD.md)', 'Google 계정', 'GitHub 계정'],
    estimatedTime: '240분',
    difficulty: 'beginner',
  },
];

// 세션 타입별 아이콘 및 레이블
export const sessionTypeConfig = {
  theory: { icon: 'file', label: '이론', color: 'grey', emoji: '📄' },
  lab: { icon: 'settings', label: '실습', color: 'blue', emoji: '🔬' },
  demo: { icon: 'video-on', label: '데모', color: 'green', emoji: '🎥' },
  none: { icon: 'edit', label: '시험', color: 'red', emoji: '📝' },
} as const;

/** 주차 메뉴와 분리해 별도 주소로 제공하는 차시 (standalonePath 지정 시) */
export const standaloneSessions = curriculum.flatMap((w) =>
  w.sessions
    .filter((s) => s.standalonePath)
    .map((s) => ({ week: w.week, session: s, path: s.standalonePath as string })),
);

/** 주차 목록에 표시할 차시 (별도 주소 차시 제외) */
export const weekSessions = (w: WeekCurriculum): Session[] =>
  w.sessions.filter((s) => !s.standalonePath);
