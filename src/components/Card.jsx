import React from 'react';

const Card = ({ children, className = '', title, subtitle }) => {
  return (
    <div className={`glass-card rounded-2xl p-6 text-left ${className}`}>
      {title && (
        <div className="mb-4">
          <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-1 font-medium">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
