// src/components/shared/forum/ReplyCard.jsx
import React from 'react';
import { TrashIcon, ShieldExclamationIcon } from '@heroicons/react/24/outline';

const ReplyCard = ({ reply, onDelete }) => {
  const isAdmin = reply.author === 'Admin';

  return (
    <div className={`flex items-start gap-4 py-4 ${!isAdmin && 'border-t'}`}>
      <img 
        src={`https://i.pravatar.cc/150?u=${reply.author.replace(/\s/g, '')}`} 
        alt={reply.author} 
        className="w-10 h-10 rounded-full"
      />
      <div className="flex-grow">
        <div className="flex justify-between items-center">
          <p className={`font-semibold ${isAdmin ? 'text-teal-600' : 'text-gray-800'}`}>
            {reply.author} {isAdmin && <span className="text-xs font-normal text-white bg-teal-500 rounded-full px-2 py-0.5 ml-2">Admin</span>}
          </p>
          <p className="text-xs text-gray-500">{new Date(reply.date).toLocaleString()}</p>
        </div>
        <p className="mt-1 text-gray-700">{reply.content}</p>
        {!isAdmin && (
            <div className="flex gap-4 mt-2">
                <button onClick={() => onDelete(reply.id)} className="flex items-center gap-1 text-xs text-red-600 hover:underline">
                    <TrashIcon className="w-4 h-4" /> Delete
                </button>
                 <button className="flex items-center gap-1 text-xs text-orange-600 hover:underline">
                    <ShieldExclamationIcon className="w-4 h-4" /> Warn User
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default ReplyCard;