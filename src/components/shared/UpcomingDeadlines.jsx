// src/components/shared/UpcomingDeadlines.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const UpcomingDeadlines = ({ items, type = 'internship' }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Deadlines</h3>
      <ul className="divide-y divide-gray-200">
        {items.map(item => (
          <li key={item.id} className="py-3 flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-900">{item.title}</p>
              <p className="text-sm text-gray-500">{item.company} - <span className="font-medium text-red-600">{new Date(item.applicationDeadline).toLocaleDateString()}</span></p>
            </div>
            <Link to={`/${type}s/${item.id}/applications`} className="text-sm font-medium text-teal-600 hover:text-teal-800">
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingDeadlines;