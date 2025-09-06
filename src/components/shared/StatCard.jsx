import React from 'react';

const StatCard = ({ title, value, icon, color }) => {
  const IconComponent = icon;
  
  // Set default color if not provided
  const bgColor = color ? `bg-${color}-500` : 'bg-teal-500';

  return (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
      <div className={`p-4 rounded-full text-white ${bgColor}`}>
        <IconComponent className="h-7 w-7" />
      </div>
    </div>
  );
};

export default StatCard;