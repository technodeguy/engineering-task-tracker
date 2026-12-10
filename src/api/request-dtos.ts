import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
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
const byteCountPattern = /^(0|[1-9][0-9]{0,18})$/;
const deadlineMessage = 'deadlineAt must be an ISO 8601 timestamp with a time zone';
const hasValue = (_object: unknown, value: unknown) => value !== undefined;
const titleSchema = { type: String, maxLength: 200, pattern: '\\S', example: 'Review the piping layout' };
const deadlineSchema = {
  type: String,
  format: 'date-time',
  pattern: dateTimeWithOffset.source,
  example: '2030-01-15T16:00:00Z',
  description: 'ISO 8601 timestamp with a time zone.',
};

export class CreateTaskRequest implements CreateTaskDto {
  @ApiProperty(titleSchema)
  @IsString()
  @Matches(/\S/u, { message: 'title must contain a non-whitespace character' })
  @MaxLength(200)
  title!: string;

  @ApiPropertyOptional({ type: String, nullable: true, example: 'Check the valve clearances.' })
  @IsOptional()
  @IsString()
  description?: string | null;

  @ApiPropertyOptional({ enum: [...TASK_STATUSES], default: 'todo', example: 'todo' })
  @ValidateIf(hasValue)
  @IsIn(TASK_STATUSES)
  status?: TaskStatus;

  @ApiPropertyOptional({
    type: String,
    format: 'uuid',
    nullable: true,
    example: '00000000-0000-4000-8000-000000000001',
    description: 'An existing project member. Omit or send null to create an unassigned task.',
  })
  @IsOptional()
  @IsUUID()
  assigneeId?: string | null;

  @ApiProperty(deadlineSchema)
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(dateTimeWithOffset, { message: deadlineMessage })
  deadlineAt!: string;
}

export class UpdateTaskRequest implements UpdateTaskDto {
  @ApiPropertyOptional(titleSchema)
  @ValidateIf(hasValue)
  @IsString()
  @Matches(/\S/u, { message: 'title must contain a non-whitespace character' })
  @MaxLength(200)
  title?: string;

  @ApiPropertyOptional({ type: String, nullable: true, example: null, description: 'Send null to clear the description.' })
  @IsOptional()
  @IsString()
  description?: string | null;

  @ApiPropertyOptional({ enum: [...TASK_STATUSES], example: 'done' })
  @ValidateIf(hasValue)
  @IsIn(TASK_STATUSES)
  status?: TaskStatus;

  @ApiPropertyOptional({
    type: String,
    format: 'uuid',
    nullable: true,
    example: null,
    description: 'An existing project member. Send null to clear the assignment.',
  })
  @IsOptional()
  @IsUUID()
  assigneeId?: string | null;

  @ApiPropertyOptional(deadlineSchema)
  @ValidateIf(hasValue)
  @IsISO8601({ strict: true, strictSeparator: true })
  @Matches(dateTimeWithOffset, { message: deadlineMessage })
  deadlineAt?: string;
}

export class CreateCommentRequest implements CreateCommentDto {
  @ApiProperty({ maxLength: 4000, pattern: '\\S', example: 'Please check clearance around the bypass valve.' })
  @IsString()
  @Matches(/\S/u, { message: 'body must contain a non-whitespace character' })
  @MaxLength(4000)
  body!: string;
}

export class CreateAttachmentRequest implements CreateAttachmentDto {
  @ApiProperty({ maxLength: 255, pattern: '\\S', example: 'piping-layout.pdf' })
  @IsString()
  @Matches(/\S/u, { message: 'fileName must contain a non-whitespace character' })
  @MaxLength(255)
  fileName!: string;

  @ApiProperty({ maxLength: 127, example: 'application/pdf', description: 'The file’s MIME type.' })
  @IsMimeType()
  @MaxLength(127)
  contentType!: string;

  @ApiProperty({
    pattern: byteCountPattern.source,
    example: '231684',
    description: 'A byte count in decimal digits from 0 through 9223372036854775807, encoded as a string.',
  })
  @Matches(byteCountPattern, { message: 'sizeBytes must be a nonnegative decimal string' })
  sizeBytes!: string;
}
