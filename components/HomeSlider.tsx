import React, { useState, useEffect, useCallback } from 'react';
import * as ReactRouterDOM from 'react-router-dom';

const slideData = [
  {
    id: 'image-optimizer',
    title: 'AI Image Optimizer',
    description: 'Transform your visuals with the power of AI. Edit, enhance, or completely reimagine your images with simple text prompts.',
    path: '/image-optimizer',
    gradient: 'from-indigo-500 via-purple-500 to-pink-500',
  },
  {
    id: 'split-csv',
    title: 'CSV Splitter Tool',
    description: 'Effortlessly split large CSV files into smaller, manageable chunks. Perfect for data processing and uploads.',
    path: '/split-csv',
    gradient: 'from-green-500 via-cyan-500 to-blue-500',
  },
  {
    id: 'code-diff-checker',
    title: 'Code Diff Checker',
    description: 'Instantly compare two blocks of text or code to see what has changed. Secure, private, and entirely in your browser.',
    path: '/code-diff-checker',
    gradient: 'from-gray-700 via-gray-900 to-black',
  },
  {
    id: 'invoice-generator',
    title: 'Invoice Generator',
    description: 'Create and send professional invoices in minutes. Streamline your billing process and get paid faster. (Coming Soon)',
    path: '/invoice-generator',
    gradient: 'from-sky-500 to-indigo-500',
  },
  {
    id: 'expense-management',
    title: 'Expense Management',
    description: 'Track business expenses, categorize spending, and generate insightful reports with ease. (Coming Soon)',
    path: '/expense-management',
    gradient: 'from-emerald-500 to-teal-500',
  },
];

const HomeSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % slideData.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <section className="relative w-full h-[60vh] max-h-[500px] min-h-[400px] overflow-hidden rounded-lg shadow-xl">
      <div className="relative h-full w-full">
        {slideData.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute top-0 left-0 w-full h-full bg-gradient-to-r ${slide.gradient} transition-opacity duration-1000 ease-in-out ${
              index === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex flex-col items-center justify-center h-full text-center text-white p-8 bg-black/30">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight drop-shadow-md">
                {slide.title}
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl opacity-90 drop-shadow-sm">
                {slide.description}
              </p>
              <ReactRouterDOM.Link
                to={slide.path}
                className="mt-8 inline-block bg-white text-indigo-600 font-semibold py-3 px-8 rounded-lg shadow-md hover:bg-slate-100 transition-all duration-300 transform hover:scale-105"
              >
                Launch App
              </ReactRouterDOM.Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slideData.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === activeIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HomeSlider;