import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { newsData as initialNewsData } from '../../data/_news';
import { useReactTable, getCoreRowModel, getPaginationRowModel, getFilteredRowModel, flexRender } from '@tanstack/react-table';
import { UserPlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Badge from '../../components/ui/Badge';
import ConfirmationModal from '../../components/shared/ConfirmationModal'; // <-- Change 1: Modal import kiya

const NewsListPage = () => {
  // Change 2: Data ko state mein daala taaki hum use update kar sakein
  const [data, setData] = useState(initialNewsData);
  const [globalFilter, setGlobalFilter] = useState('');
  const [columnFilters, setColumnFilters] = useState([]);

  // Change 3: Modal ke liye state aur functions banaye
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [articleToDelete, setArticleToDelete] = useState(null);

  const openDeleteModal = (article) => {
    setArticleToDelete(article);
    setIsModalOpen(true);
  };

  const closeDeleteModal = () => {
    setArticleToDelete(null);
    setIsModalOpen(false);
  };

  const handleConfirmDelete = () => {
    setData(currentData => currentData.filter(article => article.id !== articleToDelete.id));
    console.log("Deleted Article:", articleToDelete.title);
    closeDeleteModal();
  };

  const columns = useMemo(() => [
    { header: 'Title', accessorKey: 'title', cell: info => <span className="font-semibold">{info.getValue()}</span> },
    {
      header: 'Status',
      accessorKey: 'status',
      cell: info => <Badge color={info.getValue() === 'Published' ? 'green' : 'gray'}>{info.getValue()}</Badge>,
    },
    { header: 'Category', accessorKey: 'category', cell: info => <Badge color="blue">{info.getValue()}</Badge> },
    { header: 'Published Date', accessorKey: 'publishedDate', cell: info => info.getValue() ? new Date(info.getValue()).toLocaleDateString() : 'N/A' },
    {
      header: 'Actions',
      cell: ({ row }) => (
        <div className="flex gap-4">
          <Link to={`/news/${row.original.id}/edit`} className="text-blue-600 hover:underline font-medium">Edit</Link>
          {/* Change 4: Delete button ka onClick update kiya */}
          <button onClick={() => openDeleteModal(row.original)} className="text-red-600 hover:underline font-medium">Delete</button>
        </div>
      ),
    },
  ], []);

  const table = useReactTable({ data, columns, state: { globalFilter, columnFilters }, onGlobalFilterChange: setGlobalFilter, onColumnFiltersChange: setColumnFilters, getCoreRowModel: getCoreRowModel(), getPaginationRowModel: getPaginationRowModel(), getFilteredRowModel: getFilteredRowModel() });

  const uniqueCategories = [...new Set(initialNewsData.map(item => item.category))];

  return (
    <>
      <div>
        {/* Page Header (Same) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">News & Announcements</h1>
              <p className="mt-1 text-gray-500">Manage all news articles and announcements.</p>
            </div>
            <Link to="/news/new">
              <button className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                <UserPlusIcon className="w-5 h-5" />
                <span>Add New Article</span>
              </button>
            </Link>
        </div>

        {/* Filters and Search Bar (Same) */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative w-full sm:w-1/3">
            <input type="text" value={globalFilter ?? ''} onChange={e => setGlobalFilter(e.target.value)} placeholder="Search articles..." className="w-full pl-10 pr-4 py-2 border rounded-md" />
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" />
          </div>
          <select value={table.getColumn('status')?.getFilterValue() ?? ''} onChange={e => table.getColumn('status')?.setFilterValue(e.target.value)} className="w-full sm:w-auto border rounded-md px-4 py-2">
              <option value="">Filter by Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
          </select>
           <select value={table.getColumn('category')?.getFilterValue() ?? ''} onChange={e => table.getColumn('category')?.setFilterValue(e.target.value)} className="w-full sm:w-auto border rounded-md px-4 py-2">
              <option value="">Filter by Category</option>
              {uniqueCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        
        {/* Table and Pagination (Same) */}
        <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              {table.getHeaderGroups().map(headerGroup => (<tr key={headerGroup.id}>{headerGroup.headers.map(header => (<th key={header.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{flexRender(header.column.columnDef.header, header.getContext())}</th>))}</tr>))}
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
      
      {/* Change 5: Modal ko render kiya */}
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
        title="Delete Article"
        message={`Are you sure you want to delete "${articleToDelete?.title}"? This action cannot be undone.`}
      />
    </>
  );
};

export default NewsListPage;