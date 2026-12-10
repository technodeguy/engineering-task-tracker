import {
  IsIn,
  IsISO8601,
  IsMimeType,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import type {
  CreateAttachmentDto,
  CreateCommentDto,
  CreateTaskDto,
  UpdateTaskDto,
} from '../application/dtos';
import { TASK_STATUSES, type TaskStatus } from '../application/task-status';

const dateTimeWithOffset = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
const deadlineMessage = 'deadlineAt must be an ISO 8601 timestamp with a time zone';
const hasValue = (_object: unknown, value: unknown) => value !== undefined;

export class CreateTaskRequest implements CreateTaskDto {
  @IsString()
  @Matches(/\S/u, { message: 'title must contain a non-whitespace character' })
  @MaxLength(200)
  title!: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @ValidateIf(hasValue)
  @IsIn(TASK_STATUSES)
  status?: TaskStatus;

  @IsOptional()
  @IsUUID()
  assigneeId?: string | null;

  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(dateTimeWithOffset, { message: deadlineMessage })
  deadlineAt!: string;
}

export class UpdateTaskRequest implements UpdateTaskDto {
  @ValidateIf(hasValue)
  @IsString()
  @Matches(/\S/u, { message: 'title must contain a non-whitespace character' })
  @MaxLength(200)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @ValidateIf(hasValue)
  @IsIn(TASK_STATUSES)
  status?: TaskStatus;

  @IsOptional()
  @IsUUID()
  assigneeId?: string | null;

  @ValidateIf(hasValue)
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(dateTimeWithOffset, { message: deadlineMessage })
  deadlineAt?: string;
}

export class CreateCommentRequest implements CreateCommentDto {
  @IsString()
  @Matches(/\S/u, { message: 'body must contain a non-whitespace character' })
  @MaxLength(4000)
  body!: string;
}

export class CreateAttachmentRequest implements CreateAttachmentDto {
  @IsString()
  @Matches(/\S/u, { message: 'fileName must contain a non-whitespace character' })
  @MaxLength(255)
  fileName!: string;

  @IsMimeType()
  @MaxLength(127)
  contentType!: string;

  @Matches(/^(0|[1-9][0-9]{0,18})$/, { message: 'sizeBytes must be a nonnegative decimal string' })
  sizeBytes!: string;
}
