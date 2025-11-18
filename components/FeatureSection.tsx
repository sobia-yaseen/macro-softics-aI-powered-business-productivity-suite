import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { AppFeature } from '../types';
import { CheckIcon } from './icons/CheckIcon';

interface FeatureSectionProps {
  feature: AppFeature;
  index: number;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({ feature, index }) => {
  const isReversed = index % 2 !== 0;

  return (
    <section className="py-12 md:py-20">
      <div className={`container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center`}>
        <div className={`order-1 ${isReversed ? 'md:order-2' : 'md:order-1'}`}>
          <div className="bg-white rounded-xl shadow-lg p-4 border border-zinc-200">
            <feature.imagePreview className="w-full h-auto rounded-lg" />
          </div>
        </div>
        <div className={`order-2 ${isReversed ? 'md:order-1' : 'md:order-2'}`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="flex-shrink-0 bg-indigo-100 rounded-lg p-3">
              <feature.icon className="h-6 w-6 text-indigo-600" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">{feature.title}</h2>
          </div>
          <p className="text-zinc-600 mb-6">
            {feature.description}
          </p>
          <ul className="space-y-3 mb-8">
            {feature.keyFeatures.map((keyFeature, i) => (
              <li key={i} className="flex items-center">
                <CheckIcon className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                <span className="text-zinc-700">{keyFeature}</span>
              </li>
            ))}
          </ul>
          <ReactRouterDOM.Link
            to={feature.path}
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform hover:scale-105"
          >
            Launch App
            <svg className="ml-2 -mr-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </ReactRouterDOM.Link>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;