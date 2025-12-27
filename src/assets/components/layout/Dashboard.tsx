import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../layout/SideBar";
import Navbar from "../layout/Navbar";
import TaskModal from "../layout/TaskModel";

function Dashboard() {

  const [menu, setMenu] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [search, setSearch] = useState("");


  const handleTaskSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <div
        className={`
          fixed top-0 left-0 h-full w-64 z-50 transition-transform duration-300
          md:static md:translate-x-0
          ${menu ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <Sidebar
          closeMenu={() => setMenu(false)}
    
          openTaskModal={() => setIsModalOpen(true)}
        />
      </div>

      {/* ---------------Main Content-------------- */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar toggleMenu={() => setMenu(!menu)}
          onSearch={setSearch}
          />
        <div className="flex-1 p-4 overflow-auto">
          {menu && (
            <div
              className="fixed inset-0 bg-black/20 z-40 md:hidden"
              onClick={() => setMenu(false)}
            ></div>
          )}
      
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleTaskSuccess}
      />
          <Outlet context={{ refreshTrigger , search }} />
        </div>
      </div>


    </div>
  );
}

export default Dashboard;
