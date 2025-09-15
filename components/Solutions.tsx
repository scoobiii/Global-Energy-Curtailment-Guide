import React from 'react';
import type { SolutionCategory } from '../types';
import { Card } from './Card';
import { SolutionPoint } from './SolutionPoint';

interface SolutionsProps {
  solutions: SolutionCategory[];
}

export const Solutions: React.FC<SolutionsProps> = ({ solutions }) => {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {solutions.map((category, index) => (
        <Card key={index}>
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">{category.icon}</span>
            <h3 className="text-2xl font-bold text-white">{category.title}</h3>
          </div>
          <ul className="space-y-3">
            {category.title === 'Tecnológicas' ? (
              category.points.map((point, pIndex) => (
                <SolutionPoint key={pIndex} point={point} />
              ))
            ) : (
              category.points.map((point, pIndex) => (
                <li key={pIndex} className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span>{point}</span>
                </li>
              ))
            )}
          </ul>
        </Card>
      ))}
    </div>
  );
};