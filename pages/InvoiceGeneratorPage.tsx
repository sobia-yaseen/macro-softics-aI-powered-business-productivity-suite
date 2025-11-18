
import React from 'react';
import { InvoiceIcon } from '../components/icons/InvoiceIcon';
import Seo from '../components/Seo';

const InvoiceGeneratorPage: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Invoice Generator (Coming Soon)",
    "description": "Our upcoming Invoice Generator will help you create professional invoices in minutes to streamline billing and get paid faster."
  };
  
  return (
    <>
      <Seo
        title="Invoice Generator (Coming Soon) | MacroSoftics"
        description="Create professional invoices in minutes. Our upcoming Invoice Generator will help you streamline billing and get paid faster."
        structuredData={structuredData}
      />
      <div className="flex flex-col items-center justify-center text-center h-full min-h-[50vh]">
          <div className="bg-indigo-100 rounded-full p-6 mb-6">
              <InvoiceIcon className="w-16 h-16 text-indigo-600" />
          </div>
        <h1 className="text-3xl font-bold text-zinc-900">Invoice Generator</h1>
        <p className="mt-4 text-lg text-zinc-500">
          This feature is currently under construction. Please check back soon!
        </p>
      </div>
    </>
  );
};

export default InvoiceGeneratorPage;