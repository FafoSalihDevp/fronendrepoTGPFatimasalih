import {
  FaCheckCircle,
  FaRegCircle,
  FaCalendarAlt,
  FaFlag,
  FaTrashAlt,
  FaEdit,
} from "react-icons/fa";
import type { TaskItemProps } from "../../../services/api/tasks/types/TaskItemProps";

const TaskItem = ({
  task,
  onToggleStatus,
  onDelete,
  onEdit,
}: TaskItemProps) => {
  const getPriorityColor = (label: string) => {
    switch (label) {
      case "High":
        return "text-red-500";
      case "Medium":
        return "text-orange-500";
      case "Low":
        return "text-blue-500";
      default:
        return "text-gray-400";
    }
  };

  return (
    <div className="group flex items-start gap-4 p-4 hover:bg-gray-50 transition-all duration-200">
      <button
        onClick={() => onToggleStatus(task.id)}
        className="mt-1 transition-transform active:scale-90"
      >
        {task.is_completed ? (
          <FaCheckCircle className="w-5 h-5 text-violet-600" />
        ) : (
          <FaRegCircle className="w-5 h-5 text-gray-300 hover:text-purple-400" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <h3
          className={`text-sm font-medium truncate ${
            task.is_completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {task.title}
        </h3>

        {task.description && (
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2">
          {task.due.date && (
            <div className="flex items-center gap-1 text-[11px] text-gray-400">
              <FaCalendarAlt className="w-3 h-3" />
              <span>{task.due.date}</span>
            </div>
          )}

          <div
            className={`flex items-center gap-1 text-[11px] ${getPriorityColor(
              task.priority.label
            )}`}
          >
            <FaFlag className="w-3 h-3" />
            <span>{task.priority.label}</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onEdit(task)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-violet-500 transition-all"
        title="Edit Task"
      >
        <FaEdit className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-gray-400 hover:text-violet-500 transition-all"
      >
        <FaTrashAlt className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default TaskItem;
