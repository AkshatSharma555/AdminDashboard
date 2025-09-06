import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { internshipsData } from '../../data/_internships';
import { internshipApplicationsData } from '../../data/_internshipApplications';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import KanbanColumn from '../../components/shared/kanban/KanbanColumn';
import ApplicantDetailsModal from '../../components/shared/ApplicantDetailsModal';

const InternshipApplicationsPage = () => {
  const { internshipId } = useParams();
  const [internship, setInternship] = useState(null);
  const [columns, setColumns] = useState({});
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);

  useEffect(() => {
    const currentInternship = internshipsData.find(i => i.id == internshipId);
    if (currentInternship) {
      setInternship(currentInternship);
      const jobApps = internshipApplicationsData.filter(app => app.internshipId == internshipId);
      
      const initialColumns = {
        'Applied': jobApps.filter(a => a.status === 'Applied'),
        'Shortlisted': jobApps.filter(a => a.status === 'Shortlisted'),
        'Interviewing': jobApps.filter(a => a.status === 'Interviewing'),
        'Documentation Pending': jobApps.filter(a => a.status === 'Documentation Pending'),
        'Rejected': jobApps.filter(a => a.status === 'Rejected'),
      };
      setColumns(initialColumns);
    }
  }, [internshipId]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    
    setColumns(prev => {
        const newColumns = { ...prev };
        const [activeColumnKey] = Object.entries(newColumns).find(([_, apps]) => apps.some(app => app.id === active.id));
        const overContainerId = over.data.current?.sortable?.containerId || over.id;
        const [overColumnKey] = Object.entries(newColumns).find(([key, apps]) => key === overContainerId || apps.some(app => app.id === overContainerId));

        if (!activeColumnKey || !overColumnKey || activeColumnKey === overColumnKey) return prev;

        const activeIndex = newColumns[activeColumnKey].findIndex(app => app.id === active.id);
        const [movedItem] = newColumns[activeColumnKey].splice(activeIndex, 1);
        movedItem.status = overColumnKey;
        
        newColumns[overColumnKey].push(movedItem);
        return newColumns;
    });
  };
  
  const openDetailsModal = (app) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  }

  if (!internship) return <div>Loading...</div>;

  return (
    <>
      <div>
        <div className="mb-6">
          <Link to="/internships/manage" className="text-sm text-teal-600 hover:underline">&larr; Back to All Internships</Link>
          <h1 className="text-3xl font-bold text-gray-800">Applications for {internship.title}</h1>
          <p className="mt-1 text-gray-500">Drag and drop applicants to update their status.</p>
        </div>

        <div className="overflow-x-auto pb-4">
          <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="flex gap-6">
              <SortableContext items={Object.keys(columns)} strategy={horizontalListSortingStrategy}>
                {Object.entries(columns).map(([title, apps]) => (
                  <KanbanColumn key={title} id={title} title={title} applications={apps} onViewDetails={openDetailsModal} />
                ))}
              </SortableContext>
            </div>
          </DndContext>
        </div>
      </div>
      <ApplicantDetailsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} application={selectedApp} />
    </>
  );
};

export default InternshipApplicationsPage;