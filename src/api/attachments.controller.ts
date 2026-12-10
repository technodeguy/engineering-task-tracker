import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotImplementedException,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import type { AttachmentDto } from '../application/dtos';
import { ApiResourceId, ApiTrackerResource } from './operation-docs';
import { CreateAttachmentRequest } from './request-dtos';
import { AttachmentResponse } from './response-dtos';

@ApiTrackerResource('Attachments')
@Controller('tasks/:taskId/attachments')
export class AttachmentsController {
  @Get()
  @ApiOperation({ operationId: 'listAttachments', summary: 'List attachment metadata for a task' })
  @ApiResourceId('taskId')
  @ApiOkResponse({ description: 'Intended when implemented. Attachment metadata in creation order.', type: [AttachmentResponse] })
  list(@Param('taskId', ParseUUIDPipe) _taskId: string): AttachmentDto[] {
    throw new NotImplementedException('Listing task attachments is not implemented yet.');
  }

  @Post()
  @ApiOperation({
    operationId: 'addAttachment',
    summary: 'Add file metadata to a task',
    description: 'Send file details as JSON. The caller becomes the uploader.',
  })
  @ApiResourceId('taskId', true)
  @ApiBody({ type: CreateAttachmentRequest })
  @ApiCreatedResponse({ description: 'Intended when implemented. The saved metadata and uploader ID.', type: AttachmentResponse })
  create(
    @Param('taskId', ParseUUIDPipe) _taskId: string,
    @Body() input: CreateAttachmentRequest,
  ): AttachmentDto {
    if (BigInt(input.sizeBytes) > 9_223_372_036_854_775_807n) {
      throw new BadRequestException('sizeBytes must be at most 9223372036854775807.');
    }
    throw new NotImplementedException('Adding task attachment metadata is not implemented yet.');
  }
}
