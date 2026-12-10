import { applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiNotImplementedResponse,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { ApiErrorBody, PROJECT_ID_EXAMPLE, TASK_ID_EXAMPLE } from './response-dtos';

export function ApiTrackerResource(tag: string) {
  return applyDecorators(
    ApiTags(tag),
    ApiBearerAuth(),
    ApiNotImplementedResponse({
      description: 'Current behavior for a valid request. This operation is a stub.',
      type: ApiErrorBody,
      example: { statusCode: 501, error: 'Not Implemented', message: 'This operation is not implemented yet.' },
    }),
    ApiUnauthorizedResponse({
      description: 'Intended after authentication is enabled. The Bearer token is missing or invalid.',
      type: ApiErrorBody,
      example: { statusCode: 401, error: 'Unauthorized', message: 'A valid Bearer token is required.' },
    }),
  );
}

export function ApiResourceId(name: 'projectId' | 'taskId', hasBody = false) {
  const isProject = name === 'projectId';
  const resource = isProject ? 'project' : 'task';
  return applyDecorators(
    ApiParam({
      name,
      required: true,
      description: `The ${resource} ID.`,
      schema: { type: 'string', format: 'uuid', example: isProject ? PROJECT_ID_EXAMPLE : TASK_ID_EXAMPLE },
    }),
    ApiBadRequestResponse({
      description: hasBody ? 'The path ID or JSON request body is invalid.' : 'The path ID must be a UUID.',
      type: ApiErrorBody,
      example: { statusCode: 400, error: 'Bad Request', message: 'Validation failed (uuid is expected)' },
    }),
    ApiForbiddenResponse({
      description: `Intended after authorization is enabled. The caller lacks access to the ${resource}.`,
      type: ApiErrorBody,
      example: { statusCode: 403, error: 'Forbidden', message: `You do not have access to this ${resource}.` },
    }),
    ApiNotFoundResponse({
      description: `Intended when implemented. The ${resource} does not exist.`,
      type: ApiErrorBody,
      example: { statusCode: 404, error: 'Not Found', message: `The ${resource} could not be found.` },
    }),
  );
}

export function ApiInvalidAssignee() {
  return ApiUnprocessableEntityResponse({
    description: 'Intended when implemented. The assignee does not belong to the task’s project.',
    type: ApiErrorBody,
    example: { statusCode: 422, error: 'Unprocessable Entity', message: 'The assignee must be a project member.' },
  });
}
