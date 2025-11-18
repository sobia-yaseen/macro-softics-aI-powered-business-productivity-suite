import React from 'react';

export const ExpenseManagementPreview: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="400" height="300" rx="12" fill="#F3F4F6" />
    {/* Chart */}
    <rect x="50" y="150" width="40" height="100" rx="4" fill="#60A5FA" />
    <rect x="120" y="100" width="40" height="150" rx="4" fill="#34D399" />
    <rect x="190" y="180" width="40" height="70" rx="4" fill="#FBBF24" />
    <rect x="260" y="120" width="40" height="130" rx="4" fill="#F87171" />
    <rect x="30" y="250" width="340" height="2" rx="1" fill="#D1D5DB" />
    {/* Title */}
    <rect x="50" y="40" width="180" height="15" rx="2" fill="#9CA3AF" />
    <rect x="50" y="65" width="120" height="10" rx="2" fill="#D1D5DB" />
    {/* Dollar sign icon */}
    <circle cx="330" cy="60" r="25" fill="#10B981" />
    <text x="330" y="68" textAnchor="middle" fontSize="24" fill="white" fontWeight="bold">$</text>
  </svg>
);
