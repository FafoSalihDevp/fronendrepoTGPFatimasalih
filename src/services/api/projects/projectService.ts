
import { Api } from "../config";
import type { ProjectData } from "../../../assets/types/ProjectDataProps";

export const projectService = {
  getAllProjects: async (): Promise<ProjectData[]> => {
    const response = await Api.get("/projects");
    return response.data.projects;
  },

  createProject: async (name: string): Promise<ProjectData> => {
    const response = await Api.post("/projects", { name });
    return response.data.project;
  },

  updateProject: async (id: number, name: string): Promise<ProjectData> => {
    const response = await Api.put(`/projects/${id}`, { name });
    return response.data.project;
  },

  deleteProject: async (id: number): Promise<void> => {
    await Api.delete(`/projects/${id}`);
  },

  addUser: async (projectId: number, userId: number) => {
    await Api.post(`/projects/${projectId}/add-user`, { user_id: userId });
  },

  removeUser: async (projectId: number, userId: number) => {
    await Api.post(`/projects/${projectId}/remove-user`, { user_id: userId });
  },
};