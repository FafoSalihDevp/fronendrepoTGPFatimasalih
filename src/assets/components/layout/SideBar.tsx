import {
  FaInbox,
  FaCalendarDay,
  FaCalendarAlt,
  FaCheckCircle,
  // FaTags,
  // FaProjectDiagram,
  // FaCog,
  // Falog,
  FaSignOutAlt,
  FaPlus,
} from "react-icons/fa";

import type { SidebarProps } from "../../types/SidebarProps";
import { NavLink } from "react-router-dom";
import { handlelogout } from "../../../services/api/interceptors";

const Sidebar = ({ closeMenu, openTaskModal }: SidebarProps) => {
  // ------------ Main Nav -----------
  const mainNav = [
    {
      name: "Inbox",
      icon: <FaInbox />,
      color: "text-[#9a8ad4]",
      path: "inbox",
    },
    {
      name: "Today",
      icon: <FaCalendarDay />,
      color: "text-[#9a8ad4]",
      path: "today",
    },
    {
      name: "Upcoming",
      icon: <FaCalendarAlt />,
      color: "text-[#9a8ad4]",
      path: "upcoming",
    },
    {
      name: "Completed",
      icon: <FaCheckCircle />,
      color: "text-[#9a8ad4]",
      path: "completed",
    },
  ];

  // ------------ Secondary Nav -----------

  // const secondaryNav = [
  //   {
  //     name: "Logout",
  //     icon: <FaSignOutAlt />,
  //     color: "text-[#9a91c8]",
  //     path: "logout",
  //   },
  // ];



  return (
    <aside className="w-64 h-full bg-white border-r border-gray-200 flex flex-col p-4 shadow-sm">
      <button
        type="button" // no refresh
        onClick={(e) => {
          e.preventDefault();
          openTaskModal();
        }}
        className="flex items-center w-40 justify-center gap-3 bg-[#afa1e0] hover:bg-[#bfb1eb] text-white font-medium py-2 px-4 rounded-lg mb-8 transition-all duration-200"
      >
        <span>Add Task</span>
        <FaPlus className="text-sm" />
      </button>

      <nav className="flex-1 overflow-y-auto">
        {/* ----------- Main Sidebar --------  */}
        <ul className="space-y-1">
          {mainNav.map((item) => (
            <li key={item.name} onClick={closeMenu}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md transition-all group ${
                    isActive
                      ? "bg-violet-100 text-[#7c69c1]"
                      : "text-gray-700 hover:bg-violet-50"
                  }`
                }
              >
                <span
                  className={`${item.color} text-lg group-hover:scale-110 transition-transform`}
                >
                  {item.icon}
                </span>
                <span className="font-medium">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <hr className="my-6 border-gray-200" />

        {/* ----------- Second Sidebar --------  */}

        <div className="space-y-1">
          <button
            onClick={handlelogout}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-violet-400 text-white hover:bg-violet-500 transition-colors"
          >
            <FaSignOutAlt className="w-4 h-4" />
            Logout
          </button>
          {/* {secondaryNav.map((item) => (
            <li key={item.name} onClick={closeMenu}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md transition-all group ${
                    isActive
                      ? "bg-violet-100 text-[#7c69c1]"
                      : "text-gray-700 hover:bg-violet-50"
                  }`
                }
              >
                <span className={`${item.color} text-lg`}>{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            </li>
          ))} */}
        </div>
      </nav>

      {/* -------------- Profile ------------- */}
      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center gap-3 px-2">
        <div className="w-8 h-8 rounded-full bg-[#7c69c1] flex items-center justify-center text-white text-xs font-bold">
          F
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-gray-800 tracking-tight">
            Fatima Salih
          </span>
          <span className="text-xs text-gray-500">You</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
