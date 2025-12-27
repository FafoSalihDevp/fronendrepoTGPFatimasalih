import { useEffect, useState, useCallback } from "react";
import { useOutletContext } from "react-router-dom";
import TaskItem from "../../assets/components/tasks/TaskItem";
import { taskService } from "../../services/api/tasks/taskService";
import type { TaskData } from "../../services/api/tasks/types/TaskData";
import { toast } from "react-toastify";
import TaskModal from "../../assets/components/layout/TaskModel";

const Today = () => {


  const { refreshTrigger, search } = useOutletContext<{
    refreshTrigger: number;
    search: string;
  }>();

  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskData | null>(null);

  const fetchTodayTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks({
      filter: "today" , search: search || undefined 
    });
      setTasks(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load today's tasks");
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchTodayTasks();
  }, [refreshTrigger, fetchTodayTasks]);


  const handleToggle = async (id: number) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;
      await taskService.updateTask(id, { is_completed: !task.is_completed });
      setTasks(
        tasks.map((t) =>
          t.id === id ? { ...t, is_completed: !t.is_completed } : t
        )
      );
    } catch (error) {
      console.log(error)
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
      toast.success("Task deleted");
    } catch (error) {
      console.log(error)
      toast.error("Delete failed");
    }
  };

  const handleEdit = (task: TaskData) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Today</h2>

      <div className="flex flex-col gap-4">
        {loading ? (
          <p>Loading...</p>
        ) : tasks.length > 0 ? (
          tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
              <TaskItem
                task={task}
                onToggleStatus={handleToggle}
                onDelete={handleDelete} 
                onEdit={handleEdit} 
              />
            </div>
          ))
        ) : (
          <div className="text-center p-16 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400">No tasks for today!</p>
          </div>
        )}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedTask}
        onSuccess={fetchTodayTasks}
      />
    </div>
  );
};

export default Today;
