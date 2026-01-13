import React from "react";
import { NavLink } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaBuildingUser, FaRectangleList, FaFileCode } from "react-icons/fa6";
import { BiSolidReport } from "react-icons/bi";

const menuItems = [
  { name: "Dashboard", path: "/", icon: MdDashboard },
  { name: "Agents", path: "/agents", icon: FaBuildingUser },
  { name: "Bookings", path: "/bookings", icon: FaRectangleList },
  { name: "API Logs", path: "/api-logs", icon: FaFileCode },
  { name: "Reports", path: "/reports", icon: BiSolidReport },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-[#020617] to-[#0f172a] text-white p-6">
      <div className="text-lg font-bold">Flyalrajhi Admin</div>

      <nav className="mt-6 space-y-2">
        {menuItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 rounded-md font-semibold transition
              ${
                isActive
                  ? "bg-slate-700 text-white"
                  : "text-slate-300 hover:text-white hover:bg-slate-700"
              }`
            }
          >
            <Icon className="text-lg text-slate-400" />
            <span className="text-md">{name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
