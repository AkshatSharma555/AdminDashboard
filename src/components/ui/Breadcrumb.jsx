// src/components/ui/Breadcrumb.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

const Breadcrumb = ({ crumbs }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {crumbs.map((crumb, index) => (
          <li key={index} className="inline-flex items-center">
            {index > 0 && (
              <ChevronRightIcon className="h-5 w-5 text-gray-400" />
            )}
            {crumb.path ? (
              <Link to={crumb.path} className="ml-1 text-lg font-medium text-gray-700 hover:text-teal-600 md:ml-2">
                {crumb.name}
              </Link>
            ) : (
              <span className="ml-1 text-lg font-bold text-gray-900 md:ml-2">
                {crumb.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;