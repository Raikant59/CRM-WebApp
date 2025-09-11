export interface Task {
  id: string;
  userId: string;
  contactId?: string;
  dealId?: string;
  description: string;
  dueDate: Date;
  completed: boolean;
  createdAt: Date;
}
