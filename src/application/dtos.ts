import type { TaskStatus } from './task-status';

export interface CallerContext {
  userId: string;
}

export interface ProjectDto {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  assigneeId?: string | null;
  deadlineAt: string;
}

export type UpdateTaskDto = Partial<CreateTaskDto>;

export interface TaskDto {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  assigneeId: string | null;
  deadlineAt: string;
  createdAt: string;
}

export interface CreateCommentDto {
  body: string;
}

export interface CommentDto extends CreateCommentDto {
  id: string;
  taskId: string;
  authorId: string;
  createdAt: string;
}

export interface CreateAttachmentDto {
  fileName: string;
  contentType: string;
  sizeBytes: string;
}

export interface AttachmentDto extends CreateAttachmentDto {
  id: string;
  taskId: string;
  uploadedBy: string;
  createdAt: string;
}
