import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: '이동 경로',
    home: '홈',
    documentation: '문서',
    notFound: '찾을 수 없음',
  },
  sidebar: {
    documentation: '문서',
    all: '전체 문서',
    menu: '문서 메뉴',
    menuDialog: '문서 메뉴',
    close: '문서 메뉴 닫기',
    groups: { start: '시작하기', use: '앱 사용하기', reference: '참고 자료와 도움말' },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: '소개',
    'video-tutorials': '동영상 튜토리얼',
    installation: '설치',
    'mock-interview': '모의 면접',
    'live-interview': '실시간 면접',
    'best-practices': '모범 사례',
    'how-it-works': '작동 원리',
    troubleshooting: '문제 해결',
  },
  search: {
    open: '문서 검색',
    placeholder: '가이드, 단축키, 오류 검색',
    close: '검색 닫기',
    all: '모든 가이드',
    results: '검색 결과',
    empty: '"{query}"에 대한 결과가 없습니다',
    emptyHint: '더 짧은 단어로 검색하거나 직접 문의해 주세요.',
    failed: '검색을 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요.',
  },
  toc: '이 페이지의 내용',
  code: { copy: '코드 복사', copied: '복사됨' },
  help: {
    updated: '최종 업데이트: {date}',
    title: '아직 해결되지 않았나요?',
    body: '어떤 문제가 있었는지, 어떤 버전을 쓰고 있는지 알려 주세요. 해결할 수 있도록 도와드리겠습니다.',
    email: '지원팀에 이메일 보내기',
    discord: 'Discord에서 질문하기',
  },
  pager: {
    label: '문서 페이지 이동',
    previous: '이전',
    next: '다음',
    backToAll: '전체 문서로 돌아가기',
  },
  index: {
    title: '문서',
    description: '앱 설치, 모의 면접, 실시간 도움 사용법과 문제 해결 방법을 안내합니다.',
    popular: '자주 발생하는 문제',
  },
  notFound: {
    heading: '문서에 없는 페이지입니다',
    body: '찾으시는 가이드가 없거나 이름이 바뀌었습니다. 문서 목록에서 다시 찾아보거나 아래 가이드 중 하나를 골라 보세요.',
    all: '전체 문서',
    home: '홈으로 돌아가기',
  },
  linkToSection: '이 섹션 링크',
  image: {
    enlarge: '이미지 확대',
    enlargeNamed: '이미지 확대: {alt}',
    preview: '이미지 미리 보기',
    previewNamed: '이미지 미리 보기: {alt}',
    close: '미리 보기 닫기',
  },
};
