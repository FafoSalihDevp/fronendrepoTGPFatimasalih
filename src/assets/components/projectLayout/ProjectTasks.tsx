import { useEffect, useState, useCallback } from "react";
import { taskService } from "../../../services/api/tasks/taskService";
import type { TaskData } from "../../../services/api/tasks/types/TaskData";
import TaskItem from "../../components/tasks/TaskItem";
import TaskModal from "../layout/TaskModel";
import { toast } from "react-toastify";

interface Props {
  projectId: number | null;
}

const ProjectTasks = ({ projectId }: Props) => {
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskData | null>(null);

const fetchTasks = useCallback(async () => {
  if (!projectId) return;
  try {
    setLoading(true);
    const data = await taskService.getAllTasks({ project_id: projectId });
    setTasks(data);
  } catch (error) {
    console.log(error);
    toast.error("Failed to load tasks");
  } finally {
    setLoading(false);
  }
}, [projectId]);

useEffect(() => {
  fetchTasks();
}, [fetchTasks]);

  const handleEdit = (task: TaskData) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleAddNewTask = () => {
    setSelectedTask(null);
    setIsModalOpen(true);
  };

  return (
    <div className="flex-1 p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Tasks</h2>
        <button
          className="px-4 py-2 bg-violet-600 text-white rounded"
          onClick={handleAddNewTask}
        >
          Add Task
        </button>
      </div>

      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks yet !...</p>
      ) : (
        <div className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onToggleStatus={async (id) => {
                await taskService.updateTask(id, {
                  is_completed: !task.is_completed,
                });
                fetchTasks();
              }}
              onDelete={async (id) => {
                if (!window.confirm("Delete this task?")) return;
                await taskService.deleteTask(id);
                fetchTasks();
              }}
            />
          ))}
        </div>
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedTask}
        onSuccess={fetchTasks}
        projectId={projectId}
      />
    </div>
  );
};

export default ProjectTasks;
