import { Body, Controller, Get, NotImplementedException, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import type { CommentDto } from '../application/dtos';
import { ApiResourceId, ApiTrackerResource } from './operation-docs';
import { CreateCommentRequest } from './request-dtos';
import { CommentResponse } from './response-dtos';

@ApiTrackerResource('Comments')
@Controller('tasks/:taskId/comments')
export class CommentsController {
  @Get()
  @ApiOperation({ operationId: 'listComments', summary: 'List comments on a task' })
  @ApiResourceId('taskId')
  @ApiOkResponse({ description: 'Intended when implemented. Comments on the task in creation order.', type: [CommentResponse] })
  list(@Param('taskId', ParseUUIDPipe) _taskId: string): CommentDto[] {
    throw new NotImplementedException('Listing task comments is not implemented yet.');
  }

  @Post()
  @ApiOperation({ operationId: 'addComment', summary: 'Add a comment to a task' })
  @ApiResourceId('taskId', true)
  @ApiBody({ type: CreateCommentRequest, description: 'Send the comment text. The caller becomes the author.' })
  @ApiCreatedResponse({ description: 'Intended when implemented. The comment and its author ID.', type: CommentResponse })
  create(
    @Param('taskId', ParseUUIDPipe) _taskId: string,
    @Body() _input: CreateCommentRequest,
  ): CommentDto {
    throw new NotImplementedException('Adding a task comment is not implemented yet.');
  }
}
