import React from 'react';
import { Card } from './Card';
import type { CountryDeepDive } from '../types';

interface CountryDeepDivesProps {
  countries: CountryDeepDive[];
}

const InfoList: React.FC<{ title: string; icon: JSX.Element; points: string[]; color: string }> = ({ title, icon, points, color }) => (
  <div>
    <h4 className={`flex items-center text-lg font-bold mb-2 ${color}`}>
      <span className="text-2xl mr-2">{icon}</span>
      {title}
    </h4>
    <ul className="space-y-1 list-disc list-inside text-slate-400 text-sm">
      {points.map((point, index) => <li key={index}>{point}</li>)}
    </ul>
  </div>
);


export const CountryDeepDives: React.FC<CountryDeepDivesProps> = ({ countries }) => {
  return (
    <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
      {countries.map((country, index) => (
        <Card key={index}>
          <div className="text-center mb-4">
            <span className="text-5xl" role="img" aria-label={`Flag of ${country.name}`}>{country.flag}</span>
            <h3 className="text-2xl font-bold text-white mt-2">{country.name}</h3>
            <p className="text-cyan-400 font-semibold">{country.curtailmentLevel}</p>
          </div>
          <div className="space-y-4 pt-4 border-t border-slate-700">
            <InfoList 
              title={country.mainCauses.title} 
              icon={country.mainCauses.icon} 
              points={country.mainCauses.points} 
              color="text-yellow-400"
            />
            <InfoList 
              title={country.mitigationStrategies.title} 
              icon={country.mitigationStrategies.icon} 
              points={country.mitigationStrategies.points}
              color="text-green-400"
            />
          </div>
        </Card>
      ))}
    </div>
  );
};