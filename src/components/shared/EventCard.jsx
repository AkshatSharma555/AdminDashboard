import React from 'react';
import Badge from '../ui/Badge';

const EventCard = ({ event, onDetailsClick }) => {
  return (
    <div
      className="rounded-lg shadow-lg overflow-hidden flex flex-col h-full bg-white cursor-pointer"
      onClick={onDetailsClick}
    >
      {/* --- Change sirf neeche waali <img> tag mein hai --- */}
      <img
        className="w-full h-32 object-cover bg-gray-200" // Image load hote waqt gray background
        // Har card ke liye ek unique random image
        src={`https://picsum.photos/400/200?random=${event.id}`} 
        alt={event.title}
      />
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
          <Badge color={event.type === 'Webinar' ? 'purple' : 'blue'}>
            {event.type}
          </Badge>
          <p className="text-xs font-bold text-gray-600">
            {new Date(event.date).toLocaleDateString('en-GB', {
              month: 'short',
              day: 'numeric',
            })}
          </p>
        </div>
        <h3 className="text-md font-bold text-gray-800 mt-2 flex-grow">
          {event.title}
        </h3>
        <button className="mt-3 w-full text-sm font-semibold text-teal-600 hover:text-teal-800">
          Details
        </button>
      </div>
    </div>
  );
};

export default EventCard;