# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

비개발자를 위한 웹개발 교육 플랫폼 "DevSchool". 실제 웹사이트 모형(mockup)을 클릭하면 개발 개념을 코드 예시 + 업종별 비유(설비업/요식업/건설업)와 함께 설명하는 인터랙티브 학습 방식.

배포 대상: 시놀로지 NAS Docker (자체 호스팅)

## 명령어

```bash
npm run dev          # 개발 서버 (localhost:3000)
npm run build        # 프로덕션 빌드
npm run lint         # ESLint
npx prisma migrate dev --name <name>  # DB 마이그레이션 생성+적용
npx prisma db seed   # 시드 데이터 (ts-node, CommonJS)
npx prisma generate  # Prisma 클라이언트 재생성
npx prisma studio    # DB GUI 브라우저
docker compose -f docker-compose.dev.yml up -d  # 로컬 PostgreSQL
```

## 기술 스택 주의사항

- **Next.js 14** (App Router) + **React 18** — `next.config.mjs`(`.ts` 불가)
- **shadcn/ui v4** (base-nova 스타일, `@base-ui/react` 기반) — `asChild` 미지원, `render` prop 사용. Accordion은 `type` 대신 `multiple` prop
- **Tailwind v4** — CSS-first 설정 (`globals.css` 내 `@theme inline`), `tailwind.config.js` 없음
- **Prisma 5** — v7 아님 (v7은 `datasource url` 설정 방식이 다름)
- **NextAuth v4** — JWT 전략, session에 `role`/`industry` 커스텀 필드 포함 (`src/types/next-auth.d.ts`)

## 아키텍처

### 서버/클라이언트 분리 패턴

DB 접근이 필요한 페이지는 서버 컴포넌트(page.tsx)에서 데이터를 fetch하고, 인터랙티브 UI는 별도 클라이언트 컴포넌트로 분리:
- `page.tsx` (서버) → Prisma 쿼리 + 데이터 직렬화 → `*-client.tsx` 또는 `*-list.tsx` (클라이언트)
- DB 쿼리가 있는 페이지는 `export const dynamic = "force-dynamic"` 필수 (빌드 시 prerendering 방지)

### 인증 흐름

- `src/lib/auth.ts` — NextAuth 설정 (CredentialsProvider + bcrypt)
- `src/middleware.ts` — `/learn`, `/glossary`, `/my-learning`, `/profile` 보호
- `/login`, `/register`, `/`, `/api/auth/*` — 미인증 접근 허용
- 세션: JWT에 `role` (student/admin), `industry` (설비업/요식업/건설업/IT/기타) 포함

### 핵심 데이터 모델 관계

```
Module (1) → (*) Lesson (1) → (*) MockupHotspot
                  Lesson (1) → (*) UserProgress ← (*) User
Module (1) → (*) Quiz
GlossaryTerm (독립)
```

- Prisma 모델은 camelCase, DB 테이블은 `@@map`으로 snake_case
- `Lesson.content`와 `MockupHotspot.analogy`는 Json 타입 — 타입 캐스팅 필요

### 모형(Mockup) 시스템

각 레슨은 `hasMockup` + `mockupType`으로 인터랙티브 모형 여부를 결정. 모형 컴포넌트는 `lesson-content.tsx`에 `mockupType`별로 구현 (현재 `search_portal`만 완성). 새 mockupType 추가 시:
1. seed에서 레슨 데이터 + MockupHotspot 추가
2. `lesson-content.tsx`에 해당 mockupType의 모형 컴포넌트 추가

### 업종별 비유 (analogy)

용어 설명과 hotspot에 `analogy: Json` 필드가 있고, `{ "설비업": "...", "요식업": "...", "건설업": "..." }` 형태. 로그인 사용자의 `industry`에 따라 기본 탭이 선택됨.

## 환경변수

```
DATABASE_URL=postgresql://edu_admin:password@localhost:5432/dev_school
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<secret>
```

## 시드 데이터 (prisma/seed.ts)

CommonJS (`require`) 형식. 6개 모듈 × 30개 레슨, 39개 용어, 5개 MockupHotspot, 2명 테스트 유저. 모듈 1의 5개 레슨만 콘텐츠가 완성되어 있고, 모듈 2~6은 제목/설명만 존재 (`content: { sections: [] }`).

테스트 계정: `admin@devschool.local` / `admin1234` (admin), `student@devschool.local` / `student1234` (student)
