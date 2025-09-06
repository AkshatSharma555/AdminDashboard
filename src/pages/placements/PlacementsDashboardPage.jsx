import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { jobsData } from '../../data/_jobs';
import { applicationsData } from '../../data/_applications';
import StatCard from '../../components/shared/StatCard';
import TopCompaniesChart from '../../components/shared/TopCompaniesChart';
import JobsByLocationChart from '../../components/shared/JobsByLocationChart';
import RecentJobsList from '../../components/shared/RecentJobsList';
import { BriefcaseIcon, CheckCircleIcon, XCircleIcon, UsersIcon } from '@heroicons/react/24/solid';

const PlacementsDashboardPage = () => {

    // --- Data Processing & Calculations ---
    const stats = useMemo(() => {
        const totalJobs = jobsData.length;
        const activeJobs = jobsData.filter(j => j.status === 'Active').length;
        const closedJobs = totalJobs - activeJobs;
        const totalApplications = applicationsData.length;
        return { totalJobs, activeJobs, closedJobs, totalApplications };
    }, []);

    const topCompaniesData = useMemo(() => {
        const companyCounts = jobsData.reduce((acc, job) => {
            acc[job.company] = (acc[job.company] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(companyCounts)
            .map(([company, jobs]) => ({ company, jobs }))
            .sort((a, b) => b.jobs - a.jobs)
            .slice(0, 5); // Top 5 companies
    }, []);
    
    const jobsByLocationData = useMemo(() => {
        const locationCounts = jobsData.reduce((acc, job) => {
            acc[job.location] = (acc[job.location] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(locationCounts)
            .map(([location, count]) => ({ location, count }));
    }, []);

    const recentJobs = useMemo(() => {
        return [...jobsData]
            .sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate))
            .slice(0, 4); // Latest 4 jobs
    }, []);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Placements Dashboard</h1>
          <p className="mt-1 text-gray-500">An overview of the placement activities.</p>
        </div>
        <Link to="/placements/manage">
            <button className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Manage All Jobs
            </button>
        </Link>
      </div>
      
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Jobs Posted" value={stats.totalJobs} icon={BriefcaseIcon} color="blue" />
        <StatCard title="Active Jobs" value={stats.activeJobs} icon={CheckCircleIcon} color="green" />
        <StatCard title="Closed Jobs" value={stats.closedJobs} icon={XCircleIcon} color="gray" />
        <StatCard title="Total Applications" value={stats.totalApplications} icon={UsersIcon} color="purple" />
      </div>

      {/* Main Responsive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <TopCompaniesChart data={topCompaniesData} />
        </div>
        <div className="lg:col-span-1">
            <JobsByLocationChart data={jobsByLocationData} />
        </div>
        <div className="lg:col-span-3">
            <RecentJobsList jobs={recentJobs} />
        </div>
      </div>
    </div>
  );
};

export default PlacementsDashboardPage;