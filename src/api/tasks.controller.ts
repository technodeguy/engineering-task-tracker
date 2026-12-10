import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotImplementedException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import type { TaskDto } from '../application/dtos';
import { CreateTaskRequest, UpdateTaskRequest } from './request-dtos';

@Controller()
export class TasksController {
  @Get('projects/:projectId/tasks')
  list(@Param('projectId', ParseUUIDPipe) _projectId: string): TaskDto[] {
    throw new NotImplementedException('Listing project tasks is not implemented yet.');
  }

  @Post('projects/:projectId/tasks')
  create(
    @Param('projectId', ParseUUIDPipe) _projectId: string,
    @Body() _input: CreateTaskRequest,
  ): TaskDto {
    throw new NotImplementedException('Creating a task is not implemented yet.');
  }

  @Get('tasks/:taskId')
  get(@Param('taskId', ParseUUIDPipe) _taskId: string): TaskDto {
    throw new NotImplementedException('Getting a task is not implemented yet.');
  }

  @Patch('tasks/:taskId')
  update(
    @Param('taskId', ParseUUIDPipe) _taskId: string,
    @Body() input: UpdateTaskRequest,
  ): TaskDto {
    if (Object.values(input).every((value) => value === undefined)) {
      throw new BadRequestException('Provide at least one task field to update.');
    }
    throw new NotImplementedException('Updating a task is not implemented yet.');
  }
}
