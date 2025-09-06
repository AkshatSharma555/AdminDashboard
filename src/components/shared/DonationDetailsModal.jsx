import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const DonationDetailsModal = ({ isOpen, onClose, donation }) => {
  if (!donation) return null; // Agar koi donation selected nahi hai toh kuch na dikhayein

  // Details ko display karne ke liye ek array bana lete hain, isse code saaf rehta hai
  const details = [
    { label: 'Name', value: donation.donor.name },
    { label: 'Alumni Email', value: donation.donor.email },
    { label: 'Donation Date', value: new Date(donation.date).toLocaleDateString('en-GB') },
    { label: 'Payment Method', value: donation.paymentMethod },
    { label: 'Amount', value: `₹ ${donation.amount.toLocaleString('en-IN')}` },
    { label: 'Total Donation by Alumnus', value: `₹ ${donation.donor.totalDonation.toLocaleString('en-IN')}` },
    { label: 'Message', value: donation.message },
    { label: 'Company Name', value: donation.donor.company },
    { label: 'Title', value: donation.donor.title },
  ];

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black bg-opacity-30" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0 scale-95" enterTo="opacity-100 scale-100" leave="ease-in duration-200" leaveFrom="opacity-100 scale-100" leaveTo="opacity-0 scale-95">
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex justify-between items-center">
                    <Dialog.Title as="h3" className="text-xl font-bold leading-6 text-blue-800">Donation Details</Dialog.Title>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-200">
                        <XMarkIcon className="h-6 w-6 text-gray-600" />
                    </button>
                </div>
                
                <div className="mt-4 border-t pt-4">
                    <table className="min-w-full">
                        <tbody>
                            {details.map((item, index) => (
                                <tr key={item.label} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                                    <td className="px-4 py-2 font-semibold text-sm text-gray-700 w-1/3">{item.label}</td>
                                    <td className="px-4 py-2 text-sm text-gray-900">{item.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default DonationDetailsModal;