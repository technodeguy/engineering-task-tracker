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
import type { AttachmentDto } from '../application/dtos';
import { CreateAttachmentRequest } from './request-dtos';

@Controller('tasks/:taskId/attachments')
export class AttachmentsController {
  @Get()
  list(@Param('taskId', ParseUUIDPipe) _taskId: string): AttachmentDto[] {
    throw new NotImplementedException('Listing task attachments is not implemented yet.');
  }

  @Post()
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
