// src/components/shared/kanban/ApplicantCard.jsx
import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DocumentCheckIcon } from '@heroicons/react/24/solid';

const ApplicantCard = ({ application, onViewDetails }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: application.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="bg-white p-4 rounded-lg shadow-sm border cursor-grab active:cursor-grabbing">
      <div className="flex justify-between items-start">
        <div>
            <p className="font-semibold text-gray-800">{application.applicant.name}</p>
            <p className="text-sm text-gray-500">{application.applicant.branch} - {application.applicant.year}</p>
        </div>
        {/* Document Status Indicator */}
        {application.documentsSubmitted && (
            <DocumentCheckIcon className="h-5 w-5 text-green-500" title="Documents Submitted" />
        )}
      </div>
      <p className="text-xs text-gray-400 mt-2">Applied on: {application.dateApplied}</p>
      <button onClick={() => onViewDetails(application)} className="mt-3 text-sm font-medium text-teal-600 hover:underline">
        View Details
      </button>
    </div>
  );
};

export default ApplicantCard;