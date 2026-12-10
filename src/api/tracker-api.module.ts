import { BadRequestException, Module, ValidationPipe, type ArgumentMetadata } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { AttachmentsController } from './attachments.controller';
import { CommentsController } from './comments.controller';
import { ProjectsController } from './projects.controller';
import { TasksController } from './tasks.controller';

class JsonBodyValidationPipe extends ValidationPipe {
  constructor() {
    super({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
    });
  }

  override async transform(value: unknown, metadata: ArgumentMetadata) {
    if (metadata.type === 'body' && metadata.data === undefined &&
        (value === null || typeof value !== 'object' || Array.isArray(value))) {
      throw new BadRequestException('The request body must be a JSON object.');
    }
    return super.transform(value, metadata);
  }
}

@Module({
  controllers: [ProjectsController, TasksController, CommentsController, AttachmentsController],
  providers: [{ provide: APP_PIPE, useClass: JsonBodyValidationPipe }],
})
export class TrackerApiModule {}
