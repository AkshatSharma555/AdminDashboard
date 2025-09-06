import React, { useState, useMemo } from 'react';
import { useAlumni } from '../../context/AlumniContext'; // <-- Change 1: Data ab global context se aa raha hai
import ApprovalCard from '../../components/shared/ApprovalCard';
import Pagination from '../../components/shared/Pagination';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const AlumniApprovalPage = () => {
  const { pendingAlumni } = useAlumni();

  // Change 2: Search, Sort, aur Pagination ke liye local state
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name-asc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Change 3: Data ko filter aur sort karne ka logic
  const processedAlumni = useMemo(() => {
    let filtered = pendingAlumni.filter(alumnus =>
      alumnus.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'name-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'batch-asc') return a.batch - b.batch;
      if (sortBy === 'batch-desc') return b.batch - b.batch;
      return 0;
    });

    return filtered;
  }, [pendingAlumni, searchQuery, sortBy]);

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = processedAlumni.slice(indexOfFirstItem, indexOfLastItem);
  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Alumni Approval Requests</h1>
        <p className="mt-1 text-gray-500">Review and manage new alumni registration requests.</p>
      </div>

      {/* --- Change 4: Naya UI - Controls aur Card Grid --- */}
      <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
              <input 
                type="text" 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Applicants..." 
                className="w-full pl-10 pr-4 py-2 border rounded-md" 
              />
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" />
          </div>
          <select 
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="w-full sm:w-auto border rounded-md px-4 py-2"
          >
              <option value="name-asc">Sort by Name (A-Z)</option>
              <option value="name-desc">Sort by Name (Z-A)</option>
              <option value="batch-asc">Sort by Batch (Oldest)</option>
              <option value="batch-desc">Sort by Batch (Newest)</option>
          </select>
      </div>

      {currentItems.length > 0 ? (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentItems.map(alumnus => (
                    <ApprovalCard key={alumnus.id} alumnus={alumnus} />
                ))}
            </div>
            <Pagination 
                totalItems={processedAlumni.length}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                onPageChange={handlePageChange}
            />
        </>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-700">All Caught Up!</h2>
            <p className="text-gray-500 mt-2">There are no pending approval requests at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default AlumniApprovalPage;