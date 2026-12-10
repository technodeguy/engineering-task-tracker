import { Controller, Get, NotImplementedException, Param, ParseUUIDPipe } from '@nestjs/common';
import type { ProjectDto } from '../application/dtos';

@Controller('projects')
export class ProjectsController {
  @Get()
  list(): ProjectDto[] {
    throw new NotImplementedException('Listing projects is not implemented yet.');
  }

  @Get(':projectId')
  get(@Param('projectId', ParseUUIDPipe) _projectId: string): ProjectDto {
    throw new NotImplementedException('Getting a project is not implemented yet.');
  }
}
