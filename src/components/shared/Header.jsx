import React, { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { BellIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Section: Page Title */}
          <div>
            <h1 className="text-xl font-semibold text-gray-800">
              {/* Yeh title dynamically change hoga, abhi static hai */}
              Dashboard
            </h1>
          </div>

          {/* Right Section: Icons and Profile */}
          <div className="flex items-center gap-4">
            {/* Notification Bell */}
            <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">
              <BellIcon className="h-6 w-6" />
            </button>

            {/* Profile Dropdown */}
            <Menu as="div" className="relative">
              <div>
                <Menu.Button className="flex items-center gap-2 rounded-full hover:bg-gray-100 p-1 pr-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500">
                  <img
                    className="h-9 w-9 rounded-full"
                    src="https://i.pravatar.cc/150?u=admin" // Placeholder image
                    alt="Admin Avatar"
                  />
                  <span className="hidden sm:block font-medium text-gray-700">Admin Name</span>
                  <ChevronDownIcon className="h-5 w-5 text-gray-500 hidden sm:block" />
                </Menu.Button>
              </div>

              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1">
                    <Menu.Item>
                      {({ active }) => (
                        <a href="#" className={`${ active ? 'bg-gray-100' : '' } block px-4 py-2 text-sm text-gray-700`}>
                          Your Profile
                        </a>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <a href="/settings" className={`${ active ? 'bg-gray-100' : '' } block px-4 py-2 text-sm text-gray-700`}>
                          Settings
                        </a>
                      )}
                    </Menu.Item>
                    <Menu.Item>
                      {({ active }) => (
                        <a href="#" className={`${ active ? 'bg-gray-100' : '' } block px-4 py-2 text-sm text-red-600`}>
                          Logout
                        </a>
                      )}
                    </Menu.Item>
                  </div>
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;