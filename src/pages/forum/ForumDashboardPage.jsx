import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { forumThreadsData } from '../../data/_forumThreads';
import StatCard from '../../components/shared/StatCard';
import BarChartCard from '../../components/shared/BarChartCard';
import RecentThreadsList from '../../components/shared/RecentThreadsList';
import { ChatBubbleLeftRightIcon, PlusIcon, TagIcon } from '@heroicons/react/24/outline';
import { ChatBubbleBottomCenterTextIcon, UserGroupIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

const ForumDashboardPage = () => {

    // Data Processing & Calculations
    const { stats, chartData, recentThreads } = useMemo(() => {
        // Stats
        const stats = {
            totalThreads: forumThreadsData.length,
            pendingModeration: 2, // Hardcoded for demo
            activeUsers: 157, // Hardcoded for demo
            postsToday: 1, // Hardcoded for demo
        };

        // Chart Data for last 7 days
        const chartData = [
            { day: 'Mon', posts: 4 },
            { day: 'Tue', posts: 7 },
            { day: 'Wed', posts: 5 },
            { day: 'Thu', posts: 9 },
            { day: 'Fri', posts: 6 },
            { day: 'Sat', posts: 11 },
            { day: 'Sun', posts: 8 },
        ];

        // Recent Threads
        const recentThreads = [...forumThreadsData]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5); // Latest 5 threads

        return { stats, chartData, recentThreads };
    }, []);

  return (
    <div>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Forum Dashboard</h1>
          <p className="mt-1 text-gray-500">An overview of community activity and moderation.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
            <Link to="/forum/categories">
                <button className="flex items-center gap-2 px-4 py-2 bg-white border text-gray-700 rounded-md hover:bg-gray-50">
                    <TagIcon className="w-5 h-5" /><span>Manage Categories</span>
                </button>
            </Link>
             <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                <PlusIcon className="w-5 h-5" /><span>New Thread</span>
            </button>
        </div>
      </div>
      
      {/* Stat Cards */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Total Threads card ko Link se wrap kiya */}
                <Link to="/forum/threads">
                    <StatCard title="Total Threads" value={stats.totalThreads} icon={ChatBubbleLeftRightIcon} color="blue" />
                </Link>
                <StatCard title="Posts Today" value={stats.postsToday} icon={ChatBubbleBottomCenterTextIcon} color="green" />
                <StatCard title="Pending Moderation" value={stats.pendingModeration} icon={ExclamationTriangleIcon} color="orange" />
                <StatCard title="Active Users" value={stats.activeUsers} icon={UserGroupIcon} color="purple" />
            </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <BarChartCard 
                title="Post Activity (Last 7 Days)"
                data={chartData}
                xAxisKey="day"
                barKey="posts"
                barName="New Posts"
                barColor="#0D9488"
            />
        </div>
        <div className="lg:col-span-1">
            <RecentThreadsList threads={recentThreads} />
        </div>
      </div>
    </div>
  );
};

export default ForumDashboardPage;