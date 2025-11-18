import React from 'react';
import Seo from '../components/Seo';
import { CsvIcon } from '../components/icons/CsvIcon';

const SplitCsvPage: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "CSV Splitter Tool (Coming Soon)",
    "description": "Our fast and secure CSV Splitter is on its way. Effortlessly split large CSV files into smaller, manageable parts directly in your browser."
  };

  return (
    <>
      <Seo
        title="CSV Splitter Tool (Coming Soon) | MacroSoftics"
        description="Our fast and secure CSV Splitter is on its way. Effortlessly split large CSV files into smaller, manageable parts directly in your browser."
        structuredData={structuredData}
      />
      <div className="flex flex-col items-center justify-center text-center h-full min-h-[50vh]">
          <div className="bg-indigo-100 rounded-full p-6 mb-6">
              <CsvIcon className="w-16 h-16 text-indigo-600" />
          </div>
        <h1 className="text-3xl font-bold text-zinc-900">CSV Splitter Tool</h1>
        <p className="mt-4 text-lg text-zinc-500">
          This feature is currently under construction. Please check back soon!
        </p>
      </div>
    </>
  );
};

export default SplitCsvPage;