import React from 'react';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({inverted = false, className = ''}: BrandMarkProps) {
  return (
    <span
      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl shrink-0 transition-transform duration-200 ${
        inverted
          ? 'bg-white/15 text-white ring-1 ring-white/25'
          : 'bg-[#087E8B] text-white'
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.5 4.2C5.4 4.2 4 5.9 4 8.3C4 11.4 5.7 13.7 6.3 16.5C6.7 18.4 7.1 20 8.5 20C9.7 20 10.1 17.7 10.8 15.8C11.1 15 11.5 14.5 12 14.5C12.5 14.5 12.9 15 13.2 15.8C13.9 17.7 14.3 20 15.5 20C16.9 20 17.3 18.4 17.7 16.5C18.3 13.7 20 11.4 20 8.3C20 5.9 18.6 4.2 16.5 4.2C14.8 4.2 13.4 5.1 12 5.1C10.6 5.1 9.2 4.2 7.5 4.2Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 9.4C10 10.2 10.9 10.6 12 10.6C13.1 10.6 14 10.2 14.8 9.4"
          stroke={inverted ? '#B8E8E8' : '#78DCC4'}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
