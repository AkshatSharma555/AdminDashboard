import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAlumni } from '../../context/AlumniContext'; // <-- Context ka use
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

// Details dikhane ke liye ek chota helper component
const DetailItem = ({ label, value }) => (
    <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="mt-1 text-md text-gray-900 bg-gray-100 p-2 rounded-md min-h-[40px]">{value || '--'}</p>
    </div>
);

const ApprovalDetailPage = () => {
    const { alumnusId } = useParams(); // URL se ID nikalna
    const navigate = useNavigate();
    
    // Context se data aur functions lena
    const { pendingAlumni, approveAlumnus, rejectAlumnus } = useAlumni();

    const alumnus = pendingAlumni.find(p => p.id == alumnusId);

    // Accept/Reject ke liye functions banana
    const handleAccept = () => {
        approveAlumnus(alumnus);
        alert(`${alumnus.name} has been approved!`);
        navigate('/alumni-approval'); // Wapas list par bhej do
    };

    const handleReject = () => {
        rejectAlumnus(alumnus);
        alert(`${alumnus.name} has been rejected.`);
        navigate('/alumni-approval');
    };

    if (!alumnus) {
        return <div className="text-center p-8"><h1>Applicant not found or already processed!</h1></div>;
    }

    return (
        <div>
            <div className="mb-6">
                <Link to="/alumni-approval" className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900">
                    <ArrowLeftIcon className="w-4 h-4" />
                    Back to Approval List
                </Link>
            </div>

            {/* Poora UI design ke hisaab se banana */}
            <div className="bg-white p-8 rounded-lg shadow-md">
                <p className="text-sm text-gray-500 mb-6">Application ID: {alumnus.id}</p>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Left Column: Photo */}
                    <div className="md:col-span-4">
                        <img src={alumnus.avatarUrl} alt={alumnus.name} className="w-full h-auto rounded-lg object-cover" />
                    </div>

                    {/* Right Column: Details */}
                    <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <DetailItem label="Name" value={alumnus.name} />
                        <DetailItem label="Email" value={alumnus.email} />
                        <DetailItem label="Contact" value={alumnus.contact} />
                        <DetailItem label="Batch" value={alumnus.batch} />
                        <DetailItem label="Mother's Name" value={alumnus.motherName} />
                        <DetailItem label="PRN" value={alumnus.prn} />
                        <DetailItem label="Company" value={alumnus.company} />
                        <DetailItem label="Role" value={alumnus.role} />
                        <DetailItem label="Date of Birth" value={alumnus.dob} />
                        <DetailItem label="Portfolio" value={<a href={alumnus.portfolioUrl} className="text-blue-600 hover:underline">View Portfolio</a>} />
                        <DetailItem label="LinkedIn URL" value={<a href={alumnus.linkedinUrl} className="text-blue-600 hover:underline">View Profile</a>} />
                         <DetailItem label="ID Proof" value={<a href={alumnus.idProofUrl} className="text-blue-600 hover:underline">Download Document</a>} />
                        <div className="sm:col-span-2">
                             <DetailItem label="Address" value={alumnus.address} />
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="border-t mt-8 pt-6 flex justify-end gap-4">
                    <button onClick={handleReject} className="px-6 py-2 bg-orange-500 text-white rounded-md font-semibold hover:bg-orange-600">
                        Reject Application
                    </button>
                    <button onClick={handleAccept} className="px-6 py-2 bg-teal-600 text-white rounded-md font-semibold hover:bg-teal-700">
                        Accept Application
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ApprovalDetailPage;