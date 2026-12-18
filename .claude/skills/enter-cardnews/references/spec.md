# spec.json 형식

```json
{
  "id": "prompt",              // 파일 이름 접두어 (영문·숫자·하이픈)
  "series": "프롬프트 꿀팁",    // 상단 시리즈 태그 (8자 안팎)
  "cards": [ { "type": "cover", ... }, ... ]   // 보통 4장
}
```

모든 텍스트 칸에는 간단한 HTML을 쓸 수 있다.
- `<br>`: 줄바꿈
- `<b>`: 강조색
- `<mark>`: 하늘색 형광펜 (제목 핵심 단어에 1~2곳)
- `<u>`: 내 메시지 안 핵심 문장 하이라이트
- `<span class="cite">출처</span>`: 하늘색 출처 칩. `class="cite no"`는 분홍 "모름" 칩.
- `<pre>…</pre>`: AI 답변 안의 남색 코드 박스. 프롬프트 템플릿을 보여줄 때 쓰고, 4줄 이내로 쓴다.
- 이미지: `<img class="gen" src="asset:examples/draw.webp">`
  - 생성된 그림을 보여줄 때 쓴다.
  - 전/후 비교는 `<span class="ba2"><img src="asset:examples/before.webp"><b>→</b><img src="asset:examples/after.webp"></span>`처럼 쓴다.
  - 새 예시 이미지는 `assets/examples/`에 넣고 `asset:examples/파일명`으로 부른다.

글자 수 한도는 1080px 카드 기준이다. 넘으면 레이아웃 검사에 걸리거나 줄바꿈이 어색해진다.

---

## cover (표지)
```json
{"type": "cover",
 "kick": "프롬프트 꿀팁 · 저장 필수",          // 남색 알약, 18자 이내
 "title": "프롬프트 공부,<br><mark>이제 그만</mark>해도 돼요",  // 최대 2줄, 줄당 9자 안팎
 "sub": "이것저것 안 봐도 되는<br>딱 <b>2문장</b> 꿀팁",       // 최대 2줄, 줄당 12자
 "chars": [{"who": "claude", "pose": "cheer"}, {"who": "gpt", "pose": "cheer"}],  // 1~4명
 "bubble": {"who": "gpt", "text": "길게 쓰려고 애쓰지 마!<br>AI한테 시키면 돼"}}  // 선택, 2줄·줄당 12자
```
- 1명이면 오른쪽, 2명이면 좌우, 3~4명이면 아래쪽 한 줄로 자동 배치된다.
- 말풍선은 오른쪽 캐릭터 위에 뜬다. 그래서 `bubble.who`는 오른쪽(마지막) 캐릭터로 맞추는 게 자연스럽다.

## tip (팁 한 개 + 예시 화면 + 진행자)
```json
{"type": "tip", "num": "①",
 "title": "<mark>역질문</mark> 시키기",                 // 1줄, 10자 이내
 "lead": "내 머릿속 의도를 AI가 <b>질문으로 꺼내줘요.</b>",  // 1줄, 24자 이내
 "mock": {"label": "AI 채팅",
          "msgs": [["me", "… 2줄 이내 (줄당 24자)"],
                   ["ai", "… 4줄 이내, 또는 한 줄 + <pre> 4줄"]]},
 "presenter": {"who": "claude", "text": "대충 말해도 괜찮아.<br>빈칸은 내가 물어볼게."}}  // 2줄, 줄당 12자
```
**소스가 있는 화면**(NotebookLM 등)은 mock에 `"sources": ["📄 3주차.pdf", "🎙 녹음"]`을 넣는다. 소스 이름은 8자 이내, 3개까지 쓴다.

## duo (캐릭터 2명 비교, 각자 미니 예시 화면)
```json
{"type": "duo", "title": "일단 뭐든 vs <mark>글·코드</mark>",   // 1줄, 13자 이내
 "rows": [
   {"who": "gpt", "tag": "만능형", "role": "뭘 쓸지 모르겠으면 일단",  // tag 6자, role 13자
    "mock": {"msgs": [["me", "1줄, 18자 이내"], ["ai", "2줄 이내 또는 이미지 1개"]]}},
   {"who": "claude", ...}]}      // 정확히 2개
```

## save (저장용 요약 + CTA)
```json
{"type": "save", "title": "저장해두고 <mark>복붙</mark>하세요",
 "items": [{"label": "① 역질문", "text": "\"…\" (2줄, 줄당 16자)"},
           {"label": "✨ 둘 다 쓰면", "text": "…", "dark": true}],   // 3개 이하, dark는 강조 1개만
 "check": false,     // true면 체크리스트 스타일 (항목당 1줄, 18자 이내)
 "cta": {"text": "이런 <b>딸깍</b>,<br>6회차 동안 같이 해요", "small": "ENTER 신규 부원 모집 · 프로필 링크"}}
```

## table (상황별 정리 + CTA)
```json
{"type": "table", "title": "상황별 <mark>한 장 정리</mark>",
 "rows": [{"who": "gpt", "text": "뭘 쓸지 모르겠다 · 그림 한 장"}, ...],  // 4행 이하, 16자 이내
 "tip": "💡 중요한 답은 <b>두 AI에 같이 물어보고</b> 비교하기",           // 선택, 1줄
 "cta": {"text": "넷 다 써보는 6회차,<br><b>ENTER</b>에서 같이 해요", "small": "…"}}
```

마지막 장에만 "옆으로 넘기기 →"가 빠진다(자동). 마지막 장에는 `cta`를 넣는다.
