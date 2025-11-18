
import React from 'react';
// FIX: Use namespace import for react-router-dom to avoid potential module resolution issues.
import * as ReactRouterDOM from 'react-router-dom';
import { AppFeature } from '../types';

interface AppCardProps {
  feature: AppFeature;
}

const AppCard: React.FC<AppCardProps> = ({ feature }) => {
  const Icon = feature.icon;
  return (
    <ReactRouterDOM.Link to={feature.path} className="group block">
      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 h-full overflow-hidden border border-slate-200 hover:border-indigo-500">
        <div className="p-6">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 bg-indigo-100 rounded-lg p-3">
              <Icon className="h-6 w-6 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                {feature.title}
              </h3>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            {feature.description}
          </p>
        </div>
      </div>
    </ReactRouterDOM.Link>
  );
};

export default AppCard;