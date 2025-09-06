import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { jobsData as initialJobsData } from '../../data/_jobs';
import DataTable from '../../components/shared/DataTable';
import ConfirmationModal from '../../components/shared/ConfirmationModal';
import Badge from '../../components/ui/Badge';
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

// 🔑 FIXED: Import hooks & row models from @tanstack/react-table
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
} from '@tanstack/react-table';

const ManageJobsPage = () => {
  const [data, setData] = useState(initialJobsData);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState([]);

  // Modal ke liye state aur functions
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);

  const openDeleteModal = (job) => {
    setJobToDelete(job);
    setIsModalOpen(true);
  };
  const closeDeleteModal = () => setIsModalOpen(false);
  const handleConfirmDelete = () => {
    setData((currentData) => currentData.filter((j) => j.id !== jobToDelete.id));
    console.log('Deleted Job:', jobToDelete.title);
    closeDeleteModal();
  };

  const columns = useMemo(
    () => [
      {
        header: 'Job Title',
        accessorKey: 'title',
        cell: ({ row }) => (
          <div>
            <p className="font-bold text-gray-900">{row.original.title}</p>
            <p className="text-sm text-gray-500">{row.original.company}</p>
          </div>
        ),
      },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: (info) => (
          <Badge color={info.getValue() === 'Active' ? 'green' : 'gray'}>
            {info.getValue()}
          </Badge>
        ),
      },
      {
        header: 'Type',
        accessorKey: 'type',
        cell: (info) => (
          <Badge color={info.getValue() === 'Full-time' ? 'blue' : 'purple'}>
            {info.getValue()}
          </Badge>
        ),
      },
      {
        header: 'Applications',
        accessorKey: 'applicationsCount',
        cell: (info) => (
          <span className="font-medium">{info.getValue()}</span>
        ),
      },
      {
        header: 'Deadline',
        accessorKey: 'applicationDeadline',
        cell: (info) =>
          new Date(info.getValue()).toLocaleDateString('en-GB'),
      },
      {
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex items-center gap-4 text-sm">
            <Link
              to={`/placements/${row.original.id}/applications`}
              className="font-medium text-teal-600 hover:underline"
            >
              Applications
            </Link>
            <Link
              to={`/placements/${row.original.id}/edit`}
              className="font-medium text-blue-600 hover:underline"
            >
              Edit
            </Link>
            <button
              onClick={() => openDeleteModal(row.original)}
              className="font-medium text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, columnFilters },
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <>
      <div>
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Manage Jobs</h1>
            <p className="mt-1 text-gray-500">
              View, edit, and manage all job postings.
            </p>
          </div>
          <Link to="/placements/new">
            <button className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
              <PlusIcon className="w-5 h-5" />
              <span>Post New Job</span>
            </button>
          </Link>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative w-full sm:w-1/3">
            <input
              type="text"
              value={globalFilter ?? ''}
              onChange={(e) => setGlobalFilter(e.target.value)}
              placeholder="Search by title, company..."
              className="w-full pl-10 pr-4 py-2 border rounded-md"
            />
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" />
          </div>
          <select
            value={table.getColumn('status')?.getFilterValue() ?? ''}
            onChange={(e) =>
              table.getColumn('status')?.setFilterValue(e.target.value)
            }
            className="w-full sm:w-auto border rounded-md px-4 py-2"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
          </select>
          <select
            value={table.getColumn('type')?.getFilterValue() ?? ''}
            onChange={(e) =>
              table.getColumn('type')?.setFilterValue(e.target.value)
            }
            className="w-full sm:w-auto border rounded-md px-4 py-2"
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        {/* Data Table */}
        <DataTable columns={columns} data={data} />
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
        title="Delete Job Posting"
        message={`Are you sure you want to delete the job posting "${jobToDelete?.title}"? This action cannot be undone.`}
      />
    </>
  );
};

export default ManageJobsPage;
