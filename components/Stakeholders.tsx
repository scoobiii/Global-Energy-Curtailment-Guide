
import React from 'react';
import type { StakeholderCategory, Stakeholder } from '../types';
import { Card } from './Card';

interface StakeholdersProps {
  stakeholders: StakeholderCategory[];
}

const StakeholderColumn: React.FC<{ category: StakeholderCategory }> = ({ category }) => (
    <div className={`p-6 rounded-lg bg-slate-800/50 border-t-4 ${category.color}`}>
        <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{category.icon}</span>
            <h3 className="text-2xl font-bold text-white">{category.title}</h3>
        </div>
        <div className="space-y-4">
            {category.data.map((group, index) => (
                <div key={index}>
                    <h4 className="font-semibold text-cyan-400 mb-2">{group.category}</h4>
                    <ul className="text-sm text-slate-400 space-y-1">
                        {[...group.organizations, ...group.countries, ...group.privateSector].map((item, i) => (
                            <li key={i}>{item}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </div>
);


export const Stakeholders: React.FC<StakeholdersProps> = ({ stakeholders }) => {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {stakeholders.map((category, index) => (
        <StakeholderColumn key={index} category={category} />
      ))}
    </div>
  );
};
