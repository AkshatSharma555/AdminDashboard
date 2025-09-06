// src/components/shared/ApplicantDetailsModal.jsx
import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const ApplicantDetailsModal = ({ isOpen, onClose, application }) => {
  if (!application) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        {/* ... (Modal backdrop and transition code is same as other modals) */}
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0"><div className="fixed inset-0 bg-black bg-opacity-30" /></Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex justify-between items-center">
                    <Dialog.Title as="h3" className="text-xl font-bold leading-6 text-gray-900">Application Detail</Dialog.Title>
                    <button onClick={onClose}><XMarkIcon className="h-6 w-6 text-gray-600" /></button>
                </div>
                <div className='mt-4 border-t pt-4 space-y-3'>
                    <p className='text-sm'><span className='font-semibold'>Applicant:</span> {application.applicant.name}</p>
                    <p className='text-sm'><span className='font-semibold'>Year:</span> {application.applicant.year}</p>
                    <p className='text-sm'><span className='font-semibold'>Branch:</span> {application.applicant.branch}</p>
                    <a href={application.resumeUrl} target="_blank" rel="noopener noreferrer" className="block text-sm text-blue-600 hover:underline">Download Resume</a>
                    {/* Add other details like portfolio, linkedin etc. here */}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default ApplicantDetailsModal;