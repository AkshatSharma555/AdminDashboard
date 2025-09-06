import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { donationsData } from '../../data/_donations';
import StatCard from '../../components/shared/StatCard';
import DonorCard from '../../components/shared/DonorCard';
import Pagination from '../../components/shared/Pagination';
import DataTable from '../../components/shared/DataTable';
import DonationDetailsModal from '../../components/shared/DonationDetailsModal';
import { 
    PlusIcon, 
    MagnifyingGlassIcon, 
    Squares2X2Icon,
    Bars3Icon
} from '@heroicons/react/24/outline';
import { BanknotesIcon, UserGroupIcon, UserPlusIcon, GiftIcon } from '@heroicons/react/24/solid';

const DonorsPage = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [viewMode, setViewMode] = useState('grid');
    const [currentPage, setCurrentPage] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDonation, setSelectedDonation] = useState(null);

    // --- Change 1: Hum activeTab ke basis par data ko filter kar rahe hain ---
    const filteredDonations = useMemo(() => {
        if (activeTab === 'recent') {
            // Humne dummy data mein 'isRecent' flag daala tha, usi ka use kar rahe hain
            return donationsData.filter(d => d.isRecent);
        }
        return donationsData; // 'all' tab ke liye poora data
    }, [activeTab]);


    // --- Change 2: Stats ab filtered data se calculate ho rahe hain ---
    const stats = useMemo(() => {
        const dataToUse = filteredDonations;
        const totalDonations = dataToUse.length;
        const totalDonors = new Set(dataToUse.map(d => d.donor.id)).size;
        const totalAmount = dataToUse.reduce((sum, d) => sum + d.amount, 0);
        const recentDonors = new Set(dataToUse.filter(d => d.isRecent).map(d=>d.donor.id)).size;
        return [
            { title: 'Total Donations', value: totalDonations, icon: GiftIcon, color: 'purple' },
            { title: 'Total Donors', value: totalDonors, icon: UserGroupIcon, color: 'blue' },
            { title: 'New Donors', value: recentDonors, icon: UserPlusIcon, color: 'orange' },
            { title: 'Donation Amount', value: `₹ ${totalAmount.toLocaleString('en-IN')}`, icon: BanknotesIcon, color: 'teal' },
        ];
    }, [filteredDonations]);

    const itemsPerPage = 6;
    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

    // --- Change 3: Card grid aur Pagination ab filtered data use kar rahe hain ---
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItemsForGrid = filteredDonations.slice(indexOfFirstItem, indexOfLastItem);

    // Modal functions (same as before)
    const openDetailsModal = (donation) => {
        setSelectedDonation(donation);
        setIsModalOpen(true);
    };
    const closeDetailsModal = () => setIsModalOpen(false);

    // Table columns (same as before)
    const tableColumns = useMemo(() => [
        { header: 'Donor Name', accessorKey: 'donor.name', cell: ({ row }) => ( <div className="flex items-center gap-3"><img src={row.original.donor.avatarUrl} alt={row.original.donor.name} className="w-10 h-10 rounded-full" /><div><p className="font-semibold">{row.original.donor.name}</p><p className="text-xs text-gray-500">{row.original.donor.email}</p></div></div>)},
        { header: 'Amount', accessorKey: 'amount', cell: info => `₹ ${info.getValue().toLocaleString('en-IN')}`},
        { header: 'Payment Method', accessorKey: 'paymentMethod' },
        { header: 'Date', accessorKey: 'date', cell: info => new Date(info.getValue()).toLocaleDateString('en-GB') },
        { header: 'Actions', cell: ({ row }) => <button onClick={() => openDetailsModal(row.original)} className="font-medium text-blue-600 hover:underline">View Details</button>}
    ], []);

    const tabStyle = "px-6 py-2 rounded-lg text-sm font-semibold transition-colors";
    const activeTabStyle = "bg-orange-500 text-white"; // Color changed to match design
    const inactiveTabStyle = "text-gray-600 hover:bg-gray-100";

  return (
    <>
      <div>
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div><h1 className="text-3xl font-bold text-gray-800">Donations</h1><p className="mt-1 text-gray-500">Track and manage all donations from alumni.</p></div>
            <button className="mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"><PlusIcon className="w-5 h-5" /><span>Add Manual Donation</span></button>
        </div>
        
        {/* Tabs - Now they control everything */}
        <div className="flex items-center gap-2 mb-6">
            <button onClick={() => setActiveTab('recent')} className={`${tabStyle} ${activeTab === 'recent' ? activeTabStyle : inactiveTabStyle}`}>Donations in Last 7 Days</button>
            <button onClick={() => setActiveTab('all')} className={`${tabStyle} ${activeTab === 'all' ? activeTabStyle : inactiveTabStyle}`}>All Donations</button>
        </div>

        {/* Stat Cards - Will update automatically */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => <StatCard key={index} {...stat} />)}
        </div>
        
        {/* Controls Bar */}
        <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4 w-full md:w-auto">
                <div className="relative w-full md:w-auto flex-grow"><input type="text" placeholder="Search by donor name..." className="w-full pl-10 pr-4 py-2 border rounded-md" /><MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute top-1/2 left-3 -translate-y-1/2" /></div>
            </div>
            <div className="flex items-center gap-2">
                {/* Add Sort By and Filter dropdowns later if needed */}
                <div className="flex items-center gap-1 p-1 bg-gray-200 rounded-lg">
                    <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}><Squares2X2Icon className="h-5 w-5 text-gray-600"/></button>
                    <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white shadow' : ''}`}><Bars3Icon className="h-5 w-5 text-gray-600"/></button>
                </div>
            </div>
        </div>

        {/* Content Area - Will update automatically */}
        <div className="mt-8">
            {viewMode === 'grid' && (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {currentItemsForGrid.map(donation => (<DonorCard key={donation.id} donation={donation} onDetailsClick={() => openDetailsModal(donation)} />))}
                    </div>
                    <Pagination totalItems={filteredDonations.length} itemsPerPage={itemsPerPage} currentPage={currentPage} onPageChange={handlePageChange} />
                </>
            )}
            {viewMode === 'list' && (
                 // --- Change 4: Table ab filtered data use kar raha hai ---
                 <DataTable columns={tableColumns} data={filteredDonations} />
            )}
        </div>
      </div>
      <DonationDetailsModal isOpen={isModalOpen} onClose={closeDetailsModal} donation={selectedDonation} />
    </>
  );
};

export default DonorsPage;