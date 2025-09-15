
import React from 'react';
import type { BrazilOpportunity } from '../types';
import { Card } from './Card';

interface BrazilOpportunitiesProps {
  opportunities: BrazilOpportunity[];
}

export const BrazilOpportunities: React.FC<BrazilOpportunitiesProps> = ({ opportunities }) => {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {opportunities.map((opportunity, index) => (
        <Card key={index}>
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">{opportunity.icon}</span>
            <h3 className="text-2xl font-bold text-white">{opportunity.title}</h3>
          </div>
          <ul className="space-y-2">
            {opportunity.points.map((point, pIndex) => (
              <li key={pIndex} className="flex items-start">
                <svg className="w-5 h-5 text-green-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
};
