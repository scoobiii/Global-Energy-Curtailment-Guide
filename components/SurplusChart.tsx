import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SurplusChartData } from '../types';

interface SurplusChartProps {
  data: SurplusChartData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 p-4 rounded-lg shadow-lg">
        <p className="font-bold text-cyan-400">{label}</p>
        {payload.map((pld: any) => (
            <p key={pld.dataKey} style={{ color: pld.fill }}>
                {`${pld.name}: ${pld.value.toLocaleString()} TWh`}
            </p>
        ))}
      </div>
    );
  }
  return null;
};


export const SurplusChart: React.FC<SurplusChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 5,
          right: 20,
          left: 30,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="year" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" tickFormatter={(value) => `${(value as number) / 1000}k`} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}/>
        <Legend wrapperStyle={{ color: '#cbd5e1' }} />
        <Bar dataKey="demanda" name="Demanda Global" fill="#67e8f9" />
        <Bar dataKey="capacidade" name="Capacidade Renovável" fill="#22d3ee" />
        <Bar dataKey="excedente" name="Excedente Potencial" fill="#facc15" />
      </BarChart>
    </ResponsiveContainer>
  );
};