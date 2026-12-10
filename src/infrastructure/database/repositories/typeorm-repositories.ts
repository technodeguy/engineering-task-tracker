import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import type { Attachment, Comment, Membership, Project, Task, User } from '../../../application/persistence/models';
import type {
  AttachmentRepository,
  CommentRepository,
  MembershipRepository,
  ProjectRepository,
  TaskRepository,
  UserRepository,
} from '../../../application/persistence/repositories';
import {
  AttachmentSchema,
  CommentSchema,
  MembershipSchema,
  ProjectSchema,
  TaskSchema,
  UserSchema,
} from './entity-schemas';

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  constructor(private readonly dataSource: DataSource) {}

  private get records() { return this.dataSource.getRepository(UserSchema); }

  findById(id: string) { return this.records.findOneBy({ id }); }

  findByEmail(email: string) {
    return this.records.createQueryBuilder('user')
      .where('lower(user.email) = lower(:email)', { email })
      .getOne();
  }

  create(input: Pick<User, 'displayName' | 'email'>) {
    return this.records.save(this.records.create(input));
  }

  async update(id: string, input: Partial<Pick<User, 'displayName' | 'email'>>) {
    if (Object.values(input).some((value) => value !== undefined)) await this.records.update({ id }, input);
    return this.findById(id);
  }

  async delete(id: string) {
    return (await this.records.delete({ id })).affected === 1;
  }
}

@Injectable()
export class TypeOrmProjectRepository implements ProjectRepository {
  constructor(private readonly dataSource: DataSource) {}

  private get records() { return this.dataSource.getRepository(ProjectSchema); }

  findById(id: string) { return this.records.findOneBy({ id }); }

  list() { return this.records.find({ order: { createdAt: 'ASC', id: 'ASC' } }); }

  listForUser(userId: string) {
    return this.records.createQueryBuilder('project')
      .innerJoin('membership', 'membership', 'membership.project_id = project.id')
      .where('membership.user_id = :userId', { userId })
      .orderBy('project.createdAt', 'ASC')
      .addOrderBy('project.id', 'ASC')
      .getMany();
  }

  create(input: Pick<Project, 'name' | 'description'>) {
    return this.records.save(this.records.create(input));
  }

  async update(id: string, input: Partial<Pick<Project, 'name' | 'description'>>) {
    if (Object.values(input).some((value) => value !== undefined)) await this.records.update({ id }, input);
    return this.findById(id);
  }

  async delete(id: string) {
    return (await this.records.delete({ id })).affected === 1;
  }
}

@Injectable()
export class TypeOrmMembershipRepository implements MembershipRepository {
  constructor(private readonly dataSource: DataSource) {}

  private get records() { return this.dataSource.getRepository(MembershipSchema); }

  find(projectId: string, userId: string) {
    return this.records.findOneBy({ projectId, userId });
  }

  listByProject(projectId: string) {
    return this.records.find({ where: { projectId }, order: { userId: 'ASC' } });
  }

  listByUser(userId: string) {
    return this.records.find({ where: { userId }, order: { projectId: 'ASC' } });
  }

  async create(input: Membership) {
    await this.records.insert(input);
    return input;
  }

  async delete(projectId: string, userId: string) {
    return (await this.records.delete({ projectId, userId })).affected === 1;
  }
}

@Injectable()
export class TypeOrmTaskRepository implements TaskRepository {
  constructor(private readonly dataSource: DataSource) {}

  private get records() { return this.dataSource.getRepository(TaskSchema); }

  findById(id: string) { return this.records.findOneBy({ id }); }

  listByProject(projectId: string) {
    return this.records.find({ where: { projectId }, order: { deadlineAt: 'ASC', id: 'ASC' } });
  }

  create(input: Pick<Task, 'projectId' | 'title' | 'description' | 'status' | 'assigneeId' | 'deadlineAt'>) {
    return this.records.save(this.records.create(input));
  }

  async update(id: string, input: Partial<Pick<Task, 'title' | 'description' | 'status' | 'assigneeId' | 'deadlineAt'>>) {
    if (Object.values(input).some((value) => value !== undefined)) await this.records.update({ id }, input);
    return this.findById(id);
  }

  async delete(id: string) {
    return (await this.records.delete({ id })).affected === 1;
  }
}

@Injectable()
export class TypeOrmAttachmentRepository implements AttachmentRepository {
  constructor(private readonly dataSource: DataSource) {}

  private get records() { return this.dataSource.getRepository(AttachmentSchema); }

  findById(id: string) { return this.records.findOneBy({ id }); }

  listByTask(taskId: string) {
    return this.records.find({ where: { taskId }, order: { createdAt: 'ASC', id: 'ASC' } });
  }

  create(input: Pick<Attachment, 'taskId' | 'uploadedBy' | 'fileName' | 'contentType' | 'sizeBytes'>) {
    return this.records.save(this.records.create(input));
  }

  async delete(id: string) {
    return (await this.records.delete({ id })).affected === 1;
  }
}

@Injectable()
export class TypeOrmCommentRepository implements CommentRepository {
  constructor(private readonly dataSource: DataSource) {}

  private get records() { return this.dataSource.getRepository(CommentSchema); }

  findById(id: string) { return this.records.findOneBy({ id }); }

  listByTask(taskId: string) {
    return this.records.find({ where: { taskId }, order: { createdAt: 'ASC', id: 'ASC' } });
  }

  create(input: Pick<Comment, 'taskId' | 'authorId' | 'body'>) {
    return this.records.save(this.records.create(input));
  }

  async update(id: string, input: Pick<Comment, 'body'>) {
    await this.records.update({ id }, input);
    return this.findById(id);
  }

  async delete(id: string) {
    return (await this.records.delete({ id })).affected === 1;
  }
}
