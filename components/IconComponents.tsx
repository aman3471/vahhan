
import React from 'react';

interface IconProps {
  className?: string;
}

export const BikeIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="18.5" cy="17.5" r="3.5" />
    <path d="M15 6l-4 4-4-4" />
    <path d="M15 6V4a2 2 0 00-2-2h-2a2 2 0 00-2 2v2" />
    <path d="M5.5 14L8 8l6 6" />
  </svg>
);

export const AutoIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 17h2v-5h-4V5H5v7H3v5h2" />
    <path d="M12 17V5" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

export const CabIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 17H3a2 2 0 01-2-2V7a2 2 0 012-2h2.28a2 2 0 011.6.8L10 10h4l1.12-2.2a2 2 0 011.6-.8H19a2 2 0 012 2v8a2 2 0 01-2 2z" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
    <path d="M9 10H5" />
  </svg>
);
