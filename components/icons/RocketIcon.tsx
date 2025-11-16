
import React from 'react';

export const RocketIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.33-.04-3.1-.74-.77-2.26-.79-3.1-.04-1.26 1.5-2.5 2.5-2.5 2.5z" />
        <path d="M13.5 12.5c1.5-1.26 5-2 5-2s-.5 3.74-2 5c-.84.71-2.33.7-3.1-.04-.77-.74-.79-2.26-.04-3.1 1.5-1.26 2.5-2.5 2.5-2.5z" />
        <path d="M12 22s4.5-2 6-4" />
        <path d="M2 12s2 4.5 4 6" />
        <path d="M12 2c-3 0-6 3-6 6" />
        <path d="M22 12c0-3-3-6-6-6" />
    </svg>
);