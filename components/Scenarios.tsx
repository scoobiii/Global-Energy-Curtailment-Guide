
import React from 'react';
import type { Scenario } from '../types';

interface ScenariosProps {
  scenarios: Scenario[];
}

export const Scenarios: React.FC<ScenariosProps> = ({ scenarios }) => {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {scenarios.map((scenario, index) => (
        <div key={index} className={`bg-slate-800/50 p-6 rounded-lg border-t-4 ${scenario.color}`}>
            <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">{scenario.icon}</span>
                <h3 className="text-2xl font-bold text-white">{scenario.title}</h3>
            </div>
            <div className="space-y-3 text-slate-400">
                <p><strong className="text-slate-300">Trigger:</strong> {scenario.trigger}</p>
                <p><strong className="text-slate-300">Resultado:</strong> {scenario.result}</p>
                <p><strong className="text-slate-300">Consequência:</strong> {scenario.consequence}</p>
            </div>
        </div>
      ))}
    </div>
  );
};
