import React, { useState, useMemo, useEffect, useRef } from 'react';
import { galleriesData as initialData } from '../../data/_galleries';
import GalleryCard from '../../components/shared/GalleryCard';
import EditGalleryModal from '../../components/shared/EditGalleryModal';
import ConfirmationModal from '../../components/shared/ConfirmationModal';
import Masonry from 'masonry-layout';
import { PhotoProvider } from 'react-photo-view';

const ReconnectPage = () => {
    const [galleries, setGalleries] = useState(initialData);
    const [yearFilter, setYearFilter] = useState('');
    const [eventTypeFilter, setEventTypeFilter] = useState('');
    const gridRef = useRef(null);
    
    // Edit Mode States
    const [isEditing, setIsEditing] = useState(false);
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [galleryToEdit, setGalleryToEdit] = useState(null);
    const [galleryToDelete, setGalleryToDelete] = useState(null);

    const filteredGalleries = useMemo(() => {
        return galleries.filter(gallery => {
            const yearMatch = yearFilter ? gallery.year == yearFilter : true;
            const eventTypeMatch = eventTypeFilter ? gallery.eventType === eventTypeFilter : true;
            return yearMatch && eventTypeMatch;
        });
    }, [galleries, yearFilter, eventTypeFilter]);

    useEffect(() => {
        if (gridRef.current && filteredGalleries.length > 0) {
            const msnry = new Masonry(gridRef.current, { itemSelector: '.grid-item', columnWidth: '.grid-sizer', percentPosition: true, gutter: 24 });
            return () => msnry.destroy();
        }
    }, [filteredGalleries]);

    // CRUD Handlers
    const handleOpenFormModal = (gallery = null) => { setGalleryToEdit(gallery); setIsFormModalOpen(true); };
    const handleCloseFormModal = () => setIsFormModalOpen(false);
    
    const handleOpenDeleteModal = (gallery) => { setGalleryToDelete(gallery); setIsDeleteModalOpen(true); };
    const handleCloseDeleteModal = () => setIsDeleteModalOpen(false);
    
    const handleSaveGallery = (formData) => {
        if (formData.id) { // Update
            setGalleries(galleries.map(g => g.id === formData.id ? formData : g));
        } else { // Add New
            setGalleries([...galleries, { ...formData, id: Date.now() }]);
        }
        handleCloseFormModal();
    };

    const handleDeleteGallery = () => {
        setGalleries(galleries.filter(g => g.id !== galleryToDelete.id));
        handleCloseDeleteModal();
    };

    const uniqueYears = [...new Set(initialData.map(g => g.year))].sort((a, b) => b-a);
    const uniqueEventTypes = [...new Set(initialData.map(g => g.eventType))];

  return (
    <>
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Reconnect: The Memory Wall</h1>
                    <p className="mt-1 text-gray-500">A gallery of cherished moments and past events.</p>
                </div>
                <div>
                    {isEditing ? (
                        <div className="flex gap-4">
                            <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-gray-600 text-white rounded-md">Save Changes</button>
                            <button onClick={() => setIsEditing(false)} className="px-4 py-2 border rounded-md">Cancel</button>
                        </div>
                    ) : (
                        <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md">Edit Page</button>
                    )}
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm mb-6 flex justify-between items-center">
                 <div className="flex flex-col sm:flex-row gap-4">
                    <select value={yearFilter} onChange={e => setYearFilter(e.target.value)} className="border rounded-md px-4 py-2">
                        <option value="">Filter by Year</option>
                        {uniqueYears.map(year => <option key={year} value={year}>{year}</option>)}
                    </select>
                    <select value={eventTypeFilter} onChange={e => setEventTypeFilter(e.target.value)} className="border rounded-md px-4 py-2">
                        <option value="">Filter by Event Type</option>
                        {uniqueEventTypes.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                 </div>
                 {isEditing && <button onClick={() => handleOpenFormModal()} className="px-4 py-2 bg-teal-600 text-white rounded-md">Add New Gallery</button>}
            </div>

            <PhotoProvider>
                <div ref={gridRef} className="mx-auto">
                    <div className="grid-sizer w-full sm:w-1/2 md:w-1/3"></div>
                    {filteredGalleries.map(gallery => (
                        <div key={gallery.id} className="grid-item w-full sm:w-1/2 md:w-1/3">
                            <GalleryCard gallery={gallery} isEditing={isEditing} onEdit={() => handleOpenFormModal(gallery)} onDelete={() => handleOpenDeleteModal(gallery)} />
                        </div>
                    ))}
                </div>
            </PhotoProvider>
            
            {/* --- YAHAN CHANGE HUA HAI --- */}
            {filteredGalleries.length === 0 && (
                <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                    <h2 className="text-2xl font-semibold text-gray-700">No Galleries Found</h2>
                    <p className="text-gray-500 mt-2">Try adjusting your search filters or add a new gallery in Edit Mode.</p>
                </div>
            )}
        </div>
        
        {isFormModalOpen && <EditGalleryModal isOpen={isFormModalOpen} onClose={handleCloseFormModal} onSave={handleSaveGallery} gallery={galleryToEdit} />}
        <ConfirmationModal isOpen={isDeleteModalOpen} onClose={handleCloseDeleteModal} onConfirm={handleDeleteGallery} title="Delete Gallery" message={`Are you sure you want to delete the gallery "${galleryToDelete?.title}"?`} />
    </>
  );
};

export default ReconnectPage;