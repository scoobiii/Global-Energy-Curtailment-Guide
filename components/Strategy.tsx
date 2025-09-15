
import React from 'react';
import type { StrategyPhase } from '../types';
import { Card } from './Card';

interface StrategyProps {
  strategy: StrategyPhase[];
}

export const Strategy: React.FC<StrategyProps> = ({ strategy }) => {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {strategy.map((phase, index) => (
        <Card key={index} className="flex flex-col">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">{phase.icon}</span>
            <h3 className="text-2xl font-bold text-white">{phase.title}</h3>
          </div>
          <ul className="space-y-2 flex-grow">
            {phase.points.map((point, pIndex) => (
              <li key={pIndex} className="flex items-start">
                <svg className="w-5 h-5 text-cyan-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};
