import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { jobsData } from '../../data/_jobs';
import { applicationsData } from '../../data/_applications';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import KanbanColumn from '../../components/shared/kanban/KanbanColumn';
// Hum DonationDetailsModal ko rename karke ApplicantDetailsModal bana sakte hain ya ek naya bana sakte hain.
// Abhi ke liye hum ek basic modal banayenge.

const JobApplicationsPage = () => {
  const { jobId } = useParams();
  const [job, setJob] = useState(null);
  const [columns, setColumns] = useState({});

  useEffect(() => {
    const currentJob = jobsData.find(j => j.id == jobId);
    if (currentJob) {
      setJob(currentJob);
      const jobApps = applicationsData.filter(app => app.jobId == jobId);
      
      // Data ko columns mein structure karna
      const initialColumns = {
        'Applied': jobApps.filter(a => a.status === 'Applied'),
        'Shortlisted': jobApps.filter(a => a.status === 'Shortlisted'),
        'Interviewing': jobApps.filter(a => a.status === 'Interviewing'),
        'Rejected': jobApps.filter(a => a.status === 'Rejected'),
      };
      setColumns(initialColumns);
    }
  }, [jobId]);

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;
    
    setColumns(prev => {
        const newColumns = { ...prev };
        const [activeColumnKey] = Object.entries(newColumns).find(([_, apps]) => apps.some(app => app.id === activeId));
        const [overColumnKey] = Object.entries(newColumns).find(([_, apps]) => apps.some(app => app.id === overId)) || [over.id];

        if (!activeColumnKey || !overColumnKey) return prev;

        const activeIndex = newColumns[activeColumnKey].findIndex(app => app.id === activeId);
        const overIndex = newColumns[overColumnKey].findIndex(app => app.id === overId);
        
        const [movedItem] = newColumns[activeColumnKey].splice(activeIndex, 1);
        movedItem.status = overColumnKey; // Update status
        
        if (overIndex !== -1) {
             newColumns[overColumnKey].splice(overIndex, 0, movedItem);
        } else {
             // Dropped on a column, not a card
             newColumns[overColumnKey].push(movedItem);
        }

        return newColumns;
    });
  };

  if (!job) {
    return <div>Loading Job Details...</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <Link to="/placements/manage" className="text-sm text-teal-600 hover:underline">
          &larr; Back to All Jobs
        </Link>
        <h1 className="text-3xl font-bold text-gray-800">Applications for {job.title}</h1>
        <p className="mt-1 text-gray-500">Drag and drop applicants to update their status.</p>
      </div>

      <div className="overflow-x-auto pb-4">
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className="flex gap-6">
            <SortableContext items={Object.keys(columns)} strategy={horizontalListSortingStrategy}>
              {Object.entries(columns).map(([title, apps]) => (
                <KanbanColumn 
                  key={title}
                  id={title}
                  title={title}
                  applications={apps}
                  onViewDetails={(app) => alert(`Viewing details for ${app.applicant.name}`)}
                />
              ))}
            </SortableContext>
          </div>
        </DndContext>
      </div>
    </div>
  );
};

export default JobApplicationsPage;