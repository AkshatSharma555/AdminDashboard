import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { alumniData as initialAlumniData } from '../../data/_alumni';
import { useReactTable, getCoreRowModel, getPaginationRowModel, getFilteredRowModel, flexRender } from '@tanstack/react-table';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import ConfirmationModal from '../../components/shared/ConfirmationModal';

const AllAlumniView = () => {
  const [data, setData] = useState(initialAlumniData);
  const [globalFilter, setGlobalFilter] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [alumnusToDelete, setAlumnusToDelete] = useState(null);

  const openConfirmationModal = (alumnus) => {
    setAlumnusToDelete(alumnus);
    setIsModalOpen(true);
  };

  const closeConfirmationModal = () => {
    setAlumnusToDelete(null);
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    setData(currentData => currentData.filter(a => a.id !== alumnusToDelete.id));
    console.log("Deleted Alumnus:", alumnusToDelete.name);
    closeConfirmationModal();
  };

  const columns = useMemo(() => [
    {
      header: 'Name',
      accessorKey: 'name',
      cell: info => (
        <div className="flex items-center gap-3">
          <img src={info.row.original.avatarUrl} alt={info.getValue()} className="w-10 h-10 rounded-full" />
          <div className="flex flex-col">
            <span className="font-semibold">{info.getValue()}</span>
            <span className="text-xs text-gray-500">{info.row.original.email}</span>
          </div>
        </div>
      ),
    },
    { header: 'Branch', accessorKey: 'major' },
    { header: 'Year', accessorKey: 'graduationYear' },
    { header: 'Company', accessorKey: 'currentCompany' },
    {
      header: 'Actions',
      cell: ({ row }) => {
        const alumnus = row.original;
        return (
          <div className="flex gap-2">
            <Link to={`/alumni/${alumnus.id}/edit`} className="text-blue-600 hover:underline text-sm">Edit</Link>
            <button onClick={() => openConfirmationModal(alumnus)} className="text-red-600 hover:underline text-sm">Delete</button>
          </div>
        );
      },
    },
  ], []);

  const table = useReactTable({ data, columns, state: { globalFilter }, onGlobalFilterChange: setGlobalFilter, getCoreRowModel: getCoreRowModel(), getPaginationRowModel: getPaginationRowModel(), getFilteredRowModel: getFilteredRowModel() });

  return (
    <>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-4">
            <div className="relative w-full sm:max-w-xs">
                <input type="text" value={globalFilter ?? ''} onChange={e => setGlobalFilter(e.target.value)} placeholder="Search alumni..." className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" />
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" />
            </div>
            <div className="flex gap-4">
                <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"><option>Branch</option><option>Computer</option><option>Mechanical</option></select>
                <select className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"><option>Year</option><option>2023</option><option>2022</option></select>
            </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-teal-50">
              {table.getHeaderGroups().map(headerGroup => (<tr key={headerGroup.id}>{headerGroup.headers.map(header => (<th key={header.id} className="px-6 py-3 text-left text-sm font-semibold text-teal-800">{flexRender(header.column.columnDef.header, header.getContext())}</th>))}</tr>))}
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {table.getRowModel().rows.map(row => (<tr key={row.id} className="hover:bg-gray-50">{row.getVisibleCells().map(cell => (<td key={cell.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>))}</tr>))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4">
          <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="px-4 py-2 text-sm font-medium border rounded-md disabled:opacity-50">Previous</button>
          <span className="text-sm">Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}</span>
          <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="px-4 py-2 text-sm font-medium border rounded-md disabled:opacity-50">Next</button>
        </div>
      </div>
      <ConfirmationModal isOpen={isModalOpen} onClose={closeConfirmationModal} onConfirm={handleConfirmDelete} title="Delete Alumnus" message={`Are you sure you want to delete ${alumnusToDelete?.name}? This action cannot be undone.`}/>
    </>
  );
};

export default AllAlumniView;