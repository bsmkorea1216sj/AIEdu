# 03. Codex 개발과 GitHub 버전 관리 (PPT 17–18)

## 개발 실습
1. Codex에게 [분류 실습 요구사항](../02-classification/README.md)을 전달합니다.
2. 실행 파일, requirements.txt, README.md, tests/를 생성하도록 요청합니다.
3. 샘플 데이터로 테스트하고, 출력의 오류를 수정합니다.
4. 변경된 파일의 diff를 검토합니다.
5. 학습자 개인 저장소에 커밋하고 GitHub에서 파일을 확인합니다.

### 예시 Git 명령어
```bash
git status
git add .
git commit -m "Add demo product classifier"
git push origin main
```

**주의:** main 브랜치에 바로 push하는 실습은 개인 저장소에서만 수행하세요. 공동 저장소에서는 별도 브랜치·Pull Request를 사용합니다.

## 절대 올리면 안 되는 것
- Cafe24 액세스 토큰, 시크릿, .env
- GCP 서비스 계정 JSON
- 실제 고객 이름·주소·연락처
- 유료 자료 또는 외부 저작권 이미지 원본

## 확인
- [ ] GitHub에 테스트 코드와 README가 있다
- [ ] secret이 파일이나 commit 이력에 없다
- [ ] 실패 테스트를 수정한 커밋이 구분된다
