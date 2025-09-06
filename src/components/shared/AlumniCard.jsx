import React from 'react';
import { Link } from 'react-router-dom'; // <-- Change 1: Link import kiya
import { TrashIcon, PencilSquareIcon } from '@heroicons/react/24/outline';

const AlumniCard = ({ alumnus }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
      <div className="relative">
        <img className="w-full h-48 object-cover" src={alumnus.avatarUrl} alt={alumnus.name} />
        <div className="absolute top-2 right-2 flex gap-2">
            {/* <-- Change 2: Pencil icon ko Link banaya --> */}
            <Link to={`/alumni/${alumnus.id}/edit`} className="p-1.5 bg-white/70 rounded-full text-gray-700 hover:bg-white">
                <PencilSquareIcon className="h-4 w-4" />
            </Link>
            <button className="p-1.5 bg-white/70 rounded-full text-red-600 hover:bg-white">
                <TrashIcon className="h-4 w-4" />
            </button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{alumnus.name}</h3>
        <p className="text-sm text-gray-600 mt-1 h-10 overflow-hidden">
          {alumnus.major} @ {alumnus.currentCompany}
        </p>
        {/* <-- Change 3: Update button ko Link banaya --> */}
        <Link to={`/alumni/${alumnus.id}/edit`} className="block text-center mt-4 w-full px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-semibold hover:bg-teal-700">
          Update
        </Link>
      </div>
    </div>
  );
};

export default AlumniCard;