
import React from 'react';
import type { ConclusionData } from '../types';

interface ConclusionProps {
  content: ConclusionData;
}

export const Conclusion: React.FC<ConclusionProps> = ({ content }) => {
  return (
    <div className="mt-16 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-cyan-400 mb-4 tracking-tight">
          {content.title}
        </h2>
        <p className="text-lg text-slate-300 mb-6">{content.body}</p>
        <blockquote className="bg-slate-800/50 border-l-4 border-cyan-500 p-6 rounded-r-lg italic text-xl text-white font-medium">
            "{content.quote}"
        </blockquote>
        {content.source && <p className="text-right text-slate-500 mt-2 text-sm">{content.source}</p>}
    </div>
  );
};
