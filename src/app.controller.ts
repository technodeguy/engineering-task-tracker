import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiProduces, ApiTags } from '@nestjs/swagger';

@ApiTags('App')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ operationId: 'getGreeting', summary: 'Check that the app responds' })
  @ApiProduces('text/html')
  @ApiOkResponse({ description: 'The greeting from the running app.', schema: { type: 'string', example: 'Hello, world!' } })
  hello(): string {
    return 'Hello, world!';
  }
}
