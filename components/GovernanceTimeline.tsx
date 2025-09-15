
import React from 'react';
import type { TimelineEvent } from '../types';

interface GovernanceTimelineProps {
  timeline: TimelineEvent[];
}

export const GovernanceTimeline: React.FC<GovernanceTimelineProps> = ({ timeline }) => {
  return (
    <div className="relative border-l-2 border-cyan-700 ml-6 pl-10 space-y-12">
      {timeline.map((event, index) => (
        <div key={index} className="relative">
          <div className="absolute -left-[49px] top-1 h-6 w-6 bg-slate-900 rounded-full border-2 border-cyan-500 flex items-center justify-center">
             <div className="h-3 w-3 bg-cyan-500 rounded-full"></div>
          </div>
          <p className="text-xl font-bold text-cyan-400">{event.period}</p>
          <h3 className="text-2xl font-semibold text-white mt-1 mb-3">{event.title}</h3>
          <ul className="space-y-2 list-disc list-inside text-slate-400">
            {event.points.map((point, pIndex) => (
              <li key={pIndex}>{point}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
