import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { forumThreadsData as initialData } from '../../data/_forumThreads';
import { forumCategoriesData } from '../../data/_forumCategories';
import { 
    useReactTable, 
    getCoreRowModel, 
    getPaginationRowModel, 
    getFilteredRowModel, 
    flexRender 
} from '@tanstack/react-table';
import ConfirmationModal from '../../components/shared/ConfirmationModal';
import Badge from '../../components/ui/Badge';
import Breadcrumb from '../../components/ui/Breadcrumb'; // <-- Change 1: Breadcrumb import kiya
import { PlusIcon, MagnifyingGlassIcon, LockClosedIcon, LockOpenIcon, EyeIcon, TrashIcon } from '@heroicons/react/24/outline';

const ManageThreadsPage = () => {
    const [threads, setThreads] = useState(initialData);
    const [globalFilter, setGlobalFilter] = useState('');
    const [columnFilters, setColumnFilters] = useState([]);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [threadToDelete, setThreadToDelete] = useState(null);

    const handleToggleLock = (threadId) => {
        setThreads(threads.map(t => t.id === threadId ? { ...t, isLocked: !t.isLocked } : t));
    };

    const openDeleteModal = (thread) => {
        setThreadToDelete(thread);
        setIsDeleteModalOpen(true);
    };

    const handleDelete = () => {
        setThreads(threads.filter(t => t.id !== threadToDelete.id));
        closeDeleteModal();
    };
    const closeDeleteModal = () => setIsDeleteModalOpen(false);

    const columns = useMemo(() => [
        { header: 'Thread Title', accessorKey: 'title', cell: ({ row }) => <p className="font-bold">{row.original.title}</p> },
        { header: 'Category', accessorKey: 'categoryId', cell: info => { const category = forumCategoriesData.find(c => c.id === info.getValue()); return <Badge color="blue">{category?.name || 'N/A'}</Badge>; }},
        { header: 'Author', accessorKey: 'author' },
        { header: 'Replies', accessorKey: 'repliesCount' },
        { header: 'Status', accessorKey: 'isLocked', cell: info => info.getValue() ? <Badge color="gray">Locked</Badge> : <Badge color="green">Active</Badge> },
        { header: 'Actions', cell: ({ row }) => ( <div className="flex items-center gap-4 text-sm"><Link to={`/forum/thread/${row.original.id}`} title="View Thread"><EyeIcon className="w-5 h-5 text-gray-600" /></Link><button onClick={() => handleToggleLock(row.original.id)} title={row.original.isLocked ? "Unlock Thread" : "Lock Thread"}>{row.original.isLocked ? <LockOpenIcon className="w-5 h-5 text-green-600" /> : <LockClosedIcon className="w-5 h-5 text-orange-600" />}</button><button onClick={() => openDeleteModal(row.original)} title="Delete Thread"><TrashIcon className="w-5 h-5 text-red-600" /></button></div>)},
    ], []);

    const table = useReactTable({ data: threads, columns, state: { globalFilter, columnFilters }, onGlobalFilterChange: setGlobalFilter, onColumnFiltersChange: setColumnFilters, getCoreRowModel: getCoreRowModel(), getPaginationRowModel: getPaginationRowModel(), getFilteredRowModel: getFilteredRowModel() });
    
    // Change 2: Breadcrumbs ke liye data banaya
    const breadcrumbs = [
        { name: 'Forum Dashboard', path: '/forum' },
        { name: 'Manage Threads' }, // Current page ka path nahi hota
    ];

    return (
        <>
            <div>
                {/* Change 3: h1 ko Breadcrumb component se replace kiya */}
                <div className="flex justify-between items-center mb-6">
                    <Breadcrumb crumbs={breadcrumbs} />
                    <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                        <PlusIcon className="w-5 h-5" /><span>New Thread</span>
                    </button>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex gap-4">
                    <div className="relative flex-grow"><input type="text" value={globalFilter ?? ''} onChange={e => setGlobalFilter(e.target.value)} placeholder="Search threads..." className="w-full pl-10 pr-4 py-2 border rounded-md" /><MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" /></div>
                    <select value={table.getColumn('categoryId')?.getFilterValue() ?? ''} onChange={e => table.getColumn('categoryId')?.setFilterValue(e.target.value)} className="border rounded-md px-4 py-2">
                        <option value="">All Categories</option>
                        {forumCategoriesData.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                    </select>
                </div>
                
                <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            {table.getHeaderGroups().map(headerGroup => (<tr key={headerGroup.id}>{headerGroup.headers.map(header => (<th key={header.id} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{flexRender(header.column.columnDef.header, header.getContext())}</th>))}</tr>))}
                        </thead>
                        <tbody className="divide-y divide-gray-200">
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
            <ConfirmationModal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} onConfirm={handleDelete} title="Delete Thread" message={`Are you sure you want to delete the thread "${threadToDelete?.title}"?`} />
        </>
    );
};

export default ManageThreadsPage;