import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BsRobot, BsPeople, BsGear, BsList, BsX } from 'react-icons/bs';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="md:hidden bg-white shadow-sm p-4 flex justify-between items-center">
        <div className="flex items-center">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="mr-4 text-gray-600 hover:text-gray-900"
          >
            {isSidebarOpen ? <BsX size={24} /> : <BsList size={24} />}
          </button>
          <h1 className="text-xl font-bold text-indigo-700">QueryStaff AI</h1>
        </div>
      </div>

      {/* Sidebar */}
      <div 
        className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:translate-x-0 fixed md:static inset-y-0 left-0 w-64 bg-white shadow-lg md:shadow-none 
          transform transition-transform duration-200 ease-in-out z-20`}
      >
        <div className="p-4 md:block">
          <h1 className="text-2xl font-bold text-indigo-700 flex items-center">
            <BsRobot className="mr-2" />
            Talent Repo
          </h1>
        </div>
        <nav className="mt-2 md:mt-8">
          <div className="px-2 space-y-1 md:space-y-2">
            <Link
              to="/"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              <BsRobot className="mr-3" />
              Dashboard
            </Link>
            <Link
              to="/checklist"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              <BsList className="mr-3" />
              CheckList
            </Link>
            <Link
              to="/employees"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              <BsPeople className="mr-3" />
              Employees
            </Link>
            <Link
              to="/settings"
              onClick={() => setIsSidebarOpen(false)}
              className="flex items-center px-4 py-3 text-gray-700 rounded-lg hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
            >
              <BsGear className="mr-3" />
              Settings
            </Link>
          </div>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm hidden md:block">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-semibold text-gray-900">
              <img src="images/logo.png" alt="" width={100} height={100} />
            </h1>
          </div>
        </header>
        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;