import { EntitySchema } from 'typeorm';
import type { Attachment, Comment, Membership, Project, Task, User } from '../../../application/persistence/models';

export const UserSchema = new EntitySchema<User>({
  name: 'User',
  tableName: 'users',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    displayName: { name: 'display_name', type: 'varchar', length: 120 },
    email: { type: 'varchar', length: 254 },
    createdAt: { name: 'created_at', type: 'timestamptz', createDate: true },
  },
});

export const ProjectSchema = new EntitySchema<Project>({
  name: 'Project',
  tableName: 'projects',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    name: { type: 'varchar', length: 160 },
    description: { type: 'text', nullable: true },
    createdAt: { name: 'created_at', type: 'timestamptz', createDate: true },
  },
});

export const MembershipSchema = new EntitySchema<Membership>({
  name: 'Membership',
  tableName: 'membership',
  columns: {
    projectId: { name: 'project_id', type: 'uuid', primary: true },
    userId: { name: 'user_id', type: 'uuid', primary: true },
  },
});

export const TaskSchema = new EntitySchema<Task>({
  name: 'Task',
  tableName: 'tasks',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    projectId: { name: 'project_id', type: 'uuid' },
    title: { type: 'varchar', length: 200 },
    description: { type: 'text', nullable: true },
    status: { type: 'varchar', length: 20, default: 'todo' },
    assigneeId: { name: 'assignee_id', type: 'uuid', nullable: true },
    deadlineAt: { name: 'deadline_at', type: 'timestamptz' },
    createdAt: { name: 'created_at', type: 'timestamptz', createDate: true },
  },
});

export const AttachmentSchema = new EntitySchema<Attachment>({
  name: 'Attachment',
  tableName: 'task_attachments',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    taskId: { name: 'task_id', type: 'uuid' },
    uploadedBy: { name: 'uploaded_by', type: 'uuid' },
    fileName: { name: 'file_name', type: 'varchar', length: 255 },
    contentType: { name: 'content_type', type: 'varchar', length: 127 },
    sizeBytes: { name: 'size_bytes', type: 'bigint' },
    createdAt: { name: 'created_at', type: 'timestamptz', createDate: true },
  },
});

export const CommentSchema = new EntitySchema<Comment>({
  name: 'Comment',
  tableName: 'task_comments',
  columns: {
    id: { type: 'uuid', primary: true, generated: 'uuid' },
    taskId: { name: 'task_id', type: 'uuid' },
    authorId: { name: 'author_id', type: 'uuid' },
    body: { type: 'varchar', length: 4000 },
    createdAt: { name: 'created_at', type: 'timestamptz', createDate: true },
  },
});

export const entitySchemas = [
  UserSchema,
  ProjectSchema,
  MembershipSchema,
  TaskSchema,
  AttachmentSchema,
  CommentSchema,
];
