import React, { useState } from 'react';
import { alumniData } from '../../data/_alumni'; // Using the same dummy data
import AlumniCard from '../../components/shared/AlumniCard';
import Pagination from '../../components/shared/Pagination';
import { PlusCircleIcon } from '@heroicons/react/24/outline';

const DistinguishedAlumniView = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // Hum ek page par 8 cards dikhayenge

  // --- Empty State Handling ---
  if (!alumniData || alumniData.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-700">No Alumni Added!</h2>
        <button className="mt-4 flex items-center gap-2 mx-auto px-6 py-3 bg-teal-600 text-white rounded-md hover:bg-teal-700">
          <PlusCircleIcon className="w-6 h-6" />
          <span>Add now</span>
        </button>
      </div>
    );
  }

  // --- Pagination Logic ---
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = alumniData.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      {/* Responsive Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {currentItems.map(alumnus => (
          <AlumniCard key={alumnus.id} alumnus={alumnus} />
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        totalItems={alumniData.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default DistinguishedAlumniView;