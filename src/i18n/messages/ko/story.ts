import type { Story } from '../en/story';

export const story: Story = {
  answer: {
    eyebrow: '모의 면접',
    title: '더 나은 답변이 어떻게 들리는지 확인하세요',
    description:
      '소리 내어 답하면 평가 이유를 보여 주고, 내 경험을 바탕으로 더 강한 답변을 작성합니다.',
    question: '어려운 마감을 처리한 경험을 말씀해 주세요.',
    weakLabel: '첫 번째 시도',
    strongLabel: '개선된 답변',
    weak: '마감이 빠듯한 적이 있었는데, 팀이 열심히 해서 결국 해냈습니다.',
    strong:
      '고객이 출시를 2주 앞당겼을 때 범위를 핵심 기능 3개로 줄이고 2명을 재배치해 새 일정에 맞춰 출시했습니다.',
    scoreLabel: '답변 점수',
    replay: '다시 보기',
    points: ['질문별 점수', '부족한 답변에 후속 질문', 'DOCX 또는 Markdown 내보내기'],
  },
  tour: {
    title: '90초 만에 모두 보기',
    description:
      '모의 면접, 실시간 도움, 코딩 면접, 통화 후 스마트 리포트까지 영어 내레이션으로 소개합니다. 등장인물은 가상 인물입니다.',
    play: '90초 둘러보기 재생',
  },
  modes: {
    eyebrow: '하나의 앱, 두 가지 모드',
    title: '면접 전에도, 면접 중에도',
    description:
      '점수를 매겨 주는 AI 면접관과 연습하고, 실제 통화에서는 실시간 도움을 열어 두세요. 하나만 써도, 둘 다 써도 됩니다.',
    shared: '두 모드 모두 같은 이력서와 채용 공고를 사용하며, 어떤 구독에서도 무제한입니다.',
    mock: {
      tag: '면접 전',
      title: '모의 면접',
      body: 'AI 면접관이 질문을 소리 내어 묻고, 부족한 답변은 파고들며, 모든 답변을 채점합니다.',
      points: [
        '직무와 연차에 맞춘 질문',
        '질문마다 최대 두 번의 꼬리 질문',
        '답변별 더 나은 예시가 담긴 채점 리포트',
      ],
      link: '모의 면접 진행 방식',
    },
    live: {
      tag: '면접 중',
      title: '실시간 면접',
      body: '통화하는 동안 Zoom, Google Meet, Teams 옆에 실시간 자막과 짧은 답변 포인트를 보여 줍니다.',
      points: ['통화 양쪽 모두 전사', '내 이력서에 근거한 제안', '스크린샷으로 받는 코딩 도움'],
      link: '실시간 도움 작동 방식',
    },
  },
  live: {
    eyebrow: '실시간 면접',
    title: '통화하는 동안 말할 포인트를',
    description:
      '앱이 통화 양쪽을 듣고, 이력서와 지원한 직무에서 뽑은 짧고 적절한 포인트를 옆에 보여 줍니다. 회의에 봇이 참여하지 않습니다.',
    points: [
      {
        title: '두 목소리 모두 전사',
        body: '내 마이크와 통화 음성을 화자별로 대화와 동시에 표시합니다.',
      },
      {
        title: '내 경험에서 나온 제안',
        body: '모든 제안은 일반론이 아니라 이력서와 채용 공고에 근거합니다.',
      },
      {
        title: '통화 중 언어 전환',
        body: '제안이 바로 바뀝니다. {count}개 언어 중 무엇이든.',
      },
      {
        title: '세션 내보내기',
        body: '요약, 전사 기록, 실시간 제안을 Word 또는 Markdown으로 저장하세요.',
      },
    ],
    imageAlt:
      '샘플 실시간 세션 중인 Power Interview AI: 면접관의 질문이 말풍선으로 표시되고 그 아래에 추천 답변이 나타남',
    cta: '실시간 도움 무료로 써 보기',
    note: '실시간 도움은 AI 도구가 허용된 면접에서만 사용하세요. 각 기업의 규칙을 항상 지켜 주세요.',
  },
  roles: {
    eyebrow: '모든 직무',
    title: '내 직무, 내 질문.',
    description: '이력서와 채용 공고를 추가하면 원하는 직무에 맞는 질문을 만듭니다.',
    /** Each slide's link to its interview-prep page, which is in English for now. */
    link: '면접 질문과 팁',
    /** Under the slide show, to /interview-prep. */
    allRoles: '직무별 면접 준비',
    controls: {
      previous: '이전 직무',
      next: '다음 직무',
      pause: '슬라이드쇼 일시 정지',
      play: '슬라이드쇼 재생',
      slide: '{n} / {total}',
    },
    items: {
      developer: {
        label: '개발자',
        question: '공개 API의 요청 제한 기능을 어떻게 설계하시겠습니까?',
      },
      sales: {
        label: '영업',
        question: '분기 말 전에 멈춘 거래를 어떻게 되살리시겠습니까?',
      },
      nurse: {
        label: '간호사',
        question: '두 환자가 동시에 필요로 할 때 어떻게 우선순위를 정하십니까?',
      },
      teacher: {
        label: '교사',
        question: '수업을 따라오지 못하는 학생을 어떻게 지원하십니까?',
      },
      finance: {
        label: '재무',
        question: '예측이 틀렸던 경험과 무엇을 바꿨는지 말씀해 주세요.',
      },
    },
  },
  coding: {
    eyebrow: '개발자용',
    title: '라이브 코딩 면접을 준비하세요',
    description:
      '코딩 문제를 단계별 풀이로 바꾸고, 면접관이 기대하는 방식으로 설명하는 연습을 하세요.',
    steps: [
      {
        title: '문제 캡처',
        body: '문제, 제약 조건, 예시의 스크린샷을 최대 6장 추가합니다.',
      },
      {
        title: '접근법 확인',
        body: '구문 강조가 적용된 풀이 제안을 받습니다.',
      },
      {
        title: '직접 설명',
        body: '로직, 예외 상황, 복잡도를 내 말로 설명할 때까지 연습합니다.',
      },
    ],
    panel: '코드 제안',
    approachLabel: '접근법',
    approach: '시작점으로 정렬한 뒤 이전 구간과 겹치는 구간을 병합합니다.',
    complexityLabel: '복잡도',
    note: '연습용 또는 AI 도구가 허용된 면접에서 사용하세요. 각 기업의 규칙을 항상 지켜 주세요.',
    cta: '코딩 면접 연습하기',
  },
  notes: {
    eyebrow: '면접 노트',
    title: '노트는 알아서 정리됩니다',
    description:
      '말하는 동안 받아 적을 필요가 없습니다. 통화가 끝나면 앱이 전사본을 구조화된 노트로 정리해, 어떤 질문을 받았고 다음에 무엇을 할지 바로 알 수 있습니다.',
    points: [
      { title: 'AI 통화 요약', body: '나눈 이야기, 강점, 보완할 점, 다음 단계.' },
      { title: '전체 전사본', body: '대화의 모든 발화를 화자와 시간과 함께 기록합니다.' },
      {
        title: '실시간 제안',
        body: '화면에 나온 답변 포인트를 각각이 답한 질문과 함께 남깁니다.',
      },
      {
        title: 'Word 또는 Markdown',
        body: '세션을 멈출 때, 그리고 내용이 사라질 수 있는 작업 전에 저장을 제안합니다.',
      },
    ],
    panel: '면접 노트',
    sample: {
      title: '고객 성공 매니저 면접 - Alex Rivera',
      date: '날짜/시간: 2026. 3. 12. 오전 5:21',
      summaryHeading: '요약',
      summary:
        '고객 이탈 방지, 갱신 계획, 에스컬레이션 대응을 다뤘습니다. 답변이 구체적이고 결과부터 말했습니다.',
      strengths: {
        heading: '주요 강점',
        items: ['결과부터 말하는 명확한 사례', '빠르고 세심한 후속 조치'],
      },
      nextSteps: { heading: '다음 단계', items: ['복구 계획 예시 보내기', '갱신 지표 준비하기'] },
      transcriptHeading: '전사본',
      transcript: [
        { speaker: '면접관', text: '불만을 가진 고객의 마음을 돌린 경험을 말씀해 주세요.' },
        {
          speaker: 'Alex Rivera',
          text: '가장 큰 고객이 납품 지연으로 불만이 컸습니다. 그날 바로 전화해 복구 계획에 합의했습니다.',
        },
      ],
    },
    cta: '다음 통화부터 노트 받기',
    note: '노트는 실시간 세션에서 만들어집니다. AI 도구가 허용된 면접에서만 사용하고 각 회사의 규칙을 지키세요.',
  },
  checker: {
    label: '내 언어를 지원하나요?',
    placeholder: '언어 입력 (예: 타밀어, தமிழ்)',
    voice: '음성 및 텍스트',
    written: '텍스트 질문',
    none: '결과가 없습니다. 영어 또는 현지 이름으로 검색해 보세요.',
  },
};
