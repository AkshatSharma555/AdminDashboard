// src/components/shared/kanban/KanbanColumn.jsx
import React from 'react';
import { useSortable, SortableContext } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import ApplicantCard from './ApplicantCard';

const KanbanColumn = ({ id, title, applications, onViewDetails }) => {
  const { setNodeRef } = useSortable({ id });

  return (
    <div ref={setNodeRef} className="bg-gray-100 rounded-lg w-72 flex-shrink-0">
      <h3 className="text-md font-semibold text-gray-700 p-4 border-b">{title} ({applications.length})</h3>
      <SortableContext items={applications.map(app => app.id)}>
        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100vh-250px)]">
          {applications.map(app => (
            <ApplicantCard key={app.id} application={app} onViewDetails={onViewDetails}/>
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default KanbanColumn;