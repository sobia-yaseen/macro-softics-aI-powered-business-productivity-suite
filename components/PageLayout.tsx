
import React from 'react';

interface PageLayoutProps {
  title: string;
  children: React.ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 mb-8 border-b border-zinc-200 pb-4">
        {title}
      </h1>
      <div className="space-y-6 text-zinc-600 leading-relaxed child-h2:text-2xl child-h2:font-bold child-h2:text-zinc-800 child-h2:pt-4">
        {children}
      </div>
    </div>
  );
};

export default PageLayout;