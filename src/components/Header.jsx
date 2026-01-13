import React from "react";

import DarkModeToggle from "../components/DarkModeToggle";

function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-4 
      border-b border-gray-300 
      bg-white dark:bg-slate-900
      text-gray-900 dark:text-gray-100 dark:border-slate-700">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-400">Enterprise Operations Dashboard</h1>

      <div className="flex items-center gap-4">
        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
          PRODUCTION
        </span>
         <DarkModeToggle />

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
            AD
          </div>
          <span className="text-sm font-normal">Admin User</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
