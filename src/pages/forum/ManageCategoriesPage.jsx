import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { forumCategoriesData as initialCategories } from '../../data/_forumCategories';
import ConfirmationModal from '../../components/shared/ConfirmationModal';
import Breadcrumb from '../../components/ui/Breadcrumb'; // <-- Change 1: Breadcrumb component import kiya
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';

const ManageCategoriesPage = () => {
    // --- State Management (Same) ---
    const [categories, setCategories] = useState(initialCategories);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [currentCategory, setCurrentCategory] = useState(null);
    const [categoryToDelete, setCategoryToDelete] = useState(null);

    // --- CRUD Functions (Same) ---
    const openFormModal = (category = null) => {
        setCurrentCategory(category || { name: '', description: '' });
        setIsFormModalOpen(true);
    };
    const closeFormModal = () => setIsFormModalOpen(false);
    const openDeleteModal = (category) => {
        setCategoryToDelete(category);
        setIsDeleteModalOpen(true);
    };
    const closeDeleteModal = () => setIsDeleteModalOpen(false);
    const handleSave = () => {
        if (currentCategory.id) {
            setCategories(cats => cats.map(c => c.id === currentCategory.id ? currentCategory : c));
        } else {
            setCategories(cats => [...cats, { ...currentCategory, id: Date.now(), postCount: 0 }]);
        }
        console.log("Saving category:", currentCategory);
        closeFormModal();
    };
    const handleDelete = () => {
        setCategories(cats => cats.filter(c => c.id !== categoryToDelete.id));
        console.log("Deleted category:", categoryToDelete);
        closeDeleteModal();
    };

    // --- Change 2: Breadcrumbs ke liye data banaya ---
    const breadcrumbs = [
        { name: 'Forum Dashboard', path: '/forum' },
        { name: 'Manage Categories' },
    ];

    return (
        <>
            <div>
                {/* --- Change 3: Purane header ko Breadcrumb waale naye header se replace kiya --- */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                    <Breadcrumb crumbs={breadcrumbs} />
                    <button onClick={() => openFormModal()} className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                        <PlusIcon className="w-5 h-5" />
                        <span>Add New Category</span>
                    </button>
                </div>

                {/* Categories Table (Same) */}
                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Posts</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {categories.map(cat => (
                                <tr key={cat.id}>
                                    <td className="px-6 py-4 font-semibold text-gray-900">{cat.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{cat.description}</td>
                                    <td className="px-6 py-4 text-gray-600">{cat.postCount}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-4">
                                            <button onClick={() => openFormModal(cat)}><PencilIcon className="w-5 h-5 text-blue-600" /></button>
                                            <button onClick={() => openDeleteModal(cat)}><TrashIcon className="w-5 h-5 text-red-600" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modals (Same) */}
            <ConfirmationModal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} onConfirm={handleDelete} title="Delete Category" message={`Are you sure you want to delete the category "${categoryToDelete?.name}"? All threads within it will also be affected.`} />
            <Transition appear show={isFormModalOpen} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={closeFormModal}>
                    <div className="fixed inset-0 bg-black bg-opacity-30" />
                    <div className="fixed inset-0 overflow-y-auto"><div className="flex min-h-full items-center justify-center p-4">
                        <Dialog.Panel className="w-full max-w-md p-6 bg-white rounded-2xl shadow-xl">
                            <Dialog.Title className="text-lg font-bold text-gray-900">{currentCategory?.id ? 'Edit Category' : 'Add New Category'}</Dialog.Title>
                            <div className="mt-4 space-y-4">
                                <div><label className="text-sm">Category Name</label><input type="text" value={currentCategory?.name || ''} onChange={e => setCurrentCategory({...currentCategory, name: e.target.value})} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2" /></div>
                                <div><label className="text-sm">Description</label><textarea value={currentCategory?.description || ''} onChange={e => setCurrentCategory({...currentCategory, description: e.target.value})} rows="3" className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2"></textarea></div>
                            </div>
                            <div className="mt-6 flex justify-end gap-4"><button onClick={closeFormModal} className="px-4 py-2 border rounded-md text-sm">Cancel</button><button onClick={handleSave} className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm">Save</button></div>
                        </Dialog.Panel>
                    </div></div>
                </Dialog>
            </Transition>
        </>
    );
};

export default ManageCategoriesPage;