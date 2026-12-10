import type {
  AttachmentDto,
  CallerContext,
  CommentDto,
  CreateAttachmentDto,
  CreateCommentDto,
  CreateTaskDto,
  ProjectDto,
  TaskDto,
  UpdateTaskDto,
} from './dtos';

export interface ProjectService {
  listProjects(caller: CallerContext): Promise<ProjectDto[]>;
  getProject(caller: CallerContext, projectId: string): Promise<ProjectDto>;
}

export interface TaskService {
  listTasks(caller: CallerContext, projectId: string): Promise<TaskDto[]>;
  createTask(caller: CallerContext, projectId: string, input: CreateTaskDto): Promise<TaskDto>;
  getTask(caller: CallerContext, taskId: string): Promise<TaskDto>;
  updateTask(caller: CallerContext, taskId: string, input: UpdateTaskDto): Promise<TaskDto>;
}

export interface CommentService {
  listComments(caller: CallerContext, taskId: string): Promise<CommentDto[]>;
  addComment(caller: CallerContext, taskId: string, input: CreateCommentDto): Promise<CommentDto>;
}

export interface AttachmentService {
  listAttachments(caller: CallerContext, taskId: string): Promise<AttachmentDto[]>;
  addAttachment(caller: CallerContext, taskId: string, input: CreateAttachmentDto): Promise<AttachmentDto>;
}
