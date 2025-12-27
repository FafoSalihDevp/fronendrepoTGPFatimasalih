import type { TaskData } from "../../services/api/tasks/types/TaskData";

export type TaskModalProps = {
  isOpen: boolean;
  onClose: () => void;
  initialData?: TaskData | null; // Update or Add 
  onSuccess: () => void;
  projectId?: number | null;
};
