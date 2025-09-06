import React from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/solid';

const PendingApprovals = ({ requests }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Pending Approvals</h3>
      <ul className="space-y-4">
        {requests.map((req) => (
          <li key={req.id} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={req.avatarUrl} alt={req.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-semibold text-gray-800">{req.name}</p>
                <p className="text-sm text-gray-500">Graduated: {req.graduationYear}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200">
                <XMarkIcon className="h-5 w-5" />
              </button>
              <button className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200">
                <CheckIcon className="h-5 w-5" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PendingApprovals;