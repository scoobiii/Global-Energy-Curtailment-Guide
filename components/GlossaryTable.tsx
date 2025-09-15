
import React from 'react';
import type { GlossaryItem } from '../types';

interface GlossaryTableProps {
  data: GlossaryItem[];
}

export const GlossaryTable: React.FC<GlossaryTableProps> = ({ data }) => {
  return (
    <div className="overflow-x-auto bg-slate-800/50 rounded-lg border border-slate-700">
      <table className="w-full text-left">
        <thead className="bg-slate-800 text-slate-400 uppercase tracking-wider text-sm">
          <tr>
            <th className="p-4">Termo</th>
            <th className="p-4">Significado Simples</th>
            <th className="p-4 hidden md:table-cell">Significado Técnico</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index} className="border-t border-slate-700">
              <td className="p-4 font-bold text-white whitespace-nowrap">{item.term}</td>
              <td className="p-4 text-slate-300">{item.simple}</td>
              <td className="p-4 text-slate-400 hidden md:table-cell">{item.technical}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
