'use client';

import Link from 'next/link';
import { Prompt } from '@/lib/supabase';
import { Tag, ArrowRight } from 'lucide-react';

export default function PromptCard({ prompt }: { prompt: Prompt }) {
  return (
    <div className="bg-white rounded-2xl border p-6 hover:shadow-xl transition-all hover:border-indigo-200 group">
      <div className="flex justify-between items-start mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700">
          <Tag className="w-3 h-3" />
          {prompt.category || '기타'}
        </span>
        <span className="text-xs text-gray-400">
          {new Date(prompt.created_at).toLocaleDateString()}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
        {prompt.title}
      </h3>
      
      <p className="text-gray-600 text-sm mb-6 line-clamp-2 h-10">
        {prompt.description}
      </p>

      <Link
        href={`/prompt/${prompt.id}`}
        className="flex items-center justify-between w-full py-2.5 px-4 rounded-xl bg-gray-50 text-gray-700 text-sm font-semibold hover:bg-indigo-600 hover:text-white transition-all group-hover:translate-x-1"
      >
        <span>자세히 보기</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
