import React from 'react';
import { ImageIcon } from '../components/icons/ImageIcon';
import Seo from '../components/Seo';

const ImageOptimizerPage: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "AI Image Optimizer (Coming Soon)",
    "description": "Our powerful AI Image Optimizer is coming soon. Get ready to edit, enhance, and transform your images with simple text prompts."
  };

  return (
    <>
      <Seo
        title="AI Image Optimizer (Coming Soon) | MacroSoftics"
        description="Our powerful AI Image Optimizer is coming soon. Get ready to edit, enhance, and transform your images with simple text prompts."
        structuredData={structuredData}
      />
      <div className="flex flex-col items-center justify-center text-center h-full min-h-[50vh]">
          <div className="bg-indigo-100 rounded-full p-6 mb-6">
              <ImageIcon className="w-16 h-16 text-indigo-600" />
          </div>
        <h1 className="text-3xl font-bold text-zinc-900">AI Image Optimizer</h1>
        <p className="mt-4 text-lg text-zinc-500">
          This feature is currently under construction. Please check back soon!
        </p>
      </div>
    </>
  );
};

export default ImageOptimizerPage;