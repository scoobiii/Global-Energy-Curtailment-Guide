import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { InterconnectionChartData } from '../types';

interface InterconnectionChartProps {
  data: InterconnectionChartData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 p-4 rounded-lg shadow-lg">
        <p className="font-bold text-cyan-400">{label}</p>
        <p style={{ color: payload[0].fill }}>
            {`Capacidade Interligada: ${payload[0].value}%`}
        </p>
      </div>
    );
  }
  return null;
};

export const InterconnectionChart: React.FC<InterconnectionChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data} 
        layout="vertical" 
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis type="number" stroke="#94a3b8" domain={[0, 20]} tick={{ fill: '#cbd5e1' }} tickFormatter={(value) => `${value}%`} />
        <YAxis type="category" dataKey="name" stroke="#94a3b8" width={110} tick={{ fill: '#cbd5e1' }} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}/>
        <Bar dataKey="value" name="Capacidade Interligada" fill="#22d3ee" barSize={30} />
      </BarChart>
    </ResponsiveContainer>
  );
};