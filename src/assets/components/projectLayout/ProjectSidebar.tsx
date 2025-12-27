import { useEffect, useState } from "react";
import { projectService } from "../../../services/api/projects/projectService";
import type { ProjectData } from "../../../assets/types/ProjectDataProps";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

interface Props {
  selectedProjectId: number | null;
  onSelectProject: (id: number) => void;
}

const ProjectSidebar = ({ selectedProjectId, onSelectProject }: Props) => {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [newProjectName, setNewProjectName] = useState("");

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const data = await projectService.getAllProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      }
    };

    loadProjects();
  }, []);

  const handleAddProject = async () => {
    if (!newProjectName.trim()) return;

    try {
      const project = await projectService.createProject(newProjectName);
      setProjects((prev) => [...prev, project]);
      setNewProjectName("");
    } catch (error) {
      console.error("Failed to add project:", error);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this project?"))
      return;
    try {
      await projectService.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Failed to delete project:", error);
    }
  };

  const handleEditProject = async (project: ProjectData) => {
    const newName = prompt("Enter new project name:", project.name);
    if (!newName || !newName.trim()) return;

    try {
      const updatedProject = await projectService.updateProject(
        project.id,
        newName
      );
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? updatedProject : p))
      );
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  return (
    <div className="w-48 bg-gray-50 p-3 border-r border-gray-300 h-full flex flex-col">
      <h2 className="text-lg font-semibold mb-3 text-violet-700">Projects</h2>

      <div className="flex mb-3 gap-2 px-1">
        <input
          className="flex-1 border p-1 rounded text-sm w-21"
          placeholder="Add project .."
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
        />
        <button
          className="px-3 py-1 bg-violet-600 text-white text-sm rounded flex items-center justify-center"
          onClick={handleAddProject}
        >
          <FaPlus />
        </button>
      </div>

      <ul className="flex-1 overflow-auto space-y-1">
        {projects.map((project) => (
          <li
            key={project.id}
            className={`flex justify-between items-center p-1.5 text-sm rounded cursor-pointer ${
              project.id === selectedProjectId ? "bg-violet-100 font-semibold" : ""
            } hover:bg-violet-50`}
          >
            <span
              onClick={() => onSelectProject(project.id)}
              className="flex-1"
            >
              {project.name}
            </span>
            <div className="flex gap-1 ml-2">
              <button
                className="text-blue-300 hover:text-blue-400"
                onClick={() => handleEditProject(project)}
              >
                <FaEdit size={14} />
              </button>
              <button
                className="text-violet-300 hover:text-violet-400"
                onClick={() => handleDeleteProject(project.id)}
              >
                <FaTrash size={14} />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectSidebar;
