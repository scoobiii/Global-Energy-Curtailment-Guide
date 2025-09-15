import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { CurtailmentByContinentData } from '../types';
import { Card } from './Card';

interface CurtailmentByContinentProps {
  data: CurtailmentByContinentData;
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

export const CurtailmentByContinent: React.FC<CurtailmentByContinentProps> = ({ data }) => {
  return (
    <Card>
      <p className="text-center text-slate-400 mb-8">{data.description}</p>
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data.chartData}
            margin={{
              top: 20,
              right: 30,
              left: 30,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="continent" stroke="#94a3b8" />
            
            <YAxis 
                yAxisId="left" 
                stroke="#facc15" 
                tickFormatter={(value) => `${value}`} 
                label={{ value: 'Curtailment (TWh)', angle: -90, position: 'insideLeft', fill: '#facc15', dy: 40 }} 
            />
            <YAxis 
                yAxisId="right" 
                orientation="right" 
                stroke="#67e8f9" 
                tickFormatter={(value) => `${(value as number) / 1000}k`} 
                label={{ value: 'Demanda (TWh)', angle: 90, position: 'insideRight', fill: '#67e8f9', dy: -40 }} 
            />

            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }} />
            <Legend wrapperStyle={{ color: '#cbd5e1' }} />

            <Bar yAxisId="left" dataKey="curtailment2025" name="Curtailment 2025" fill="#22d3ee" />
            <Bar yAxisId="left" dataKey="curtailment2030" name="Curtailment 2030" fill="#facc15" />
            
            <Bar yAxisId="right" dataKey="demand2025" name="Demanda 2025" fill="#475569" />
            <Bar yAxisId="right" dataKey="demand2030" name="Demanda 2030" fill="#94a3b8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};