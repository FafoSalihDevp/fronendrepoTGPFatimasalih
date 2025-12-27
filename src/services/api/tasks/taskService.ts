import Api from "..";
import type { TaskData } from "./types/TaskData";

export const taskService = {
  getAllTasks: async (params?: {
    filter?: string;
    status?: string;
    search?: string;
    // project_id?: number;
  }) => {
    const response = await Api.get("/tasks", { params });
    return response.data.data;
  },

  createTask: async (data: TaskData) => {
    const payload = {
      ...data,
      priority: data.priority.level,
      due_date: data.due.date,
      due_time: data.due.time,
    };

    const response = await Api.post("/tasks", payload);
    return response.data.data;
  },

  updateTask: async (id: number, data: Partial<TaskData>) => {
    const payload = {
      ...data,
      ...(data.is_completed !== undefined && {
        is_completed: data.is_completed,
      }),
      ...(data.priority && { priority: data.priority.level }),
      ...(data.due && {
        due_date: data.due.date,
        due_time: data.due.time,
      }),
    };

    const response = await Api.put(`/tasks/${id}`, payload);
    return response.data.data;
  },

  deleteTask: async (id: number) => {
    return await Api.delete(`/tasks/${id}`);
  },
};
