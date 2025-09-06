import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { internshipsData as initialData } from '../../data/_internships';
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

const ManageInternshipsPage = () => {
  const [data, setData] = useState(initialData);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState([]);

  // Modal state and functions
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const openDeleteModal = (item) => {
    setItemToDelete(item);
    setIsModalOpen(true);
  };
  const closeDeleteModal = () => setIsModalOpen(false);
  const handleConfirmDelete = () => {
    setData((currentData) =>
      currentData.filter((i) => i.id !== itemToDelete.id)
    );
    console.log('Deleted Internship:', itemToDelete.title);
    closeDeleteModal();
  };

  const columns = useMemo(
    () => [
      {
        header: 'Internship Title',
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
        header: 'Stipend',
        accessorKey: 'stipend',
      },
      {
        header: 'Duration',
        accessorKey: 'duration',
      },
      {
        header: 'PPO',
        accessorKey: 'ppo',
        cell: (info) =>
          info.getValue() ? (
            <Badge color="blue">Yes</Badge>
          ) : (
            <Badge>No</Badge>
          ),
      },
      {
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex items-center gap-4 text-sm">
            <Link
              to={`/internships/${row.original.id}/applications`}
              className="font-medium text-teal-600 hover:underline"
            >
              Applications
            </Link>
            <Link
              to={`/internships/${row.original.id}/edit`}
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
            <h1 className="text-3xl font-bold text-gray-800">
              Manage Internships
            </h1>
            <p className="mt-1 text-gray-500">
              View, edit, and manage all internship postings.
            </p>
          </div>
          <Link to="/internships/new">
            <button className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
              <PlusIcon className="w-5 h-5" />
              <span>Post New Internship</span>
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
            <option value="Paid">Paid</option>
            <option value="Unpaid">Unpaid</option>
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
        title="Delete Internship Posting"
        message={`Are you sure you want to delete the internship "${itemToDelete?.title}"? This action cannot be undone.`}
      />
    </>
  );
};

export default ManageInternshipsPage;
