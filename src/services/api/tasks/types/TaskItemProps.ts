import type { TaskData } from "../../tasks/types/TaskData";

export interface TaskItemProps {
  task: TaskData;
  onToggleStatus: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (task: TaskData) => void;
}
