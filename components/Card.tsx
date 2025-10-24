import React from 'react';

interface CardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
  showArrow?: boolean;
}

export default function Card({
  title,
  description,
  icon,
  badge,
  onClick,
  className = '',
  children,
  showArrow = true,
}: CardProps) {
  const isClickable = !!onClick;

  return (
    <div
      onClick={onClick}
      className={`
        relative bg-card rounded-xl p-6 border border-accent-blue/20
        transition-all duration-300
        ${isClickable ? 'cursor-pointer hover:scale-[1.02] hover:shadow-lg hover:shadow-accent-blue/20' : ''}
        ${className}
      `}
    >
      <div className="flex items-start gap-4">
        {icon && (
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent-blue/10 flex items-center justify-center text-2xl">
            {icon}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold uppercase tracking-wide mb-2">
                {title}
              </h3>
              {description && (
                <p className="text-muted text-sm leading-relaxed">
                  {description}
                </p>
              )}
            </div>

            {showArrow && isClickable && (
              <div className="flex-shrink-0 text-muted text-xl">
                →
              </div>
            )}
          </div>

          {badge && <div className="mt-3">{badge}</div>}

          {children && <div className="mt-4">{children}</div>}
        </div>
      </div>
    </div>
  );
}

