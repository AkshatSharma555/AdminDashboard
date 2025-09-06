// src/components/shared/RecentThreadsList.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';

const RecentThreadsList = ({ threads }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Discussions</h3>
      <ul className="divide-y divide-gray-200">
        {threads.map(thread => (
          <li key={thread.id} className="py-3 flex justify-between items-center">
            <div>
              <Link to={`/forum/thread/${thread.id}`} className="font-semibold text-gray-900 hover:text-teal-600">
                {thread.title}
              </Link>
              <p className="text-sm text-gray-500">by {thread.author} <span className="mx-2">•</span> {thread.repliesCount} replies</p>
            </div>
            {thread.isPinned && <Badge color="purple">Pinned</Badge>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentThreadsList;