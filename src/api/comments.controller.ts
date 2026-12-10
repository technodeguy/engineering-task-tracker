import { Body, Controller, Get, NotImplementedException, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import type { CommentDto } from '../application/dtos';
import { CreateCommentRequest } from './request-dtos';

@Controller('tasks/:taskId/comments')
export class CommentsController {
  @Get()
  list(@Param('taskId', ParseUUIDPipe) _taskId: string): CommentDto[] {
    throw new NotImplementedException('Listing task comments is not implemented yet.');
  }

  @Post()
  create(
    @Param('taskId', ParseUUIDPipe) _taskId: string,
    @Body() _input: CreateCommentRequest,
  ): CommentDto {
    throw new NotImplementedException('Adding a task comment is not implemented yet.');
  }
}
