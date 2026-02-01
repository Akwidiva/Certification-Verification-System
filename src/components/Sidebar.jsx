import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  console.log('Sidebar component rendered.');
  return (
    <aside className="flex flex-col w-64 h-full bg-slate-900 border-r border-gray-800 shrink-0 transition-colors duration-300">
      {/* Sidebar Header */}
      <div className="h-16 flex items-center px-6 border-b border-gray-800">
        <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <span className="material-symbols-outlined icon-filled text-3xl">verified</span>
          <span>CertVerify</span>
        </div>
      </div>
      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`
          }
          to="/admin"
        >
          <span className="material-symbols-outlined icon-filled">dashboard</span>
          <span className="text-sm font-medium">Dashboard</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`
          }
          to="/certificates"
        >
          <span className="material-symbols-outlined">workspace_premium</span>
          <span className="text-sm font-medium">Certificates</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`
          }
          to="/students"
        >
          <span className="material-symbols-outlined">school</span>
          <span className="text-sm font-medium">Students</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`
          }
          to="/user-management"
        >
          <span className="material-symbols-outlined">group</span>
          <span className="text-sm font-medium">User Management</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`
          }
          to="/audit-logs"
        >
          <span className="material-symbols-outlined">history</span>
          <span className="text-sm font-medium">Audit Logs</span>
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
              isActive ? 'bg-primary/10 text-primary' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`
          }
          to="/settings"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm font-medium">Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;