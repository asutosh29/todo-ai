export interface Todo {
  id?: number;
  title: string;
  description: string;
  createdAt?: Date | null;
  isCompleted?: boolean;
}
