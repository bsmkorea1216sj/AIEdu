# 13주차 13-1차시 퀴즈 — YouTube API 데이터 수집

**차시**: 13-1 (YouTube API 사용법, 특정 채널 데이터 호출 및 저장)

**Q1.** 유튜브의 영상·채널·댓글 데이터를 프로그램적으로 조회하기 위해 사용하는 API는?

1) YouTube Data API v3 **(정답)**
2) Google Sheets API
3) Gmail API
4) Maps JavaScript API

- **정답**: 1) YouTube Data API v3
- **해설**: YouTube Data API v3는 채널 정보, 동영상 목록, 댓글, 통계 등을 프로그램에서 조회·수집할 수 있게 해주는 구글의 공식 API이다.
- **출처**: YouTube Data API v3 공식 문서 (https://developers.google.com/youtube/v3)

---

**Q2.** API로 수집한 대량의 유튜브 댓글·영상 데이터를 다음 분석 단계에서 쓰기 좋게 저장하는 방법은?

1) CSV 파일이나 데이터베이스/스프레드시트 등 구조화된 형태로 저장한다 **(정답)**
2) 화면 캡처 이미지로만 저장한다
3) 저장하지 않고 매번 다시 API를 호출한다
4) 종이에 출력해서 보관한다

- **정답**: 1) CSV 파일이나 데이터베이스/스프레드시트 등 구조화된 형태로 저장한다
- **해설**: 수집한 데이터를 CSV·DB·스프레드시트 등 구조화된 형식으로 저장하면 이후 분석(감성분석, 시각화 등) 단계에서 재사용하기 쉽다.
- **출처**: YouTube Data API v3 공식 문서 (https://developers.google.com/youtube/v3)

---
