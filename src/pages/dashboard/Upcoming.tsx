
import { useEffect, useState, useCallback } from "react";
import { useOutletContext } from "react-router-dom";
import TaskItem from "../../assets/components/tasks/TaskItem";
import { taskService } from "../../services/api/tasks/taskService";
import type { TaskData } from "../../services/api/tasks/types/TaskData";
import { toast } from "react-toastify";
import TaskModal from "../../assets/components/layout/TaskModel";

const Upcoming = () => {
 
  const { refreshTrigger, search } = useOutletContext<{
    refreshTrigger: number;
    search: string;
  }>();

  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [loading, setLoading] = useState(true);

 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskData | null>(null);

  const fetchUpcomingTasks = useCallback(async () => {
    try {
      setLoading(true);
   
      const data = await taskService.getAllTasks({
      filter: "upcoming",
      search: search,
     });
      setTasks(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load upcoming tasks");
    } finally {
      setLoading(false);
    }
  },[search]);

  useEffect(() => {
    fetchUpcomingTasks();
  }, [refreshTrigger, fetchUpcomingTasks]); 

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
      console.log(error);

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
      console.log(error);
      toast.error("Delete failed");
    }
  };

  const handleEdit = (task: TaskData) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Upcoming</h2>
        <p className="text-sm text-gray-500 mt-1">
          Scheduled tasks for the future
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {loading ? (
          <div className="flex justify-center p-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-violet-600"></div>
          </div>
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
            <p className="text-gray-400">No upcoming tasks</p>
          </div>
        )}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedTask}
        onSuccess={fetchUpcomingTasks}
      />
    </div>
  );
};

export default Upcoming;