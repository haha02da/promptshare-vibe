import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import CopyButton from '@/components/CopyButton';
import { Tag, Calendar, User, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function PromptDetailPage({ params }: { params: { id: string } }) {
  // 실제 사용시에는 Supabase에서 특정 ID의 데이터를 가져옵니다.
  // const { data: prompt } = await supabase.from('prompts').select('*').eq('id', params.id).single();

  // Mock 데이터 (데모용)
  const prompt = {
    id: params.id,
    title: '고급 Next.js 코드 리뷰어 프롬프트',
    description: 'Next.js 14 App Router 코드를 분석하고 성능 및 보안 문제를 지적해주는 전문 프롬프트입니다.',
    body: `
# Code Reviewer Prompt

You are an expert Senior Full-stack Developer with extensive experience in Next.js 14, React, and TypeScript. Your goal is to provide a comprehensive code review focused on performance, security, and best practices.

## Guidelines:
1. **Server Components**: Ensure proper use of Server vs Client components.
2. **Data Fetching**: Check for efficient fetching and caching strategies.
3. **Security**: Look for vulnerabilities like SSRF, XSS, or insecure API routes.
4. **Performance**: Identify unnecessary re-renders or large bundle sizes.

Please review the following code:
\`\`\`tsx
// Paste your code here
\`\`\`
`,
    category: 'Coding',
    created_at: new Date().toISOString()
  };

  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          목록으로 돌아가기
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
              <Tag className="w-3 h-3" />
              {prompt.category}
            </span>
          </div>
          
          <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">
            {prompt.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {prompt.description}
          </p>

          <div className="flex flex-wrap items-center gap-6 py-6 border-y border-gray-100 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>익명의 개발자</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{new Date(prompt.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        </header>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">프롬프트 내용</h2>
            <CopyButton text={prompt.body} />
          </div>
          
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
            <MarkdownRenderer content={prompt.body} />
          </div>
        </section>

        <footer className="bg-indigo-50 rounded-3xl p-10 text-center border border-indigo-100">
          <h3 className="text-xl font-bold text-indigo-900 mb-2">이 프롬프트가 도움이 되었나요?</h3>
          <p className="text-indigo-700 mb-6">커뮤니티와 함께 더 좋은 프롬프트를 만들어보세요.</p>
          <div className="flex justify-center gap-4">
            <button className="px-6 py-2 rounded-xl bg-white text-indigo-600 font-semibold border border-indigo-200 hover:bg-indigo-100 transition-all">
              공유하기
            </button>
            <button className="px-6 py-2 rounded-xl bg-white text-indigo-600 font-semibold border border-indigo-200 hover:bg-indigo-100 transition-all">
              좋아요
            </button>
          </div>
        </footer>
      </div>
    </main>
  );
}
