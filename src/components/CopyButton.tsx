'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-sm ${
        copied 
          ? 'bg-green-500 text-white' 
          : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
      }`}
    >
      {copied ? (
        <>
          <Check className="w-5 h-5" />
          <span>복사됨!</span>
        </>
      ) : (
        <>
          <Copy className="w-5 h-5" />
          <span>프롬프트 복사하기</span>
        </>
      )}
    </button>
  );
}
