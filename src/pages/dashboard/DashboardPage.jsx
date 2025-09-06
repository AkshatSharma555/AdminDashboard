import React from 'react';
import StatCard from '../../components/shared/StatCard';
import AlumniGrowthChart from '../../components/shared/AlumniGrowthChart';
import PendingApprovals from '../../components/shared/PendingApprovals';
import { 
  UsersIcon, 
  BriefcaseIcon, 
  CalendarIcon, 
  CheckCircleIcon 
} from '@heroicons/react/24/outline';

const DashboardPage = () => {
  // Dummy data for Stat Cards
  const stats = [
    { title: 'Total Alumni', value: '1,256', icon: UsersIcon, color: 'teal' },
    { title: 'Jobs Posted', value: '78', icon: BriefcaseIcon, color: 'blue' },
    { title: 'Upcoming Events', value: '4', icon: CalendarIcon, color: 'purple' },
    { title: 'Pending Approvals', value: '12', icon: CheckCircleIcon, color: 'orange' },
  ];

  // Dummy data for Chart
  const chartData = [
    { name: 'Mar', signups: 15 },
    { name: 'Apr', signups: 25 },
    { name: 'May', signups: 40 },
    { name: 'Jun', signups: 32 },
    { name: 'Jul', signups: 55 },
    { name: 'Aug', signups: 62 },
  ];

  // Dummy data for Pending Approvals
  const approvalRequests = [
    { id: 1, name: 'Priya Sharma', graduationYear: 2023, avatarUrl: 'https://i.pravatar.cc/150?u=priya' },
    { id: 2, name: 'Amit Kumar', graduationYear: 2022, avatarUrl: 'https://i.pravatar.cc/150?u=amit' },
    { id: 3, name: 'Sneha Reddy', graduationYear: 2023, avatarUrl: 'https://i.pravatar.cc/150?u=sneha' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Main Content Grid (Chart and Lists) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        {/* Chart - Badi screen par 2 column lega */}
        <div className="lg:col-span-2">
          <AlumniGrowthChart data={chartData} />
        </div>

        {/* Pending Approvals - Badi screen par 1 column lega */}
        <div className="lg:col-span-1">
          <PendingApprovals requests={approvalRequests} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;