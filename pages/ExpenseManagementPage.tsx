
import React from 'react';
import { ExpenseIcon } from '../components/icons/ExpenseIcon';
import Seo from '../components/Seo';

const ExpenseManagementPage: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Expense Management Tool (Coming Soon)",
    "description": "Take control of your business finances. Track expenses, scan receipts, and generate reports with our easy-to-use Expense Management tool."
  };

  return (
    <>
      <Seo
        title="Expense Management Tool (Coming Soon) | MacroSoftics"
        description="Take control of your business finances. Track expenses, scan receipts, and generate reports with our easy-to-use Expense Management tool."
        structuredData={structuredData}
      />
      <div className="flex flex-col items-center justify-center text-center h-full min-h-[50vh]">
          <div className="bg-indigo-100 rounded-full p-6 mb-6">
              <ExpenseIcon className="w-16 h-16 text-indigo-600" />
          </div>
        <h1 className="text-3xl font-bold text-zinc-900">Expense Management</h1>
        <p className="mt-4 text-lg text-zinc-500">
          This feature is coming soon. Get ready to manage your expenses like a pro!
        </p>
      </div>
    </>
  );
};

export default ExpenseManagementPage;