import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeader({ title, subtitle, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-wide mb-3">
        {title}
      </h1>
      {subtitle && (
        <p className="text-muted text-base md:text-lg leading-relaxed max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

