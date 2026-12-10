import { ApiProperty } from '@nestjs/swagger';
import type { AttachmentDto, CommentDto, ProjectDto, TaskDto } from '../application/dtos';
import { TASK_STATUSES, type TaskStatus } from '../application/task-status';

export const PROJECT_ID_EXAMPLE = '00000000-0000-4000-8000-000000000010';
export const TASK_ID_EXAMPLE = '00000000-0000-4000-8000-000000000020';
const memberId = '00000000-0000-4000-8000-000000000001';
const createdAt = '2026-12-10T08:30:00Z';

export class ProjectResponse implements ProjectDto {
  @ApiProperty({ format: 'uuid', example: PROJECT_ID_EXAMPLE })
  id!: string;

  @ApiProperty({ example: 'Pump Station Retrofit' })
  name!: string;

  @ApiProperty({ type: String, nullable: true, example: 'Upgrade the pump station.' })
  description!: string | null;

  @ApiProperty({ format: 'date-time', example: createdAt })
  createdAt!: string;
}

export class TaskResponse implements TaskDto {
  @ApiProperty({ format: 'uuid', example: TASK_ID_EXAMPLE })
  id!: string;

  @ApiProperty({ format: 'uuid', example: PROJECT_ID_EXAMPLE })
  projectId!: string;

  @ApiProperty({ example: 'Review the piping layout' })
  title!: string;

  @ApiProperty({ type: String, nullable: true, example: null })
  description!: string | null;

  @ApiProperty({ enum: [...TASK_STATUSES], example: 'in_progress' })
  status!: TaskStatus;

  @ApiProperty({
    type: String,
    format: 'uuid',
    nullable: true,
    example: memberId,
    description: 'The assigned project member, or null for an unassigned task.',
  })
  assigneeId!: string | null;

  @ApiProperty({ format: 'date-time', example: '2030-01-15T16:00:00Z' })
  deadlineAt!: string;

  @ApiProperty({ format: 'date-time', example: createdAt })
  createdAt!: string;
}

export class CommentResponse implements CommentDto {
  @ApiProperty({ format: 'uuid', example: '00000000-0000-4000-8000-000000000040' })
  id!: string;

  @ApiProperty({ format: 'uuid', example: TASK_ID_EXAMPLE })
  taskId!: string;

  @ApiProperty({ format: 'uuid', example: '00000000-0000-4000-8000-000000000002' })
  authorId!: string;

  @ApiProperty({ example: 'Please check clearance around the bypass valve.' })
  body!: string;

  @ApiProperty({ format: 'date-time', example: createdAt })
  createdAt!: string;
}

export class AttachmentResponse implements AttachmentDto {
  @ApiProperty({ format: 'uuid', example: '00000000-0000-4000-8000-000000000030' })
  id!: string;

  @ApiProperty({ format: 'uuid', example: TASK_ID_EXAMPLE })
  taskId!: string;

  @ApiProperty({ format: 'uuid', example: memberId })
  uploadedBy!: string;

  @ApiProperty({ example: 'piping-layout.pdf' })
  fileName!: string;

  @ApiProperty({ example: 'application/pdf' })
  contentType!: string;

  @ApiProperty({ example: '231684', description: 'Byte count as a decimal string.' })
  sizeBytes!: string;

  @ApiProperty({ format: 'date-time', example: createdAt })
  createdAt!: string;
}

export class ApiErrorBody {
  @ApiProperty({ type: 'integer', description: 'The HTTP status code.' })
  statusCode!: number;

  @ApiProperty({
    oneOf: [{ type: 'string' }, { type: 'array', items: { type: 'string' } }],
    description: 'An error message or a list of validation messages.',
  })
  message!: string | string[];

  @ApiProperty({ description: 'The HTTP error name.' })
  error!: string;
}
