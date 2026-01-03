import React from 'react';

interface BadgeProps {
  status: 'active' | 'locked';
  children: React.ReactNode;
}

const Badge: React.FC<BadgeProps> = ({ status, children }) => {
  const baseClasses = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide';
  
  const statusClasses = {
    active: 'bg-green-100 text-green-700',
    locked: 'bg-red-100 text-red-700',
  };

  return (
    <span className={`${baseClasses} ${statusClasses[status]}`}>
      {children}
    </span>
  );
};

export default Badge;