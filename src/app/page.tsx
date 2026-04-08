import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import PromptCard from '@/components/PromptCard';
import { Search } from 'lucide-react';

export default async function Home() {
  // 실제 사용시에는 Supabase에서 데이터를 가져옵니다.
  // const { data: prompts } = await supabase.from('prompts').select('*').order('created_at', { ascending: false });
  
  // Mock 데이터 (데모용)
  const prompts = [
    {
      id: '1',
      title: '고급 Next.js 코드 리뷰어 프롬프트',
      description: 'Next.js 14 App Router 코드를 분석하고 성능 및 보안 문제를 지적해주는 전문 프롬프트입니다.',
      body: '# Code Review Prompt\n\nAnalyze the following code...',
      category: 'Coding',
      created_at: new Date().toISOString()
    },
    {
      id: '2',
      title: '창의적인 소설 도입부 생성기',
      description: '장르와 키워드를 입력하면 독자의 시선을 사로잡는 강력한 소설 도입부를 만들어줍니다.',
      body: 'Write a novel intro about...',
      category: 'Writing',
      created_at: new Date().toISOString()
    },
    {
      id: '3',
      title: '미드저니 시네마틱 풍경 프롬프트',
      description: '압도적인 스케일의 시네마틱 풍경 이미지를 얻기 위한 미드저니 v6 전용 프롬프트 조합입니다.',
      body: '/imagine prompt: Cinematic landscape...',
      category: 'Image',
      created_at: new Date().toISOString()
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-12">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            세상의 모든 프롬프트를 <span className="text-indigo-600">공유</span>하세요
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            프롬프트 엔지니어링의 정수를 한곳에서 만나보세요. 
            원하는 프롬프트를 찾고, 나만의 노하우를 공유하세요.
          </p>
        </header>

        <div className="relative mb-12 max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="프롬프트 제목, 내용으로 검색..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {prompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>
      </div>
    </main>
  );
}
