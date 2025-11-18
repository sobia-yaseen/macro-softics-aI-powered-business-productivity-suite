import React from 'react';

export const ImageOptimizerPreview: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="400" height="300" rx="12" fill="url(#grad1)" />
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor: 'rgb(79, 70, 229)', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: 'rgb(165, 180, 252)', stopOpacity: 1}} />
      </linearGradient>
    </defs>
    {/* Abstract representation of an image */}
    <path d="M50 200 L120 100 L180 160 L280 80 L350 150" stroke="#fff" strokeWidth="4" fill="none" opacity="0.5" />
    <circle cx="120" cy="100" r="10" fill="#fff" opacity="0.7" />
    {/* Abstract representation of a magic wand/edit tool */}
    <path d="M300 200 L320 220 M310 210 L340 180 L360 200 L330 230 Z" stroke="#fff" strokeWidth="3" fill="rgba(255,255,255,0.2)" />
    <path d="M345 175 L355 165 M365 195 L375 185" stroke="#fff" strokeWidth="2" fill="none" opacity="0.8" />
  </svg>
);
