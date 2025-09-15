
import React from 'react';

interface HeaderProps {
    title: string;
    subtitle: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
    return (
        <header className="text-center py-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-sky-500">
                    {title}
                </span>
            </h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg sm:text-xl text-slate-400">
                {subtitle}
            </p>
        </header>
    );
};
