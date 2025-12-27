  import type { TaskModalProps } from "../../types/TaskModelProps";
  import { taskService } from "../../../services/api/tasks/taskService";
  import { AxiosError } from "axios";
  import { toast } from "react-toastify";
  import { useState, useEffect } from "react";
  import type { TaskData } from "../../../services/api/tasks/types/TaskData";

  const TaskModal = ({
    isOpen,
    onClose,
    initialData,
    onSuccess,
  }: TaskModalProps) => {

    const [taskName, setTaskName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    
    const [priorityLevel, setPriorityLevel] = useState(1);
    const [dueDate, setDueDate] = useState<string>("");
    const [repeatType, setRepeatType] = useState<
      "daily" | "weekly" | "monthly" | ""
    >("");

    // ------- Edit And Open --------- 
    useEffect(() => {
      if (initialData && isOpen) {
        setTaskName(initialData.title);
        setDescription(initialData.description || "");
        setPriorityLevel(initialData.priority.level);
        setDueDate(initialData.due.date || "");
        setRepeatType(initialData.repeat_type || "");
        // ------- Add And Open ---------
      } else {
        setTaskName("");
        setDescription("");
        setPriorityLevel(1);
        setDueDate("");
        setRepeatType("");
      }
    }, [initialData, isOpen]);

    if (!isOpen) return null;


    // Calling when submit button

    const handleSubmit = async () => {
      if (!taskName.trim()) return;
      setLoading(true);

      // Generic Type Key and value
      // Key is numver Value is string
      const labels: Record<number, string> = { 1: "Low", 2: "Medium", 3: "High" };

      // const taskData = {
      //   title: taskName.trim(),
      //   description: description.trim(),
      //   // slect if task complete or not : update or add
      //   is_completed: initialData ? initialData.is_completed : false,
      //   // object
      //   priority: { level: priorityLevel, label: labels[priorityLevel] },
      //   // object
      //   due: { date: dueDate || null, time: null },
      //   repeat_type: repeatType || undefined,
      // };

       const taskData = {
         title: taskName.trim(),
         description: description.trim(),
         // slect if task complete or not : update or add
         is_completed: initialData ? initialData.is_completed : false,
         // object
         priority: { level: priorityLevel, label: labels[priorityLevel] },
         // object
          due: { date: dueDate || null, time: null },
        //  due_date: dueDate || null,
        //  due_time: null,

         repeat_type: repeatType || undefined,
       };

      try {
        if (initialData) {
          await taskService.updateTask(initialData.id, taskData);
          toast.success("Task updated successfully!");
        } else {
          await taskService.createTask({
            ...taskData,
          } as TaskData);
          toast.success("Task added successfully!");
        }
        if (onSuccess) onSuccess();
        onClose();
      } catch (error) {
        if (error instanceof AxiosError) {
          toast.error(error.response?.data?.message || "Operation failed");
        }
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/10">
        <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl border border-gray-200 animate-[popout_0.2s_ease-out]">
  
          <div className="p-5">
            <input
              type="text"
              autoFocus
              disabled={loading}
              placeholder="Task name"
              value={taskName}
              onChange={(e) => setTaskName(e.target.value)}
              className="w-full text-xl font-bold outline-none placeholder:text-gray-400 text-gray-800"
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              className="w-full mt-3 text-sm text-gray-600 outline-none resize-none h-24 placeholder:text-gray-400 border-b border-gray-50 pb-2"
            ></textarea>

            <div className="grid grid-cols-2 gap-4 mt-4">
          
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">
                  Priority
                </label>
                <select
                  value={priorityLevel}
                  onChange={(e) => setPriorityLevel(Number(e.target.value))}
                  className="text-xs border border-gray-200 rounded-md p-2 outline-none focus:ring-1 focus:ring-violet-500 bg-white"
                >
                  <option value={1}>Low</option>
                  <option value={2}>Medium</option>
                  <option value={3}>High</option>
                </select>
              </div>

        
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">
                  Due Date
                </label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="text-xs border border-gray-200 rounded-md p-2 outline-none focus:ring-1 focus:ring-violet-500 bg-white"
                />
              </div>

          
              <div className="flex flex-col gap-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">
                  Repeat Type
                </label>
                <select
                  value={repeatType}
                  onChange={(e) =>
                    setRepeatType(
                      e.target.value as "daily" | "weekly" | "monthly" | ""
                    )
                  }
                  className="text-xs border border-gray-200 rounded-md p-2 outline-none focus:ring-1 focus:ring-violet-500 bg-white"
                >
                  <option value="">No Repeat</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
            </div>
          </div>

    
          <div className="flex justify-end gap-3 p-4 bg-gray-50 border-t border-gray-100">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              disabled={!taskName.trim() || loading}
              className={`px-6 py-2 text-sm font-bold rounded-lg transition-all duration-200 ${
                !taskName.trim() || loading
                  ? "bg-[#afa1e0] text-[#eae7f7] cursor-not-allowed"
                  : "bg-[#8b76d8] hover:bg-[#9f88f0] text-white cursor-pointer shadow-md"
              }`}
            >
              {loading ? "Saving..." : initialData ? "Update Task" : "Add Task"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  export default TaskModal;
