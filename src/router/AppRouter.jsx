import React, { Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AdminLayout from '../layouts/AdminLayout';
import NotFoundPage from '../pages/NotFoundPage';

// --- Lazy load all the page components (Organized by Feature) ---

// Core Pages
const DashboardPage = React.lazy(() => import('../pages/dashboard/DashboardPage'));
const VisionPage = React.lazy(() => import('../pages/vision/VisionPage'));
const SettingsPage = React.lazy(() => import('../pages/settings/SettingsPage'));

// Alumni Pages
const AlumniListPage = React.lazy(() => import('../pages/alumni/AlumniListPage'));
const AddAlumniPage = React.lazy(() => import('../pages/alumni/AddAlumniPage')); 
const EditAlumniPage = React.lazy(() => import('../pages/alumni/EditAlumniPage'));
const AlumniApprovalPage = React.lazy(() => import('../pages/alumni/AlumniApprovalPage'));
const ApprovalDetailPage = React.lazy(() => import('../pages/alumni/ApprovalDetailPage')); 

//reconnect Page
const ReconnectPage = React.lazy(() => import('../pages/reconnect/ReconnectPage'));

// News Pages
const NewsListPage = React.lazy(() => import('../pages/news/NewsListPage'));
const AddNewsPage = React.lazy(() => import('../pages/news/AddNewsPage'));
const EditNewsPage = React.lazy(() => import('../pages/news/EditNewsPage'));

// Donor Page
const DonorsPage = React.lazy(() => import('../pages/donors/DonorsPage'));

// Events Pages
const EventsDashboardPage = React.lazy(() => import('../pages/events/EventsDashboardPage'));
const AddEventPage = React.lazy(() => import('../pages/events/AddEventPage'));
const EditEventPage = React.lazy(() => import('../pages/events/EditEventPage'));

// Placements Pages
const PlacementsDashboardPage = React.lazy(() => import('../pages/placements/PlacementsDashboardPage'));
const ManageJobsPage = React.lazy(() => import('../pages/placements/ManageJobsPage'));
const AddJobPage = React.lazy(() => import('../pages/placements/AddJobPage'));
const EditJobPage = React.lazy(() => import('../pages/placements/EditJobPage'));
const JobApplicationsPage = React.lazy(() => import('../pages/placements/JobApplicationsPage'));

// Internships Pages
const InternshipsDashboardPage = React.lazy(() => import('../pages/internships/InternshipsDashboardPage'));
const ManageInternshipsPage = React.lazy(() => import('../pages/internships/ManageInternshipsPage'));
const AddInternshipPage = React.lazy(() => import('../pages/internships/AddInternshipPage'));
const EditInternshipPage = React.lazy(() => import('../pages/internships/EditInternshipPage'));
const InternshipApplicationsPage = React.lazy(() => import('../pages/internships/InternshipApplicationsPage'));

// Forum Pages
const ForumDashboardPage = React.lazy(() => import('../pages/forum/ForumDashboardPage'));
const ManageCategoriesPage = React.lazy(() => import('../pages/forum/ManageCategoriesPage'));
const ManageThreadsPage = React.lazy(() => import('../pages/forum/ManageThreadsPage')); 
const ThreadDetailsPage = React.lazy(() => import('../pages/forum/ThreadDetailsPage'));


const PageLoader = () => <div className="p-8 text-center text-lg">Loading...</div>;

const router = createBrowserRouter([
  {
    path: '/',
    element: <AdminLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'vision', element: <VisionPage /> },
      
      // Alumni Routes
      { path: 'alumni', element: <AlumniListPage /> },
      { path: 'alumni/new', element: <AddAlumniPage /> },
      { path: 'alumni/:alumnusId/edit', element: <EditAlumniPage /> },
      { path: 'alumni-approval', element: <AlumniApprovalPage /> },
      { path: 'alumni-approval/:alumnusId', element: <ApprovalDetailPage /> },

      // Reconnect Route
      { path: 'reconnect', element: <ReconnectPage /> },
      
      // News Routes
      { path: 'news', element: <NewsListPage /> },
      { path: 'news/new', element: <AddNewsPage /> },
      { path: 'news/:newsId/edit', element: <EditNewsPage /> },
      
      // Other Main Routes
      { path: 'donors', element: <DonorsPage /> },
      
      // Events Routes
      { path: 'events', element: <EventsDashboardPage /> },
      { path: 'events/new', element: <AddEventPage /> },
      { path: 'events/:eventId/edit', element: <EditEventPage /> },

      // Placements Routes
      { path: 'placements', element: <PlacementsDashboardPage /> },
      { path: 'placements/manage', element: <ManageJobsPage /> },
      { path: 'placements/new', element: <AddJobPage /> },
      { path: 'placements/:jobId/edit', element: <EditJobPage /> },
      { path: 'placements/:jobId/applications', element: <JobApplicationsPage /> },
      
      // Internships Routes
      { path: 'internships', element: <InternshipsDashboardPage /> },
      { path: 'internships/manage', element: <ManageInternshipsPage /> },
      { path: 'internships/new', element: <AddInternshipPage /> },
      { path: 'internships/:internshipId/edit', element: <EditInternshipPage /> },
      { path: 'internships/:internshipId/applications', element: <InternshipApplicationsPage /> },
      
      // Forum Routes
      { path: 'forum', element: <ForumDashboardPage /> },
      { path: 'forum/categories', element: <ManageCategoriesPage /> },
      { path: 'forum/threads', element: <ManageThreadsPage /> },
      { path: 'forum/thread/:threadId', element: <ThreadDetailsPage /> },
      
      // Settings Route
      { path: 'settings', element: <SettingsPage /> }, 
    ],
  },
]);

const AppRouter = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  );
};

export default AppRouter;