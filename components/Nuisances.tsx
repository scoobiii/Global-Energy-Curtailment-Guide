
import React from 'react';
import { Card } from './Card';
import type { NuisanceTier } from '../types';

interface NuisancesProps {
  nuisances: NuisanceTier[];
}

export const Nuisances: React.FC<NuisancesProps> = ({ nuisances }) => {
  return (
    <div className="space-y-12">
      {nuisances.map((tier, index) => (
        <div key={index}>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-5xl">{tier.icon}</span>
            <h3 className="text-3xl font-bold text-white">{tier.title}</h3>
          </div>
          <div className="space-y-6">
            {tier.items.map((item, itemIndex) => (
              <Card key={itemIndex}>
                <h4 className="text-xl font-bold text-yellow-400 mb-3">{item.title}</h4>
                <div className="grid sm:grid-cols-2 gap-4 text-slate-400">
                    {item.problem && <div><strong className="text-slate-300">Problema:</strong> {item.problem}</div>}
                    <div><strong className="text-slate-300">Tática:</strong> {item.tactic}</div>
                    <div><strong className="text-slate-300">Exemplo:</strong> {item.example}</div>
                    <div><strong className="text-green-400">Solução:</strong> {item.solution}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
