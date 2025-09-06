// src/components/shared/ApprovalCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ApprovalCard = ({ alumnus }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 flex flex-col transition-shadow hover:shadow-xl">
      <div className="p-4 border-b">
        <p className="text-xs text-gray-500">Application ID: {alumnus.id}</p>
      </div>
      <div className="p-5 flex-grow">
        <div className="flex items-center gap-5">
          <img className="w-20 h-20 rounded-full object-cover" src={alumnus.avatarUrl} alt={alumnus.name} />
          <div className="text-sm">
            <p><span className="font-semibold text-gray-600">Name:</span> {alumnus.name}</p>
            <p><span className="font-semibold text-gray-600">Batch:</span> {alumnus.batch}</p>
            <p><span className="font-semibold text-gray-600">Email:</span> {alumnus.email}</p>
            <p><span className="font-semibold text-gray-600">Contact:</span> {alumnus.contact}</p>
            <p><span className="font-semibold text-gray-600">Mother's Name:</span> {alumnus.motherName}</p>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 p-4">
        <Link 
          to={`/alumni-approval/${alumnus.id}`}
          className="block text-center w-full px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-semibold hover:bg-teal-700"
        >
          View Application
        </Link>
      </div>
    </div>
  );
};

export default ApprovalCard;