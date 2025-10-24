import React from 'react';
import Link from 'next/link';

interface CTAButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'purple';
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export default function CTAButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  disabled = false,
  icon,
}: CTAButtonProps) {
  const variants = {
    primary: 'bg-accent-blue hover:bg-accent-blue/90',
    secondary: 'bg-card border border-accent-blue/50 hover:bg-accent-blue/10',
    purple: 'bg-accent-purple hover:bg-accent-purple/90',
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    px-6 py-3 rounded-lg font-semibold uppercase tracking-wide
    transition-all duration-300
    ${variants[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:shadow-lg'}
    ${className}
  `;

  if (href && !disabled) {
    return (
      <Link href={href} className={baseClasses}>
        {icon && <span className="text-xl">{icon}</span>}
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} disabled={disabled} className={baseClasses}>
      {icon && <span className="text-xl">{icon}</span>}
      {children}
    </button>
  );
}

