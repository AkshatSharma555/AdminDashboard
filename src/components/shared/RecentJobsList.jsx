// src/components/shared/RecentJobsList.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const RecentJobsList = ({ jobs }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recently Added Jobs</h3>
      <ul className="divide-y divide-gray-200">
        {jobs.map(job => (
          <li key={job.id} className="py-3 flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-900">{job.title}</p>
              <p className="text-sm text-gray-500">{job.company} - {job.location}</p>
            </div>
            <Link to={`/placements/${job.id}/applications`} className="text-sm font-medium text-teal-600 hover:text-teal-800">
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentJobsList;