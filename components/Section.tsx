import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ title, children, className = "" }) => {
  return (
    <div className={`mb-8 ${className} break-inside-avoid`}>
      <h2 className="text-xl font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-4">
        {title}
      </h2>
      <div className="text-gray-700 space-y-4">
        {children}
      </div>
    </div>
  );
};