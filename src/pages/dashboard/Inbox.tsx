  import { useEffect, useState, useCallback } from "react";
  import TaskItem from "../../assets/components/tasks/TaskItem";
  import TaskModal from "../../assets/components/layout/TaskModel";
  import type { TaskData } from "../../services/api/tasks/types/TaskData";
  import { taskService } from "../../services/api/tasks/taskService";
  import { toast } from "react-toastify";
  import { useOutletContext } from "react-router-dom";
  import { FaPlus } from "react-icons/fa";
  

  const Inbox = () => {
    const { search } = useOutletContext<{ search: string }>();

    const [tasks, setTasks] = useState<TaskData[]>([]);
    const [loading, setLoading] = useState(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<TaskData | null>(null);

    const fetchTasks = useCallback(async () => {
      try {
        setLoading(true);
        const data = await taskService.getAllTasks({
          search: search || undefined,
        });
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
        toast.error("An error occurred while loading tasks");
      } finally {
        setLoading(false);
      }
    }, [search]);

    useEffect(() => {
      fetchTasks();
    }, [fetchTasks]);


    const handleToggle = async (id: number) => {
      try {
        const taskToUpdate = tasks.find((t) => t.id === id);
        if (!taskToUpdate) return;

   
        await taskService.updateTask(id, {
          is_completed: !taskToUpdate.is_completed,
        });

   
        setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));

        toast.success("Task completed and moved to history");
      } catch (error) {
            console.log(error);
        toast.error("Failed to update status");
      }
    };

    const handleDelete = async (id: number) => {
      if (!window.confirm("Are you sure?")) return;
      try {
        await taskService.deleteTask(id);
        setTasks(tasks.filter((task) => task.id !== id));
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

    const handleAddNewTask = () => {
      setSelectedTask(null);
      setIsModalOpen(true);
    };

    return (
      <div className="p-6 max-w-4xl mx-auto">
    
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Inbox
            </h2>
            <p className="text-sm text-gray-500 mt-1 font-medium">
              {tasks.length} Tasks remaining
            </p>
          </div>
        </div>

    
        <div className="flex flex-col gap-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-violet-600 mb-4"></div>
              <p className="text-gray-400 font-medium">
                Loading your productive day...
              </p>
            </div>
          ) : (
            <>
          
              {tasks.length > 0 ? (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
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
                <div className="p-16 text-center bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-200">
                  <p className="text-gray-400 text-lg">
                    Your inbox is clear
                  </p>
                </div>
              )}


              <button
                onClick={handleAddNewTask}
                className="mt-2 flex items-center gap-3 p-4 w-full bg-white rounded-xl border-2 border-dashed border-gray-200 text-gray-400 hover:text-violet-600 hover:border-violet-300 hover:bg-violet-50/30 transition-all duration-300 group"
              >
                <div className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 group-hover:bg-violet-600 group-hover:text-white transition-all">
                  <FaPlus className="w-3 h-3" />
                </div>
                <span className="text-sm font-semibold tracking-wide">
                  Add new task
                </span>
              </button>
            </>
          )}
        </div>

        {/* Modal */}
        <TaskModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={selectedTask}
          onSuccess={fetchTasks}
          projectId={null}
        />
      </div>
    );
  };

  export default Inbox;
