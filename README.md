# ENTER · 대학생 AI 연합동아리

AI도 학교 다녔다. 이제 네 차례야.

- 지원서: https://tally.so/r/xVdLl5

## 구조
- `public/` **공개되는 사이트 파일 전부** (이 폴더 밖은 공개 안 됨)
- `public/index.html` 메인 (오프닝 스토리 · 커리큘럼 · 레벨테스트 · 결과물 · 뉴스룸 · 활동 안내)
- `public/js/data.js` **내용 수정은 여기서** (반·회차·퀴즈·뉴스·FAQ·지원 링크·문의 링크)
- `public/works/` 반별 결과물 예시 한 장
- `public/assets/img/` 캐릭터·배경 이미지

- 사이트: https://enter-ai.mullae-lab.workers.dev

빌드 없음. 파일을 고쳐서 main에 올리면 Cloudflare(Workers 정적 배포)가 1~2분 뒤 자동 배포해요.
