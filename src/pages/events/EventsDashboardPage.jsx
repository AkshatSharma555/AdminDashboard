import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { eventsData } from '../../data/_events';
import StatCard from '../../components/shared/StatCard';
import EventCarousel from '../../components/shared/EventCarousel';
import EventDetailsModal from '../../components/shared/EventDetailsModal';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { PlusIcon, CalendarDaysIcon, CheckBadgeIcon, ClockIcon, ArchiveBoxXMarkIcon } from '@heroicons/react/24/solid';

const locales = { 'en-US': enUS };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

const EventsDashboardPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const openDetailsModal = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };
  const closeDetailsModal = () => setIsModalOpen(false);

  const { stats, formattedEvents, pendingEvents, approvedEvents, pastEvents } = useMemo(() => {
    const stats = {
      totalEvents: eventsData.length,
      upcomingEvents: eventsData.filter(e => new Date(e.date) >= new Date() && e.status === 'Approved').length,
      pendingEvents: eventsData.filter(e => e.status === 'Pending').length,
      pastEvents: eventsData.filter(e => e.status === 'Past').length,
    };
    const formattedEvents = eventsData.filter(e => e.status === 'Approved' || e.status === 'Past').map(event => ({...event, start: new Date(event.date), end: new Date(event.date) }));
    const pendingEvents = eventsData.filter(e => e.status === 'Pending');
    const approvedEvents = eventsData.filter(e => e.status === 'Approved');
    const pastEvents = eventsData.filter(e => e.status === 'Past');
    return { stats, formattedEvents, pendingEvents, approvedEvents, pastEvents };
  }, []);

  return (
    <>
      <div>
        {/* ... (Page Header and Stat Cards from before) ... */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Events Dashboard</h1>
          <Link to="/events/new"><button className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"><PlusIcon className="w-5 h-5" /><span>Create New Event</span></button></Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Events" value={stats.totalEvents} icon={CalendarDaysIcon} color="blue" />
            <StatCard title="Upcoming Events" value={stats.upcomingEvents} icon={CheckBadgeIcon} color="green" />
            <StatCard title="Pending Approvals" value={stats.pendingEvents} icon={ClockIcon} color="orange" />
            <StatCard title="Past Events" value={stats.pastEvents} icon={ArchiveBoxXMarkIcon} color="gray" />
        </div>

        {/* Calendar (Same as before) */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Calendar localizer={localizer} events={formattedEvents} startAccessor="start" endAccessor="end" style={{ height: 600 }} className="text-sm" onSelectEvent={openDetailsModal}/>
        </div>

        {/* Moderation Queues as Carousels */}
        <EventCarousel title="Pending Events" events={pendingEvents} onCardClick={openDetailsModal} />
        <EventCarousel title="Approved Events" events={approvedEvents} onCardClick={openDetailsModal} />
        <EventCarousel title="Past Events" events={pastEvents} onCardClick={openDetailsModal} />
      </div>
      <EventDetailsModal isOpen={isModalOpen} onClose={closeDetailsModal} event={selectedEvent} />
    </>
  );
};
export default EventsDashboardPage;