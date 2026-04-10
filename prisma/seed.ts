const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 기존 데이터 삭제 (FK 순서 준수)
  await prisma.userProgress.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.mockupHotspot.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.glossaryTerm.deleteMany();
  await prisma.user.deleteMany();

  console.log('Deleted existing data.');

  // ─── 테스트 유저 생성 ────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('admin1234', 10);
  const studentPassword = await bcrypt.hash('student1234', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@devschool.local' },
    update: {},
    create: {
      email: 'admin@devschool.local',
      password: adminPassword,
      name: '관리자',
      role: 'admin',
      industry: '설비업',
    },
  });

  const studentUser = await prisma.user.upsert({
    where: { email: 'student@devschool.local' },
    update: {},
    create: {
      email: 'student@devschool.local',
      password: studentPassword,
      name: '학생',
      role: 'student',
      industry: '요식업',
    },
  });

  console.log('Created users:', adminUser.email, studentUser.email);

  // ─── 모듈 생성 ──────────────────────────────────────────────────────────────
  const module1 = await prisma.module.upsert({
    where: { sortOrder: 1 },
    update: {},
    create: {
      title: '웹은 어떻게 동작할까?',
      icon: 'globe',
      color: '#3B82F6',
      sortOrder: 1,
      totalLessons: 5,
    },
  });

  const module2 = await prisma.module.upsert({
    where: { sortOrder: 2 },
    update: {},
    create: {
      title: '화면 만들기 - 프론트엔드',
      icon: 'layout',
      color: '#8B5CF6',
      sortOrder: 2,
      totalLessons: 6,
    },
  });

  const module3 = await prisma.module.upsert({
    where: { sortOrder: 3 },
    update: {},
    create: {
      title: '데이터 다루기 - 백엔드',
      icon: 'database',
      color: '#14B8A6',
      sortOrder: 3,
      totalLessons: 6,
    },
  });

  const module4 = await prisma.module.upsert({
    where: { sortOrder: 4 },
    update: {},
    create: {
      title: '실전 웹앱 해부',
      icon: 'search',
      color: '#F59E0B',
      sortOrder: 4,
      totalLessons: 5,
    },
  });

  const module5 = await prisma.module.upsert({
    where: { sortOrder: 5 },
    update: {},
    create: {
      title: '인프라와 배포',
      icon: 'server',
      color: '#F97316',
      sortOrder: 5,
      totalLessons: 4,
    },
  });

  const module6 = await prisma.module.upsert({
    where: { sortOrder: 6 },
    update: {},
    create: {
      title: 'AI로 개발하기',
      icon: 'sparkles',
      color: '#EC4899',
      sortOrder: 6,
      totalLessons: 4,
    },
  });

  console.log('Created modules.');

  // ─── 모듈 1 레슨 (풀 콘텐츠) ─────────────────────────────────────────────────
  const lesson1 = await prisma.lesson.create({
    data: {
      moduleId: module1.id,
      title: 'URL을 치면 무슨 일이 일어날까?',
      subtitle: '인터넷의 기본 동작 원리',
      description:
        '브라우저 주소창에 URL을 입력하면 어떤 일이 벌어지는지 단계별로 알아봅니다.',
      hasMockup: true,
      mockupType: 'search_portal',
      estimatedMinutes: 15,
      sortOrder: 1,
      content: {
        sections: [
          {
            title: 'URL이란?',
            body: "URL(Uniform Resource Locator)은 인터넷에서 자원의 위치를 나타내는 주소입니다. 우리가 '주소'라고 부르는 것이 바로 URL이에요.",
          },
          {
            title: 'DNS - 주소록',
            body: '브라우저는 URL의 도메인(예: google.com)을 IP 주소로 변환합니다. 이 과정을 DNS 조회라고 해요. 마치 전화번호부에서 이름으로 번호를 찾는 것과 같습니다.',
          },
          {
            title: 'HTTP 요청',
            body: "IP 주소를 알게 되면 브라우저는 해당 서버에 HTTP 요청을 보냅니다. '이 페이지를 보여주세요'라는 편지를 보내는 것이죠.",
          },
          {
            title: '서버 응답',
            body: '서버는 요청을 받아 처리하고, HTML/CSS/JS 파일을 응답으로 보내줍니다. 브라우저는 이 파일들을 받아서 화면에 그려줍니다.',
          },
        ],
      },
    },
  });

  const lesson2 = await prisma.lesson.create({
    data: {
      moduleId: module1.id,
      title: '프론트엔드 vs 백엔드',
      subtitle: '웹의 두 가지 세계',
      description:
        '사용자가 보는 화면(프론트엔드)과 뒤에서 일하는 서버(백엔드)의 차이를 알아봅니다.',
      hasMockup: true,
      mockupType: 'restaurant',
      estimatedMinutes: 12,
      sortOrder: 2,
      content: {
        sections: [
          {
            title: '프론트엔드란?',
            body: '프론트엔드는 사용자가 직접 보고 상호작용하는 부분입니다. 버튼, 입력창, 이미지, 애니메이션 등 눈에 보이는 모든 것이 프론트엔드예요.',
          },
          {
            title: '백엔드란?',
            body: "백엔드는 서버에서 실행되는 프로그램입니다. 데이터를 저장하고, 로그인을 처리하고, 검색 결과를 찾아주는 등 '보이지 않는 일'을 합니다.",
          },
          {
            title: '둘이 어떻게 대화할까?',
            body: "프론트엔드와 백엔드는 API(Application Programming Interface)를 통해 대화합니다. 프론트엔드가 '이 데이터 줘'라고 요청하면, 백엔드가 처리해서 응답을 보내줍니다.",
          },
        ],
      },
    },
  });

  const lesson3 = await prisma.lesson.create({
    data: {
      moduleId: module1.id,
      title: 'HTML/CSS/JS - 뼈대, 옷, 동작',
      subtitle: '웹의 3가지 언어',
      description:
        '웹 페이지를 구성하는 3가지 핵심 기술을 일상적인 비유로 이해합니다.',
      hasMockup: true,
      mockupType: 'simple_page',
      estimatedMinutes: 15,
      sortOrder: 3,
      content: {
        sections: [
          {
            title: 'HTML - 뼈대',
            body: "HTML은 웹 페이지의 구조를 만듭니다. 제목, 문단, 이미지, 버튼 등 '무엇이 있는지'를 정의해요. 건물의 골조와 같습니다.",
          },
          {
            title: 'CSS - 옷',
            body: "CSS는 HTML로 만든 구조에 디자인을 입힙니다. 색상, 크기, 위치, 글꼴 등 '어떻게 보이는지'를 정의해요.",
          },
          {
            title: 'JavaScript - 동작',
            body: "JavaScript는 웹 페이지에 동작을 추가합니다. 버튼을 클릭하면 반응하고, 데이터를 가져오고, 화면을 바꾸는 등 '무엇을 하는지'를 정의해요.",
          },
        ],
      },
    },
  });

  const lesson4 = await prisma.lesson.create({
    data: {
      moduleId: module1.id,
      title: '서버란? 내 PC vs 클라우드 vs NAS',
      subtitle: '서버의 종류와 선택',
      description:
        '서버가 무엇인지, 어떤 종류가 있는지, 우리 프로젝트는 왜 NAS를 선택했는지 알아봅니다.',
      hasMockup: false,
      estimatedMinutes: 10,
      sortOrder: 4,
      content: {
        sections: [
          {
            title: '서버란?',
            body: '서버는 다른 컴퓨터(클라이언트)의 요청을 받아 처리하는 컴퓨터입니다. 식당의 주방처럼, 주문(요청)을 받아 요리(처리)하고 서빙(응답)합니다.',
          },
          {
            title: '클라우드 서버',
            body: 'AWS, GCP, Azure 같은 회사가 운영하는 서버를 빌려 쓰는 것입니다. 초기 비용이 없지만 사용량에 따라 비용이 발생합니다.',
          },
          {
            title: 'NAS 서버',
            body: '우리 사무실에 직접 설치하는 소형 서버입니다. 시놀로지 NAS에 Docker를 설치하면 웹 서버를 운영할 수 있어요. 월 비용이 거의 없고 데이터를 직접 관리할 수 있습니다.',
          },
        ],
      },
    },
  });

  const lesson5 = await prisma.lesson.create({
    data: {
      moduleId: module1.id,
      title: '데이터는 어디에 저장될까?',
      subtitle: '데이터베이스의 개념',
      description:
        '웹사이트의 데이터가 어디에, 어떻게 저장되는지 엑셀에 비유해서 설명합니다.',
      hasMockup: true,
      mockupType: 'spreadsheet',
      estimatedMinutes: 12,
      sortOrder: 5,
      content: {
        sections: [
          {
            title: '데이터베이스란?',
            body: '데이터베이스는 데이터를 체계적으로 저장하고 관리하는 시스템입니다. 엑셀 파일과 비슷하지만, 수만 명이 동시에 사용해도 안전하게 동작합니다.',
          },
          {
            title: '테이블 = 엑셀 시트',
            body: '데이터베이스의 테이블은 엑셀의 시트와 같습니다. 각 행(row)은 하나의 데이터(예: 한 명의 회원), 각 열(column)은 속성(이름, 이메일 등)입니다.',
          },
          {
            title: "SQL - 데이터와 대화하는 언어",
            body: "SQL은 데이터베이스에 명령을 내리는 언어입니다. '모든 회원을 보여줘', '이 회원을 삭제해줘' 같은 명령을 SQL로 작성합니다.",
          },
        ],
      },
    },
  });

  console.log('Created Module 1 lessons.');

  // ─── 모듈 1 MockupHotspot ────────────────────────────────────────────────────
  await prisma.mockupHotspot.createMany({
    data: [
      {
        lessonId: lesson1.id,
        elementId: 'search-input',
        term: '프론트엔드',
        termEn: 'Frontend',
        sortOrder: 1,
        description:
          "검색창은 사용자가 직접 보고 타이핑하는 부분입니다. HTML의 input 태그로 만들어져 있고, CSS로 크기와 색상이 정해져 있어요. 이렇게 사용자 눈에 보이는 모든 것을 '프론트엔드'라고 합니다.",
        codeExample: '<input type="text" placeholder="검색어를 입력하세요" />',
        analogy: {
          설비업: '설비의 조작 패널 - 작업자가 직접 보고 만지는 부분',
          요식업: '메뉴판과 주문 키오스크 - 손님이 직접 보고 터치하는 화면',
          건설업: '건물 외관과 로비 - 방문자가 직접 보고 이용하는 공간',
        },
      },
      {
        lessonId: lesson1.id,
        elementId: 'search-button',
        term: '이벤트',
        termEn: 'Event Handler',
        sortOrder: 2,
        description:
          "검색 버튼을 '클릭'하면 뭔가가 실행되죠? 이 '클릭하면 실행'되는 동작을 이벤트 핸들러라고 합니다. 버튼뿐 아니라 마우스 올리기, 키보드 입력, 스크롤 등도 모두 이벤트예요.",
        codeExample: '<button onClick={() => search(keyword)}>\n  검색\n</button>',
        analogy: {
          설비업: '설비의 시작 버튼 - 누르면 모터가 돌아가는 것처럼, 클릭하면 코드가 실행됨',
          요식업: '주문 벨 - 누르면 주방에 알림이 가는 것',
          건설업: '엘리베이터 버튼 - 누르면 엘리베이터가 호출되는 것',
        },
      },
      {
        lessonId: lesson1.id,
        elementId: 'search-results',
        term: 'API 응답',
        termEn: 'API Response',
        sortOrder: 3,
        description:
          "검색 결과가 뜨는 영역입니다. 버튼을 클릭하면 서버에 '이 키워드로 검색해줘'라고 요청(API 호출)을 보내고, 서버가 DB에서 찾아서 결과를 보내주면(API 응답) 이 영역에 표시됩니다.",
        codeExample:
          "// 서버에 검색 요청\nconst results = await fetch('/api/search?q=검색어');\nconst data = await results.json();\n// data = [{title: '결과1', ...}, {title: '결과2', ...}]",
        analogy: {
          설비업: '발주 후 납품받는 과정 - 주문서(요청)를 보내면 부품(응답)이 도착',
          요식업: '주문 후 음식 나오는 과정 - 주문(요청)하면 요리(응답)가 나옴',
          건설업: '자재 발주 후 입고 - 발주서(요청)를 보내면 자재(응답)가 현장에 도착',
        },
      },
      {
        lessonId: lesson1.id,
        elementId: 'login-link',
        term: '인증',
        termEn: 'Authentication',
        sortOrder: 4,
        description:
          "로그인 링크입니다. 로그인은 '당신이 누구인지 확인'하는 과정이에요. 이메일과 비밀번호를 입력하면 서버가 DB에서 일치하는 사용자를 찾고, 맞으면 '세션'이라는 출입증을 발급해줍니다.",
        codeExample:
          "// 로그인 처리\nconst user = await db.user.findUnique({\n  where: { email: 'hong@example.com' }\n});\n// 비밀번호 확인 후 세션(출입증) 발급",
        analogy: {
          설비업: '공장 출입 게이트 - 사원증을 찍어야 들어갈 수 있는 것',
          요식업: '예약 확인 - 이름을 말하면 예약 목록에서 찾아서 자리 안내',
          건설업: '현장 출입 관리 - 안전교육 이수증 확인 후 출입 허가',
        },
      },
      {
        lessonId: lesson1.id,
        elementId: 'url-bar',
        term: '라우팅',
        termEn: 'Routing',
        sortOrder: 5,
        description:
          "주소창의 URL은 '지금 어떤 페이지를 보고 있는지'를 나타냅니다. /search를 치면 검색 페이지, /login을 치면 로그인 페이지가 나오죠. 이렇게 URL에 따라 다른 페이지를 보여주는 것을 '라우팅'이라고 합니다.",
        codeExample:
          '// Next.js에서는 폴더 = URL\nsrc/app/search/page.tsx  → /search\nsrc/app/login/page.tsx   → /login\nsrc/app/profile/page.tsx → /profile',
        analogy: {
          설비업: '설비 라인별 구역 안내 - A라인은 가공, B라인은 조립, C라인은 검사',
          요식업: '층별 안내 - 1층 카페, 2층 레스토랑, 3층 연회장',
          건설업: '공사 구역 표시 - A동은 골조, B동은 전기, C동은 인테리어',
        },
      },
    ],
  });

  console.log('Created MockupHotspots for lesson 1.');

  // ─── 모듈 2 레슨 ─────────────────────────────────────────────────────────────
  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module2.id,
        title: '컴포넌트 - 레고 블록처럼 조립하기',
        subtitle: '웹 페이지를 재사용 가능한 조각으로 나누는 방법',
        description: '웹 페이지를 재사용 가능한 조각으로 나누는 방법',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 1,
        content: { sections: [] },
      },
      {
        moduleId: module2.id,
        title: 'React - 화면을 똑똑하게 만드는 도구',
        subtitle: '가장 인기 있는 프론트엔드 프레임워크 React의 기본 개념',
        description: '가장 인기 있는 프론트엔드 프레임워크 React의 기본 개념',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 2,
        content: { sections: [] },
      },
      {
        moduleId: module2.id,
        title: '상태(State) - 변하는 데이터 관리하기',
        subtitle: '버튼 클릭 수, 입력값 등 변하는 데이터를 어떻게 관리하는지',
        description: '버튼 클릭 수, 입력값 등 변하는 데이터를 어떻게 관리하는지',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 3,
        content: { sections: [] },
      },
      {
        moduleId: module2.id,
        title: 'Tailwind CSS - 클래스로 디자인하기',
        subtitle: 'CSS를 직접 작성하지 않고 클래스 이름으로 디자인하는 방법',
        description: 'CSS를 직접 작성하지 않고 클래스 이름으로 디자인하는 방법',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 4,
        content: { sections: [] },
      },
      {
        moduleId: module2.id,
        title: '반응형 디자인 - 모바일에서도 예쁘게',
        subtitle: '화면 크기에 따라 레이아웃이 변하는 원리',
        description: '화면 크기에 따라 레이아웃이 변하는 원리',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 5,
        content: { sections: [] },
      },
      {
        moduleId: module2.id,
        title: '폼과 입력 처리 - 사용자의 말 듣기',
        subtitle: '회원가입, 검색 등 사용자 입력을 처리하는 방법',
        description: '회원가입, 검색 등 사용자 입력을 처리하는 방법',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 6,
        content: { sections: [] },
      },
    ],
  });

  console.log('Created Module 2 lessons.');

  // ─── 모듈 3 레슨 ─────────────────────────────────────────────────────────────
  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module3.id,
        title: 'API란? - 프론트와 백의 전화선',
        subtitle: '프론트엔드와 백엔드가 데이터를 주고받는 방법',
        description: '프론트엔드와 백엔드가 데이터를 주고받는 방법',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 1,
        content: { sections: [] },
      },
      {
        moduleId: module3.id,
        title: 'CRUD - 만들고 읽고 수정하고 삭제하기',
        subtitle: '모든 앱의 기본이 되는 4가지 데이터 연산',
        description: '모든 앱의 기본이 되는 4가지 데이터 연산',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 2,
        content: { sections: [] },
      },
      {
        moduleId: module3.id,
        title: 'Prisma - 코드로 데이터베이스 다루기',
        subtitle: 'SQL 대신 TypeScript 코드로 DB를 조작하는 ORM',
        description: 'SQL 대신 TypeScript 코드로 DB를 조작하는 ORM',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 3,
        content: { sections: [] },
      },
      {
        moduleId: module3.id,
        title: '인증과 세션 - 누가 로그인했는지 기억하기',
        subtitle: '로그인 시스템이 어떻게 동작하는지',
        description: '로그인 시스템이 어떻게 동작하는지',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 4,
        content: { sections: [] },
      },
      {
        moduleId: module3.id,
        title: '파일 업로드 - 이미지 올리기',
        subtitle: '사용자가 업로드한 파일을 서버에 저장하는 방법',
        description: '사용자가 업로드한 파일을 서버에 저장하는 방법',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 5,
        content: { sections: [] },
      },
      {
        moduleId: module3.id,
        title: '에러 처리 - 문제가 생겼을 때',
        subtitle: '서버에서 오류가 발생했을 때 어떻게 대응하는지',
        description: '서버에서 오류가 발생했을 때 어떻게 대응하는지',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 6,
        content: { sections: [] },
      },
    ],
  });

  console.log('Created Module 3 lessons.');

  // ─── 모듈 4 레슨 ─────────────────────────────────────────────────────────────
  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module4.id,
        title: '쿠팡 해부하기 - 상품 목록과 장바구니',
        subtitle: '실제 쇼핑몰이 어떤 기술로 만들어져 있는지',
        description: '실제 쇼핑몰이 어떤 기술로 만들어져 있는지',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 1,
        content: { sections: [] },
      },
      {
        moduleId: module4.id,
        title: '노션 해부하기 - 실시간 편집의 비밀',
        subtitle: '협업 도구의 실시간 동기화 기술',
        description: '협업 도구의 실시간 동기화 기술',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 2,
        content: { sections: [] },
      },
      {
        moduleId: module4.id,
        title: '배달의민족 해부하기 - 위치 기반 서비스',
        subtitle: '지도, GPS, 실시간 배달 추적의 원리',
        description: '지도, GPS, 실시간 배달 추적의 원리',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 3,
        content: { sections: [] },
      },
      {
        moduleId: module4.id,
        title: '유튜브 해부하기 - 동영상 스트리밍',
        subtitle: '대용량 영상을 끊김 없이 재생하는 기술',
        description: '대용량 영상을 끊김 없이 재생하는 기술',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 4,
        content: { sections: [] },
      },
      {
        moduleId: module4.id,
        title: '당근마켓 해부하기 - 채팅과 알림',
        subtitle: '실시간 채팅과 푸시 알림의 구현 원리',
        description: '실시간 채팅과 푸시 알림의 구현 원리',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 5,
        content: { sections: [] },
      },
    ],
  });

  console.log('Created Module 4 lessons.');

  // ─── 모듈 5 레슨 ─────────────────────────────────────────────────────────────
  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module5.id,
        title: 'Docker - 개발 환경을 박스에 담기',
        subtitle: '내 컴퓨터에서 되는데 서버에서 안 된다? Docker가 해결합니다',
        description: '내 컴퓨터에서 되는데 서버에서 안 된다? Docker가 해결합니다',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 1,
        content: { sections: [] },
      },
      {
        moduleId: module5.id,
        title: 'docker-compose - 여러 서비스 한번에',
        subtitle: '웹서버, DB, 캐시를 한 명령으로 실행하기',
        description: '웹서버, DB, 캐시를 한 명령으로 실행하기',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 2,
        content: { sections: [] },
      },
      {
        moduleId: module5.id,
        title: '도메인과 HTTPS - 안전한 주소 만들기',
        subtitle: '나만의 도메인을 연결하고 보안 인증서를 설치하는 방법',
        description: '나만의 도메인을 연결하고 보안 인증서를 설치하는 방법',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 3,
        content: { sections: [] },
      },
      {
        moduleId: module5.id,
        title: 'NAS 배포 - 시놀로지에서 운영하기',
        subtitle: '시놀로지 NAS Docker에 프로젝트를 배포하는 방법',
        description: '시놀로지 NAS Docker에 프로젝트를 배포하는 방법',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 4,
        content: { sections: [] },
      },
    ],
  });

  console.log('Created Module 5 lessons.');

  // ─── 모듈 6 레슨 ─────────────────────────────────────────────────────────────
  await prisma.lesson.createMany({
    data: [
      {
        moduleId: module6.id,
        title: 'AI 코딩 도구 소개 - Cursor, Claude, ChatGPT',
        subtitle: 'AI가 코딩을 도와주는 다양한 도구들',
        description: 'AI가 코딩을 도와주는 다양한 도구들',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 1,
        content: { sections: [] },
      },
      {
        moduleId: module6.id,
        title: '프롬프트 엔지니어링 - AI에게 잘 시키기',
        subtitle: 'AI에게 원하는 코드를 얻기 위한 질문법',
        description: 'AI에게 원하는 코드를 얻기 위한 질문법',
        hasMockup: false,
        estimatedMinutes: 15,
        sortOrder: 2,
        content: { sections: [] },
      },
      {
        moduleId: module6.id,
        title: 'AI로 프로젝트 만들기 실습',
        subtitle: 'AI 도구를 활용해 간단한 웹 앱을 처음부터 만들어보기',
        description: 'AI 도구를 활용해 간단한 웹 앱을 처음부터 만들어보기',
        hasMockup: false,
        estimatedMinutes: 30,
        sortOrder: 3,
        content: { sections: [] },
      },
      {
        moduleId: module6.id,
        title: 'AI의 한계와 주의점',
        subtitle: 'AI가 잘 못하는 것, 주의해야 할 점들',
        description: 'AI가 잘 못하는 것, 주의해야 할 점들',
        hasMockup: false,
        estimatedMinutes: 12,
        sortOrder: 4,
        content: { sections: [] },
      },
    ],
  });

  console.log('Created Module 6 lessons.');

  // ─── 용어 사전 ──────────────────────────────────────────────────────────────
  const glossaryTerms = [
    // 기본개념
    {
      term: '프론트엔드',
      termEn: 'Frontend',
      category: '기본개념',
      description:
        '사용자가 직접 보고 상호작용하는 웹의 앞단 영역입니다. HTML, CSS, JavaScript로 구성되며 브라우저에서 실행됩니다. 버튼, 입력창, 화면 레이아웃 등 눈에 보이는 모든 것이 프론트엔드예요.',
      codeExample:
        '// React 컴포넌트 예시\nexport function Button({ label }: { label: string }) {\n  return <button className="btn">{label}</button>;\n}',
      analogy: {
        설비업: '설비의 조작 패널과 디스플레이 - 작업자가 직접 보고 조작하는 인터페이스',
        요식업: '홀과 테이블, 메뉴판 - 손님이 직접 경험하는 식당의 앞부분',
        건설업: '건물 외관, 로비, 안내 데스크 - 방문자가 직접 보고 이용하는 공간',
      },
      relatedTerms: ['백엔드', 'API', '컴포넌트'],
    },
    {
      term: '백엔드',
      termEn: 'Backend',
      category: '기본개념',
      description:
        '서버에서 실행되며 사용자 눈에 보이지 않는 처리를 담당합니다. 데이터 저장, 인증, 비즈니스 로직 등을 처리해요. 프론트엔드가 요청하면 백엔드가 응답하는 구조입니다.',
      codeExample:
        "// Next.js API Route 예시\nexport async function GET() {\n  const users = await db.user.findMany();\n  return Response.json({ success: true, data: users });\n}",
      analogy: {
        설비업: '공장 내부의 생산 라인 - 고객 눈에 안 보이지만 실제 제품을 만드는 곳',
        요식업: '주방 - 손님 눈에 안 보이지만 음식을 만드는 핵심 공간',
        건설업: '건물의 구조 설비(전기/배관/통신) - 눈에 보이지 않지만 건물을 움직이게 하는 것',
      },
      relatedTerms: ['프론트엔드', 'API', 'CRUD'],
    },
    {
      term: 'API',
      termEn: 'API',
      category: '기본개념',
      description:
        'Application Programming Interface의 약자로, 프로그램 간 데이터를 주고받는 규격입니다. 프론트엔드가 백엔드에 데이터를 요청할 때 사용하는 창구예요. URL과 HTTP 메서드로 정의됩니다.',
      codeExample:
        "// API 호출 예시\nconst response = await fetch('/api/users', {\n  method: 'GET',\n  headers: { 'Content-Type': 'application/json' },\n});\nconst data = await response.json();",
      analogy: {
        설비업: '설비 간 통신 프로토콜 - 서로 다른 기계가 규격에 맞게 신호를 주고받는 방식',
        요식업: '주문서 양식 - 손님과 주방이 소통하는 표준화된 방법',
        건설업: '도면 표준 규격 - 설계자와 시공자가 같은 언어로 소통하는 기준',
      },
      relatedTerms: ['프론트엔드', '백엔드', 'CRUD'],
    },
    {
      term: '컴포넌트',
      termEn: 'Component',
      category: '기본개념',
      description:
        '웹 페이지를 구성하는 재사용 가능한 UI 조각입니다. 버튼, 카드, 헤더 등을 독립적인 컴포넌트로 만들면 여러 곳에서 재사용할 수 있어요. React의 핵심 개념입니다.',
      codeExample:
        '// 재사용 가능한 카드 컴포넌트\nexport function Card({ title, content }: CardProps) {\n  return (\n    <div className="card">\n      <h2>{title}</h2>\n      <p>{content}</p>\n    </div>\n  );\n}',
      analogy: {
        설비업: '표준 부품 - 한 번 설계한 부품을 여러 설비에 재사용하는 개념',
        요식업: '레시피 카드 - 동일한 레시피로 언제든 같은 음식을 만들 수 있는 것',
        건설업: '조립식 패널 - 규격화된 패널을 다양한 건물에 반복 적용하는 것',
      },
      relatedTerms: ['React', '프론트엔드', '상태(State)'],
    },
    {
      term: '라우팅',
      termEn: 'Routing',
      category: '기본개념',
      description:
        "URL 경로에 따라 다른 페이지나 컴포넌트를 보여주는 기능입니다. '/login'으로 접속하면 로그인 페이지, '/dashboard'로 접속하면 대시보드가 나타나도록 설정해요. Next.js는 폴더 구조가 자동으로 라우팅이 됩니다.",
      codeExample:
        '// Next.js App Router 구조\napp/\n  page.tsx          → /\n  login/page.tsx    → /login\n  dashboard/\n    page.tsx        → /dashboard',
      analogy: {
        설비업: '공장 구역 안내 표지판 - 어느 구역으로 가야 할지 경로를 안내하는 것',
        요식업: '식당 층별 안내 - 1층 일반석, 2층 VIP석, 3층 단체석으로 안내하는 것',
        건설업: '건물 층별 용도 구분 - 1층 로비, 2층 사무실, 3층 회의실로 구분하는 것',
      },
      relatedTerms: ['프론트엔드', 'Next.js', 'URL'],
    },
    {
      term: '환경변수',
      termEn: 'Environment Variable',
      category: '기본개념',
      description:
        'API 키, 데이터베이스 접속 정보 등 코드에 직접 쓰면 안 되는 민감한 값을 별도로 관리하는 방법입니다. .env 파일에 저장하고 코드에서는 process.env.변수명으로 참조해요.',
      codeExample:
        '# .env 파일\nDATABASE_URL="postgresql://user:pass@localhost:5432/db"\nNEXTAUTH_SECRET="my-secret-key"\n\n// 코드에서 사용\nconst dbUrl = process.env.DATABASE_URL;',
      analogy: {
        설비업: '설비 설정값 파일 - 기계마다 다른 설정(전압, 속도)을 별도 파일로 관리',
        요식업: '레시피 비밀 재료 카드 - 주방 내부에만 있는 비밀 레시피 정보',
        건설업: '보안 출입코드 - 관리자만 아는 각 구역의 비밀번호',
      },
      relatedTerms: ['Docker', '배포', '인증'],
    },
    {
      term: '미들웨어',
      termEn: 'Middleware',
      category: '기본개념',
      description:
        'HTTP 요청과 응답 사이에서 실행되는 중간 처리 코드입니다. 인증 확인, 로깅, 에러 처리 등을 요청마다 공통으로 처리할 때 사용해요. Express의 app.use()나 Next.js의 middleware.ts가 대표적입니다.',
      codeExample:
        '// 인증 미들웨어 예시\nexport function authMiddleware(req: Request) {\n  const token = req.headers.get("Authorization");\n  if (!token) {\n    return new Response("Unauthorized", { status: 401 });\n  }\n  // 다음 처리로 넘어감\n}',
      analogy: {
        설비업: '품질 검사 게이트 - 모든 제품이 다음 공정으로 넘어가기 전에 거치는 검사소',
        요식업: '주문 확인 과정 - 주문이 주방에 들어가기 전 홀 매니저가 확인하는 단계',
        건설업: '현장 출입 통제소 - 모든 인원이 현장에 들어가기 전 안전장비 확인하는 곳',
      },
      relatedTerms: ['API', '인증', '백엔드'],
    },
    {
      term: '타입스크립트',
      termEn: 'TypeScript',
      category: '기본개념',
      description:
        'JavaScript에 타입(데이터 종류) 정보를 추가한 언어입니다. 변수에 어떤 종류의 데이터가 들어가는지 미리 선언하면, 실수를 코드 작성 단계에서 잡아낼 수 있어요. 현대 웹 개발의 표준이 되었습니다.',
      codeExample:
        '// JavaScript (타입 없음)\nfunction add(a, b) { return a + b; }\n\n// TypeScript (타입 명시)\nfunction add(a: number, b: number): number {\n  return a + b;\n}',
      analogy: {
        설비업: '부품 규격서 - 어떤 규격의 부품이 들어가는지 미리 정의해 오조립 방지',
        요식업: '레시피 재료 단위 명시 - "소금 약간" 대신 "소금 5g"으로 정확히 표시',
        건설업: '자재 시방서 - 어떤 규격의 자재를 써야 하는지 명확히 정한 문서',
      },
      relatedTerms: ['JavaScript', 'Prisma', 'Next.js'],
    },
    {
      term: 'JSON',
      termEn: 'JSON',
      category: '기본개념',
      description:
        'JavaScript Object Notation의 약자로, 데이터를 주고받을 때 사용하는 텍스트 형식입니다. API 응답, 설정 파일 등 거의 모든 곳에서 사용해요. 키-값 쌍으로 구성됩니다.',
      codeExample:
        '// JSON 형식 예시\n{\n  "name": "홍길동",\n  "age": 30,\n  "skills": ["React", "Node.js"],\n  "address": {\n    "city": "서울"\n  }\n}',
      analogy: {
        설비업: '표준 작업지시서 양식 - 어느 현장에서도 읽을 수 있는 통일된 문서 형식',
        요식업: '표준 발주서 양식 - 모든 식재료 주문에 쓰는 통일된 서류 형식',
        건설업: '표준 도면 범례 - 모든 건설 도면에서 공통으로 사용하는 기호 체계',
      },
      relatedTerms: ['API', 'TypeScript', 'Prisma'],
    },
    {
      term: 'CRUD',
      termEn: 'CRUD',
      category: '기본개념',
      description:
        'Create(생성), Read(조회), Update(수정), Delete(삭제)의 약자입니다. 거의 모든 앱에서 데이터를 다루는 기본 4가지 작업이에요. 게시판이라면 글 쓰기(C), 목록 보기(R), 수정하기(U), 삭제하기(D)가 CRUD입니다.',
      codeExample:
        '// Prisma CRUD 예시\nawait db.post.create({ data: { title: "새 글" } });     // Create\nawait db.post.findMany();                                // Read\nawait db.post.update({ where: {id: 1}, data: {...} });   // Update\nawait db.post.delete({ where: {id: 1} });                // Delete',
      analogy: {
        설비업: '설비 대장 관리 - 설비 등록(C), 현황 조회(R), 수리이력 갱신(U), 폐기처리(D)',
        요식업: '메뉴 관리 - 신메뉴 추가(C), 메뉴판 조회(R), 가격 변경(U), 메뉴 삭제(D)',
        건설업: '자재 관리 - 자재 입고 등록(C), 재고 조회(R), 수량 변경(U), 불량 폐기(D)',
      },
      relatedTerms: ['API', 'Prisma', '백엔드'],
    },
    // 프레임워크
    {
      term: 'Next.js',
      termEn: 'Next.js',
      category: '프레임워크',
      description:
        'React 기반의 풀스택 웹 프레임워크입니다. 프론트엔드와 백엔드를 하나의 프로젝트에서 개발할 수 있고, 폴더 구조가 자동으로 URL이 되는 파일 기반 라우팅이 특징이에요. 이 프로젝트도 Next.js로 만들어졌습니다.',
      codeExample:
        '// app/api/hello/route.ts → /api/hello 엔드포인트\nexport async function GET() {\n  return Response.json({ message: "안녕하세요!" });\n}',
      analogy: {
        설비업: '통합 제어 시스템 - 생산, 품질, 재고를 하나의 시스템에서 관리하는 플랫폼',
        요식업: '올인원 식당 관리 시스템 - 주문, 주방, 정산을 하나로 통합한 POS 시스템',
        건설업: '통합 건설 관리 플랫폼 - 설계, 시공, 감리를 하나에서 처리하는 시스템',
      },
      relatedTerms: ['React', 'TypeScript', '라우팅'],
    },
    {
      term: 'React',
      termEn: 'React',
      category: '프레임워크',
      description:
        'Meta(Facebook)가 만든 UI 라이브러리입니다. 컴포넌트 기반으로 화면을 구성하고, 데이터가 바뀌면 자동으로 화면을 업데이트해줘요. 세계에서 가장 많이 사용되는 프론트엔드 기술입니다.',
      codeExample:
        "import { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      클릭 수: {count}\n    </button>\n  );\n}",
      analogy: {
        설비업: '모듈식 제어 패널 - 각 모듈을 조합해 다양한 설비 제어판을 구성하는 시스템',
        요식업: '조립식 주방 설비 - 필요한 조리 기구를 조합해 최적의 주방을 구성하는 것',
        건설업: '조립식 건축 공법 - 표준화된 부재를 조합해 건물을 짓는 방식',
      },
      relatedTerms: ['컴포넌트', 'Next.js', 'TypeScript'],
    },
    {
      term: 'Tailwind CSS',
      termEn: 'Tailwind CSS',
      category: '프레임워크',
      description:
        'CSS 클래스 이름으로 바로 디자인을 적용하는 유틸리티 퍼스트 CSS 프레임워크입니다. "p-4 text-blue-500 rounded-lg" 같은 클래스를 사용하면 CSS 파일을 따로 작성하지 않아도 돼요.',
      codeExample:
        '<button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">\n  클릭하세요\n</button>',
      analogy: {
        설비업: '표준 부품 카탈로그 - 규격화된 부품 코드로 원하는 부품을 조합하는 방식',
        요식업: '조리 기법 레퍼토리 - 정해진 조리법 조합으로 다양한 메뉴를 빠르게 만드는 것',
        건설업: '표준 시방서 코드 - 정해진 코드로 마감재와 공법을 빠르게 지정하는 방법',
      },
      relatedTerms: ['React', '프론트엔드', 'shadcn/ui'],
    },
    {
      term: 'shadcn/ui',
      termEn: 'shadcn/ui',
      category: '프레임워크',
      description:
        'Tailwind CSS 기반의 React 컴포넌트 모음입니다. 버튼, 다이얼로그, 드롭다운 등 자주 쓰이는 UI 컴포넌트를 코드 복사 방식으로 제공해요. 스타일을 자유롭게 수정할 수 있다는 게 특징입니다.',
      codeExample:
        "import { Button } from '@/components/ui/button';\nimport { Dialog } from '@/components/ui/dialog';\n\n// 바로 사용 가능한 고품질 컴포넌트\n<Button variant=\"outline\">취소</Button>",
      analogy: {
        설비업: '표준 부품 키트 - 자주 쓰는 부품들을 미리 모아놓은 세트로 빠른 조립 가능',
        요식업: '반조리 식품 세트 - 어느 정도 준비된 재료로 빠르게 완성 요리를 만드는 것',
        건설업: '내장재 패키지 - 검증된 마감재 세트로 인테리어를 빠르게 완성하는 방법',
      },
      relatedTerms: ['React', 'Tailwind CSS', '컴포넌트'],
    },
    {
      term: 'Prisma',
      termEn: 'Prisma',
      category: '프레임워크',
      description:
        'TypeScript로 데이터베이스를 다루는 ORM(Object-Relational Mapping) 도구입니다. SQL을 직접 쓰지 않고 TypeScript 코드로 DB 조작이 가능해요. 스키마 파일로 DB 구조를 정의하고, 자동으로 타입까지 생성해줍니다.',
      codeExample:
        "// SQL 대신 TypeScript로 DB 조작\nconst users = await prisma.user.findMany({\n  where: { role: 'student' },\n  orderBy: { createdAt: 'desc' },\n});",
      analogy: {
        설비업: '설비 제어 인터페이스 - 복잡한 PLC 코드 대신 직관적인 UI로 설비를 제어하는 것',
        요식업: '주문 관리 시스템 - SQL 명령어 대신 화면의 버튼으로 주문을 처리하는 것',
        건설업: 'BIM 소프트웨어 - 복잡한 계산 대신 3D 모델로 건물을 설계하는 것',
      },
      relatedTerms: ['PostgreSQL', 'ORM', 'TypeScript'],
    },
    {
      term: 'NextAuth.js',
      termEn: 'NextAuth.js',
      category: '프레임워크',
      description:
        'Next.js에서 인증을 쉽게 구현하는 라이브러리입니다. 구글, 깃허브 소셜 로그인부터 이메일/비밀번호 로그인까지 다양한 방식을 지원해요. 세션 관리와 JWT 토큰 처리도 자동으로 해줍니다.',
      codeExample:
        "// [...nextauth]/route.ts\nimport NextAuth from 'next-auth';\nimport CredentialsProvider from 'next-auth/providers/credentials';\n\nexport const { handlers } = NextAuth({\n  providers: [CredentialsProvider({...})],\n});",
      analogy: {
        설비업: '통합 출입 관리 시스템 - 지문인식, 카드, 비밀번호 등 다양한 인증 방식을 하나로',
        요식업: '회원 통합 관리 - 앱, 카드, SNS 등 다양한 방법으로 회원을 인증하는 시스템',
        건설업: '통합 보안 게이트 - 여러 인증 방식을 한 시스템에서 관리하는 출입 통제',
      },
      relatedTerms: ['Next.js', '인증', 'JWT'],
    },
    {
      term: 'Node.js',
      termEn: 'Node.js',
      category: '프레임워크',
      description:
        '브라우저가 아닌 서버에서 JavaScript를 실행할 수 있게 해주는 런타임 환경입니다. JavaScript로 백엔드 서버를 만들 수 있게 해줘요. Next.js, Express 등 대부분의 JS 백엔드 프레임워크가 Node.js 기반입니다.',
      codeExample:
        "// Node.js 서버 예시\nconst http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.end('안녕하세요!');\n});\n\nserver.listen(3000);",
      analogy: {
        설비업: '범용 제어 컴퓨터 - 다양한 설비를 제어하는 기반 하드웨어 플랫폼',
        요식업: '주방 기반 인프라 - 가스, 전기, 수도 등 모든 조리의 기반이 되는 시설',
        건설업: '건설 현장 전력 인프라 - 모든 전동 공구와 장비가 사용하는 기반 전력',
      },
      relatedTerms: ['JavaScript', '백엔드', 'Next.js'],
    },
    // DB
    {
      term: 'PostgreSQL',
      termEn: 'PostgreSQL',
      category: 'DB',
      description:
        '오픈소스 관계형 데이터베이스입니다. MySQL과 함께 가장 많이 쓰이는 DB 중 하나로, 안정성이 높고 복잡한 쿼리도 잘 처리해요. 이 프로젝트의 메인 데이터베이스로 사용됩니다.',
      codeExample:
        '-- PostgreSQL 쿼리 예시\nSELECT u.name, COUNT(p.id) as post_count\nFROM users u\nLEFT JOIN posts p ON u.id = p.user_id\nGROUP BY u.id\nORDER BY post_count DESC;',
      analogy: {
        설비업: '중앙 설비 관리 데이터베이스 - 모든 설비 정보, 이력, 부품 재고를 저장하는 시스템',
        요식업: '통합 재고 및 고객 관리 시스템 - 모든 주문, 재고, 회원 정보를 저장하는 DB',
        건설업: '건설 정보 관리 시스템 - 자재, 인력, 공정 등 현장의 모든 데이터를 저장하는 것',
      },
      relatedTerms: ['Prisma', 'ORM', '스키마'],
    },
    {
      term: '테이블',
      termEn: 'Table',
      category: 'DB',
      description:
        '데이터베이스에서 데이터를 저장하는 기본 단위입니다. 엑셀의 시트와 비슷하게 행(Row)과 열(Column)로 구성돼요. 회원 테이블, 게시글 테이블처럼 종류별로 데이터를 분리해 저장합니다.',
      codeExample:
        '-- users 테이블 구조\nCREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  email VARCHAR(255) UNIQUE NOT NULL,\n  created_at TIMESTAMP DEFAULT NOW()\n);',
      analogy: {
        설비업: '설비 대장 양식 - 설비번호, 명칭, 설치일 등 각 항목을 열로 나눈 표 형식',
        요식업: '메뉴 관리 장부 - 메뉴명, 가격, 원가 등을 열로 구분한 표',
        건설업: '자재 관리 대장 - 자재명, 규격, 수량, 단가를 열로 나눠 기록하는 표',
      },
      relatedTerms: ['PostgreSQL', '스키마', 'FK(외래키)'],
    },
    {
      term: '스키마',
      termEn: 'Schema',
      category: 'DB',
      description:
        '데이터베이스의 구조를 정의한 설계도입니다. 어떤 테이블이 있고, 각 테이블에 어떤 컬럼이 있으며, 테이블 간 관계가 어떻게 되는지를 정의해요. Prisma에서는 schema.prisma 파일이 이 역할을 합니다.',
      codeExample:
        '// Prisma 스키마 예시\nmodel User {\n  id        String   @id @default(cuid())\n  email     String   @unique\n  name      String\n  posts     Post[]\n  createdAt DateTime @default(now())\n}',
      analogy: {
        설비업: '설비 도면 - 각 부품의 위치, 크기, 연결 관계를 정의한 청사진',
        요식업: '주방 설계도 - 어떤 장비가 어디에 배치되고 어떻게 연결되는지 그린 평면도',
        건설업: '건축 도면 - 각 공간의 크기, 배치, 연결 관계를 상세히 정의한 설계도면',
      },
      relatedTerms: ['Prisma', '마이그레이션', '테이블'],
    },
    {
      term: '마이그레이션',
      termEn: 'Migration',
      category: 'DB',
      description:
        '데이터베이스 스키마를 변경할 때 그 변경 내역을 파일로 기록하고 적용하는 방법입니다. 새 컬럼 추가나 테이블 변경 시 마이그레이션 파일을 생성하면, 다른 팀원이나 서버에서도 같은 변경을 안전하게 적용할 수 있어요.',
      codeExample:
        '# Prisma 마이그레이션 실행\nnpx prisma migrate dev --name add_user_profile\n\n# 생성된 파일: migrations/20240101_add_user_profile/migration.sql\nALTER TABLE "users" ADD COLUMN "bio" TEXT;',
      analogy: {
        설비업: '설비 변경 이력서 - 설비 개조 시 변경 전후를 기록하고 승인받는 절차',
        요식업: '레시피 개정 이력 - 레시피 변경 시 이전 버전과 새 버전을 모두 기록해두는 것',
        건설업: '설계 변경 관리 - 도면 변경 시 변경 내용, 날짜, 사유를 기록하는 변경 관리',
      },
      relatedTerms: ['Prisma', '스키마', '시드'],
    },
    {
      term: '시드',
      termEn: 'Seed',
      category: 'DB',
      description:
        '개발이나 테스트를 위해 데이터베이스에 초기 데이터를 넣는 작업입니다. 테스트 계정, 샘플 상품, 기본 카테고리 등을 seed.ts 파일에 정의하고 npx prisma db seed로 실행해요.',
      codeExample:
        "// prisma/seed.ts\nasync function main() {\n  await prisma.user.create({\n    data: {\n      email: 'admin@example.com',\n      name: '관리자',\n    },\n  });\n}",
      analogy: {
        설비업: '초기 설비 데이터 입력 - 공장 가동 전 설비 대장에 모든 설비 정보를 최초 등록하는 것',
        요식업: '오픈 준비 - 식당 오픈 전 메뉴, 가격, 기본 재고를 시스템에 처음 등록하는 작업',
        건설업: '프로젝트 초기 데이터 셋업 - 공사 시작 전 자재, 공정, 인력 기본 정보를 등록하는 것',
      },
      relatedTerms: ['마이그레이션', 'Prisma', 'PostgreSQL'],
    },
    {
      term: '쿼리',
      termEn: 'Query',
      category: 'DB',
      description:
        '데이터베이스에 데이터를 요청하거나 조작하는 명령입니다. "모든 사용자를 이름 순으로 보여줘" 같은 요청을 SQL이나 Prisma 코드로 표현한 것이에요. SELECT, INSERT, UPDATE, DELETE 등이 있습니다.',
      codeExample:
        "// Prisma 쿼리 예시\nconst result = await prisma.user.findMany({\n  where: {\n    role: 'student',\n    createdAt: { gte: new Date('2024-01-01') },\n  },\n  orderBy: { name: 'asc' },\n  take: 10,\n});",
      analogy: {
        설비업: '설비 조회 요청 - "A라인 설비 중 점검 기한 지난 것 모두 보여줘"라는 검색 조건',
        요식업: '재고 조회 명령 - "오늘 유통기한 만료되는 식재료 목록 보여줘"라는 요청',
        건설업: '자재 검색 - "현장 A에서 이번 주 사용할 자재 목록 조회"하는 요청',
      },
      relatedTerms: ['SQL', 'Prisma', 'CRUD'],
    },
    {
      term: 'FK(외래키)',
      termEn: 'Foreign Key',
      category: 'DB',
      description:
        '다른 테이블의 데이터를 참조하는 키입니다. 게시글 테이블에 작성자 ID를 저장할 때, 그 ID가 users 테이블의 ID를 참조하면 외래키가 돼요. 테이블 간의 관계를 정의하고 데이터 일관성을 유지해줍니다.',
      codeExample:
        '// Prisma에서 관계 정의\nmodel Post {\n  id       String @id\n  title    String\n  authorId String\n  author   User   @relation(fields: [authorId], references: [id])\n}',
      analogy: {
        설비업: '설비-부품 연결 정보 - 어느 설비에 어떤 부품이 속하는지 연결하는 정보',
        요식업: '주문-메뉴 연결 - 어떤 주문에 어떤 메뉴가 포함됐는지 연결하는 정보',
        건설업: '공정-자재 연결 - 어느 공정에 어떤 자재가 사용되는지 연결하는 정보',
      },
      relatedTerms: ['테이블', '스키마', 'Prisma'],
    },
    {
      term: 'ORM',
      termEn: 'ORM',
      category: 'DB',
      description:
        'Object-Relational Mapping의 약자로, 프로그래밍 언어의 객체와 데이터베이스 테이블을 연결해주는 기술입니다. SQL 대신 TypeScript 코드로 DB를 다룰 수 있게 해줘요. Prisma가 대표적인 ORM입니다.',
      codeExample:
        "// ORM(Prisma) vs SQL 비교\n// SQL:\n// SELECT * FROM users WHERE id = '123';\n\n// ORM(Prisma):\nconst user = await prisma.user.findUnique({\n  where: { id: '123' },\n});",
      analogy: {
        설비업: '설비 통합 관리 소프트웨어 - 복잡한 PLC 코드 없이 UI로 설비를 제어하는 미들웨어',
        요식업: 'POS 시스템 - 복잡한 DB 쿼리 없이 화면 버튼으로 주문/재고를 처리하는 소프트웨어',
        건설업: 'BIM 시스템 - 복잡한 계산 없이 3D 모델로 건물 정보를 관리하는 소프트웨어',
      },
      relatedTerms: ['Prisma', 'PostgreSQL', 'TypeScript'],
    },
    {
      term: 'pgAdmin',
      termEn: 'pgAdmin',
      category: 'DB',
      description:
        'PostgreSQL 데이터베이스를 시각적으로 관리하는 GUI 도구입니다. SQL을 직접 실행하거나, 테이블 데이터를 엑셀처럼 보고 편집할 수 있어요. DB에 무슨 데이터가 있는지 확인할 때 유용합니다.',
      codeExample: null,
      analogy: {
        설비업: '설비 모니터링 대시보드 - 모든 설비 상태를 화면으로 한눈에 볼 수 있는 관제 시스템',
        요식업: '주방 재고 관리 화면 - 모든 식재료와 재고 현황을 시각적으로 확인하는 프로그램',
        건설업: '현장 관리 대시보드 - 자재, 인력, 공정 현황을 화면에서 한눈에 볼 수 있는 시스템',
      },
      relatedTerms: ['PostgreSQL', '쿼리', '테이블'],
    },
    // 인프라
    {
      term: 'Docker',
      termEn: 'Docker',
      category: '인프라',
      description:
        '앱과 그 실행 환경을 컨테이너라는 박스에 담아 어디서든 동일하게 실행할 수 있게 해주는 도구입니다. "내 컴퓨터에서는 되는데 서버에서는 안 된다"는 문제를 해결해줘요. 설치, 설정, 배포를 크게 단순화해줍니다.',
      codeExample:
        '# Dockerfile 예시\nFROM node:18-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm install\nCOPY . .\nRUN npm run build\nCMD ["npm", "start"]',
      analogy: {
        설비업: '표준 규격 컨테이너 - 내용물과 환경을 통째로 담아 어느 공장에서도 동일하게 설치 가능',
        요식업: '레시피 + 도구 세트 - 레시피뿐 아니라 필요한 조리 도구까지 패키지로 묶은 것',
        건설업: '모듈러 건축 - 공장에서 미리 만든 모듈을 현장에서 조립만 하는 공법',
      },
      relatedTerms: ['컨테이너', 'docker-compose', '배포'],
    },
    {
      term: '컨테이너',
      termEn: 'Container',
      category: '인프라',
      description:
        'Docker로 실행되는 격리된 앱 실행 환경입니다. 웹 서버, DB, 캐시 등 각 서비스를 독립된 컨테이너로 실행하면 서로 영향을 주지 않아요. VM(가상머신)보다 가볍고 빠릅니다.',
      codeExample:
        '# 컨테이너 실행 명령\ndocker run -d \\\n  --name my-app \\\n  -p 3000:3000 \\\n  -e DATABASE_URL="postgresql://..." \\\n  my-app:latest',
      analogy: {
        설비업: '독립 운영 구역 - 다른 생산 라인에 영향 없이 독립적으로 운영되는 격리 구역',
        요식업: '독립 주방 칸막이 - 서로 다른 메뉴를 독립적으로 조리하는 분리된 주방 공간',
        건설업: '독립 공구 - 다른 공정에 영향 없이 독립적으로 작업하는 격리된 공간',
      },
      relatedTerms: ['Docker', 'docker-compose', '볼륨마운트'],
    },
    {
      term: 'docker-compose',
      termEn: 'docker-compose',
      category: '인프라',
      description:
        '여러 Docker 컨테이너를 하나의 파일로 정의하고 한 번에 실행하는 도구입니다. 웹 앱, DB, 캐시 서버를 각각 컨테이너로 만들고 docker-compose up 하나로 모두 실행할 수 있어요.',
      codeExample:
        '# docker-compose.yml 예시\nservices:\n  app:\n    build: .\n    ports:\n      - "3000:3000"\n    depends_on:\n      - db\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: secret',
      analogy: {
        설비업: '공장 라인 통합 시동 - 생산, 컨베이어, 품질검사 라인을 한 버튼으로 모두 시작',
        요식업: '식당 오픈 준비 - 주방, 홀, 음료 코너를 한 번에 가동 준비하는 매뉴얼',
        건설업: '현장 일괄 준비 - 크레인, 발전기, 조명을 한 번에 가동 준비하는 절차',
      },
      relatedTerms: ['Docker', '컨테이너', '배포'],
    },
    {
      term: '볼륨마운트',
      termEn: 'Volume Mount',
      category: '인프라',
      description:
        '컨테이너의 데이터를 호스트 컴퓨터의 폴더에 연결해 저장하는 방법입니다. 컨테이너가 삭제되어도 데이터는 호스트에 남아 유지돼요. DB 데이터, 업로드 파일 등 보존이 필요한 데이터에 사용합니다.',
      codeExample:
        '# 볼륨 마운트 설정\nservices:\n  db:\n    image: postgres:16\n    volumes:\n      - ./data/postgres:/var/lib/postgresql/data\n      # 호스트:컨테이너 경로 연결',
      analogy: {
        설비업: '외장 저장 장치 연결 - 기계에 USB 저장소를 연결해 기계가 바뀌어도 데이터 보존',
        요식업: '레시피 외부 백업 - 주방이 바뀌어도 레시피 파일은 외부 서버에 안전하게 보관',
        건설업: '서류 외부 보관 - 현장 사무소가 철거되어도 도면과 서류는 본사에 보관',
      },
      relatedTerms: ['Docker', 'docker-compose', '컨테이너'],
    },
    {
      term: '포트',
      termEn: 'Port',
      category: '인프라',
      description:
        '네트워크 통신에서 특정 서비스를 구분하는 번호입니다. 같은 서버에서 웹 서버(3000번), DB(5432번), 캐시(6379번) 등 여러 서비스가 각자의 포트로 구분돼요. http://localhost:3000의 3000이 포트 번호입니다.',
      codeExample:
        '# 포트 매핑 예시\n# 호스트의 8080 포트를 컨테이너의 3000 포트에 연결\ndocker run -p 8080:3000 my-app\n\n# 접속: http://localhost:8080 → 컨테이너의 3000번 서비스',
      analogy: {
        설비업: '설비별 통신 채널 번호 - 같은 네트워크에서 설비 A는 채널 1, 설비 B는 채널 2로 구분',
        요식업: '주방 내선 번호 - 주방(101), 홀(102), 창고(103)처럼 부서별로 다른 번호',
        건설업: '현장 무전기 채널 - 골조팀은 1채널, 전기팀은 2채널, 배관팀은 3채널로 구분',
      },
      relatedTerms: ['Docker', '컨테이너', '리버스프록시'],
    },
    {
      term: '리버스프록시',
      termEn: 'Reverse Proxy',
      category: '인프라',
      description:
        '클라이언트 요청을 받아 내부 서버로 전달하는 중간 서버입니다. Nginx나 Caddy가 80/443 포트에서 요청을 받아 내부의 Next.js(3000번)나 API 서버(8000번)로 연결해줘요. SSL 처리와 로드밸런싱도 담당합니다.',
      codeExample:
        '# Nginx 리버스프록시 설정 예시\nserver {\n    listen 443 ssl;\n    server_name example.com;\n\n    location / {\n        proxy_pass http://localhost:3000;\n    }\n}',
      analogy: {
        설비업: '중앙 제어판 - 모든 외부 신호를 받아 각 설비로 분배하는 중앙 허브',
        요식업: '안내 데스크 - 모든 손님을 맞이해서 적절한 자리나 담당자에게 연결해주는 곳',
        건설업: '현장 안전 통제소 - 모든 차량과 인원을 받아 각 구역으로 안내하는 출입구',
      },
      relatedTerms: ['Docker', 'SSL', 'DDNS'],
    },
    {
      term: 'DDNS',
      termEn: 'DDNS',
      category: '인프라',
      description:
        'Dynamic DNS의 약자로, 변하는 IP 주소를 고정된 도메인으로 연결해주는 서비스입니다. 가정이나 사무실의 IP는 수시로 바뀌는데, DDNS를 사용하면 항상 같은 도메인으로 접속할 수 있어요. 시놀로지 NAS는 myDS 서비스를 제공합니다.',
      codeExample: null,
      analogy: {
        설비업: '이동식 설비 추적 시스템 - 위치가 바뀌는 설비를 항상 같은 코드로 찾을 수 있는 시스템',
        요식업: '배달 주소 자동 갱신 - 식당이 이전해도 앱에서 항상 최신 주소로 안내하는 것',
        건설업: '이동 현장 연락처 - 현장이 바뀌어도 항상 같은 번호로 연락 가능한 대표 번호',
      },
      relatedTerms: ['Docker', 'SSL', '리버스프록시'],
    },
    {
      term: 'SSL',
      termEn: 'SSL',
      category: '인프라',
      description:
        'Secure Sockets Layer의 약자로, 인터넷 통신을 암호화하는 보안 기술입니다. https://의 s가 SSL/TLS 적용을 의미해요. Let\'s Encrypt로 무료로 SSL 인증서를 발급받을 수 있습니다.',
      codeExample:
        '# Let\'s Encrypt로 SSL 인증서 발급 (Certbot)\ncertbot --nginx -d example.com\n\n# 또는 docker-compose에서 자동 갱신 설정\nservices:\n  caddy:\n    image: caddy\n    # Caddy는 자동으로 HTTPS 적용',
      analogy: {
        설비업: '보안 통신 암호화 - 설비 제어 신호를 외부에서 도청할 수 없도록 암호화하는 것',
        요식업: '포장지 봉인 - 음식이 배달되는 동안 외부에서 열지 못하도록 봉인하는 것',
        건설업: '보안 시공 - 외부에서 볼 수 없도록 보안 처리된 특수 자재와 공법 사용',
      },
      relatedTerms: ['DDNS', '리버스프록시', '배포'],
    },
    {
      term: 'SSH',
      termEn: 'SSH',
      category: '인프라',
      description:
        'Secure Shell의 약자로, 원격 서버에 안전하게 접속해 명령어를 실행하는 프로토콜입니다. 집에서 사무실의 NAS나 서버에 원격으로 접속해 관리할 때 사용해요. 비밀번호나 SSH 키로 인증합니다.',
      codeExample:
        '# SSH 접속 명령\nssh username@192.168.1.100\n\n# SSH 키 생성 (더 안전한 방법)\nssh-keygen -t ed25519 -C "my-key"\nssh-copy-id username@192.168.1.100',
      analogy: {
        설비업: '원격 설비 제어 - 공장에 직접 가지 않고 사무실에서 설비를 원격으로 제어하는 것',
        요식업: '원격 주방 관리 - 본점에서 지점 주방 시스템에 원격으로 접속해 설정을 변경하는 것',
        건설업: '원격 현장 모니터링 - 본사에서 현장 CCTV와 시스템에 원격으로 접속하는 것',
      },
      relatedTerms: ['Docker', '배포', '인프라'],
    },
    // 도구
    {
      term: 'npm',
      termEn: 'npm',
      category: '도구',
      description:
        'Node Package Manager의 약자로, JavaScript 라이브러리를 설치하고 관리하는 도구입니다. npm install react로 React를 설치하고, package.json에 의존성이 기록돼요. npx로 패키지를 설치 없이 실행할 수도 있습니다.',
      codeExample:
        '# 패키지 설치\nnpm install react next tailwindcss\n\n# 개발 의존성 설치\nnpm install -D typescript @types/node\n\n# 스크립트 실행\nnpm run dev\nnpm run build',
      analogy: {
        설비업: '부품 조달 시스템 - 필요한 부품을 카탈로그에서 찾아 주문하고 관리하는 시스템',
        요식업: '식재료 납품 업체 - 필요한 식재료를 주문하고 관리하는 납품 시스템',
        건설업: '자재 조달 플랫폼 - 필요한 건설 자재를 온라인으로 주문하고 관리하는 시스템',
      },
      relatedTerms: ['Node.js', '패키지', 'CLI'],
    },
    {
      term: 'CLI',
      termEn: 'CLI',
      category: '도구',
      description:
        'Command Line Interface의 약자로, 텍스트 명령어로 컴퓨터를 제어하는 방식입니다. 마우스 클릭 대신 npm install, git push 같은 명령어를 터미널에 입력해요. 개발자는 CLI를 통해 대부분의 작업을 처리합니다.',
      codeExample:
        '# 자주 쓰는 CLI 명령어들\nnpm run dev          # 개발 서버 실행\nnpx prisma migrate   # DB 마이그레이션\ngit add . && git commit -m "feat: 새 기능"\ndocker compose up -d # 컨테이너 실행',
      analogy: {
        설비업: '설비 제어 명령 패널 - 버튼 UI 없이 코드 입력으로 직접 설비를 제어하는 방식',
        요식업: '주방 직통 주문 - 홀 UI 없이 주방에 직접 구두로 주문을 전달하는 방식',
        건설업: '현장 무전 지시 - 서면 없이 무전으로 직접 작업 지시를 내리는 방식',
      },
      relatedTerms: ['터미널', 'npm', '배포'],
    },
    {
      term: '터미널',
      termEn: 'Terminal',
      category: '도구',
      description:
        'CLI 명령어를 입력하는 프로그램입니다. Windows의 PowerShell, Mac의 Terminal, VS Code 내장 터미널 등이 있어요. 개발자는 하루에도 수십 번 터미널을 사용합니다.',
      codeExample: null,
      analogy: {
        설비업: '제어 콘솔 - 공장 전체를 텍스트 명령으로 제어하는 중앙 운영 콘솔',
        요식업: '주방 인터콤 - 텍스트 메시지로 주방과 직접 소통하는 통신 장치',
        건설업: '현장 지휘 무전기 - 현장 모든 팀과 텍스트로 직접 소통하는 통신 장치',
      },
      relatedTerms: ['CLI', 'npm', 'SSH'],
    },
    {
      term: '빌드',
      termEn: 'Build',
      category: '도구',
      description:
        '개발자가 작성한 소스 코드를 실제 서버나 브라우저에서 실행 가능한 형태로 변환하는 과정입니다. TypeScript를 JavaScript로 컴파일하고, 파일을 최적화해요. npm run build로 실행하며, 배포 전 반드시 필요한 단계입니다.',
      codeExample:
        '# Next.js 빌드\nnpm run build\n\n# 빌드 결과물 확인\nls .next/\n\n# 빌드된 앱 실행 (프로덕션 모드)\nnpm start',
      analogy: {
        설비업: '제품 최종 조립 - 부품 설계도에서 실제 출하 가능한 완성 제품으로 만드는 공정',
        요식업: '완성 요리 플레이팅 - 재료를 조리해 손님에게 제공할 수 있는 완성 음식으로 만드는 것',
        건설업: '준공 검사 - 시공이 완료된 건물이 실제 사용 가능한 상태인지 확인하는 절차',
      },
      relatedTerms: ['배포', 'CLI', 'Docker'],
    },
    {
      term: '배포',
      termEn: 'Deploy',
      category: '도구',
      description:
        '개발한 앱을 실제 서버에 올려 사용자들이 접근할 수 있도록 하는 과정입니다. 빌드된 파일을 서버로 전송하고, 서버에서 실행시켜요. NAS, 클라우드, Vercel 등 다양한 환경에 배포할 수 있습니다.',
      codeExample:
        '# Docker를 이용한 배포 과정\n# 1. 이미지 빌드\ndocker build -t my-app:latest .\n\n# 2. 컨테이너 실행\ndocker compose up -d\n\n# 3. 상태 확인\ndocker compose ps',
      analogy: {
        설비업: '설비 설치 및 가동 - 공장에 새 설비를 반입해 설치하고 실제 가동하는 전 과정',
        요식업: '식당 오픈 - 메뉴 개발이 끝나고 손님을 받기 위해 식당 문을 여는 것',
        건설업: '건물 준공 및 입주 - 공사가 끝나고 실제 사용자가 건물을 사용하기 시작하는 것',
      },
      relatedTerms: ['Docker', '빌드', 'SSH'],
    },
    {
      term: '디버깅',
      termEn: 'Debugging',
      category: '도구',
      description:
        '코드에서 버그(오류)를 찾아 수정하는 과정입니다. console.log로 변수 값을 출력하거나, 브라우저 개발자 도구의 breakpoint 기능을 사용해요. 에러 메시지를 읽는 능력이 중요합니다.',
      codeExample:
        '// 브라우저 콘솔에서 디버깅\nconsole.log("현재 상태:", { userId, data });\n\n// 조건부 중단점 설정\ndebugger; // 코드 실행이 이 줄에서 멈춤\n\n// 에러 상세 확인\ntry {\n  await fetchData();\n} catch (error) {\n  console.error("에러 발생:", error);\n}',
      analogy: {
        설비업: '고장 원인 분석 - 설비 이상 시 센서 데이터를 보며 원인을 찾는 트러블슈팅',
        요식업: '맛 불량 원인 파악 - 음식 맛이 이상할 때 어느 과정에서 문제가 생겼는지 찾는 것',
        건설업: '하자 원인 조사 - 건물에 하자가 생겼을 때 어느 공정에서 문제가 생겼는지 찾는 것',
      },
      relatedTerms: ['CLI', '터미널', '에러처리'],
    },
    {
      term: '패키지',
      termEn: 'Package',
      category: '도구',
      description:
        '다른 개발자들이 만들어 공개한 재사용 가능한 코드 묶음입니다. npm에서 수십만 개의 패키지를 무료로 사용할 수 있어요. React, Prisma, bcryptjs 같은 것들이 모두 패키지입니다.',
      codeExample:
        '// package.json - 사용 중인 패키지 목록\n{\n  "dependencies": {\n    "next": "^14.0.0",\n    "react": "^18.0.0",\n    "prisma": "^5.0.0",\n    "bcryptjs": "^2.4.3"\n  }\n}',
      analogy: {
        설비업: '외부 조달 부품 - 직접 만들지 않고 전문 업체에서 구매하는 표준 부품',
        요식업: '반제품 식재료 - 직접 만들지 않고 납품업체에서 받는 소스, 양념 등',
        건설업: '기성 자재 - 직접 제작하지 않고 제조사에서 구매하는 표준 규격 자재',
      },
      relatedTerms: ['npm', 'Node.js', 'CLI'],
    },
    // Git
    {
      term: 'Git',
      termEn: 'Git',
      category: 'Git',
      description:
        '코드의 변경 이력을 관리하는 버전 관리 시스템입니다. 코드를 언제, 누가, 왜 변경했는지 기록하고, 이전 버전으로 되돌릴 수 있어요. 여러 명이 함께 개발할 때 충돌을 방지하는 핵심 도구입니다.',
      codeExample:
        '# 자주 쓰는 Git 명령어\ngit init                    # 저장소 초기화\ngit add .                   # 변경 파일 스테이징\ngit commit -m "feat: 로그인" # 변경 내용 저장\ngit push origin main        # 원격 저장소에 업로드',
      analogy: {
        설비업: '도면 버전 관리 - 설계 변경 시 이전 도면을 보존하며 변경 이력을 관리하는 시스템',
        요식업: '레시피 버전 관리 - 레시피 수정 시 이전 버전을 보존하며 변경 이력을 기록하는 것',
        건설업: '도면 개정 관리 - 설계 변경 시 개정 번호를 매기고 이전 도면을 보존하는 관리 체계',
      },
      relatedTerms: ['커밋', '리포지토리', '푸시'],
    },
    {
      term: '커밋',
      termEn: 'Commit',
      category: 'Git',
      description:
        'Git에서 변경 내용을 저장소에 기록하는 단위입니다. "로그인 기능 추가", "버그 수정: 비밀번호 검증" 같은 메시지와 함께 저장해요. 코드의 타임캡슐이라고 생각하면 됩니다.',
      codeExample:
        '# 좋은 커밋 메시지 예시\ngit commit -m "feat: 로그인 페이지 UI 구현"\ngit commit -m "fix: 비밀번호 유효성 검사 오류 수정"\ngit commit -m "docs: README 설치 가이드 추가"\ngit commit -m "refactor: 인증 로직 미들웨어로 분리"',
      analogy: {
        설비업: '작업일지 작성 - 오늘 어떤 수리/변경 작업을 했는지 기록하는 일지',
        요식업: '영업 일지 - 오늘 어떤 메뉴를 바꾸고 어떤 이슈가 있었는지 기록하는 일지',
        건설업: '공사 일보 - 오늘 어떤 공정을 진행했고 어떤 변경사항이 있었는지 기록하는 일보',
      },
      relatedTerms: ['Git', '리포지토리', '푸시'],
    },
    {
      term: '리포지토리',
      termEn: 'Repository',
      category: 'Git',
      description:
        'Git으로 관리되는 코드 저장소입니다. 모든 파일과 변경 이력이 저장돼요. GitHub나 GitLab 같은 원격 리포지토리에 저장하면 팀원과 코드를 공유하고 협업할 수 있습니다.',
      codeExample:
        '# 리포지토리 생성 및 연결\ngit init                                    # 로컬 리포지토리 생성\ngit remote add origin https://github.com/user/repo.git\ngit push -u origin main                     # 원격 저장소에 연결 및 업로드',
      analogy: {
        설비업: '도면 보관함 - 설비 관련 모든 도면과 변경 이력을 체계적으로 보관하는 캐비닛',
        요식업: '레시피 보관 서버 - 모든 레시피와 개정 이력을 안전하게 저장하는 클라우드',
        건설업: '도면 서버 - 프로젝트의 모든 도면과 변경 이력을 저장하는 통합 관리 시스템',
      },
      relatedTerms: ['Git', '커밋', '푸시'],
    },
    {
      term: '푸시',
      termEn: 'Push',
      category: 'Git',
      description:
        '로컬 컴퓨터의 커밋을 원격 리포지토리(GitHub 등)에 업로드하는 명령입니다. git push를 하면 다른 팀원이 내 변경 내용을 받아볼 수 있어요. 반대로 원격의 변경사항을 가져오는 것은 git pull이라고 합니다.',
      codeExample:
        '# 원격 저장소에 업로드\ngit push origin main\n\n# 원격 저장소에서 가져오기\ngit pull origin main\n\n# 브랜치 생성 후 푸시\ngit checkout -b feature/login\ngit push origin feature/login',
      analogy: {
        설비업: '도면 서버 업로드 - 수정된 도면을 사내 공유 서버에 업로드해 팀원과 공유',
        요식업: '레시피 공유 - 수정된 레시피를 전 지점이 볼 수 있는 공용 시스템에 올리는 것',
        건설업: '도면 전송 - 수정된 도면을 협력업체와 공유할 수 있는 서버에 업로드하는 것',
      },
      relatedTerms: ['Git', '커밋', '리포지토리'],
    },
  ];

  for (const termData of glossaryTerms) {
    await prisma.glossaryTerm.create({
      data: {
        term: termData.term,
        termEn: termData.termEn,
        category: termData.category,
        description: termData.description,
        codeExample: termData.codeExample ?? null,
        analogy: termData.analogy,
        relatedTerms: termData.relatedTerms,
      },
    });
  }

  console.log(`Created ${glossaryTerms.length} glossary terms.`);

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
