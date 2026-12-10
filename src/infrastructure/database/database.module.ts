import { Module, type OnApplicationShutdown } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { getDatabaseOptions } from './database-options';
import {
  ATTACHMENT_REPOSITORY,
  COMMENT_REPOSITORY,
  MEMBERSHIP_REPOSITORY,
  PROJECT_REPOSITORY,
  TASK_REPOSITORY,
  USER_REPOSITORY,
} from '../../application/persistence/repositories';
import {
  TypeOrmAttachmentRepository,
  TypeOrmCommentRepository,
  TypeOrmMembershipRepository,
  TypeOrmProjectRepository,
  TypeOrmTaskRepository,
  TypeOrmUserRepository,
} from './repositories/typeorm-repositories';

@Module({
  providers: [
    {
      provide: DataSource,
      useFactory: () => new DataSource(getDatabaseOptions()).initialize(),
    },
    { provide: USER_REPOSITORY, useClass: TypeOrmUserRepository },
    { provide: PROJECT_REPOSITORY, useClass: TypeOrmProjectRepository },
    { provide: MEMBERSHIP_REPOSITORY, useClass: TypeOrmMembershipRepository },
    { provide: TASK_REPOSITORY, useClass: TypeOrmTaskRepository },
    { provide: ATTACHMENT_REPOSITORY, useClass: TypeOrmAttachmentRepository },
    { provide: COMMENT_REPOSITORY, useClass: TypeOrmCommentRepository },
  ],
  exports: [
    DataSource,
    USER_REPOSITORY,
    PROJECT_REPOSITORY,
    MEMBERSHIP_REPOSITORY,
    TASK_REPOSITORY,
    ATTACHMENT_REPOSITORY,
    COMMENT_REPOSITORY,
  ],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(private readonly dataSource: DataSource) {}

  async onApplicationShutdown(): Promise<void> {
    if (this.dataSource.isInitialized) {
      await this.dataSource.destroy();
    }
  }
}
