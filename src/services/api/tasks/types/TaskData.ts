

export interface TaskData {
  id: number;
  title: string;
  description?: string;
  is_completed: boolean;
  // status: "completed" | "pending";
  priority: {
    level: number;
    label: string;
  };
  due: {
    date: string | null;
    time: string | null;
  };
  is_recurring?: boolean;
  repeat_type?: "daily" | "weekly" | "monthly";
  // project_id?: number;
  
}