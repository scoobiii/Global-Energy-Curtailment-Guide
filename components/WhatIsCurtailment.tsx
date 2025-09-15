
import React from 'react';
import { Card } from './Card';

interface WhatIsCurtailmentProps {
    content: {
        intro: string;
        points: string[];
    };
    analogy: {
        title: string;
        points: string[];
    };
}

export const WhatIsCurtailment: React.FC<WhatIsCurtailmentProps> = ({ content, analogy }) => {
    return (
        <div className="space-y-8">
            <p className="text-lg text-slate-400 text-center">{content.intro}</p>
            <div className="grid md:grid-cols-3 gap-4 text-center">
                {content.points.map((point, index) => (
                    <div key={index} className="bg-slate-800 p-4 rounded-lg">
                        {point}
                    </div>
                ))}
            </div>
            <Card>
                <h3 className="text-2xl font-bold text-yellow-400 mb-4">
                    {analogy.title}
                </h3>
                <p className="mb-4">É como uma padaria que faz 1000 pães por dia, mas só vende 600:</p>
                <ul className="space-y-2">
                    {analogy.points.map((point, index) => (
                        <li key={index} className="flex items-start">
                            <span className="text-yellow-400 mr-3 mt-1">🍞</span>
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </Card>
        </div>
    );
}
