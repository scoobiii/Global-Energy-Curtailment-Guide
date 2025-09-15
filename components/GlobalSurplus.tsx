import React from 'react';
import type { SurplusData } from '../types';
import { Card } from './Card';
import { SurplusChart } from './SurplusChart';
import { CasesChart } from './CasesChart';

interface GlobalSurplusProps {
  content: SurplusData;
}

export const GlobalSurplus: React.FC<GlobalSurplusProps> = ({ content }) => {
  return (
    <div className="space-y-8">
      <Card>
        <h3 className="text-2xl font-bold text-yellow-400 mb-4">{content.title}</h3>
        <ul className="space-y-2 list-disc list-inside text-slate-300">
            {content.points.map((point, index) => <li key={index}>{point}</li>)}
        </ul>
      </Card>

      <div>
        <h4 className="text-xl font-bold text-center text-white mb-4">Demanda vs. Oferta: O Descompasso</h4>
        
        {content.chartData && (
          <div className="h-96 mb-8 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
            <SurplusChart data={content.chartData} />
          </div>
        )}
        
        <div className="overflow-x-auto bg-slate-800/50 rounded-lg border border-slate-700">
            <table className="w-full text-left">
                <thead className="bg-slate-800 text-slate-400 uppercase tracking-wider text-sm">
                    <tr>
                        {content.table.headers.map(header => <th key={header} className="p-4">{header}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {content.table.rows.map((row, index) => (
                        <tr key={index} className="border-t border-slate-700">
                            {row.map((cell, cellIndex) => <td key={cellIndex} className="p-4 whitespace-nowrap text-white">{cell}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card>
            <h3 className="text-2xl font-bold text-white mb-4">{content.translation.title}</h3>
            <ul className="space-y-2 list-disc list-inside text-slate-300">
                {content.translation.points.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
        </Card>
        <Card>
            <h3 className="text-2xl font-bold text-white mb-4">{content.cases.title}</h3>
            {content.cases.chartData && (
              <div className="h-48 mb-4">
                <CasesChart data={content.cases.chartData} />
              </div>
            )}
            <ul className="space-y-2 list-disc list-inside text-slate-300 text-sm">
                {content.cases.points.map((point, index) => <li key={index}>{point}</li>)}
            </ul>
        </Card>
      </div>

    </div>
  );
};