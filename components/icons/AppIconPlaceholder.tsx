import React from 'react';

export const AppIconPlaceholder: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect 
      x="0"
      y="0"
      width="100" 
      height="100" 
      rx="22" 
      fill="#e0dace"
    />
     <g fill="none" stroke="#0b3728" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
        {/* Simplified landscape */}
        <path d="M20 80 Q 50 40, 80 80" />
        <circle cx="65" cy="35" r="8" />
      </g>
  </svg>
);