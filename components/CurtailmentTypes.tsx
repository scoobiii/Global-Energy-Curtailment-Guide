
import React from 'react';
import { Card } from './Card';
import type { CurtailmentType } from '../types';

interface CurtailmentTypesProps {
  types: CurtailmentType[];
}

export const CurtailmentTypes: React.FC<CurtailmentTypesProps> = ({ types }) => {
  return (
    <div className="grid md:grid-cols-3 gap-8">
      {types.map((type, index) => (
        <Card key={index} className="flex flex-col">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">{type.icon}</span>
            <div>
              <h3 className="text-2xl font-bold text-white">{type.title}</h3>
              <p className="text-cyan-400 font-semibold">{type.subtitle}</p>
            </div>
          </div>
          <p className="text-slate-400 mb-4">{type.description}</p>
          <div className="mt-auto space-y-3 pt-4 border-t border-slate-700">
            <p><strong className="text-slate-300">Exemplo:</strong> {type.example}</p>
            <p><strong className="text-green-400">Ganha:</strong> {type.winner}</p>
            <p><strong className="text-red-400">Perde:</strong> {type.loser}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};
