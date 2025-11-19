import React from 'react';

interface SidebarSectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const SidebarSection: React.FC<SidebarSectionProps> = ({ title, children, icon }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-3 border-b border-gray-500/30 pb-1">
        {icon && <span className="text-blue-400">{icon}</span>}
        <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">{title}</h3>
      </div>
      <div className="text-sm text-gray-300 space-y-3">
        {children}
      </div>
    </div>
  );
};