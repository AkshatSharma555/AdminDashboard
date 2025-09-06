import React from 'react';
import { PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/outline';

const GalleryCard = ({ gallery, isEditing, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6 border relative">
      {/* Edit Mode ke buttons */}
      {isEditing && (
        <div className="absolute top-2 right-2 flex gap-2 z-10">
          <button onClick={onEdit} className="p-2 bg-white/80 rounded-full text-blue-600 hover:bg-white shadow-md"><PencilIcon className="w-5 h-5" /></button>
          <button onClick={onDelete} className="p-2 bg-white/80 rounded-full text-red-600 hover:bg-white shadow-md"><TrashIcon className="w-5 h-5" /></button>
        </div>
      )}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{gallery.title}</h3>
      <p className="text-sm text-gray-600 mb-4">{gallery.description}</p>
      
      <div className="grid grid-cols-3 gap-2">
        {gallery.images.map((image, index) => (
          <PhotoView key={index} src={image.original}>
            <img src={image.thumbnail} alt={`...`} className="w-full h-24 object-cover rounded-md cursor-pointer transition-transform hover:scale-105" />
          </PhotoView>
        ))}
      </div>
    </div>
  );
};
export default GalleryCard;