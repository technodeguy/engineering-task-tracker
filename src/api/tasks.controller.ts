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
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import type { TaskDto } from '../application/dtos';
import { ApiInvalidAssignee, ApiResourceId, ApiTrackerResource } from './operation-docs';
import { CreateTaskRequest, UpdateTaskRequest } from './request-dtos';
import { TaskResponse } from './response-dtos';

@ApiTrackerResource('Tasks')
@Controller()
export class TasksController {
  @Get('projects/:projectId/tasks')
  @ApiOperation({ operationId: 'listTasks', summary: 'List the tasks in a project' })
  @ApiResourceId('projectId')
  @ApiOkResponse({ description: 'Intended when implemented. The project’s tasks.', type: [TaskResponse] })
  list(@Param('projectId', ParseUUIDPipe) _projectId: string): TaskDto[] {
    throw new NotImplementedException('Listing project tasks is not implemented yet.');
  }

  @Post('projects/:projectId/tasks')
  @ApiOperation({ operationId: 'createTask', summary: 'Create a task in a project' })
  @ApiResourceId('projectId', true)
  @ApiBody({ type: CreateTaskRequest, description: 'Provide a title and deadline. The default status is todo.' })
  @ApiCreatedResponse({ description: 'Intended when implemented. The created task, including its ID.', type: TaskResponse })
  @ApiInvalidAssignee()
  create(
    @Param('projectId', ParseUUIDPipe) _projectId: string,
    @Body() _input: CreateTaskRequest,
  ): TaskDto {
    throw new NotImplementedException('Creating a task is not implemented yet.');
  }

  @Get('tasks/:taskId')
  @ApiOperation({ operationId: 'getTask', summary: 'Get a task by ID' })
  @ApiResourceId('taskId')
  @ApiOkResponse({ description: 'Intended when implemented. The task details.', type: TaskResponse })
  get(@Param('taskId', ParseUUIDPipe) _taskId: string): TaskDto {
    throw new NotImplementedException('Getting a task is not implemented yet.');
  }

  @Patch('tasks/:taskId')
  @ApiOperation({ operationId: 'updateTask', summary: 'Update task details, status, or assignment' })
  @ApiResourceId('taskId', true)
  @ApiBody({ type: UpdateTaskRequest, description: 'Provide at least one field. Omitted fields keep their current values.' })
  @ApiOkResponse({ description: 'Intended when implemented. The updated task.', type: TaskResponse })
  @ApiInvalidAssignee()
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
