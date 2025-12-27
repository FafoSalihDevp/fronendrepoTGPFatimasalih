import { useEffect, useState, useCallback } from "react";
import { useOutletContext } from "react-router-dom";
import TaskItem from "../../assets/components/tasks/TaskItem";
import { taskService } from "../../services/api/tasks/taskService";
import type { TaskData } from "../../services/api/tasks/types/TaskData";
import { toast } from "react-toastify";
import TaskModal from "../../assets/components/layout/TaskModel";

const Completed = () => {
  const { refreshTrigger , search} = useOutletContext<{
  refreshTrigger: number , search: string}>();

  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<TaskData | null>(null);

  const fetchCompletedTasks = useCallback(async () => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks({
      filter: "completed",
      search: search,
     });
      setTasks(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load completed tasks");
    } finally {
      setLoading(false);
    }
  }, [search])

  useEffect(() => {
    fetchCompletedTasks();
  }, [refreshTrigger, fetchCompletedTasks]);

  // const handleToggle = async (id: number) => {
  //   try {
  //     const task = tasks.find((t) => t.id === id);
  //     if (!task) return;
  //     await taskService.updateTask(id, { is_completed: !task.is_completed });
  //     fetchCompletedTasks();
  //     toast.info("Task moved to active");
  //   } catch (error) {
  //     console.log(error);

  //     toast.error("Update failed");
  //   }
  // };

  const handleToggle = async (id: number) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      
      await taskService.updateTask(id, { is_completed: !task.is_completed });

  
      setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));

      toast.info("Task moved back to active");
    } catch (error) {
      console.log(error);
      toast.error("Update failed");
    }
  };



  
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this completed task?")) return;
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
        <h2 className="text-3xl font-bold text-gray-900">Completed Tasks</h2>
        <p className="text-sm text-gray-500 mt-1">
          Review your finished tasks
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
            
              className="bg-white/70 rounded-xl border border-gray-200 shadow-sm overflow-hidden 
                         italic line-through decoration-gray-400 text-gray-500 opacity-70 transition-all hover:opacity-100"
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
          <div className="text-center p-16 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            <p className="text-gray-400 font-medium">
              No completed tasks yet
            </p>
          </div>
        )}
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedTask}
        onSuccess={fetchCompletedTasks}
        projectId={null}
      />
    </div>
  );
};

export default Completed;
