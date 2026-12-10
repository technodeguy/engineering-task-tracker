import { Controller, Get, NotImplementedException, Param, ParseUUIDPipe } from '@nestjs/common';
import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import type { ProjectDto } from '../application/dtos';
import { ApiResourceId, ApiTrackerResource } from './operation-docs';
import { ProjectResponse } from './response-dtos';

@ApiTrackerResource('Projects')
@Controller('projects')
export class ProjectsController {
  @Get()
  @ApiOperation({
    operationId: 'listProjects',
    summary: 'List the caller’s projects',
    description: 'Use a project ID from this list to browse its tasks.',
  })
  @ApiOkResponse({ description: 'Intended when implemented. Projects the caller belongs to.', type: [ProjectResponse] })
  list(): ProjectDto[] {
    throw new NotImplementedException('Listing projects is not implemented yet.');
  }

  @Get(':projectId')
  @ApiOperation({ operationId: 'getProject', summary: 'Get a project by ID' })
  @ApiResourceId('projectId')
  @ApiOkResponse({ description: 'Intended when implemented. The project details.', type: ProjectResponse })
  get(@Param('projectId', ParseUUIDPipe) _projectId: string): ProjectDto {
    throw new NotImplementedException('Getting a project is not implemented yet.');
  }
}
