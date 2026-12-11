// 사이트 기본 설정 - 과정명, 기수, 강사 정보 등을 여기서 수정하세요

export const siteConfig = {
    // 주관 기관
    university: '한국스마트미디어협회-',
    // 과정명
    courseName: '클로드 입문교육',
    // 기수·일정 정보
    semester: '8시간 실무 집중 과정',
    // 강사명
    professor: '빅데이터 김교수',
    // 영문 과정명 (홈 배지용)
    courseNameEn: 'Claude Basic · Chat to Code',
    // 과정 설명
    courseDescription:
        '무료 계정과 브라우저만으로 CSV를 분석하고, 바이브코딩으로 내 홈페이지와 업무 웹앱을 만들어 스마트폰에서 열고, 우리 회사 적용 사례까지 나누는 8시간',

    // 시간·실습 비중
    credits: '8시간 (1~8교시) / 실습 70% 이상',
    // 대상
    courseCategory: '비전공자·현업 실무자 (코딩 경험 불필요, Claude 무료 계정)',
    // 평가유형
    evaluationType: '결과물 제출 (배포 URL · 적용 사례 발표)',

    // 과정 개요
    courseOverview:
        '본 과정은 코딩 경험이 없는 실무자가 클로드(Claude)로 반복 업무를 자동화하는 실습 중심 과정이다. 전반부(1~4교시)는 클로드 웹의 스타일·Projects·Artifacts로 실무 CSV를 분석하고 검증하며, 후반부(5~7교시)는 클로드 웹 대화로 바이브코딩해 CSV·구글시트·Apps Script로 나만의 홈페이지를 만들고, CSV 분석 웹앱을 GitHub Pages로 무료 배포한다. 마지막 8교시에는 오늘 만든 도구를 내 업무에 적용한 사례를 발표하고 현업 적용 계획을 세운다. 모든 실습은 Claude 무료 계정과 브라우저만으로 진행한다.',

    // 수업목표
    courseObjectives: [
        '프롬프트 4요소(역할·맥락·제약조건·출력형식)와 스킬로 업무 문서를 원하는 말투로 만든다.',
        'Projects에 사내 양식과 판단 기준을 등록해 CSV 주간 리포트를 규격화한다.',
        'Artifacts로 대시보드 시안을 만들고, 환각·개인정보 위험을 통제하는 프롬프트를 적용한다.',
        '바이브코딩과 Apps Script로 CSV 기반 나만의 홈페이지를 만들고, CSV 분석 웹앱을 GitHub Pages로 배포해 스마트폰에서 연다.',
        '내 업무 1건에 오늘 만든 도구를 적용한 사례를 발표하고 현업 적용 계획을 세운다.',
    ],

    // 홈 페이지 피처 아이콘
    homeFeatures: [
        { icon: '💬', text: '클로드 웹 CSV 분석' },
        { icon: '🛠️', text: '무료 계정 바이브코딩' },
        { icon: '📱', text: '내 폰으로 여는 웹앱' },
    ],
} as const;

// 조합된 문자열 헬퍼
export const siteTitle = `${siteConfig.university} ${siteConfig.courseName}`;
export const semesterInfo = `${siteConfig.semester} · ${siteConfig.professor}`;
export const copyright = `© ${new Date().getFullYear()} ${siteTitle}`;
