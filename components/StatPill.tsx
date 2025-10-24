import React from 'react';

interface StatPillProps {
  icon?: React.ReactNode;
  label: string;
  className?: string;
}

export default function StatPill({ icon, label, className = '' }: StatPillProps) {
  return (
    <div
      className={`
        inline-flex items-center gap-2 px-3 py-1.5
        bg-card border border-accent-blue/30 rounded-full
        text-xs text-muted
        ${className}
      `}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </div>
  );
}

