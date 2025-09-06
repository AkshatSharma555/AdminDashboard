import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom'; // <-- Change 1: Link component ko import kiya
import Badge from '../ui/Badge';

const EventDetailsModal = ({ isOpen, onClose, event }) => {
  if (!event) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0"><div className="fixed inset-0 bg-black bg-opacity-40" /></Transition.Child>
        <div className="fixed inset-0 overflow-y-auto"><div className="flex min-h-full items-center justify-center p-4 text-center">
          <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
            <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all">
                <div className="p-4 bg-orange-500 text-white flex justify-between items-center">
                    <Dialog.Title as="h3" className="text-lg font-bold leading-6">{event.title}</Dialog.Title>
                    <button onClick={onClose}><XMarkIcon className="h-6 w-6" /></button>
                </div>
                <div className='p-5'>
                    <table className="min-w-full text-sm">
                        <tbody>
                            <tr className='border-b'><td className="py-2 font-semibold text-gray-600 w-1/3">Description</td><td className="py-2 text-gray-800">{event.description}</td></tr>
                            <tr className='border-b'><td className="py-2 font-semibold text-gray-600">Date</td><td className="py-2 text-gray-800">{new Date(event.date).toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td></tr>
                            <tr className='border-b'><td className="py-2 font-semibold text-gray-600">Duration</td><td className="py-2 text-gray-800">{event.duration}</td></tr>
                            <tr className='border-b'><td className="py-2 font-semibold text-gray-600">Venue</td><td className="py-2 text-gray-800">{event.venue}</td></tr>
                            <tr className='border-b'><td className="py-2 font-semibold text-gray-600">Type</td><td className="py-2 text-gray-800"><Badge color="purple">{event.type}</Badge></td></tr>
                        </tbody>
                    </table>
                </div>
                {/* Dynamic Buttons */}
                <div className="p-4 bg-gray-50 flex justify-end gap-4">
                    {event.status === 'Pending' && (
                        <>
                            <button className="px-4 py-2 bg-green-600 text-white rounded-md text-sm font-semibold hover:bg-green-700">Accept</button>
                            <button className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-semibold hover:bg-red-700">Reject</button>
                        </>
                    )}
                    {(event.status === 'Approved' || event.status === 'Past') && (
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-semibold hover:bg-blue-700">View Participants</button>
                    )}
                    
                    {/* <-- Change 2: 'Edit' button add kiya --> */}
                    {(event.status === 'Approved' || event.status === 'Pending') && (
                      <Link to={`/events/${event.id}/edit`} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md text-sm font-semibold hover:bg-gray-300">
                          Edit
                      </Link>
                    )}
                </div>
            </Dialog.Panel>
          </Transition.Child>
        </div></div>
      </Dialog>
    </Transition>
  );
};
export default EventDetailsModal;