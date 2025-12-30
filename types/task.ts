
export interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  createdAt: Date | string;
}

export interface CreateTaskInput {
  title: string;
  description?: string | null;
  completed?: boolean; // defaults to false
}

export interface UpdateTaskInput {
  title?: string;
  description?: string | null;
  completed?: boolean;
}

