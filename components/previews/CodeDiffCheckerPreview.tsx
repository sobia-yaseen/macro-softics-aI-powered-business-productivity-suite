import React from 'react';

export const CodeDiffCheckerPreview: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...props}>
    <defs>
      <linearGradient id="code-diff-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{stopColor: '#1F2937', stopOpacity: 1}} />
        <stop offset="100%" style={{stopColor: '#4B5563', stopOpacity: 1}} />
      </linearGradient>
    </defs>
    <rect width="400" height="300" rx="12" fill="url(#code-diff-grad)" />

    {/* Diff view representation */}
    <g fontFamily="monospace" fontSize="12" fill="#D1D5DB">
      {/* Removed line */}
      <rect x="30" y="50" width="340" height="20" fill="#4C1D23" />
      <text x="40" y="64"><tspan fill="#FCA5A5">- function oldCode() &#123;</tspan></text>

      {/* Added line */}
      <rect x="30" y="75" width="340" height="20" fill="#064E3B" />
      <text x="40" y="89"><tspan fill="#6EE7B7">+ function newCode() &#123;</tspan></text>

      {/* Common lines */}
      <text x="50" y="114">  console.log("common line");</text>
      <text x="50" y="134">  return true;</text>
      <text x="40" y="154">&#125;</text>

      {/* Another change */}
      <rect x="30" y="175" width="340" height="20" fill="#4C1D23" />
      <text x="40" y="189"><tspan fill="#FCA5A5">- const unused = 1;</tspan></text>
      
      <rect x="30" y="200" width="340" height="20" fill="#064E3B" />
      <text x="40" y="214"><tspan fill="#6EE7B7">+ const used = 2;</tspan></text>

      <text x="40" y="239">...etc</text>
    </g>
  </svg>
);
