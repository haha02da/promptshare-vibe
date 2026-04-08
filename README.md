# PromptShare (프롬프트 쉐어) 🚀

프롬프트 엔지니어링 커뮤니티를 위한 프롬프트 공유 게시판 웹 애플리케이션입니다.

## ✨ 주요 기능

- **프롬프트 공유**: 제목, 한 줄 설명, 본문(Markdown), 카테고리를 포함한 프롬프트 등록.
- **피드 레이아웃**: 모든 프롬프트를 한눈에 볼 수 있는 카드형 그리드 디자인.
- **상세 보기**: 개별 프롬프트의 전체 내용과 설명을 깔끔하게 렌더링.
- **Markdown 렌더링**: 프롬프트 본문의 서식을 안전하고 명확하게 표시.
- **복사 기능**: 원클릭으로 프롬프트 본문을 클립보드에 복사.
- **반응형 디자인**: 모바일과 데스크톱 모두에서 최적화된 사용자 경험.

## 🛠 기술 스택

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) (with @tailwindcss/typography)
- **Backend**: [Supabase](https://supabase.com) (Database & Auth)
- **Icons**: [Lucide React](https://lucide.dev)
- **Content Rendering**: [React Markdown](https://github.com/remarkjs/react-markdown)

## 📦 시작하기 (Local Setup)

1. **프로젝트 클론 및 종속성 설치**:
   ```bash
   git clone https://github.com/haha02da/promptshare-vibe.git
   cd promptshare
   npm install
   ```

2. **환경 변수 설정**:
   `.env.local.example` 파일을 복사하여 `.env.local`을 생성하고, Supabase API 정보를 입력합니다.
   ```bash
   cp .env.local.example .env.local
   ```

3. **로컬 개발 서버 실행**:
   ```bash
   npm run dev
   ```

## 🗄 데이터베이스 스키마 설정

Supabase의 **SQL Editor**에서 `supabase_schema.sql`의 내용을 실행하여 필요한 테이블(`prompts`)과 RLS(Row Level Security) 정책을 설정하십시오.

## 🤝 기여하기

이 프로젝트는 프롬프트 엔지니어링 생태계를 위해 제작되었습니다. 버그 제보나 기능 제안은 Issue나 Pull Request를 통해 언제든 환영합니다!
