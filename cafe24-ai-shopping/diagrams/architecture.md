# 아키텍처 구조도 및 워크플로우

## 1. 개발·배포 아키텍처 — PPT 10, 17–20

```mermaid
flowchart LR
    A[강사·수강생] --> B[ChatGPT Codex\n코드 생성·테스트]
    B --> C[GitHub\n소스·버전 관리]
    C -->|테스트·빌드·배포: 설정 시| D[GCP Cloud Run\n백엔드 실행]
    D --> E[분류·검수 로직]
    D -->|승인 및 인증 후만| F[Cafe24 Admin API]
    D --> G[(선택: DB/로그)]
```

**설명:** Codex는 개발 도구, GitHub는 코드를 보관하는 저장소, Cloud Run은 코드를 실행하는 서버 환경, Cafe24 API는 쇼핑몰 관리자 기능을 호출하는 통로입니다. **GitHub에 push했다고 자동 배포되지는 않습니다.** Cloud Build 또는 GitHub Actions 등 배포 연결이 설정되어야 합니다.

## 2. 상품 업무 워크플로우 — PPT 5, 13, 16, 21–23

```mermaid
flowchart TD
    A[샘플 상품 CSV] --> B[필드 검사·정규화]
    B --> C[카테고리 분류]
    C --> D{분류 결과·필수값 적절?}
    D -->|아니오| E[수동 검수·수정]
    E --> D
    D -->|예| F[등록 요청 미리보기 DRY RUN]
    F --> G{관리자 명시적 승인?}
    G -->|아니오| H[등록 보류]
    G -->|예| I{실제 연동 설정·권한·테스트 완료?}
    I -->|아니오| J[모의 결과 저장]
    I -->|예| K[Cafe24 Admin API 등록: 심화]
    K --> L[결과 확인·상품 ID 기록]
    L --> M[성공·실패 로그]
```

**실습 기본값은 DRY_RUN=true**입니다. 교육에서는 J까지 확인하면 충분합니다.

## 3. 오류 대응 — PPT 23

```mermaid
flowchart TD
    A[등록 응답] --> B{성공?}
    B -->|예| C[상품 ID·상태 기록]
    B -->|아니오| D{재시도 가능한 오류?}
    D -->|아니오| E[검수 대기·오류 기록]
    D -->|예| F[중복 등록 여부 확인]
    F --> G[제한적 재시도]
    G --> A
```

실제 API 오류 코드와 속도 제한 정책은 Cafe24 공식 Admin API 문서에서 배포 전에 확인해야 합니다.

## 약어
- **API**: Application Programming Interface — 프로그램 사이의 통신 규약
- **GCP**: Google Cloud Platform — 구글 클라우드
- **CSV**: Comma-Separated Values — 쉼표로 나눈 데이터 파일
- **DB**: Database — 데이터베이스
- **CI/CD**: Continuous Integration / Continuous Delivery(또는 Deployment) — 테스트·배포 자동화
- **OAuth**: Open Authorization — 접근 권한 위임에 사용되는 인증·인가 체계
