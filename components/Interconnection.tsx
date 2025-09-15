import React from 'react';
import type { InterconnectionData } from '../types';
import { Card } from './Card';
import { InterconnectionChart } from './InterconnectionChart';
import { PotentialChart } from './PotentialChart';

interface InterconnectionProps {
    content: InterconnectionData;
}

const InfoBlock: React.FC<{ title: string; points: string[] }> = ({ title, points }) => (
    <Card>
        <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
        <ul className="space-y-2">
            {points.map((point, index) => (
                <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-cyan-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                    <span>{point}</span>
                </li>
            ))}
        </ul>
    </Card>
);

export const Interconnection: React.FC<InterconnectionProps> = ({ content }) => {
    return (
        <div className="space-y-8">
            {content.status.chartData && (
                <Card>
                    <h3 className="text-2xl font-bold text-white mb-4 text-center">Estado Atual da Interligação (%)</h3>
                    <div className="h-64 sm:h-80">
                        <InterconnectionChart data={content.status.chartData} />
                    </div>
                </Card>
            )}
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                <InfoBlock title={content.status.title} points={content.status.points} />
                <InfoBlock title={content.limitations.title} points={content.limitations.points} />
                <Card>
                    <h3 className="text-2xl font-bold text-white mb-4">{content.potential.title}</h3>
                    {content.potential.chartData && (
                        <div className="h-40 mb-4">
                            <PotentialChart data={content.potential.chartData} />
                        </div>
                    )}
                    <ul className="space-y-2">
                        {content.potential.points.map((point, index) => (
                            <li key={index} className="flex items-start text-sm">
                                <svg className="w-5 h-5 text-cyan-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </Card>
            </div>
        </div>
    );
};