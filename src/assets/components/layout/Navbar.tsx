import { FaBars, FaClipboardList } from "react-icons/fa";

import type { NavbarProps } from "../../types/NavbarProps";


const Navbar = ({ toggleMenu, onSearch }: NavbarProps) => {
  return (
    <header className="h-16 bg-white border-b border-gray-300 flex items-center px-4 md:px-8 justify-between">
      <div className="flex items-center gap-3">
        <button onClick={toggleMenu} className="md:hidden text-[#7c69c1] p-1">
          <FaBars size={22} />
        </button>
        <h1 className="text-lg font-bold text-[#7c69c1]">Panda Todist</h1>
        <FaClipboardList className="text-[#9c94b9]" />
      </div>

      <input
        type="text"
        placeholder="Search tasks..."
        onChange={(e) => onSearch(e.target.value)}
        className="bg-gray-100 px-4 py-1 rounded-md text-sm text-[#7c69c1] outline-none w-32 md:w-64"
      />
    </header>
  );
};

export default Navbar;
