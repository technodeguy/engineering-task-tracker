import type { Attachment, Comment, Membership, Project, Task, User } from './models';

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');
export const PROJECT_REPOSITORY = Symbol('PROJECT_REPOSITORY');
export const MEMBERSHIP_REPOSITORY = Symbol('MEMBERSHIP_REPOSITORY');
export const TASK_REPOSITORY = Symbol('TASK_REPOSITORY');
export const ATTACHMENT_REPOSITORY = Symbol('ATTACHMENT_REPOSITORY');
export const COMMENT_REPOSITORY = Symbol('COMMENT_REPOSITORY');

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(input: Pick<User, 'displayName' | 'email'>): Promise<User>;
  update(id: string, input: Partial<Pick<User, 'displayName' | 'email'>>): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}

export interface ProjectRepository {
  findById(id: string): Promise<Project | null>;
  list(): Promise<Project[]>;
  listForUser(userId: string): Promise<Project[]>;
  create(input: Pick<Project, 'name' | 'description'>): Promise<Project>;
  update(id: string, input: Partial<Pick<Project, 'name' | 'description'>>): Promise<Project | null>;
  delete(id: string): Promise<boolean>;
}

export interface MembershipRepository {
  find(projectId: string, userId: string): Promise<Membership | null>;
  listByProject(projectId: string): Promise<Membership[]>;
  listByUser(userId: string): Promise<Membership[]>;
  create(input: Membership): Promise<Membership>;
  delete(projectId: string, userId: string): Promise<boolean>;
}

export interface TaskRepository {
  findById(id: string): Promise<Task | null>;
  listByProject(projectId: string): Promise<Task[]>;
  create(input: Pick<Task, 'projectId' | 'title' | 'description' | 'status' | 'assigneeId' | 'deadlineAt'>): Promise<Task>;
  update(id: string, input: Partial<Pick<Task, 'title' | 'description' | 'status' | 'assigneeId' | 'deadlineAt'>>): Promise<Task | null>;
  delete(id: string): Promise<boolean>;
}

export interface AttachmentRepository {
  findById(id: string): Promise<Attachment | null>;
  listByTask(taskId: string): Promise<Attachment[]>;
  create(input: Pick<Attachment, 'taskId' | 'uploadedBy' | 'fileName' | 'contentType' | 'sizeBytes'>): Promise<Attachment>;
  delete(id: string): Promise<boolean>;
}

export interface CommentRepository {
  findById(id: string): Promise<Comment | null>;
  listByTask(taskId: string): Promise<Comment[]>;
  create(input: Pick<Comment, 'taskId' | 'authorId' | 'body'>): Promise<Comment>;
  update(id: string, input: Pick<Comment, 'body'>): Promise<Comment | null>;
  delete(id: string): Promise<boolean>;
}
