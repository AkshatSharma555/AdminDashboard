import React from 'react';
import Badge from '../ui/Badge';

// 'onDetailsClick' naam ka ek naya prop add kiya
const DonorCard = ({ donation, onDetailsClick }) => {
  const { donor, amount, date, message, isRecent } = donation;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-[#179BA0] flex flex-col overflow-hidden transition-transform hover:scale-[1.02] duration-300">
      {/* Header Section */}
      <div className="p-5 flex-grow bg-[#179BA0]/5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <img
              className="w-16 h-16 rounded-full border-2 border-[#179BA0]"
              src={donor.avatarUrl}
              alt={donor.name}
            />
            <div>
              <h3 className="text-lg font-bold text-gray-900">{donor.name}</h3>
              <p className="text-sm text-gray-600">{donor.department}</p>
              <p className="text-sm text-gray-600">Class of {donor.classOf}</p>
            </div>
          </div>
          {isRecent && <Badge color="orange">Recent</Badge>}
        </div>

        {/* Donation Info */}
        <div className="mt-4 border-t border-[#179BA0]/40 pt-4">
          <div className="flex justify-between items-center text-sm">
            <p className="text-gray-500">Amount:</p>
            <p className="font-bold text-xl text-[#F18A14]">
              ₹ {amount.toLocaleString('en-IN')}
            </p>
          </div>
          <div className="flex justify-between items-center mt-2 text-sm">
            <p className="text-gray-500">Date:</p>
            <p className="font-semibold text-[#179BA0]">
              {new Date(date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
          {message && (
            <p className="text-sm text-gray-700 mt-3 italic border-l-4 border-[#F18A14] pl-3">
              "{message}"
            </p>
          )}
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-[#179BA0]/10 p-4">
        {/* Button ke onClick par naya function call hoga */}
        <button
          onClick={onDetailsClick}
          className="w-full px-4 py-2 bg-[#F18A14] text-white rounded-lg text-sm font-semibold shadow-md hover:bg-[#d9750f] transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default DonorCard;
