import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { internshipsData } from '../../data/_internships';
import { internshipApplicationsData } from '../../data/_internshipApplications';
import StatCard from '../../components/shared/StatCard';
import TopCompaniesChart from '../../components/shared/TopCompaniesChart';
import PieChartCard from '../../components/shared/PieChartCard';
import UpcomingDeadlines from '../../components/shared/UpcomingDeadlines';
import { BriefcaseIcon, CheckCircleIcon, UserPlusIcon, CurrencyRupeeIcon } from '@heroicons/react/24/solid';

const InternshipsDashboardPage = () => {

    // --- Internship-Specific Data Calculations ---
    const stats = useMemo(() => {
        const totalInternships = internshipsData.length;
        const activeInternships = internshipsData.filter(i => i.status === 'Active').length;
        const internsHired = internshipApplicationsData.filter(app => app.status === 'Joined' || app.status === 'Offered').length;
        
        // Calculate average stipend
        const paidInternships = internshipsData.filter(i => i.type === 'Paid' && parseInt(i.stipend));
        const totalStipend = paidInternships.reduce((sum, i) => sum + parseInt(i.stipend), 0);
        const avgStipend = paidInternships.length > 0 ? (totalStipend / paidInternships.length).toFixed(0) : 0;

        return { totalInternships, activeInternships, internsHired, avgStipend };
    }, []);

    const topCompaniesData = useMemo(() => {
        const companyCounts = internshipsData.reduce((acc, job) => {
            acc[job.company] = (acc[job.company] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(companyCounts).map(([company, jobs]) => ({ company, jobs })).sort((a, b) => b.jobs - a.jobs).slice(0, 5);
    }, []);
    
    const internshipsByTypeData = useMemo(() => {
        const typeCounts = internshipsData.reduce((acc, job) => {
            acc[job.type] = (acc[job.type] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(typeCounts).map(([name, count]) => ({ name, count }));
    }, []);

    const deadlines = useMemo(() => {
        return [...internshipsData]
            .filter(i => i.status === 'Active')
            .sort((a, b) => new Date(a.applicationDeadline) - new Date(b.applicationDeadline))
            .slice(0, 4);
    }, []);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Internships Dashboard</h1>
          <p className="mt-1 text-gray-500">An overview of all internship activities.</p>
        </div>
        <Link to="/internships/manage">
            <button className="mt-4 sm:mt-0 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Manage All Internships
            </button>
        </Link>
      </div>
      
      {/* Internship-Specific Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Internships" value={stats.totalInternships} icon={BriefcaseIcon} color="blue" />
        <StatCard title="Active Internships" value={stats.activeInternships} icon={CheckCircleIcon} color="green" />
        <StatCard title="Interns Hired" value={stats.internsHired} icon={UserPlusIcon} color="purple" />
        <StatCard title="Average Stipend" value={`₹ ${parseInt(stats.avgStipend).toLocaleString('en-IN')}`} icon={CurrencyRupeeIcon} color="teal" />
      </div>

      {/* Main Responsive Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <TopCompaniesChart data={topCompaniesData} />
        </div>
        <div className="lg:col-span-1">
            <PieChartCard data={internshipsByTypeData} title="Internships by Type" />
        </div>
        <div className="lg:col-span-3">
            <UpcomingDeadlines items={deadlines} type="internship" />
        </div>
      </div>
    </div>
  );
};

export default InternshipsDashboardPage;