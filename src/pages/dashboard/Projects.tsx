
import { useState } from "react";
import ProjectSidebar from "../../assets/components/projectLayout/ProjectSidebar";
import ProjectTasks from "../../assets/components/projectLayout/ProjectTasks";

const Projects = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  return (
    <div className="flex h-screen">
      <ProjectSidebar
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
      />
      <ProjectTasks projectId={selectedProjectId} />
    </div>
  );
};

export default Projects;
