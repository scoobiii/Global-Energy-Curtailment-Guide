
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-950 border-t border-slate-800">
            <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-slate-500">
                <p>&copy; {new Date().getFullYear()} Global Energy Curtailment Guide. All rights reserved.</p>
                <p className="text-sm mt-2">Data based on IEA, Ember, ONS documents, and European market analysis (2025).</p>
            </div>
        </footer>
    );
};
