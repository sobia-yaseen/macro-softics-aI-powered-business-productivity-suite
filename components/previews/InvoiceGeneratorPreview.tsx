import React from 'react';

export const InvoiceGeneratorPreview: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="400" height="300" rx="12" fill="#4B5563" />
    <rect x="20" y="20" width="360" height="260" rx="8" fill="#F9FAFB" />
    {/* Header */}
    <rect x="40" y="40" width="100" height="10" rx="2" fill="#D1D5DB" />
    <rect x="260" y="40" width="100" height="15" rx="2" fill="#9CA3AF" />
    {/* Lines */}
    <rect x="40" y="80" width="320" height="2" rx="1" fill="#E5E7EB" />
    <rect x="40" y="100" width="200" height="8" rx="2" fill="#D1D5DB" />
    <rect x="280" y="100" width="80" height="8" rx="2" fill="#D1D5DB" />
    <rect x="40" y="120" width="200" height="8" rx="2" fill="#E5E7EB" />
    <rect x="280" y="120" width="80" height="8" rx="2" fill="#E5E7EB" />
    <rect x="40" y="140" width="200" height="8" rx="2" fill="#E5E7EB" />
    <rect x="280" y="140" width="80" height="8" rx="2" fill="#E5E7EB" />
    {/* Total */}
    <rect x="220" y="220" width="140" height="2" rx="1" fill="#E5E7EB" />
    <rect x="220" y="240" width="60" height="10" rx="2" fill="#9CA3AF" />
    <rect x="300" y="240" width="60" height="10" rx="2" fill="#6B7280" />
  </svg>
);
