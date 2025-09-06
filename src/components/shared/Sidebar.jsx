import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ChartBarSquareIcon,
  UserGroupIcon,
  CalendarDaysIcon,
  NewspaperIcon,
  CurrencyRupeeIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  UserPlusIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  LinkIcon // <-- Naya Icon import kiya
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const mainNavLinks = [
    { name: 'Dashboard', path: '/', icon: ChartBarSquareIcon },
    { name: 'Vision', path: '/vision', icon: UserGroupIcon },
    { name: 'Alumni', path: '/alumni', icon: AcademicCapIcon },
    { name: 'Reconnect', path: '/reconnect', icon: LinkIcon },
    { name: 'News', path: '/news', icon: NewspaperIcon },
    { name: 'Donors', path: '/donors', icon: CurrencyRupeeIcon },
    { name: 'Events', path: '/events', icon: CalendarDaysIcon },
    { name: 'Placements', path: '/placements', icon: BriefcaseIcon },
    { name: 'Internships', path: '/internships', icon: BriefcaseIcon },
    { name: 'Alumni Approval', path: '/alumni-approval', icon: UserPlusIcon },
    { name: 'Forum', path: '/forum', icon: ChatBubbleLeftRightIcon },
  ];

  const otherNavLinks = [
    { name: 'Settings', path: '/settings', icon: Cog6ToothIcon },
  ];

  const activeLinkStyle = "bg-white text-teal-600";
  const inactiveLinkStyle = "text-teal-100 hover:bg-teal-700 hover:text-white";

  return (
    <aside className="bg-teal-600 w-64 flex flex-col h-screen fixed">
      <div className="flex flex-col justify-between flex-grow p-4 overflow-y-auto">
        {/* TOP SECTION */}
        <div>
          <div className="text-white text-2xl font-bold text-center py-4 mb-4 border-b border-teal-500">
            ADMIN
          </div>
          <nav>
            <h3 className="text-xs uppercase text-teal-300 font-semibold mb-2 ml-4">Main Menu</h3>
            <ul>
              {mainNavLinks.map((link) => (
                <li key={link.name}>
                  <NavLink to={link.path} end={link.path === '/'} className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors duration-200 ${isActive ? activeLinkStyle : inactiveLinkStyle}`}>
                    <link.icon className="w-5 h-5" />
                    <span>{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        {/* BOTTOM SECTION */}
        <nav>
           <h3 className="text-xs uppercase text-teal-300 font-semibold mb-2 ml-4">Other</h3>
           <ul>
            {otherNavLinks.map((link) => (
              <li key={link.name}>
                <NavLink to={link.path} className={({ isActive }) => `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors duration-200 ${isActive ? activeLinkStyle : inactiveLinkStyle}`}>
                  <link.icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </NavLink>
              </li>
            ))}
             <li>
                <button 
                  onClick={() => console.log("Logout clicked!")}
                  className={`w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors duration-200 ${inactiveLinkStyle}`}
                >
                  <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  <span>Logout</span>
                </button>
             </li>
           </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;