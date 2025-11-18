import React from 'react';

export const SplitCsvPreview: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="csv-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor: '#10B981', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: '#34D399', stopOpacity: 1}} />
      </linearGradient>
    </defs>
    <rect width="400" height="300" rx="12" fill="url(#csv-grad)" />
    
    {/* Main CSV File */}
    <g transform="translate(-40, 0) scale(0.8)">
      <rect x="50" y="40" width="200" height="260" rx="10" fill="#fff" opacity="0.9" />
      <path d="M70 70h140 M70 90h140 M70 110h140 M70 130h140 M70 150h140 M70 170h140 M70 190h140 M70 210h140 M70 230h140 M70 250h140 M70 270h140" stroke="#E5E7EB" strokeWidth="4" />
    </g>

    {/* Splitting arrow */}
    <path d="M220 150 l60 0" stroke="#fff" strokeWidth="4" strokeDasharray="8 8" />
    <path d="M270 140 l10 10 l-10 10" stroke="#fff" strokeWidth="4" fill="none" />
    
    {/* Split Files */}
    <g transform="translate(180, 0)">
      <rect x="120" y="40" width="80" height="100" rx="5" fill="#fff" opacity="0.9" />
      <path d="M130 60h60 M130 75h60 M130 90h60 M130 105h60" stroke="#E5E7EB" strokeWidth="3" />
      
      <rect x="120" y="160" width="80" height="100" rx="5" fill="#fff" opacity="0.9" />
      <path d="M130 180h60 M130 195h60 M130 210h60 M130 225h60" stroke="#E5E7EB" strokeWidth="3" />
    </g>
  </svg>
);
