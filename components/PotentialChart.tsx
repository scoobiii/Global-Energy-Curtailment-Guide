import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { PotentialChartData } from '../types';

interface PotentialChartProps {
  data: PotentialChartData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 p-4 rounded-lg shadow-lg">
        <p className="font-bold text-cyan-400">{label}</p>
        <p style={{ color: payload[0].fill }}>
            {`Potencial: ${payload[0].value}%`}
        </p>
      </div>
    );
  }
  return null;
};

export const PotentialChart: React.FC<PotentialChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data}
        margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} />
        <YAxis stroke="#94a3b8" tickFormatter={(value) => `${value}%`} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}/>
        <Bar dataKey="value" name="Potencial" fill="#22d3ee" barSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
};