import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-white">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {item.path ? (
              <ReactRouterDOM.Link 
                to={item.path} 
                className="opacity-80 hover:opacity-100 transition-opacity"
              >
                {item.label}
              </ReactRouterDOM.Link>
            ) : (
              <span className="font-semibold opacity-100" aria-current="page">
                {item.label}
              </span>
            )}
            {index < items.length - 1 && (
              <ChevronRightIcon className="h-4 w-4 mx-1 opacity-50" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
