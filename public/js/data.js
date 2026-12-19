// ENTER site content. Edit here; the page renders from these arrays.
window.ENTER = {
  applyUrl: 'https://tally.so/r/xVdLl5',
  contactUrl: '', // 문의 링크 (카톡 오픈채팅·인스타). 비워두면 버튼이 숨겨집니다.
  recruit: { start: '2026-12-15', end: '2027-01-11' },

  chars: {
    gpt:    { name: 'GPT',     img: 'assets/img/char-gpt.webp',    color: '#6FBF8E' },
    claude: { name: 'Claude',  img: 'assets/img/char-claude.webp', color: '#F08C5A' },
    gemini: { name: 'Gemini',  img: 'assets/img/char-gemini.webp', color: '#9B8CFF' },
    grok:   { name: 'Grok',    img: 'assets/img/char-grok.webp',   color: '#E255D8' }
  },

  tools: {
    chatgpt:    { name: 'ChatGPT',        by: 'OpenAI',     url: 'https://chatgpt.com',            c: '#10A37F', ab: 'G' },
    claude:     { name: 'Claude',         by: 'Anthropic',  url: 'https://claude.ai',              c: '#D97757', ab: 'C' },
    gemini:     { name: 'Gemini',         by: 'Google',     url: 'https://gemini.google.com',      c: '#5B7CFA', ab: 'G' },
    gpproj:     { name: 'ChatGPT 프로젝트', by: 'OpenAI',     url: 'https://chatgpt.com',            c: '#10A37F', ab: 'P' },
    clproj:     { name: 'Claude 프로젝트',  by: 'Anthropic',  url: 'https://claude.ai/projects',     c: '#D97757', ab: 'P' },
    gems:       { name: 'Gemini Gems',    by: 'Google',     url: 'https://gemini.google.com/gems', c: '#5B7CFA', ab: 'G' },
    notebooklm: { name: 'NotebookLM',     by: 'Google',     url: 'https://notebooklm.google.com',  c: '#1F1F1F', ab: 'N' },
    moonlight:  { name: 'Moonlight',      by: 'Moonlight',  url: 'https://www.themoonlight.io',    c: '#4B5BD6', ab: 'M' },
    clova:      { name: '클로바노트',        by: 'NAVER',      url: 'https://clovanote.naver.com',    c: '#03C75A', ab: '클' },
    lilys:      { name: '릴리스 AI',         by: 'Lilys',      url: 'https://lilys.ai',               c: '#7A5CFA', ab: 'L' },
    perplexity: { name: 'Perplexity',     by: 'Perplexity', url: 'https://www.perplexity.ai',      c: '#20808D', ab: 'P' },
    deepres:    { name: '딥리서치',          by: 'ChatGPT·Gemini', url: 'https://gemini.google.com', c: '#3B6BF6', ab: 'D' },
    gamma:      { name: 'Gamma',          by: 'Gamma',      url: 'https://gamma.app',              c: '#8E5CF7', ab: 'Γ' },
    napkin:     { name: 'Napkin AI',      by: 'Napkin',     url: 'https://www.napkin.ai',          c: '#F2A93B', ab: 'N' },
    nanobanana: { name: '나노 바나나',        by: 'Google Gemini', url: 'https://gemini.google.com',  c: '#F5C518', ab: '🍌' },
    gptimage:   { name: 'ChatGPT 이미지',  by: 'OpenAI',     url: 'https://chatgpt.com',            c: '#10A37F', ab: 'I' },
    canva:      { name: 'Canva',          by: 'Canva',      url: 'https://www.canva.com',          c: '#00C4CC', ab: 'C' },
    midjourney: { name: 'Midjourney',     by: 'Midjourney', url: 'https://www.midjourney.com',     c: '#111111', ab: 'M' },
    suno:       { name: 'Suno',           by: 'Suno',       url: 'https://suno.com',               c: '#FF5A36', ab: 'S' },
    veo:        { name: 'Veo (Flow)',     by: 'Google',     url: 'https://labs.google/flow',       c: '#4285F4', ab: 'V' },
    kling:      { name: 'Kling',          by: 'Kuaishou',   url: 'https://klingai.com',            c: '#2F6BFF', ab: 'K' },
    artifacts:  { name: 'Claude 아티팩트',  by: 'Anthropic',  url: 'https://claude.ai',              c: '#D97757', ab: 'A' },
    gcanvas:    { name: 'Gemini Canvas',  by: 'Google',     url: 'https://gemini.google.com',      c: '#5B7CFA', ab: 'C' },
    pg_claude:  { name: 'Claude 프롬프트 가이드', by: 'Anthropic', url: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview', c: '#D97757', ab: 'A' },
    pg_openai:  { name: 'OpenAI 프롬프트 가이드', by: 'OpenAI', url: 'https://platform.openai.com/docs/guides/prompt-engineering', c: '#10A37F', ab: 'O' },
    pg_google:  { name: 'Gemini 프롬프트 가이드', by: 'Google', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies', c: '#5B7CFA', ab: 'G' },
    dart:       { name: 'DART 전자공시',    by: '금융감독원',   url: 'https://dart.fss.or.kr',         c: '#1B3A8C', ab: 'D' },
    lovable:    { name: 'Lovable',        by: 'Lovable',    url: 'https://lovable.dev',            c: '#FF4F7B', ab: 'L' },
    vercel:     { name: 'Vercel',         by: 'Vercel',     url: 'https://vercel.com',             c: '#000000', ab: '▲' },
    n8n:        { name: 'n8n',            by: 'n8n',        url: 'https://n8n.io',                 c: '#EA4B71', ab: 'n' },
    claudecode: { name: 'Claude Code',    by: 'Anthropic',  url: 'https://claude.com/product/claude-code', c: '#D97757', ab: '>' },
    mcp:        { name: 'MCP',            by: 'Model Context Protocol', url: 'https://modelcontextprotocol.io', c: '#2B2B2B', ab: 'M' },
    github:     { name: 'GitHub',         by: 'GitHub',     url: 'https://github.com',             c: '#24292F', ab: 'GH' }
  },

  classes: [
    {
      id: 'study', emoji: '📚', name: '과제반', mascot: 'claude',
      tagline: '밤샘 과제, 이제 딸깍으로 끝내자',
      sub: '과제·시험·팀플을 AI로 쉽게 끝내는 꿀팁 모음',
      who: ['지피티랑 맨날 싸우는 사람', '과제·시험 시간을 반으로 줄이고 싶은 사람'],
      outcome: '다음 학기에 바로 쓰는 과목별 AI 조교 세트',
      sessions: [
        {
          t: '지피티랑 그만 싸우기', hook: '원하는 답 한 번에 받는 질문법 + 상황별로 쓸 AI 고르기',
          when: '답이 매번 애매해서 다시 묻다가 시간이 다 갈 때',
          why: 'AI는 질문만큼 답해요. 역할·맥락·형식만 정해줘도 결과가 달라져요.',
          how: ['역할 정하기: "너는 경영학과 조교야"', '맥락 주기: 과목, 분량, 마감, 평가 기준', '형식 지정: 표로, 3줄 요약으로, 예시 2개'],
          cost: '세 서비스 모두 무료 플랜 있음',
          tools: ['chatgpt', 'claude', 'gemini'],
          prompt: '너는 경영학과 조교야. 마케팅원론 중간고사 준비 중인데, 4P를 시험에 나올 법한 예시 2개와 함께 표로 정리해줘. 마지막에 헷갈리기 쉬운 포인트 1줄.',
          result: ['4P를 표 한 장으로 정리', '시험용 예시 2개 (스타벅스, 무신사)', '주의: Promotion은 할인만이 아니에요']
        },
        {
          t: '과목별 전용 AI 만들기', hook: '자료·지시사항을 한 번만 넣어두면, 매번 설명할 필요 없는 내 전용 조교 완성',
          when: '과목마다 "나 이 수업 듣는데…"를 매번 설명하기 귀찮을 때',
          why: '자료와 규칙이 저장돼서, 새 대화를 열어도 그 과목 조교처럼 답해요.',
          how: ['과목별 프로젝트(또는 Gem) 만들기', '강의계획서·PPT·필기 업로드', '지시사항: "자료 범위 밖이면 모른다고 말해"'],
          cost: '플랜마다 가능 범위가 달라요. 무료로 되는 조합부터 알려드려요.',
          tools: ['gpproj', 'clproj', 'gems'],
          prompt: '[지시사항] 너는 회계원리 전용 조교야. 업로드한 강의자료 안에서만 답하고, 자료에 없으면 "자료에 없음"이라고 말해. 답 끝엔 몇 주차 자료인지 표시해.',
          result: ['감가상각 3가지 방법 비교', '근거: 6주차 강의자료 p.12', '자료에 없는 질문엔 "자료에 없음"']
        },
        {
          t: '거짓말 안 하는 AI, NotebookLM', hook: '내 자료만 보고 답하고 출처까지 표시. 강의록 → 팟캐스트·예상문제·암기카드',
          when: 'AI가 지어낸 내용이 불안할 때, 시험 범위 자료가 산더미일 때',
          why: '올린 자료 안에서만 답하고, 문장마다 출처 번호가 붙어 바로 원문을 확인할 수 있어요.',
          how: ['노트북 만들고 PDF·PPT·유튜브 링크 추가', '"3주차 핵심 개념 5개" 질문 → 출처 클릭 확인', '오디오 오버뷰(팟캐스트)·퀴즈·플래시카드 만들기'],
          cost: '무료 (구글 계정)',
          tools: ['notebooklm'],
          prompt: '1~5주차 자료에서 시험에 나올 만한 개념 10개를 뽑고 각각 출처를 달아줘. 그다음 4지선다 퀴즈 5문제 만들어줘.',
          result: ['핵심 개념 10개 [1][4][7]', '4지선다 퀴즈 5문제 + 해설', '통학용 오디오 요약 12분']
        },
        {
          t: '어려운 PDF·긴 강의 10분 컷', hook: '영어 논문은 바로 해석, 90분 녹음은 5분 요약 노트로',
          when: '영어 논문을 받았을 때, 녹음만 해두고 못 들은 강의가 쌓였을 때',
          why: '논문은 문단 옆에서 바로 설명을 보고, 강의는 받아쓰기와 요약으로 복습 시간을 줄여요.',
          how: ['Moonlight로 논문 PDF를 열고 모르는 문단 드래그', '클로바노트로 강의 녹음 → 자동 받아쓰기·요약', '릴리스 AI에 유튜브 강의 링크 → 요약 노트'],
          cost: '모두 무료 플랜 있음 (사용량 한도)',
          note: '강의 녹음은 꼭 교수님께 먼저 허락받기',
          tools: ['moonlight', 'clova', 'lilys'],
          prompt: '이 문단을 학부 2학년이 이해할 수 있게 한국어로 풀어주고, 핵심 용어 3개만 짚어줘.',
          result: ['쉬운 한국어 해설 4줄', '핵심 용어: 회귀계수, 표준오차, p값', '관련 그림 Figure 2 바로가기']
        },
        {
          t: '리포트 딸깍', hook: '자료조사부터 초안까지 한 번에. 출처 표기로 AI를 써도 떳떳하게',
          when: '주제는 받았는데 어디서부터 찾아야 할지 막막할 때',
          why: '딥리서치가 출처를 모아 정리하고, 나는 개요와 내 문장에 집중해요.',
          how: ['Perplexity·딥리서치로 출처 달린 자료 조사', '개요(서론·본론 3개·결론)를 AI와 같이 짜기', '초안은 내 말로 다시 쓰고, 출처와 AI 사용 여부 표기'],
          cost: 'Perplexity 무료 / 딥리서치는 플랜별 횟수 제한',
          note: '수업·학교별 AI 사용 규정부터 확인하기',
          tools: ['perplexity', 'deepres'],
          prompt: '"MZ세대의 구독 경제 소비 패턴"으로 A4 3장 리포트를 쓸 거야. 논문·통계청·언론 위주로 자료를 찾고, 개요 3안을 출처와 함께 제안해줘.',
          result: ['출처 14개 (통계청, 학술지 3편)', '개요 3안: 원인형·비교형·전망형', 'AI 사용 표기 문구 예시']
        },
        {
          t: '발표·팀플 끝장내기', hook: 'PPT·대본은 10분 컷, 회의록은 자동 정리',
          when: '발표 전날 밤, 팀플 회의가 산으로 갈 때',
          why: '개요만 주면 디자인된 슬라이드가 나오고, 회의 녹음은 할 일 목록이 돼요.',
          how: ['Gamma에 개요 붙여넣기 → 슬라이드 초안', 'Napkin으로 글을 도식·다이어그램으로', '회의 녹음 → 결정사항·담당자·마감 정리'],
          cost: 'Gamma·Napkin 무료 플랜 있음 (크레딧 한도)',
          tools: ['gamma', 'napkin', 'clova'],
          prompt: '이 회의록에서 결정된 것, 담당자별 할 일, 마감일을 표로 정리하고 다음 회의 안건 3개를 제안해줘.',
          result: ['결정사항 4개', '담당자별 할 일 표 (마감 포함)', '다음 회의 안건 3개']
        }
      ]
    },
    {
      id: 'hobby', emoji: '🎨', name: '취미반', mascot: 'gemini',
      tagline: '코딩 몰라도 OK, 나만의 콘텐츠 만들기',
      sub: '가볍게 시작해서 계속 하고 싶어지는 AI 놀이터',
      who: ['그림 실력 0이어도 뭔가 만들고 싶은 사람', '덕질·SNS가 일상인 사람'],
      outcome: '내 캐릭터·아이돌·게임 중 하나를 실제 계정으로 런칭',
      sessions: [
        {
          t: '셀카 한 장으로 프로필 완성', hook: '애니·3D 피규어·컨셉 프로필에 명함·포카까지',
          when: '프사는 바꾸고 싶은데 사진관 가긴 귀찮을 때',
          why: '사진 한 장과 말 한 줄이면 스타일이 바뀐 프로필이 나와요. 얼굴을 유지하는 게 핵심 기술.',
          how: ['정면 셀카 1장 준비', '"얼굴은 그대로, 3D 피규어 스타일로" 요청', '마음에 드는 컷으로 명함·포카 레이아웃'],
          cost: '무료로 생성 가능 (하루 횟수 제한)',
          note: '친구·연예인 얼굴은 동의 없이 쓰지 않기',
          tools: ['nanobanana', 'gptimage'],
          prompt: '첨부한 내 사진의 얼굴과 헤어스타일은 그대로 두고, 책상 위에 놓인 3D 피규어처럼 만들어줘. 옆에는 피규어 박스, 뒤 모니터엔 3D 모델링 화면.',
          result: ['3D 피규어 프로필 4컷', '피규어 박스 패키지 버전', '포카 사이즈(55×85mm) 레이아웃']
        },
        {
          t: '인스타툰 데뷔', hook: '그림 실력 0이어도 캐릭터를 고정해서 4컷 연재',
          when: '일상 썰은 많은데 그림을 못 그릴 때',
          why: '캐릭터 설정을 고정하면 컷마다 같은 얼굴로 나와요. 그래야 연재가 돼요.',
          how: ['캐릭터 시트(정면·측면·표정) 먼저 만들기', '썰을 4컷 콘티로 쪼개기 (대사까지)', '컷마다 캐릭터 시트 첨부 → Canva로 말풍선'],
          cost: '무료로 시작 가능',
          tools: ['gptimage', 'canva'],
          prompt: '첨부한 캐릭터 시트의 캐릭터로 4컷 만화를 그려줘. 1컷 과제 마감 1시간 전 멘붕, 2컷 AI 켜기, 3컷 딸깍, 4컷 출처까지 깔끔한 리포트 제출. 웹툰 그림체, 말풍선은 비워둬.',
          result: ['같은 얼굴로 4컷 완성', '컷별 대사 초안', '인스타 1:1 / 4:5 버전']
        },
        {
          t: '나만의 아이돌 기획', hook: '컨셉·비주얼·세계관까지, 내가 기획사 대표',
          when: '덕질 경력이 쌓여서 직접 기획해보고 싶을 때',
          why: '컨셉 보드부터 비주얼, 세계관까지 혼자서 기획 회의를 다 해볼 수 있어요.',
          how: ['컨셉 키워드 3개 정하기 (예: 우주·Y2K·청량)', 'Midjourney로 멤버 비주얼과 컨셉 포토', 'AI와 세계관·멤버 프로필 문서 작성'],
          cost: 'Midjourney는 유료 / 무료 대안: Gemini·ChatGPT 이미지',
          note: '실존 인물 얼굴·이름은 쓰지 않기 (오리지널만)',
          tools: ['midjourney', 'chatgpt'],
          prompt: '가상 5인조 걸그룹 NOVA의 데뷔 컨셉을 기획해줘. 키워드: 우주, Y2K, 청량. 멤버별 포지션·상징 컬러·세계관 속 역할을 표로, 티저 사진 컨셉 3개도.',
          result: ['멤버 5명 프로필 표', '세계관: 궤도를 잃은 위성들', '티저 컨셉 3종']
        },
        {
          t: '데뷔곡 & 뮤비 발매', hook: 'Suno로 작곡·작사, AI 영상으로 뮤비·릴스 제작',
          when: '내 캐릭터에게 노래를 불러주고 싶을 때',
          why: '가사와 장르만 정하면 완곡이 나오고, 사진 한 장이 움직이는 영상이 돼요.',
          how: ['AI와 가사 쓰기 (후렴은 짧고 반복되게)', 'Suno에 장르·분위기 + 가사 → 여러 버전 중 고르기', '컨셉 사진을 Veo·Kling으로 움직여 뮤비 컷 편집'],
          cost: 'Suno 무료 플랜 있음 (무료곡은 비상업용) / 영상 AI는 크레딧제',
          tools: ['suno', 'veo', 'kling'],
          prompt: '[스타일] bright synth-pop, Y2K, female vocal, 120bpm, catchy hook\n[가사] 우주를 건너 너에게로…',
          result: ['2분 47초 데뷔곡 2버전', '후렴 15초 릴스 컷', '뮤비 컷 6개 (각 5초)']
        },
        {
          t: '말로 게임 만들기', hook: '코딩 없이 대화만으로 미니게임 완성, 링크로 친구에게 공유',
          when: '동기들이랑 할 퀴즈·밸런스 게임이 갖고 싶을 때',
          why: '설명만 하면 AI가 코드를 짜서 바로 플레이 화면으로 보여줘요. 바이브코딩 입문.',
          how: ['게임 규칙을 3줄로 설명', '바로 플레이해보고 "더 어렵게" 같은 말로 수정', '완성되면 공유 링크로 친구에게'],
          cost: '무료로 가능',
          tools: ['artifacts', 'gcanvas'],
          prompt: '동기들끼리 할 "교수님 말투 맞히기" 퀴즈 게임 만들어줘. 10문제, 타이머 10초, 끝나면 점수와 칭호, 귀여운 파스텔 디자인.',
          result: ['바로 플레이 가능한 게임 화면', '점수별 칭호 4종', '친구 공유 링크']
        },
        {
          t: '런칭 & 전시회', hook: '결과물을 서로 공유하고, 꾸준히 올리는 연재 루틴 만들기',
          when: '만들기만 하고 폴더에 묵혀둘 때',
          why: '계정 컨셉·업로드 루틴·캡션까지 정해야 "취미"가 "포트폴리오"가 돼요.',
          how: ['계정 컨셉·닉네임·프로필 세팅', 'Canva로 피드 템플릿, AI로 캡션·해시태그', '4주 업로드 캘린더 짜고 ENTER 전시회에서 발표'],
          cost: 'Canva 무료 플랜으로 충분',
          tools: ['canva', 'chatgpt'],
          prompt: '내 인스타툰 계정 컨셉이 "공대생의 AI 생존기"야. 4주 업로드 캘린더(주 2회)와 게시물별 캡션·해시태그 5개를 표로 짜줘.',
          result: ['4주 × 주 2회 업로드 표', '게시물별 캡션 8개', '해시태그 세트']
        }
      ]
    },
    {
      id: 'career', emoji: '💼', name: '취준반', mascot: 'grok',
      tagline: 'AI 잘 쓰는 신입이 아니라, AI를 다루는 신입으로',
      sub: '면접에서 써먹을 수 있는 실무급 AI 역량 + 포트폴리오',
      who: ['자소서·면접에 쓸 확실한 경험이 필요한 사람', 'AI를 "쓰는" 것에서 "만드는" 것으로 가고 싶은 사람'],
      outcome: '이력서에 바로 쓰는 프로젝트 1개 + 포트폴리오 링크',
      sessions: [
        {
          t: 'AI 원리 + 프롬프트 엔지니어링', hook: '"AI 어떻게 활용해봤나요?"에 원리로 답하는 사람 되기',
          when: '면접에서 AI 활용 경험을 물어볼 때',
          why: '토큰·컨텍스트·환각을 알면 "왜 이렇게 써야 하는지"를 설명할 수 있어요.',
          how: ['LLM이 다음 토큰을 예측하는 원리, 환각이 생기는 이유', '역할·예시(few-shot)·구조화(XML 태그)·출력 형식', '같은 과제를 프롬프트 3버전으로 돌려 결과 비교'],
          cost: '각 회사 공식 가이드 무료 공개',
          tools: ['pg_claude', 'pg_openai', 'pg_google'],
          prompt: '<role>B2B SaaS 마케터</role>\n<task>신규 기능 출시 이메일 제목 5개</task>\n<rules>40자 이내, 숫자 1개 포함, 과장 금지</rules>\n<format>표: 제목 | 노린 심리</format>',
          result: ['조건을 지킨 제목 5개', '제목별 노린 심리', 'A/B 테스트 추천 2개']
        },
        {
          t: '기업·직무 해부', hook: '딥리서치로 기업분석 리포트, JD 역분석으로 내 역량 갭 진단',
          when: '지원할 회사가 뭘 하는지 대충만 알 때, 자소서 첫 줄이 안 써질 때',
          why: '공시·뉴스를 출처와 함께 정리하고, JD를 쪼개면 내 강점과 갭이 보여요.',
          how: ['DART 사업보고서·뉴스로 딥리서치 → 기업분석 1장', '채용공고(JD)를 넣고 요구역량 분해', '내 경험과 매칭해 갭·보완 계획 표 만들기'],
          cost: 'DART 무료 / 딥리서치는 플랜별 횟수 제한',
          tools: ['deepres', 'dart'],
          prompt: '첨부한 JD를 "필수 역량 / 우대 역량 / 행간의 요구"로 분해하고, 내 경험 목록과 매칭해 강점 3개·갭 2개·4주 보완 계획을 표로 만들어줘.',
          result: ['역량 분해표 (필수 6 · 우대 4)', '강점 3 · 갭 2 매칭', '4주 보완 계획']
        },
        {
          t: '자소서·면접 AI 코치', hook: '경험을 STAR로 정리하고, 꼬리질문까지 나오는 AI 모의면접',
          when: '경험은 있는데 글로 안 옮겨질 때, 꼬리질문이 무서울 때',
          why: 'AI는 대필가가 아니라 인터뷰어예요. 내 경험을 캐묻고, 압박 질문으로 연습시켜요.',
          how: ['AI가 질문하고 내가 답하며 경험 끌어내기', 'STAR(상황·과제·행동·결과)로 구조화, 문장은 내가', '음성 모드로 실전 모의면접 + 피드백'],
          cost: '무료로 가능 (음성 모드는 플랜별 한도)',
          note: '대필 금지: 문장은 내 손으로, AI는 질문과 피드백만',
          tools: ['chatgpt', 'claude'],
          prompt: '너는 마케팅 직무 면접관이야. 내 자소서를 읽고 꼬리질문을 하나씩 던져줘. 내가 답하면 논리·구체성·직무 연결성을 10점 만점으로 평가하고 다음 질문으로 넘어가.',
          result: ['꼬리질문 1: 그 숫자는 어떻게 쟀나요?', '평가: 논리 8 · 구체성 6 · 연결성 7', '보완 팁: 결과를 %로 말하기']
        },
        {
          t: '포트폴리오 웹사이트 배포', hook: '바이브코딩으로 제작부터 배포까지, 링크 하나로 나를 증명',
          when: '이력서에 붙일 "나를 보여주는 링크"가 없을 때',
          why: '말로 설명하면 디자인·코드가 나오고, 배포까지 하루면 끝나요.',
          how: ['내 경험·프로젝트를 섹션별 원고로 정리', 'Lovable에 원고와 분위기 설명 → 사이트 생성', '수정 반복 후 배포, 도메인 연결'],
          cost: 'Lovable 무료 크레딧 / Vercel 개인용 무료',
          tools: ['lovable', 'vercel'],
          prompt: '마케팅 직무 신입 포트폴리오 사이트 만들어줘. 섹션: 소개, 프로젝트 3개(성과 숫자 강조), 스킬, 연락처. 깔끔한 화이트 톤, 모바일 우선.',
          result: ['4개 섹션 반응형 사이트', '프로젝트 카드 3개', 'your-name.vercel.app 배포']
        },
        {
          t: '에이전트 & 하네스 엔지니어링', hook: '에이전트 = 모델 + 도구·메모리·권한. 구조를 이해하고 직접 구현',
          when: '매일 반복하는 일을 AI에게 통째로 맡기고 싶을 때',
          why: '모델을 감싸는 "하네스"를 설계할 줄 알면 AI를 쓰는 사람에서 만드는 사람이 돼요.',
          how: ['n8n으로 관심 기업 채용공고 수집 → AI 요약 → 알림', 'Claude Code에 MCP로 도구 연결 (파일·노션·브라우저)', 'Skills·지시 파일로 일하는 규칙을 하네스에 심기'],
          cost: 'n8n 셀프호스팅 무료 / Claude Code는 유료 플랜',
          tools: ['n8n', 'claudecode', 'mcp'],
          prompt: '매일 아침 9시에 관심 기업 5곳의 채용 페이지를 확인해서 "마케팅 신입" 공고만 3줄 요약해 노션 DB에 넣고 메일로 보내는 워크플로를 단계별로 설계해줘.',
          result: ['트리거 → 수집 → 필터 → 요약 → 저장', '실패 시 재시도·알림 설계', '노션 DB 스키마 초안']
        },
        {
          t: '내 직무 에이전트 + 데모데이', hook: '직무 맞춤 에이전트를 만들고 발표',
          when: '이력서의 "프로젝트" 칸이 비어 있을 때',
          why: '내 직무 문제를 푸는 에이전트를 직접 만들고 발표한 경험 = 면접에서 말할 확실한 이야기.',
          how: ['직무별 반복 업무 하나 고르기 (마케팅: 경쟁사 모니터링 / 기획: VOC 분석 / 개발: 코드 리뷰)', '에이전트 설계서 → 구현 → 결과 측정', '데모데이 발표 + 깃허브·포트폴리오에 정리'],
          cost: '도구별 무료 범위 안에서 설계',
          tools: ['claudecode', 'n8n', 'github'],
          prompt: 'VOC 분석 에이전트 설계서를 같이 써줘. 입력: 앱 리뷰 CSV / 처리: 감성·주제 분류, 급증 이슈 탐지 / 출력: 주간 리포트. 필요한 도구, 단계, 실패 처리, 성공 지표까지.',
          result: ['설계서 1장 (입력·처리·출력)', '성공 지표: 분류 정확도, 리포트 시간', '데모데이 발표 5분 구성']
        }
      ]
    }
  ],

  // Level test. lv: 1 입문 · 2 초보 · 3 중급 · 4 고급. a = 정답 인덱스.
  topics: { basic: '기초상식', prompt: '프롬프트', service: '서비스', ethics: '저작권·윤리', trend: '트렌드' },
  quiz: [
    { tp: 'basic', lv: 1, q: 'ChatGPT, Claude, Gemini 같은 AI를 통틀어 부르는 말은?', o: ['대규모 언어 모델 (LLM)', '검색 엔진', '운영체제', '데이터베이스'], a: 0, e: '방대한 글을 학습해 다음에 올 말을 예측하는 모델을 LLM이라고 해요.' },
    { tp: 'basic', lv: 1, q: 'AI가 사실이 아닌 내용을 그럴듯하게 지어내는 현상은?', o: ['할루시네이션 (환각)', '오버클럭', '버퍼링', '캐싱'], a: 0, e: '그래서 중요한 사실은 꼭 출처를 확인해야 해요.' },
    { tp: 'basic', lv: 2, q: 'LLM이 문장을 만드는 기본 방식에 가장 가까운 것은?', o: ['다음에 올 토큰을 확률적으로 예측한다', '인터넷에서 정답 문장을 그대로 찾아온다', '사람이 실시간으로 답을 입력한다', '저장된 답변 중 하나를 고른다'], a: 0, e: '한 토큰씩 "다음에 올 가능성이 높은 것"을 이어 붙여 문장을 만들어요.' },
    { tp: 'basic', lv: 2, q: '"토큰(token)"에 대한 설명으로 맞는 것은?', o: ['AI가 글을 잘게 쪼개 처리하는 단위', 'AI 사용료를 내는 가상화폐', '로그인 비밀번호', '이미지 해상도 단위'], a: 0, e: '한국어는 대략 글자 1~2개가 토큰 하나예요. 요금과 길이 제한도 토큰 기준이에요.' },
    { tp: 'basic', lv: 3, q: '"컨텍스트 윈도우가 길다"는 것의 의미는?', o: ['한 번에 읽고 기억하며 처리할 수 있는 입력이 많다', '화면 창을 크게 띄울 수 있다', '답변 속도가 빠르다', '인터넷 검색 범위가 넓다'], a: 0, e: '긴 PDF 여러 개를 통째로 넣어도 앞부분을 잊지 않고 답할 수 있다는 뜻이에요.' },
    { tp: 'basic', lv: 3, q: 'Temperature 값을 높이면 일반적으로 어떻게 될까?', o: ['답이 더 다양하고 창의적이지만 들쭉날쭉해진다', '답이 무조건 더 정확해진다', '답이 짧아진다', '응답 속도가 빨라진다'], a: 0, e: '아이디어 회의엔 높게, 사실 정리엔 낮게 쓰는 게 기본이에요.' },
    { tp: 'basic', lv: 4, q: 'RAG(검색 증강 생성)의 핵심 아이디어는?', o: ['답하기 전에 관련 문서를 찾아 근거로 넣어준다', '모델을 처음부터 다시 학습시킨다', '답을 여러 번 만들어 투표한다', '이미지를 텍스트로 바꾼다'], a: 0, e: 'NotebookLM처럼 "내 자료에서 찾아서 답하기"가 바로 RAG 방식이에요.' },
    { tp: 'basic', lv: 4, q: '"추론(reasoning) 모델"의 특징으로 가장 알맞은 것은?', o: ['답하기 전 단계적으로 생각하는 데 계산을 더 써서 복잡한 문제에 강하다', '이미지 생성 전용이다', '인터넷 없이는 작동하지 않는다', '항상 더 짧고 빠르게 답한다'], a: 0, e: '수학·코딩·논리 문제에서 차이가 커요. 대신 시간이 더 걸릴 수 있어요.' },

    { tp: 'prompt', lv: 1, q: '더 좋은 답을 받을 가능성이 높은 질문은?', o: ['리포트 써줘', '경영학과 1학년 수준으로 "ESG 경영" A4 1장 개요를 서론·본론·결론으로 짜줘', '알아서 잘 써줘', '아무거나 써줘'], a: 1, e: '대상, 주제, 분량, 형식이 들어가면 답이 확 좋아져요.' },
    { tp: 'prompt', lv: 1, q: 'AI 답변이 마음에 안 들 때 가장 효과적인 다음 행동은?', o: ['뭐가 별로인지 구체적으로 말하고 고쳐달라고 한다', '같은 질문을 그대로 반복한다', '창을 닫고 포기한다', '화를 낸다'], a: 0, e: '"더 짧게, 예시는 대학생 상황으로"처럼 구체적인 피드백이 정답이에요.' },
    { tp: 'prompt', lv: 2, q: '프롬프트에 예시를 몇 개 보여주고 비슷하게 만들게 하는 기법은?', o: ['퓨샷(few-shot) 프롬프팅', '제로샷 프롬프팅', '파인튜닝', '사전학습'], a: 0, e: '원하는 형식의 예시 2~3개만 보여줘도 결과가 크게 안정돼요.' },
    { tp: 'prompt', lv: 2, q: '"너는 10년 차 인사 담당자야"처럼 쓰는 기법은?', o: ['역할 부여', '탈옥', '토큰화', '임베딩'], a: 0, e: '관점과 말투, 판단 기준을 한 번에 정해주는 방법이에요.' },
    { tp: 'prompt', lv: 3, q: '긴 자료와 지시를 함께 줄 때 AI가 헷갈리지 않게 하는 좋은 방법은?', o: ['<자료>…</자료>처럼 태그로 구역을 나눈다', '모든 내용을 한 문단에 붙여 쓴다', '같은 지시를 여러 번 반복한다', '대문자로만 쓴다'], a: 0, e: '자료, 지시, 출력 형식을 태그로 나누면 섞이지 않아요.' },
    { tp: 'prompt', lv: 3, q: '복잡한 논리 문제에서 정확도를 높이는 요청은?', o: ['"단계별로 생각한 뒤 결론을 말해줘"', '"한 단어로만 답해"', '"최대한 빨리 답해"', '"이모지로만 답해"'], a: 0, e: '생각할 공간을 주면 중간 실수가 줄어들어요.' },
    { tp: 'prompt', lv: 4, q: '프롬프트 체이닝(chaining)에 대한 설명으로 맞는 것은?', o: ['큰 작업을 여러 단계로 나눠 앞 결과를 다음 입력으로 넘긴다', '여러 AI에 같은 질문을 동시에 던진다', '프롬프트를 암호화한다', '긴 프롬프트를 반복해서 붙여넣는다'], a: 0, e: '조사 → 개요 → 초안 → 검토처럼 단계를 나누면 각 단계를 점검할 수 있어요.' },
    { tp: 'prompt', lv: 4, q: '프롬프트를 "감"이 아니라 객관적으로 개선하는 방법은?', o: ['평가 기준과 테스트 케이스를 정해 버전별 결과를 비교한다 (eval)', '더 길게 쓴다', '느낌표를 붙인다', '매번 새 채팅을 연다'], a: 0, e: '실무에서는 이 평가 세트를 먼저 만들고 프롬프트를 고쳐요.' },

    { tp: 'service', lv: 1, q: '내가 올린 자료 안에서만 답하고 출처를 표시해주는 구글의 AI 노트는?', o: ['NotebookLM', 'Google Docs', 'YouTube', 'Gmail'], a: 0, e: '과제반 3회차에서 제대로 다뤄요.' },
    { tp: 'service', lv: 1, q: '노래(작곡)를 만들어주는 AI 서비스는?', o: ['Suno', 'Gamma', 'DART', 'Napkin'], a: 0, e: '취미반 4회차에서 데뷔곡을 만들어요.' },
    { tp: 'service', lv: 2, q: '개요만 넣으면 디자인된 발표 슬라이드를 만들어주는 서비스는?', o: ['Gamma', 'Suno', 'Perplexity', 'n8n'], a: 0, e: '발표 전날 밤의 구원자예요.' },
    { tp: 'service', lv: 2, q: '답변마다 출처 링크를 달아주는 "AI 검색 엔진"으로 유명한 서비스는?', o: ['Perplexity', 'Midjourney', 'Canva', 'Suno'], a: 0, e: '리포트 자료조사의 출발점으로 좋아요.' },
    { tp: 'service', lv: 3, q: '구글 Gemini의 이미지 생성·편집 모델에 붙은 별명은?', o: ['나노 바나나', '미드저니', '달리', '스테이블'], a: 0, e: '사진 속 인물을 유지한 채 편집을 잘해서 유명해졌어요.' },
    { tp: 'service', lv: 3, q: '코딩 없이 블록을 연결해 "A가 일어나면 B를 하라" 자동화를 만드는 도구는?', o: ['n8n', 'Suno', 'NotebookLM', 'Gamma'], a: 0, e: '취준반 5회차에서 채용공고 알림 봇을 만들어요.' },
    { tp: 'service', lv: 4, q: 'AI 앱이 파일·노션·브라우저 같은 외부 도구에 연결되도록 Anthropic이 공개한 표준은?', o: ['MCP (Model Context Protocol)', 'HTTP', 'SQL', 'RAG'], a: 0, e: 'AI 세계의 USB-C라고 불려요. 지금은 여러 회사가 함께 써요.' },
    { tp: 'service', lv: 4, q: '터미널에서 코드베이스를 읽고 직접 수정·실행하는 Anthropic의 코딩 에이전트는?', o: ['Claude Code', 'Claude 아티팩트', 'GitHub Copilot', 'Cursor'], a: 0, e: 'Copilot은 GitHub, Cursor는 Anysphere의 제품이에요.' },

    { tp: 'ethics', lv: 1, q: '과제에 AI를 쓸 때 가장 먼저 확인할 것은?', o: ['그 수업·학교의 AI 사용 규정', '친구가 썼는지', 'AI의 기분', '와이파이 속도'], a: 0, e: '같은 학교라도 수업마다 규정이 달라요.' },
    { tp: 'ethics', lv: 1, q: 'AI가 알려준 통계·인용을 리포트에 쓰기 전 해야 할 일은?', o: ['원문 출처를 직접 확인한다', '그대로 복붙한다', '숫자를 반올림한다', '글씨체를 바꾼다'], a: 0, e: '존재하지 않는 논문을 지어내는 경우가 있어요.' },
    { tp: 'ethics', lv: 2, q: '친구 사진으로 AI 합성 이미지를 만들어 올리기 전 필요한 것은?', o: ['본인의 동의', '해상도 확인', '필터 적용', '해시태그'], a: 0, e: '얼굴은 개인정보예요. 장난이라도 동의가 먼저.' },
    { tp: 'ethics', lv: 2, q: 'AI 챗봇에 넣기 전에 특히 조심해야 할 정보는?', o: ['주민번호·비밀번호·회사 기밀 같은 민감정보', '교과서에 나오는 개념', '날씨 질문', '요리 레시피'], a: 0, e: '입력한 내용이 학습이나 저장에 쓰일 수 있으니 설정을 확인하세요.' },
    { tp: 'ethics', lv: 3, q: 'AI로 만든 이미지·음악을 상업적으로 쓰기 전 가장 적절한 태도는?', o: ['서비스 약관과 플랜별 권리를 확인한다', '무조건 내 것이다', '무조건 누구나 써도 된다', 'AI 회사가 전부 소유한다'], a: 0, e: '예를 들어 Suno 무료곡은 비상업용이에요. 서비스·플랜마다 달라요.' },
    { tp: 'ethics', lv: 3, q: '실존 인물을 합성한 성적 딥페이크에 대한 한국 법 설명으로 맞는 것은?', o: ['제작·유포뿐 아니라 소지·시청도 처벌될 수 있다', '장난이면 괜찮다', '비공개 계정이면 괜찮다', '연예인은 괜찮다'], a: 0, e: '2024년 법 개정으로 소지·구입·시청까지 처벌 대상이 됐어요.' },
    { tp: 'ethics', lv: 4, q: 'EU AI Act의 규제 방식으로 맞는 것은?', o: ['AI를 위험 수준에 따라 나눠 차등 규제한다', '모든 AI를 금지한다', '규제하지 않겠다고 선언했다', '오픈소스만 규제한다'], a: 0, e: '허용 불가·고위험·제한적·최소 위험으로 나눠요.' },
    { tp: 'ethics', lv: 4, q: '한국 "AI 기본법"에 대한 설명으로 맞는 것은?', o: ['2024년 국회를 통과해 2026년 1월 시행됐다', '2030년 시행 예정이다', '이미지 생성만 규제한다', '미국 법을 그대로 번역했다'], a: 0, e: '산업 진흥과 함께 고영향 AI·생성형 AI 표시 의무 등을 담고 있어요.' },

    { tp: 'trend', lv: 1, q: '말로 설명만 하면 AI가 코드를 짜주는 개발 방식을 부르는 유행어는?', o: ['바이브 코딩', '하드 코딩', '스파게티 코딩', '레거시 코딩'], a: 0, e: '취미반 5회차, 취준반 4회차에서 직접 해봐요.' },
    { tp: 'trend', lv: 1, q: '스스로 계획을 세우고 도구를 써서 여러 단계의 일을 끝내는 AI는?', o: ['AI 에이전트', 'AI 스피커', '챗봇 스킨', '가상 키보드'], a: 0, e: '"대답하는 AI"에서 "일하는 AI"로 넘어가는 중이에요.' },
    { tp: 'trend', lv: 2, q: '글·이미지·음성·영상을 함께 이해하고 다루는 AI를 뭐라고 할까?', o: ['멀티모달', '모노레일', '싱글코어', '바이너리'], a: 0, e: '사진을 보여주며 질문하는 것도 멀티모달이에요.' },
    { tp: 'trend', lv: 2, q: '글로 장면을 설명하면 영상을 만들어주는 구글의 AI 모델은?', o: ['Veo', 'Suno', 'Gamma', 'DART'], a: 0, e: '구글 Flow에서 쓸 수 있어요.' },
    { tp: 'trend', lv: 3, q: '"오픈 웨이트(open-weight)" 모델의 의미는?', o: ['모델 가중치를 공개해 직접 내려받아 실행할 수 있다', '회원가입 없이 쓰는 챗봇이다', '광고가 없는 AI다', 'OpenAI가 만든 모델만 해당된다'], a: 0, e: 'Llama, Qwen, DeepSeek, gpt-oss 등이 대표적이에요.' },
    { tp: 'trend', lv: 3, q: 'LMArena 리더보드는 주로 무엇으로 AI 순위를 매길까?', o: ['사람들이 두 답변을 비교해 투표한 결과', '회사 매출', '앱 다운로드 수', '파라미터 수'], a: 0, e: '아래 뉴스룸에서 직접 들어가 볼 수 있어요.' },
    { tp: 'trend', lv: 4, q: '"하네스(harness) 엔지니어링"이 말하는 것은?', o: ['모델을 감싸는 도구·메모리·권한·피드백 루프를 설계해 에이전트 성능을 끌어올리는 일', 'GPU 냉각 장치 설계', '학습 데이터 라벨링', '모델 크기를 줄이는 압축'], a: 0, e: '같은 모델이라도 하네스에 따라 결과가 크게 달라져요. 취준반 5회차의 주제.' },
    { tp: 'trend', lv: 4, q: '작업 방식·규칙·참고 자료를 폴더로 묶어 에이전트가 필요할 때 불러 쓰게 하는 Anthropic의 기능은?', o: ['Agent Skills (스킬)', 'Projects', 'Artifacts', 'Memory'], a: 0, e: '하네스에 "일하는 법"을 심는 대표적인 방법이에요.' }
  ],

  goals: [
    { id: 'study',  label: '과제·공부를 빨리 끝내고 싶다' },
    { id: 'hobby',  label: '재밌는 콘텐츠를 만들어보고 싶다' },
    { id: 'career', label: '취업·커리어에 써먹고 싶다' }
  ],

  levels: [
    { min: 0,  name: '입문', title: '알 깨는 중',     line: 'AI랑 첫인사 하는 단계. 제일 빨리 느는 구간이에요.' },
    { min: 30, name: '초보', title: '말 거는 중',     line: '쓸 줄은 아는데 아직 AI랑 자주 싸우는 단계.' },
    { min: 55, name: '중급', title: '딸깍러',         line: '원하는 결과를 꽤 뽑아내는 단계. 이제 구조를 배울 차례.' },
    { min: 80, name: '고급', title: '에이전트 조련사', line: 'AI를 도구로 조립하는 단계. ENTER에서 같이 만들어요.' }
  ],

  // 월별 AI 헤드라인. why = 대학생에게 왜 중요한가. 2026년은 동아리 검토 후 확정.
  news: [
    { m: '2024.01', tag: '서비스', t: 'GPT 스토어 오픈, 누구나 "나만의 GPT" 공유', why: '코딩 없이 나만의 AI 조교를 만드는 시대가 열렸어요.', src: 'OpenAI', url: 'https://openai.com/index/introducing-the-gpt-store/' },
    { m: '2024.02', tag: '영상', t: '글만 쓰면 1분 영상, OpenAI Sora 공개', why: '"영상은 찍어야 한다"는 상식이 깨진 날.', src: 'OpenAI', url: 'https://openai.com/index/sora/' },
    { m: '2024.03', tag: '모델', t: 'Claude 3 출시, GPT-4 독주에 균열', why: '긴 PDF·논문 읽기에 강한 AI가 본격 경쟁에 들어왔어요.', src: 'Anthropic', url: 'https://www.anthropic.com/news/claude-3-family' },
    { m: '2024.04', tag: '오픈소스', t: '메타 Llama 3 공개, 오픈 웨이트 AI 판 커지다', why: '내 컴퓨터에서 돌리는 무료 AI가 현실이 됐어요.', src: 'Meta', url: 'https://ai.meta.com/blog/meta-llama-3/' },
    { m: '2024.05', tag: '모델', t: '보고 듣고 말하는 GPT-4o, 무료로 풀리다', why: '실시간 음성 대화·사진 질문이 모두에게 열렸어요.', src: 'OpenAI', url: 'https://openai.com/index/hello-gpt-4o/' },
    { m: '2024.06', tag: '기기', t: '애플, 아이폰에 AI 넣은 "Apple Intelligence" 발표', why: 'AI가 앱이 아니라 폰 기본 기능이 되기 시작했어요.', src: 'Apple', url: 'https://www.apple.com/newsroom/2024/06/introducing-apple-intelligence-for-iphone-ipad-and-mac/' },
    { m: '2024.07', tag: '검색', t: 'OpenAI, AI 검색 SearchGPT 공개', why: '"검색하고 링크 열기"에서 "물어보고 출처 확인"으로.', src: 'OpenAI', url: 'https://openai.com/index/searchgpt-prototype/' },
    { m: '2024.08', tag: '윤리', t: '대학가 덮친 텔레그램 딥페이크, 학교 명단까지 확산', why: '친구 사진 한 장도 범죄가 될 수 있다는 경고. 이후 소지·시청도 처벌 대상이 됐어요.', src: '뉴시스', url: 'https://www.newsis.com/view/NISX20240826_0002862473' },
    { m: '2024.09', tag: '모델', t: '"생각하고 답하는" 추론 모델 OpenAI o1 등장', why: '수학·코딩 문제를 단계별로 푸는 AI의 시작.', src: 'OpenAI', url: 'https://openai.com/index/introducing-openai-o1-preview/' },
    { m: '2024.10', tag: '사회', t: '노벨 물리학상·화학상 모두 AI 연구자에게', why: 'AI가 "공대 이야기"가 아니라 모든 학문의 도구가 됐다는 상징.', src: 'Nobel Prize', url: 'https://www.nobelprize.org/prizes/physics/2024/press-release/' },
    { m: '2024.11', tag: '에이전트', t: 'AI를 내 파일·앱에 연결하는 표준 MCP 공개', why: 'AI가 대화창 밖으로 나와 실제 도구를 쓰기 시작했어요.', src: 'Anthropic', url: 'https://www.anthropic.com/news/model-context-protocol' },
    { m: '2024.12', tag: '법', t: '한국 AI 기본법 국회 통과, 2026년 1월 시행 예고', why: '내가 쓰는 AI에 "AI가 만들었다" 표시가 붙는 근거가 생겼어요.', src: '뉴시스', url: 'https://www.newsis.com/view/NISX20241226_0003011314' },

    { m: '2025.01', tag: '모델', t: '딥시크 R1 쇼크, 싼값에 최상위급 추론', why: '"좋은 AI는 비싸다"는 공식이 깨졌어요.', src: 'DeepSeek', url: 'https://api-docs.deepseek.com/news/news250120' },
    { m: '2025.02', tag: '리서치', t: '수십 개 사이트를 읽고 보고서 쓰는 "딥 리서치"', why: '리포트 자료조사 하루치가 10분으로. 단, 출처 확인은 내 몫.', src: 'OpenAI', url: 'https://openai.com/index/introducing-deep-research/' },
    { m: '2025.03', tag: '이미지', t: '지브리풍 프사 대유행, GPT-4o 이미지 생성', why: '그림 실력 없이도 누구나 이미지를 만들게 됐어요. 저작권 논쟁도 함께.', src: 'OpenAI', url: 'https://openai.com/index/introducing-4o-image-generation/' },
    { m: '2025.04', tag: '모델', t: '이미지로 생각하는 o3·o4-mini 출시', why: '필기 사진·도표를 보고 추론까지 하는 AI.', src: 'OpenAI', url: 'https://openai.com/index/introducing-o3-and-o4-mini/' },
    { m: '2025.05', tag: '코딩', t: 'Claude 4 출시, 몇 시간씩 혼자 코딩하는 AI', why: '"바이브 코딩"으로 비전공자도 서비스를 만드는 시대.', src: 'Anthropic', url: 'https://www.anthropic.com/news/claude-4' },
    { m: '2025.06', tag: '영상', t: '미드저니, 그림을 움직이는 첫 영상 모델', why: '이미지 한 장이 5초짜리 영상이 되는 시대.', src: 'Midjourney', url: 'https://updates.midjourney.com/introducing-our-v1-video-model/' },
    { m: '2025.07', tag: '교육', t: '정답 대신 질문으로 가르치는 ChatGPT "학습 모드"', why: 'AI로 숙제를 "끝내기"가 아니라 "이해하기".', src: 'OpenAI', url: 'https://openai.com/index/chatgpt-study-mode/' },
    { m: '2025.08', tag: '모델', t: 'GPT-5 출시, 무료 사용자에게도 최신 모델', why: '모델 고르기 고민 없이 알아서 생각 깊이를 조절해줘요.', src: 'OpenAI', url: 'https://openai.com/index/introducing-gpt-5/' },
    { m: '2025.09', tag: '이미지', t: '나노 바나나 "AI 피규어" 열풍', why: '사진 속 인물을 그대로 유지한 편집. 취미반 1회차의 그 도구.', src: '다음 뉴스', url: 'https://v.daum.net/v/Y9NGifsdJY' },
    { m: '2025.10', tag: '서비스', t: 'AI가 대신 클릭하는 브라우저, ChatGPT Atlas', why: '검색·쇼핑·신청서까지 AI가 웹을 직접 돌아다녀요.', src: 'OpenAI', url: 'https://openai.com/index/introducing-chatgpt-atlas/' },
    { m: '2025.11', tag: '교육', t: '연세대·고려대 AI 집단 커닝 파문', why: '"AI 써도 되나?"가 아니라 "어떻게 써야 하나"를 대학이 묻기 시작.', src: '뉴시스', url: 'https://www.newsis.com/view/NISX20251110_0003396288' },
    { m: '2025.12', tag: '모델', t: 'GPT-5.2 vs 제미나이 3, 왕좌 다툼', why: '한 달 만에 1등이 바뀌는 판. 리더보드를 봐야 하는 이유.', src: 'OpenAI', url: 'https://openai.com/index/introducing-gpt-5-2/' },

    { m: '2026.01', tag: '법', t: 'AI 기본법 시행 첫날, "세계 최초 전면 시행"', why: 'AI 생성물 표시 의무 시대. 과제·SNS에도 영향.', src: 'ZDNet Korea', url: 'https://zdnet.co.kr/view/?no=20260122100919' },
    { m: '2026.02', tag: '교육', t: '"AI로 과제 뚝딱"…대학들 AI 가이드라인 속속 도입', why: '수업마다 AI 허용 범위가 달라져요. 강의계획서부터 확인!', src: '머니투데이', url: 'https://www.mt.co.kr/policy/2026/02/26/2026022610083850284' },
    { m: '2026.03', tag: '취업', t: '"AI에 첫 출근 뺏겼다"…신입 채용 급감', why: '단순 업무는 AI로. "AI를 다루는 신입"이 살아남아요.', src: '서울신문', url: 'https://m.seoul.co.kr/news/2026/03/17/20260317029002' },
    { m: '2026.04', tag: '영상', t: 'OpenAI, Sora 서비스 종료 발표', why: '잘나가던 AI 앱도 사라진다. 결과물은 꼭 따로 백업.', src: 'OpenAI', url: 'https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation' },
    { m: '2026.05', tag: '대학생', t: '카카오 "톡학생증"이면 ChatGPT 3개월 무료', why: '대학생이 AI 업계 최대 고객이 됐다는 신호.', src: '뉴시스', url: 'https://www.newsis.com/view/NISX20260519_0003635375' },
    { m: '2026.06', tag: '에이전트', t: '"@클로드, 이거 맡아줘" 슬랙에 상주하는 AI 동료', why: 'AI가 도구에서 팀원으로. 팀플 방식이 바뀌어요.', src: '다음 뉴스', url: 'https://v.daum.net/v/20260625151415925' },
    { m: '2026.07', tag: '대학생', t: 'OpenAI, 서울대·카이스트 등 17개 대학에 연구용 ChatGPT', why: '학교 계정으로 쓰는 AI가 늘고 있어요. 우리 학교도 확인!', src: '뉴시스', url: 'https://www.newsis.com/view/NISX20260730_0003730162' },
    { m: '2026.08', tag: '법', t: 'EU AI법 투명성 의무 시행, 딥페이크 표시 필수', why: '해외 서비스도 "AI가 만든 것" 표시가 기본값이 됐어요.', src: 'EU 집행위원회', url: 'https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august' },
    { m: '2026.09', tag: '모델', t: 'OpenAI GPT-6 공개, "AGI 시대 진입" 선언', why: '논란은 있어도 AI 성능의 기준선이 또 한 번 올라갔어요.', src: 'The Verge', url: 'https://www.theverge.com/ai-artificial-intelligence/989601/openai-gpt-6-astra-release' },
    { m: '2026.10', tag: '교육', t: '대입 논술장서 "AI 스마트 안경" 적발', why: '시험장 AI 부정은 이제 입학 제한·형사처벌까지 갈 수 있어요.', src: '서울신문', url: 'https://www.seoul.co.kr/news/newsView.php?id=20261014008009' },
    { m: '2026.11', tag: '교육', t: '수능 AI 부정행위 파문, "국가시험 전면 개편"', why: '평가 방식이 바뀐다. 외우는 능력보다 AI와 일하는 능력.', src: '세계일보', url: 'https://www.segye.com/newsView/20261120511299' },
    { m: '2026.12', tag: '대학생', t: '대학생 AI 구독료, 정부·대학이 내준다', why: '2027년 3월부터. 공짜 AI, 제대로 쓰는 법을 아는 사람이 이겨요.', src: '경향신문', url: 'https://khan.co.kr/article/202612062048005' }
  ],

  boards: [
    { name: 'Artificial Analysis', url: 'https://artificialanalysis.ai/ko/models', what: '지능·속도·가격을 한 차트로. "가성비 좋은 AI"를 찾을 때', c: '#7C5CFF' },
    { name: 'LMArena', url: 'https://lmarena.ai/leaderboard', what: '사람들이 두 답변을 비교 투표한 순위. "체감 성능"이 궁금할 때', c: '#00B8D9' },
    { name: 'OpenRouter 랭킹', url: 'https://openrouter.ai/rankings', what: '개발자들이 실제로 많이 쓰는 모델 순위. "현업 인기"가 궁금할 때', c: '#FF7A59' }
  ],

  faq: [
    { q: 'AI를 하나도 몰라도 되나요?', a: '네. 과제반·취미반은 완전 입문 기준으로 시작해요. 레벨테스트를 해보면 나에게 맞는 반을 추천해드려요.' },
    { q: '코딩을 못해도 취준반에 갈 수 있나요?', a: '가능해요. 바이브코딩과 노코드 도구 위주로 진행하고, 코드는 "읽을 줄 아는 수준"을 목표로 해요.' },
    { q: '노트북이 꼭 필요한가요?', a: '실습이 많아서 노트북을 권장해요. 취미반 일부 회차는 휴대폰으로도 가능해요.' },
    { q: '유료 AI를 결제해야 하나요?', a: '기본은 무료 플랜으로 진행해요. 유료가 필요한 회차는 미리 안내하고 무료 대안을 함께 알려드려요.' },
    { q: '활동은 어디서, 얼마나 하나요?', a: '홍대·신촌·서울대입구 등 서울에서 오프라인으로 모여요. 학기제로 운영하고 3개월 이상 활동을 권장해요.' },
    { q: '회비는 얼마인가요?', a: '1만 원이에요. 스터디룸, 간식비 등에 쓰이고 최초 1회만 내요. 회비 내역은 공개해요.' }
  ]
};
