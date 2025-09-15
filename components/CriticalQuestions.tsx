
import React from 'react';
import { Card } from './Card';
import type { QuestionCategory } from '../types';

interface CriticalQuestionsProps {
  questions: QuestionCategory[];
}

export const CriticalQuestions: React.FC<CriticalQuestionsProps> = ({ questions }) => {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {questions.map((category, index) => (
        <Card key={index}>
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">{category.icon}</span>
            <h3 className="text-2xl font-bold text-white">{category.title}</h3>
          </div>
          <ul className="space-y-3">
            {category.questions.map((q, qIndex) => (
              <li key={qIndex} className="flex items-start">
                <span className="text-cyan-400 font-bold mr-2">?</span>
                <span className="text-slate-300">{q}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};
