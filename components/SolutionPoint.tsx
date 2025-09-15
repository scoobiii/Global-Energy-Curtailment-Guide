import React from 'react';
import { useImageGeneration } from '../hooks/useImageGeneration';

interface SolutionPointProps {
  point: string;
}

export const SolutionPoint: React.FC<SolutionPointProps> = ({ point }) => {
  const { imageUrl, isLoading, error, generateImage } = useImageGeneration();

  const handleGenerateImage = () => {
    // Extracts the core concept, e.g., "BESS" from "BESS (Baterias): Mercado..."
    const concept = point.split(':')[0].replace(/\(.*\)/, '').trim();
    const prompt = `A sleek, modern, minimalist icon representing ${concept}. Vector graphic style, clean lines, on a dark background, suitable for a tech presentation.`;
    generateImage(prompt);
  };

  return (
    <li className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-slate-700/50 rounded-lg gap-4">
      <div className="flex items-start">
        <svg className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span className="text-slate-300">{point}</span>
      </div>
      <div className="ml-auto sm:ml-4 flex-shrink-0 w-28 h-12 flex items-center justify-end">
        {isLoading ? (
          <div role="status" className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-400"></div>
            <span className="sr-only">Generating...</span>
          </div>
        ) : error ? (
           <button
            onClick={handleGenerateImage}
            disabled={isLoading}
            className="px-3 py-1 text-xs font-semibold text-red-300 bg-red-900/50 rounded-md border border-red-700 hover:bg-red-800/50 transition-colors"
            aria-label={`Retry generating icon for ${point}`}
          >
            Retry
          </button>
        ) : imageUrl ? (
          <img src={imageUrl} alt={`Generated icon for ${point}`} className="w-12 h-12 object-cover rounded-md border border-slate-600" />
        ) : (
          <button
            onClick={handleGenerateImage}
            disabled={isLoading}
            className="px-3 py-1 text-xs font-semibold text-cyan-300 bg-cyan-900/50 rounded-md border border-cyan-700 hover:bg-cyan-800/50 transition-colors"
            aria-label={`Generate icon for ${point}`}
          >
            Generate Icon
          </button>
        )}
      </div>
    </li>
  );
};
