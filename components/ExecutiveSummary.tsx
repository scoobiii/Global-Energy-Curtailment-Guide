
import React from 'react';
import { Card } from './Card';
import type { SummaryCategory } from '../types';

interface ExecutiveSummaryProps {
  summary: SummaryCategory[];
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ summary }) => {
  return (
    <div className="grid md:grid-cols-3 gap-8 text-center">
      {summary.map((category, index) => (
        <Card key={index}>
          <div className="text-5xl mb-4 mx-auto w-fit">{category.icon}</div>
          <h3 className="text-2xl font-bold text-white mb-4">{category.title}</h3>
          <ul className="space-y-3">
            {category.points.map((point, pIndex) => (
              <li key={pIndex} className="text-lg text-slate-300 font-medium">
                <span className="block text-2xl font-bold text-cyan-400">{point.split(' ')[0]}</span>
                <span className="text-slate-400">{point.substring(point.indexOf(' ') + 1)}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};
