export interface User {
  id: string;
  displayName: string;
  email: string;
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
}

export interface Membership {
  projectId: string;
  userId: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'done';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  assigneeId: string | null;
  deadlineAt: Date;
  createdAt: Date;
}

export interface Attachment {
  id: string;
  taskId: string;
  uploadedBy: string;
  fileName: string;
  contentType: string;
  // PostgreSQL bigint is represented as a decimal string to avoid precision loss.
  sizeBytes: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  taskId: string;
  authorId: string;
  body: string;
  createdAt: Date;
}
