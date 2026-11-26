# 04. GCP Cloud Run 배포 구조 (PPT 19–20)

## 목표
Codex로 만든 분류·미리보기 API를 Cloud Run에서 실행하는 구조를 이해합니다. **이 문서는 자동 배포 완료를 뜻하지 않습니다.**

```text
GitHub → (연동 설정된 빌드·테스트) → 컨테이너 이미지 → Cloud Run → HTTPS 요청
```

## 권장 최소 API
| 경로 | 기능 |
|---|---|
| GET /health | 서비스 상태 확인 |
| POST /classify | 샘플 상품 분류 |
| POST /products/preview | 등록할 상품의 데이터 검증·미리보기 |

실제 등록용 엔드포인트는 처음에는 구현하지 않거나 비활성화합니다.

### Codex 프롬프트
> Python FastAPI로 GET /health, POST /classify, POST /products/preview를 갖는 교육용 서버를 만들어 주세요. 기본 동작은 DRY_RUN=true이고 외부 Cafe24 API는 호출하지 않습니다. 입력 검증, pytest 테스트, Dockerfile, Cloud Run 배포 가이드, 인증·비용 점검 항목을 추가해 주세요. 시크릿을 소스에 넣지 마세요.

## 배포 전에
- [ ] GCP 프로젝트/결제 상태 확인
- [ ] Cloud Run에 접근 제어 적용
- [ ] 공개 서비스 여부 검토
- [ ] 예산 알림 설정(알림은 비용을 자동 차단하지 않음)
- [ ] max instances, timeout, 로그 보존 검토
- [ ] API 호출은 샘플 데이터만 사용

CI/CD는 명시적으로 설정하기 전까지 자동 실행되지 않습니다.
