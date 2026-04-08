'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/Navbar';
import { Save, AlertCircle } from 'lucide-react';

export default function UploadPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    body: '',
    category: 'Coding'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('prompts')
        .insert([formData]);

      if (error) throw error;
      
      alert('프롬프트가 성공적으로 공유되었습니다!');
      router.push('/');
    } catch (error: any) {
      alert(`오류 발생: ${error.message}\n(Supabase 설정이 필요합니다)`);
      // 데모를 위해 에러가 나도 홈으로 이동하게 할 수도 있습니다.
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-12">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border p-8 shadow-sm">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">프롬프트 공유하기</h1>
            <p className="text-gray-600">당신의 멋진 프롬프트를 커뮤니티에 들려주세요.</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">제목</label>
              <input
                required
                type="text"
                placeholder="어떤 프롬프트인가요?"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">카테고리</label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="Coding">코딩 (Coding)</option>
                  <option value="Writing">작문 (Writing)</option>
                  <option value="Image">이미지 생성 (Image)</option>
                  <option value="Marketing">마케팅 (Marketing)</option>
                  <option value="Other">기타 (Other)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">한 줄 설명</label>
              <input
                required
                type="text"
                placeholder="프롬프트의 핵심 가치를 짧게 적어주세요."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">프롬프트 본문 (Markdown 지원)</label>
              <textarea
                required
                rows={10}
                placeholder="프롬프트의 전체 내용을 입력하세요. Markdown 형식을 지원합니다."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none resize-none font-mono text-sm"
                value={formData.body}
                onChange={(e) => setFormData({ ...formData, body: e.target.value })}
              />
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <p className="text-sm text-amber-800">
                개인정보나 보안이 필요한 데이터는 포함하지 않도록 주의해주세요. 
                모든 프롬프트는 공개됩니다.
              </p>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-2xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="w-5 h-5" />
              {loading ? '저장 중...' : '프롬프트 등록 완료'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
